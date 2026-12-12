import {describe, expect, it, vi} from "vitest";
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
            await vi.waitFor(() => expect((component as any)._LABEL_COMPONENT).not.toBeNull());

            expect((component as any)._LABEL_RUNTIME).not.toBeNull();
            expect((component as any)._LABEL_COMPONENT).not.toBeNull();
        } finally {
            component.dispose();
        }
    });
});
