// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputSelectOption from "@/ui_components/lists/componentInputSelectOption/runtime";

const mounted: ComponentInputSelectOption.Component[] = [];

async function waitUntil(predicate: () => boolean): Promise<void> {
    for (let attempt = 0; attempt < 200; attempt++) {
        if (predicate()) return;
        await new Promise((resolve) => setTimeout(resolve, 5));
    }
    expect(predicate()).toBe(true);
}

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.innerHTML = "";
});

describe("ComponentInputSelectOption lazy label runtime", () => {
    it("does not request a label without a visible title, then renders it after configuration", async () => {
        const component = new ComponentInputSelectOption.Component({
            prop_name: "account",
            prop_itemSelected: null,
            prop_options: [],
            prop_labelShow: true,
            prop_labelTitle: null,
        } as any) as any;
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect(component._LABEL_RUNTIME).toBeNull();
        expect(component._LABEL_RUNTIME_PROMISE).toBeNull();
        expect(component.getElement().querySelector("component-label")).toBeNull();

        component.set("prop_labelTitle", "Account");
        await waitUntil(() => component._LABEL_RUNTIME !== null);
        expect(component.getElement().querySelector("component-label")).not.toBeNull();
        expect(component.getElement().textContent).toContain("Account");
    });

    it("does not request the label runtime when labels are hidden", () => {
        const component = new ComponentInputSelectOption.Component({
            prop_name: "account",
            prop_itemSelected: null,
            prop_options: [],
            prop_labelShow: false,
            prop_labelTitle: "Hidden label",
        } as any) as any;
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect(component._LABEL_RUNTIME).toBeNull();
        expect(component._LABEL_RUNTIME_PROMISE).toBeNull();
        expect(component.getElement().querySelector("component-label")).toBeNull();
    });
});
