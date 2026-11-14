import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputCheckBox from "@/ui_components/lists/componentInputCheckBox/runtime";

describe("ComponentInputCheckBox lazy icon runtime", () => {
    it("loads and mounts the tick icon only when selected", async () => {
        const component = new ComponentInputCheckBox.Component({prop_value: false} as any);

        try {
            document.body.appendChild(component.getElement());
            expect(component.getElement().querySelector("component-icon")).toBeNull();

            component.set("prop_value", true);
            for (let attempt = 0; attempt < 200 && !component.getElement().querySelector("component-icon"); attempt++) {
                await new Promise((resolve) => setTimeout(resolve, 5));
            }
            expect(component.getElement().querySelector("component-icon")).not.toBeNull();
            const checkIcon = component.getElement().querySelector("component-icon svg");
            expect(checkIcon).not.toBeNull();
            expect(checkIcon?.querySelector("path")).not.toBeNull();

            component.set("prop_value", false);
            for (let attempt = 0; attempt < 200 && component.getElement().querySelector("component-icon"); attempt++) {
                await new Promise((resolve) => setTimeout(resolve, 5));
            }
            expect(component.getElement().querySelector("component-icon")).toBeNull();

            component.set("prop_value", true);
            expect(component.getElement().querySelector("component-icon")).not.toBeNull();
        } finally {
            component.dispose();
        }
    });
});
