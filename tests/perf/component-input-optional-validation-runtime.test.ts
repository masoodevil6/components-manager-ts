// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as UtilValidators from "@/util_validators";
import * as ComponentInputEmail from "@/ui_components/lists/componentInputEmail";
import * as ComponentInputFile from "@/ui_components/lists/componentInputFile";
import * as ComponentInputAcl from "@/ui_components/lists/componentInputAcl";
import * as ComponentInputDescription from "@/ui_components/lists/componentInputDescription";
import * as ComponentInputPassword from "@/ui_components/lists/componentInputPassword";

type TestComponent = {
    getElement: () => HTMLElement;
    set: (name: string, value: unknown) => void;
    dispose: () => void;
    _VALIDATE_RUNTIME: unknown;
    _VALIDATE_RUNTIME_PROMISE: Promise<unknown> | null;
    _VALIDATOR: unknown;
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

const inputFactories = [
    ["password", () => new ComponentInputPassword.Component({prop_hasRules: true, prop_listRules: []} as any)],
    ["email", () => new ComponentInputEmail.Component({prop_hasRules: true, prop_listRules: []} as any)],
    ["file", () => new ComponentInputFile.Component({prop_hasRules: true, prop_listRules: []} as any)],
    ["ACL", () => new ComponentInputAcl.Component({prop_hasRules: true, prop_listRules: [], prop_value: []} as any)],
    ["description", () => new ComponentInputDescription.Component({prop_hasRules: true, prop_listRules: []} as any)],
] as const;

describe.each(inputFactories)("ComponentInput%s optional validation", (_name, createComponent) => {
    it("loads the validator only after a rule becomes active", async () => {
        const component = createComponent() as any as TestComponent;
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect(component._VALIDATE_RUNTIME).toBeNull();
        expect(component._VALIDATE_RUNTIME_PROMISE).toBeNull();
        expect(component._VALIDATOR).toBeNull();

        component.set("prop_listRules", [new UtilValidators.validates.NotEmpty()]);
        await waitUntil(() => component._VALIDATOR !== null);

        expect(component._VALIDATE_RUNTIME).not.toBeNull();
        expect(component._VALIDATOR).not.toBeNull();
    });
});
