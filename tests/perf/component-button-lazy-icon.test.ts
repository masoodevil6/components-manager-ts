import {describe, expect, it} from "vitest";
import "./setup";
import * as UiIcons from "@/ui_icons";
import * as CoreEvent from "@/core_event";
import * as ComponentButton from "../../src/framework/module_ui/module_components/lists/componentButton/runtime";
import {Consumer} from "../../src/consumer";
import {Get_ComponentWorkflowChildren} from "../../src/framework/module_core/module_components/tools/workflow/ComponentWorkflowComposition";

describe("ComponentButton lazy icon", () => {
    it("does not request icon code when no icon is configured", () => {
        const button = new ComponentButton.Component({
            prop_btnTitle: "Save",
        } as any);

        try {
            document.body.appendChild(button.getElement());
            expect((button as any)._BUTTON_ICON_RUNTIME_PROMISE).toBeNull();
            expect(button.getElement().querySelector("svg")).toBeNull();
        } finally {
            button.dispose();
        }
    });

    it("loads and renders the icon runtime when an icon is configured", async () => {
        const button = new ComponentButton.Component({
            prop_btnTitle: "Save",
            prop_btnIcon: UiIcons.Src.ArrowUp.Definition,
        } as any);

        try {
            document.body.appendChild(button.getElement());
            const runtimePromise = (button as any)._BUTTON_ICON_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((button as any)._BUTTON_ICON_RUNTIME).not.toBeNull();
            expect(button.getElement().querySelector("svg")).not.toBeNull();
        } finally {
            button.dispose();
        }
    });

    it("creates the lazy icon workflow inside the button's consumer event runtime", async () => {
        const app = Consumer.create({id: "test.component-button-consumer-runtime"});
        let button: InstanceType<typeof ComponentButton.Component> | null = null;

        app.events.run(() => {
            button = new ComponentButton.Component({
                prop_btnTitle: "Save",
                prop_btnIcon: UiIcons.Src.ArrowUp.Definition,
            } as any);
            document.body.appendChild(button.getElement());
        });

        try {
            const runtimePromise = (button as any)._BUTTON_ICON_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            const ownerWorkflow = button!.getComponentWorkflow();
            const childWorkflows = Get_ComponentWorkflowChildren(ownerWorkflow);
            expect(childWorkflows).toHaveLength(1);
            expect(CoreEvent.getDispatcherFor(childWorkflows[0][1])).toBe(CoreEvent.getDispatcherFor(ownerWorkflow));
            expect(button!.getElement().querySelector("svg")).not.toBeNull();
        } finally {
            button?.dispose();
            app.dispose();
        }
    });

    it("uses the lightweight renderer for an accessible lazy icon beside button text", async () => {
        const icon = {...UiIcons.Src.ArrowUp.Definition, ariaLabel: "Arrow Up"};
        const button = new ComponentButton.Component({
            prop_btnTitle: "Save",
            prop_btnIcon: icon,
        } as any);

        try {
            document.body.appendChild(button.getElement());
            const runtimePromise = (button as any)._BUTTON_INLINE_ICON_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            const wrapper = button.getElement().querySelector('[aria-hidden="true"]');
            const svg = button.getElement().querySelector("svg");
            expect((button as any)._BUTTON_ICON_RUNTIME_PROMISE).toBeNull();
            expect((button as any)._BUTTON_INLINE_ICON_RUNTIME).not.toBeNull();
            expect(wrapper).not.toBeNull();
            expect(svg?.getAttribute("aria-label")).toBe("Arrow Up");
        } finally {
            button.dispose();
        }
    });
});
