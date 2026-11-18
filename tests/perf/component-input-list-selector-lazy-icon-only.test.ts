// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import {Framework as LazyIcons} from "../../src/consumer/icons/framework";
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

describe("InputListSelector with the icons-only lazy API", () => {
    it("mounts without its icon, then loads and renders it on demand", async () => {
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
        const icon = await LazyIcons.Icons.InputSelectColumn.load();
        component.set("prop_icon", icon);

        await waitForIcon(component);
        expect(component.getElement().querySelector("component-icon svg")?.getAttribute("viewBox")).toBe("0 0 24 24");
        expect(component.getElement().textContent).toContain("Name");
    });
});
