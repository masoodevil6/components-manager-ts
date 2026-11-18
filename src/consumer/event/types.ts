import type * as CoreEvent from "../../framework/module_core/module_event";

export interface ConsumerEvents {
    step<TDefinition extends CoreEvent.TStepDefinition>(definition: TDefinition): CoreEvent.TStepInstance<TDefinition>;
    attach(parent: CoreEvent.TStepRef, name: string, child: CoreEvent.TStepRef): void;
    getChild(parent: CoreEvent.TStepRef, name: string): CoreEvent.TStepRef | null;
    findNodes(source: CoreEvent.TStepRef | string, targetName: string, root?: CoreEvent.TStepRef): CoreEvent.TWorkflowNodeMatch[];
    request(map: CoreEvent.TRequestMap, source?: CoreEvent.TStepRef): CoreEvent.TResponseMap;
    requestMap(entries: readonly CoreEvent.TRequestMapEntry[]): CoreEvent.TRequestMap;
    registerHandler(step: CoreEvent.TStepRef, handler: CoreEvent.TEmitHandler): void;
    disposeStep(step: CoreEvent.TStepRef): void;
    run<T>(callback: () => T): T;
}
