// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import {Consumer} from "../../src/consumer";
import {ComponentCustomForm} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm";
import {CustomFormMode} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";

const cleanup: Array<() => void> = [];
afterEach(() => cleanup.splice(0).reverse().forEach((dispose) => dispose()));

async function mount() {
    const app = Consumer.create({id: "test.custom-form-render-window"});
    const submit = vi.fn();
    let form!: ComponentCustomForm;
    app.events.run(() => {
        form = new ComponentCustomForm({prop_customFormMode: CustomFormMode.EDIT}, {SUBMIT: submit});
        document.body.append(form.getElement());
    });
    cleanup.push(() => {form.dispose(); form.getElement().remove(); app.dispose();});
    await (form as any)._LAYOUT_CREATOR_RUNTIME_PROMISE;
    return {app, form, submit};
}

describe("CustomForm render window", () => {
    it("opens one window from the bottom button without submitting and cleans it up on disposal", async () => {
        const {app, form, submit} = await mount();
        let button!: HTMLButtonElement;
        await vi.waitFor(() => {
            button = form.getElement().querySelector<HTMLButtonElement>("[data-custom-form-sidebar-bottom] button")!;
            expect(button?.textContent).toContain("render");
        });
        expect(button.type).toBe("button");
        app.events.run(() => {button.click(); button.click();});
        await vi.waitFor(() => expect(document.querySelectorAll("[data-custom-form-render-window]")).toHaveLength(1));
        const dialog = document.querySelector("[data-custom-form-render-window]");
        await vi.waitFor(() => expect(dialog?.textContent).toContain("render"));
        app.events.run(() => button.click());
        expect(document.querySelectorAll("[data-custom-form-render-window]")).toHaveLength(1);
        expect(submit).not.toHaveBeenCalled();
        form.dispose();
        expect(dialog?.isConnected).toBe(false);
    });

    it("removes the edit toolbar and its window when switching to RUN", async () => {
        const {app, form} = await mount();
        await vi.waitFor(() => expect(form.getElement().querySelector("[data-custom-form-sidebar-bottom] button")).not.toBeNull());
        app.events.run(() => form.getElement().querySelector<HTMLButtonElement>("[data-custom-form-sidebar-bottom] button")!.click());
        await vi.waitFor(() => expect(document.querySelector("[data-custom-form-render-window]")).not.toBeNull());
        app.events.run(() => form.set("prop_customFormMode", CustomFormMode.RUN));
        await vi.waitFor(() => expect(form.getElement().querySelector('[data-mode="RUN"]')).not.toBeNull());
        expect(form.getElement().querySelector("[data-custom-form-sidebar-bottom]")).toBeNull();
        expect(document.querySelector("[data-custom-form-render-window]")).toBeNull();
    });
});
