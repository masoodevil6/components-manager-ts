import {describe, expect, it} from "vitest";
import "./setup";
import {ComponentInputAgreementCheckBox} from "../../src/framework/module_ui/module_components/lists/componentInputAgreementCheckBox/ComponentInputAgreementCheckBox";

describe("ComponentInputAgreementCheckBox lazy ordering runtime", () => {
    it("skips loading ordering support for an empty list and loads it when rows arrive", async () => {
        const component = new ComponentInputAgreementCheckBox({
            prop_checkBoxList: [],
            prop_value: [],
            prop_checkBoxOrderStatus: true,
        } as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._DRAGGABLE_RUNTIME).toBeNull();
            expect((component as any)._DRAGGABLE_RUNTIME_PROMISE).toBeNull();

            component.set("prop_checkBoxList", [{id: "one", title: "One"}]);
            const runtimePromise = (component as any)._DRAGGABLE_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._DRAGGABLE_RUNTIME).not.toBeNull();
            expect(component.getElement().textContent).toContain("One");
        } finally {
            component.dispose();
        }
    });

    it("does not request drag ordering until ordering is enabled", async () => {
        const component = new ComponentInputAgreementCheckBox({
            prop_checkBoxList: [{id: "one", title: "One"}],
            prop_value: [],
            prop_checkBoxOrderStatus: false,
        } as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._DRAGGABLE_RUNTIME).toBeNull();
            expect((component as any)._DRAGGABLE_RUNTIME_PROMISE).toBeNull();

            (component as any).ensureDraggableRuntime();
            const runtimePromise = (component as any)._DRAGGABLE_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._DRAGGABLE_RUNTIME).not.toBeNull();
            expect((component as any)._DRAGGABLE_RUNTIME.DraggableOrdersY.ComponentDraggableOrdersY).toBeTypeOf("function");
        } finally {
            component.dispose();
        }
    });
});
