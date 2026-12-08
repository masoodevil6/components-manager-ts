// @vitest-environment jsdom
import {expect, it} from "vitest";
import {Consumer} from "../../src/consumer";
import {ComponentCustomForm} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm";
import {CustomFormFieldType, CustomFormMode} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";

it("renders a native named file control inside CustomForm and reports valid files", async () => {
    const app = Consumer.create({id: "test.custom-form-file"});
    const changes: unknown[] = [];
    let form: ComponentCustomForm;
    app.events.run(() => {
        form = new ComponentCustomForm({
            prop_customFormMode: CustomFormMode.RUN,
            prop_customFormGroups: [{id: "image", title: "Site icon", fields: [{
                id: "siteIcon", name: "siteIcon", label: "Site icon", type: CustomFormFieldType.FILE,
                props: {prop_accept: "image/*", prop_maxCount: 1},
            }]}],
        }, {VALUE_CHANGE: (_event, args) => changes.push(args)} as any);
        document.body.appendChild(form.getElement());
    });
    try {
        await (form! as any)._FIELD_RUNTIME_PROMISE;
        const root = form!.getElement();
        expect(root.querySelector("form component-input-file input[type=file][name=siteIcon]")).not.toBeNull();
        const control = (form! as any)._DYNAMIC_CHILDREN.find((child: any) => child?._COMPONENT_DEFINITION?.id === "component_input_file");
        const file = new File(["image"], "icon.png", {type: "image/png"});
        app.events.run(() => control.executeMethod("CHANGE_FILES", new Event("change"), {FILES: [file], VALID_FILES: [file], INVALID_FILES: []}));
        expect(changes).toEqual([expect.objectContaining({NAME: "siteIcon", VALUE: [file]})]);
        const runtime = await (form! as any).loadLayoutCreatorRuntime();
        const template = (form! as any).createEditFieldTemplate({id: "file", name: "file", label: "Image", type: CustomFormFieldType.FILE}, "image", runtime);
        expect(runtime.CUSTOM_FORM_LAYOUT_ALLOWED_COMPONENTS).toContain(template.componentType);
        expect((form! as any).createFieldFromLayoutItem({component: template.componentType, properties: template.properties}, 0, runtime).type).toBe(CustomFormFieldType.FILE);
    } finally {
        form!.dispose();
        app.dispose();
        document.body.replaceChildren();
    }
});
