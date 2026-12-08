import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import {Keys} from "../../../../module_categories/languages";
import type {JsonValue} from "../../componentJsonTree/Types";
import {CustomFormMode} from "../Props";
import type {CustomFormStepContext} from "../Stepper";

function stepContent(context: CustomFormStepContext, content: HTMLElement, final = false): HTMLElement {
    const body = document.createElement("section");
    body.className = "d-flex flex-column gap-2";
    const actions = document.createElement("div");
    actions.className = "d-flex gap-2";
    if (final) {
        const previous = document.createElement("button");
        previous.type = "button";
        previous.className = "btn btn-outline-secondary";
        previous.dataset.exampleStepAction = "previous";
        previous.textContent = "قبلی";
        previous.addEventListener("click", () => context.previous(), {signal: context.signal});
        actions.append(previous);
    }
    const next = document.createElement("button");
    next.type = "button";
    next.className = "btn btn-primary";
    next.dataset.exampleStepAction = "next";
    next.textContent = final ? "تأیید نهایی" : "بعدی";
    next.addEventListener("click", async () => {
        if (context.busy) return;
        next.disabled = true;
        const accepted = await context.next();
        if (!context.signal.aborted) next.disabled = final && accepted;
    }, {signal: context.signal});
    actions.append(next);
    // Editing after completion allows the consumer to confirm the new draft again.
    body.addEventListener("input", () => {next.disabled = context.busy;}, {signal: context.signal});
    body.addEventListener("change", () => {next.disabled = context.busy;}, {signal: context.signal});
    body.append(content, actions);
    return body;
}

export const StepperMode: ComponentExample = {
    id: "custom_form_stepper_mode",
    name: Keys.category.components.fetch.form.customForm.stepper.exampleName,
    description: Keys.category.components.fetch.form.customForm.stepper.exampleDescription,
    render(): HTMLElement {
        const submitted = new CoreObservable.App<JsonValue | undefined>(undefined);
        const committed = new CoreObservable.App<JsonValue | undefined>(undefined);
        const form = UiCategory.UI.Fetch.CustomForm({
            prop_customFormMode: CustomFormMode.RUN,
            prop_customFormStepper: {
                name: "verifiedAccount",
                initialDraft: {email: "", confirmed: false},
                steps: [{
                    id: "email", title: "۱. ورود ایمیل",
                    description: "تا تأیید آخرین مرحله، داده‌ای برای ارسال ثبت نمی‌شود.",
                    render(context) {
                        const label = document.createElement("label");
                        label.textContent = "ایمیل";
                        const input = document.createElement("input");
                        input.type = "email";
                        input.name = "draftEmail"; // Outside the native form: never submitted.
                        input.className = "form-control";
                        input.value = String(context.draft.email ?? "");
                        input.addEventListener("input", () => context.updateDraft({email: input.value.trim(), confirmed: false}), {signal: context.signal});
                        label.append(input);
                        return stepContent(context, label);
                    },
                    async validate({draft, signal}) {
                        // Replace with fetch(url, {signal}) for server-side checks.
                        await Promise.resolve();
                        if (signal.aborted) return;
                        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(draft.email))) return "ایمیل معتبر وارد کنید.";
                    },
                }, {
                    id: "confirm", title: "۲. تأیید اطلاعات",
                    render(context) {
                        const label = document.createElement("label");
                        label.textContent = `ایمیل ${context.draft.email} را تأیید می‌کنم `;
                        const input = document.createElement("input");
                        input.type = "checkbox";
                        input.checked = context.draft.confirmed === true;
                        input.addEventListener("change", () => context.updateDraft({confirmed: input.checked}), {signal: context.signal});
                        label.append(input);
                        return stepContent(context, label, true);
                    },
                    validate: ({draft}) => draft.confirmed === true ? undefined : "ابتدا اطلاعات را تأیید کنید.",
                }],
                finalize: ({draft}) => ({email: draft.email, verified: true}),
            },
            prop_customFormFormOptions: {prop_runFetch: false, prop_btnSubmit: {prop_title: "نمایش دادهٔ ارسالی"}},
        }, {
            VALUE_CHANGE: (_event, args) => committed.set(args.VALUE as JsonValue),
            SUBMIT: (_event, args) => submitted.set(Object.fromEntries(new FormData(args.FORM!).entries()) as JsonValue),
        });
        const finalValue = UiCategory.UI.Tools.DataType.JsonTree({prop_data: committed, prop_emptyText: "هنوز نتیجه‌ای تأیید نشده است."});
        const payload = UiCategory.UI.Tools.DataType.JsonTree({prop_data: submitted, prop_emptyText: "پس از تکمیل مراحل، فرم را ارسال کنید."});
        return CoreReactive.App.section({className: ["d-flex", "flex-column", "gap-2"], children: [
            form.getReactiveElement(),
            CoreReactive.App.div({children: ["آخرین نتیجهٔ تأییدشده:", finalValue.getReactiveElement()]}),
            CoreReactive.App.div({children: ["دادهٔ ارسالی فرم:", payload.getReactiveElement()]}),
        ]}).getElement() as HTMLElement;
    },
};
