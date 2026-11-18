// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import {ComponentInputListSelector} from "../../src/framework/module_ui/module_components/lists/componentInputListSelector/ComponentInputListSelector";

const mounted: ComponentInputListSelector[] = [];

async function waitForIcon(component: ComponentInputListSelector): Promise<void> {
    for (let attempt = 0; attempt < 200; attempt++) {
        if (component.getElement().querySelector("component-icon svg")) return;
        await new Promise((resolve) => setTimeout(resolve, 5));
    }
    expect(component.getElement().querySelector("component-icon svg")).not.toBeNull();
}

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
});

describe("InputListSelector with a direct dynamic icon subpath", () => {
    it("mounts without an icon, then renders the selected icon after its dynamic import resolves", async () => {
        const component = new ComponentInputListSelector({
            prop_labelTitle: "Choose columns",
            prop_labelShow: true,
            prop_showListSelected: true,
            prop_icon: null,
            prop_columns: [{id: "name", title: "Name", selected: true}],
        });
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect(component.getElement().querySelector("component-icon svg")).toBeNull();
        const {Definition: icon} = await import("../../src/framework/module_ui/module_icons/src/inputSelectColumn/Definition");
        component.set("prop_icon", icon);

        await waitForIcon(component);
        expect(component.getElement().querySelector("component-icon svg")?.getAttribute("viewBox")).toBe("0 0 24 24");
        expect(component.getElement().textContent).toContain("Name");
    });
});
