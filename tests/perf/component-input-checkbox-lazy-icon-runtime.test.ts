import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputCheckBox from "@/ui_components/lists/componentInputCheckBox/runtime";

describe("ComponentInputCheckBox tick icon", () => {
    it("mounts the tick icon synchronously only when selected", async () => {
        const component = new ComponentInputCheckBox.Component({prop_value: false} as any);

        try {
            document.body.appendChild(component.getElement());
            expect(component.getElement().querySelector("svg")).toBeNull();

            component.set("prop_value", true);
            for (let attempt = 0; attempt < 20 && !component.getElement().querySelector("svg"); attempt++) {
                await new Promise((resolve) => setTimeout(resolve, 5));
            }
            const checkIcon = component.getElement().querySelector("svg");
            expect(checkIcon).not.toBeNull();
            expect(checkIcon?.querySelector("path")).not.toBeNull();

            component.set("prop_value", false);
            for (let attempt = 0; attempt < 20 && component.getElement().querySelector("svg"); attempt++) {
                await new Promise((resolve) => setTimeout(resolve, 5));
            }
            expect(component.getElement().querySelector("svg")).toBeNull();

            component.set("prop_value", true);
            expect(component.getElement().querySelector("svg")).not.toBeNull();
        } finally {
            component.dispose();
        }
    });
});
