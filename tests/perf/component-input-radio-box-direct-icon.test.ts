import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputRadioBox from "@/ui_components/lists/componentInputRadioBox/runtime";

const mounted: ComponentInputRadioBox.Component[] = [];

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
});

describe("ComponentInputRadioBox direct icon", () => {
    it("renders the selected radio SVG without loading ComponentIcon", () => {
        const component = new ComponentInputRadioBox.Component({
            prop_options: [{id: "one", name: "One"}, {id: "two", name: "Two"}],
            prop_itemSelected: null,
            prop_labelShow: false,
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect(component.getElement().querySelector("component-icon")).toBeNull();
        expect(component.getElement().querySelectorAll("svg")).toHaveLength(0);

        component.set("prop_itemSelected", "one");
        expect(component.getElement().querySelector("svg")).not.toBeNull();
        expect(component.getElement().querySelector("component-icon")).toBeNull();

        component.set("prop_itemSelected", "two");
        expect(component.getElement().querySelectorAll("svg")).toHaveLength(1);

        (component.getElement().querySelector("b") as HTMLElement).click();
        expect(component.get("prop_itemSelected")).toBe("one");
    });
});
