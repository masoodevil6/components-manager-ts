// @vitest-environment jsdom
import {expect, it} from "vitest";
import {Consumer} from "../../src/consumer";
import {ComponentCustomForm} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm";
import {CustomFormFieldType, CustomFormMode} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";

it("updates dependent inputs during ACL acceptance without replacing the ACL or form", async () => {
    const app = Consumer.create({id: "test.custom-form-input-update"});
    let form!: ComponentCustomForm;
    let changes = 0;
    app.events.run(() => {
        form = new ComponentCustomForm({
            prop_customFormMode: CustomFormMode.RUN,
            prop_customFormValues: {parent: [], parent_url: "/", url: "/child", title: "Keep title"},
            prop_customFormGroups: [{id: "pattern", title: "Pattern", fields: [
                {id: "parent", name: "parent", label: "Parent", type: CustomFormFieldType.ACL,
                    props: {prop_type: "static", prop_list: [{id: "1", name: "Products"}]}},
                {id: "parent-url", name: "parent_url", label: "Parent path", type: CustomFormFieldType.INPUT,
                    props: {prop_isDisable: true}},
                {id: "url", name: "url", label: "URL", type: CustomFormFieldType.INPUT, required: true},
                {id: "title", name: "title", label: "Title", type: CustomFormFieldType.INPUT},
            ]}],
        } as any, {VALUE_CHANGE: (_event: Event, args: any) => {
            changes++;
            if (args.NAME === "parent") {
                form.fn_setInputValue("parent_url", "products");
                form.fn_setInputValue("url", "products/child");
            }
        }} as any);
        document.body.append(form.getElement());
    });
    try {
        await (form as any)._VIEW_READY;
        const root = form.getElement();
        const acl = (form as any)._DYNAMIC_CHILDREN.find((child: any) => child?._COMPONENT_DEFINITION?.id === "component_input_acl");
        const aclElement = acl.getElement();
        const nativeForm = root.querySelector("form")!;
        const url = root.querySelector('input[name="url"]') as HTMLInputElement;
        const parentUrl = root.querySelector('input[name="parent_url"]') as HTMLInputElement;
        const title = root.querySelector('input[name="title"]') as HTMLInputElement;
        title.value = "Edited title";
        title.dispatchEvent(new Event("input", {bubbles: true}));
        app.events.run(() => {
            acl._STAGED.set([{id: "1", name: "Products"}]);
            acl.accept(new Event("click"));
        });
        expect(root.querySelector("form")).toBe(nativeForm);
        expect(root.querySelector("component-input-acl")).toBe(aclElement);
        expect(acl._DISPOSED).toBe(false);
        expect(root.querySelector('input[name="url"]')).toBe(url);
        expect(url.value).toBe("products/child");
        expect(parentUrl.value).toBe("products");
        expect(title.value).toBe("Edited title");
        expect(new FormData(nativeForm).get("url")).toBe("products/child");
        expect(changes).toBeLessThanOrEqual(2);
        expect(() => form.fn_setInputValue("parent", "invalid")).toThrow(/INPUT field/);
        form.set("prop_customFormValues", {url: "/reset"});
        await (form as any)._VIEW_READY;
        expect((root.querySelector('input[name="url"]') as HTMLInputElement).value).toBe("/reset");
    } finally {
        form.dispose();
        app.dispose();
        document.body.replaceChildren();
    }
});
