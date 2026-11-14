import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputJson from "@/ui_components/lists/componentInputJson/runtime";

describe("ComponentInputJson lazy label runtime", () => {
    it("loads the label implementation only when its content is visible", async () => {
        const component = new ComponentInputJson.Component({
            prop_labelShow: false,
            prop_labelTitle: "JSON document",
        } as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._LABEL_RUNTIME).toBeNull();
            expect((component as any)._LABEL_RUNTIME_PROMISE).toBeNull();

            component.set("prop_labelShow", true);
            await new Promise<void>((resolve) => setTimeout(resolve, 0));
            const runtimePromise = (component as any)._LABEL_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._LABEL_RUNTIME).not.toBeNull();
            expect((component as any)._LABEL_COMPONENT).not.toBeNull();
        } finally {
            component.dispose();
        }
    });
});
