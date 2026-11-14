import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputAcl from "@/ui_components/lists/componentInputAcl";
import * as ComponentInput from "@/ui_components/lists/componentInput";
import * as ComponentInputDescription from "@/ui_components/lists/componentInputDescription";
import * as ComponentInputEmail from "@/ui_components/lists/componentInputEmail";
import * as ComponentInputFile from "@/ui_components/lists/componentInputFile";
import * as ComponentInputGroup from "@/ui_components/lists/componentInputGroup";
import * as ComponentInputPassword from "@/ui_components/lists/componentInputPassword";
import * as ComponentInputPhone from "@/ui_components/lists/componentInputPhone";
import * as ComponentInputPrice from "@/ui_components/lists/componentInputPrice";
import * as ComponentInputRadioBox from "@/ui_components/lists/componentInputRadioBox";
import * as ComponentInputSize from "@/ui_components/lists/componentInputSize";
import * as ComponentInputCheckBox from "@/ui_components/lists/componentInputCheckBox/runtime";

type TestComponent = {
    getElement: () => HTMLElement;
    set: (name: string, value: unknown) => void;
    dispose: () => void;
    _LABEL_RUNTIME: unknown;
};

const mounted: TestComponent[] = [];

async function waitUntil(predicate: () => boolean): Promise<void> {
    for (let attempt = 0; attempt < 200; attempt++) {
        if (predicate()) return;
        await new Promise((resolve) => setTimeout(resolve, 5));
    }
    expect(predicate()).toBe(true);
}

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
});

const factories = [
    ["ACL", () => new ComponentInputAcl.Component({prop_value: [], prop_labelShow: true, prop_labelTitle: null} as any)],
    ["basic input", () => new ComponentInput.Component({prop_labelShow: true, prop_labelTitle: null} as any)],
    ["checkbox", () => new ComponentInputCheckBox.Component({prop_labelShow: true, prop_labelTitle: null} as any)],
    ["description", () => new ComponentInputDescription.Component({prop_labelShow: true, prop_labelTitle: null} as any)],
    ["email", () => new ComponentInputEmail.Component({prop_labelShow: true, prop_labelTitle: null} as any)],
    ["file", () => new ComponentInputFile.Component({prop_labelShow: true, prop_labelTitle: null} as any)],
    ["group", () => new ComponentInputGroup.Component({prop_labelShow: true, prop_labelTitle: null} as any)],
    ["password", () => new ComponentInputPassword.Component({prop_labelShow: true, prop_labelTitle: null} as any)],
    ["phone", () => new ComponentInputPhone.Component({prop_labelShow: true, prop_labelTitle: null, prop_countryHas: false, prop_cityHas: false} as any)],
    ["price", () => new ComponentInputPrice.Component({prop_labelShow: true, prop_labelTitle: null} as any)],
    ["radio box", () => new ComponentInputRadioBox.Component({prop_options: [{id: "one", name: "One"}], prop_itemSelected: null, prop_labelShow: true, prop_labelTitle: null} as any)],
    ["size", () => new ComponentInputSize.Component({prop_labelShow: true, prop_labelTitle: null} as any)],
] as const;

describe.each(factories)("ComponentInput%s optional label", (_name, createComponent) => {
    it("loads label support only when a visible title is provided", async () => {
        const component = createComponent() as TestComponent;
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect(component._LABEL_RUNTIME).toBeNull();
        component.set("prop_labelTitle", "Access");
        await waitUntil(() => component._LABEL_RUNTIME !== null);
        expect(component.getElement().textContent).toContain("Access");
    });
});
