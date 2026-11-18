import * as CoreEvent from "../../framework/module_core/module_event";
import type {ConsumerEvents} from "./types";

export const createConsumerEvents = (assertActive: () => void) => {
    const dispatcher = new CoreEvent.ClEventDispatcher();
    let disposed = false;

    const assertStep = (step: CoreEvent.TStepRef) => {
        assertActive();
        if (CoreEvent.getDispatcherFor(step) !== dispatcher || !CoreEvent.isRegistered(step)) {
            throw new Error("[Framework.Consumer] Event step does not belong to this consumer application.");
        }
    };

    const api: ConsumerEvents = {
        step: (definition) => {
            assertActive();
            return CoreEvent.withDispatcher(dispatcher, () => CoreEvent.Step(definition));
        },
        attach: (parent, name, child) => {
            assertStep(parent);
            assertStep(child);
            const normalizedName = typeof name === "string" ? name.trim() : "";
            if (!normalizedName) throw new TypeError("[Framework.Consumer] Event child name cannot be empty.");
            if (parent.identity === child.identity) {
                throw new Error("[Framework.Consumer] An event step cannot be attached to itself.");
            }

            const parentStep = parent as CoreEvent.ClStep;
            const childStep = child as CoreEvent.ClStep;
            let ancestor: CoreEvent.ClStep | null = parentStep;
            while (ancestor) {
                if (ancestor.identity === child.identity) {
                    throw new Error("[Framework.Consumer] Attaching this event step would create a cycle.");
                }
                ancestor = ancestor.getParent();
            }

            const currentParent = childStep.getParent();
            if (currentParent && (currentParent.identity !== parent.identity || childStep.getParentKey() !== normalizedName)) {
                throw new Error("[Framework.Consumer] Event step is already attached to another parent or child name.");
            }
            const currentChild = parentStep.getChild(normalizedName);
            if (currentChild && currentChild.identity !== child.identity) {
                throw new Error(`[Framework.Consumer] Event child slot '${normalizedName}' is already occupied.`);
            }
            CoreEvent.withDispatcher(dispatcher, () => CoreEvent.SubEvent(parent, normalizedName, child));
        },
        getChild: (parent, name) => {
            assertStep(parent);
            return CoreEvent.getChild(parent, name);
        },
        findNodes: (source, targetName, root) => {
            assertActive();
            if (typeof source !== "string") assertStep(source);
            if (root) assertStep(root);
            return CoreEvent.withDispatcher(dispatcher, () => CoreEvent.findWorkflowNodes(source as any, targetName, root));
        },
        requestMap: (entries) => entries,
        request: (map, source) => {
            assertActive();
            if (source) assertStep(source);
            for (const [target] of map) assertStep(target);
            return dispatcher.request(map, source);
        },
        registerHandler: (step, handler) => {
            assertStep(step);
            dispatcher.registerEmit(step, handler);
        },
        disposeStep: (step) => {
            assertStep(step);
            CoreEvent.dispose(step);
        },
        run: (callback) => {
            assertActive();
            return CoreEvent.withDispatcher(dispatcher, callback);
        },
    };

    return {
        api,
        dispatcher,
        dispose: () => {
            if (disposed) return;
            const roots = dispatcher.getRegistry()
                .filter((step) => (step as CoreEvent.ClStep).getParent() === null);
            for (const root of roots) CoreEvent.dispose(root);
            disposed = true;
        },
    };
};
