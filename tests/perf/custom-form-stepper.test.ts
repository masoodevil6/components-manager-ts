// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import {Consumer} from "../../src/consumer";
import {ComponentCustomForm} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm";
import {CustomFormMode, type CustomFormGroup} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";
import {CustomFormStepperController} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Stepper";
import type {CustomFormStepperOptions, CustomFormStepContext, CustomFormStepCheck} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/Stepper";
import {StepperMode} from "../../src/framework/module_ui/module_components/lists/componentCustomForm/examples/StepperMode";
import {ComponentStepper} from "../../src/framework/module_ui/module_components/lists/componentStepper/ComponentStepper";

const cleanups: Array<() => void> = [];
afterEach(() => {cleanups.splice(0).reverse().forEach((cleanup) => cleanup()); document.body.replaceChildren(); vi.restoreAllMocks();});
const render = () => document.createElement("div");
const deferred = <T,>() => {
    let resolve!: (value: T) => void;
    const promise = new Promise<T>((done) => {resolve = done;});
    return {promise, resolve};
};

describe("CustomForm step transitions", () => {
    it("keeps drafts isolated, validates each step and commits only the final result", async () => {
        const commit = vi.fn();
        const initial = {profile: {email: ""}};
        const controller = new CustomFormStepperController({name: "account", initialDraft: initial,
            steps: [{id: "email", title: "Email", render, validate: ({draft}) => (draft.profile as any).email ? undefined : "Email required"},
                {id: "confirm", title: "Confirm", render}], finalize: ({draft}) => ({account: draft.profile})}, vi.fn(), commit);
        (controller.getState().draft.profile as any).email = "should not mutate";
        expect(await controller.next()).toBe(false);
        expect(controller.getState().error).toBe("Email required");
        controller.updateDraft({profile: {email: "test@example.com"}});
        expect(initial.profile.email).toBe("");
        expect(await controller.next()).toBe(true);
        expect(commit).not.toHaveBeenCalled();
        expect(await controller.next()).toBe(true);
        expect(commit).toHaveBeenCalledExactlyOnceWith({account: {email: "test@example.com"}});
        expect(await controller.next()).toBe(false);
        controller.previous();
        controller.updateDraft({profile: {email: ""}});
        expect(controller.getState().completed).toBe(false);
        expect(await controller.next()).toBe(false);
    });

    it.each(["edit", "previous", "reset", "dispose"])("ignores a late validation after %s and rejects duplicate next", async (action) => {
        const pending = deferred<void>();
        const validate = vi.fn((_check: CustomFormStepCheck) => pending.promise);
        const commit = vi.fn();
        const controller = new CustomFormStepperController({name: "value", steps: [
            {id: "first", title: "First", render}, {id: "second", title: "Second", render, validate},
        ]}, vi.fn(), commit);
        await controller.next();
        const operation = controller.next();
        expect(await controller.next()).toBe(false);
        expect(validate).toHaveBeenCalledTimes(1);
        const signal = validate.mock.calls[0][0].signal;
        if (action === "edit") controller.updateDraft({changed: true});
        else if (action === "previous") controller.previous();
        else if (action === "reset") controller.reset();
        else controller.dispose();
        expect(signal.aborted).toBe(true);
        pending.resolve();
        expect(await operation).toBe(false);
        expect(commit).not.toHaveBeenCalled();
    });

    it("ignores late finalization and exposes thrown validation errors", async () => {
        const pending = deferred<string>();
        const commit = vi.fn();
        const controller = new CustomFormStepperController({name: "value", steps: [{id: "one", title: "One", render}],
            finalize: () => pending.promise}, vi.fn(), commit);
        const operation = controller.next();
        await Promise.resolve();
        controller.reset();
        pending.resolve("stale");
        expect(await operation).toBe(false);
        expect(commit).not.toHaveBeenCalled();
        const failing = new CustomFormStepperController({name: "value", steps: [{id: "one", title: "One", render,
            validate: () => {throw new Error("Server rejected");}}]}, vi.fn(), commit);
        expect(await failing.next()).toBe(false);
        expect(failing.getState().error).toBe("Server rejected");
    });
});

function createForm(options: CustomFormStepperOptions, mode = CustomFormMode.RUN, formOptions = {}, groups: CustomFormGroup[] = []) {
    const app = Consumer.create({id: "test.custom-form-stepper"});
    const submissions = vi.fn();
    const changes = vi.fn();
    let form!: ComponentCustomForm;
    app.events.run(() => {
        form = new ComponentCustomForm({prop_customFormMode: mode, prop_customFormStepper: options, prop_customFormGroups: groups,
            prop_customFormFormOptions: {prop_runFetch: false, ...formOptions}}, {SUBMIT: submissions, VALUE_CHANGE: changes});
        document.body.append(form.getElement());
    });
    cleanups.push(() => {form.dispose(); app.dispose();});
    return {form, root: form.getElement(), submissions, changes};
}

describe("CustomForm stepper integration", () => {
    it("hosts the stepper in its declared group while keeping draft inputs out of submission", async () => {
        let context!: CustomFormStepContext;
        const {root, form} = createForm({name: "template", groupId: "template-group", steps: [{id: "one", render(ctx) {
            context = ctx;
            const input = document.createElement("input");
            input.name = "draft-only";
            input.value = "unfinished";
            return input;
        }}]}, CustomFormMode.RUN, {}, [{id: "template-group", title: "Template", fields: []},
            {id: "details", title: "Details", showHeader: false, fields: []}]);
        await vi.waitFor(() => expect(root.querySelector('[data-custom-form-group-body="template-group"] [data-custom-form-stepper]')).not.toBeNull());
        expect(root.querySelector('[name="draft-only"]')!.closest("form")).toBeNull();
        const details = root.querySelector('[data-custom-form-group-body="details"]')!;
        expect(details.closest("component-collapseline")).toBeNull();
        expect(details.closest("form")).not.toBeNull();
        expect(root.querySelector('[data-custom-form-stepper] button')).toBeNull();
        await context.next();
        await vi.waitFor(() => expect(form.call_getStepperState()!.completed).toBe(true));
        const data = new FormData(root.querySelector("form")!);
        expect(data.has("draft-only")).toBe(false);
        expect(data.get("template")).toBe("{}");
    });

    it("renders standalone step messages as warnings before the step body", () => {
        const stepper = new ComponentStepper({prop_stepperSteps: [{name: "one", title: "One", message: "Review the details", body: "Details"}]});
        cleanups.push(() => stepper.dispose());
        const content = stepper.getElement().querySelector('[data-part-name="part-stepper-content"]')!;
        expect(content.children[1]?.querySelector("component-messages [role=alert]")?.textContent).toContain("Review the details");
        expect(content.firstElementChild?.getAttribute("data-part-name")).toBe("part-stepper-header");
        expect((stepper as any)._MESSAGES.get(0).get("prop_type")).toBe("warning");
        expect(content.querySelector('[data-part-name="part-stepper-body"]')?.textContent).toBe("Details");
    });

    it("runs the published component example through its visible controls", async () => {
        const app = Consumer.create({id: "test.custom-form-stepper-example"});
        app.events.run(() => document.body.append(StepperMode.render() as HTMLElement));
        cleanups.push(() => app.dispose());
        await vi.waitFor(() => expect(document.querySelector('[data-example-step-action="next"]')).not.toBeNull());
        const next = () => document.querySelector<HTMLButtonElement>('[data-example-step-action="next"]')!;
        next().click();
        await vi.waitFor(() => expect(document.body.textContent).toContain("ایمیل معتبر"));
        const email = document.querySelector<HTMLInputElement>('[name="draftEmail"]')!;
        email.value = "demo@example.com";
        email.dispatchEvent(new Event("input", {bubbles: true}));
        next().click();
        await vi.waitFor(() => expect(document.querySelector('[data-custom-form-step-body] input[type="checkbox"]')).not.toBeNull());
        expect(document.querySelector('[data-custom-form-step-action]')).toBeNull();
        document.querySelector<HTMLButtonElement>('[data-example-step-action="previous"]')!.click();
        await vi.waitFor(() => expect(document.querySelector<HTMLInputElement>('[name="draftEmail"]')?.value).toBe("demo@example.com"));
        next().click();
        await vi.waitFor(() => expect(document.querySelector('[data-custom-form-step-body] input[type="checkbox"]')).not.toBeNull());
        document.querySelector<HTMLInputElement>('[data-custom-form-step-body] input[type="checkbox"]')!.click();
        next().click();
        await vi.waitFor(() => expect(document.querySelector<HTMLInputElement>('[name="verifiedAccount"]')!.disabled).toBe(false));
        expect(new FormData(document.querySelector("form")!).get("verifiedAccount")).toBe('{"email":"demo@example.com","verified":true}');
    });
    it("renders outside the native form, blocks incomplete submission, then submits only the final value", async () => {
        let context!: CustomFormStepContext;
        const cleanup = vi.fn();
        const {form, root, submissions, changes} = createForm({name: "account", initialDraft: {email: "a@example.com"}, steps: [
            {id: "email", title: "Email", render(ctx) {
                context = ctx;
                ctx.onCleanup(cleanup);
                const input = document.createElement("input");
                input.name = "draftEmail";
                input.value = String(ctx.draft.email);
                return input;
            }},
            {id: "confirm", title: "Confirm", render},
        ], finalize: ({draft}) => ({email: draft.email, verified: true})});
        await vi.waitFor(() => expect(root.querySelector("[data-custom-form-stepper]")).not.toBeNull());
        const nativeForm = root.querySelector("form")!;
        const stepperElement = (form as any)._STEPPER_VIEW.stepper.getElement();
        expect(stepperElement.closest("component-customform")).toBe(root);
        expect(stepperElement.closest("component-form")).toBe(nativeForm.closest("component-form"));
        expect(stepperElement.closest('[data-part-name="part-form-body"]')).toBe(nativeForm.parentElement);
        expect(stepperElement.closest("form")).toBeNull();
        const activeBody = () => root.querySelector('[data-step-name="' + form.call_getStepperState()!.stepId + '"] [data-part-name="part-stepper-body"]')!;
        const inputElement = root.querySelector<HTMLInputElement>('[name="draftEmail"]')!;
        expect(activeBody().contains(inputElement)).toBe(true);
        expect(activeBody().querySelector("button")).toBeNull();
        context.setError("Try again");
        expect(activeBody().contains(inputElement)).toBe(true);
        const stepContent = root.querySelector('[data-step-name="email"] [data-part-name="part-stepper-content"]')!;
        const message = stepContent.querySelector('[data-part-name="part-stepper-message"]')!;
        expect(stepContent.children[1]).toBe(message);
        expect(message.previousElementSibling?.getAttribute("data-part-name")).toBe("part-stepper-header");
        expect(message.querySelector("component-messages [role=alert]")?.textContent).toContain("Try again");
        expect((form as any)._STEPPER_VIEW.stepper._MESSAGES.get(0).get("prop_type")).toBe("error");
        context.setError("Updated error");
        expect(root.querySelector('[data-part-name="part-stepper-message"] [role=alert]')?.textContent).toContain("Updated error");
        context.clearError();
        expect(root.querySelector('[data-part-name="part-stepper-message"]')).toBeNull();
        inputElement.focus();
        const bodyElement = activeBody();
        context.updateDraft({email: "a@example.com", edited: true});
        expect(root.querySelector('[name="draftEmail"]')).toBe(inputElement);
        expect(activeBody()).toBe(bodyElement);
        expect(document.activeElement).toBe(inputElement);
        const submit = () => nativeForm.dispatchEvent(new Event("submit", {bubbles: true, cancelable: true}));
        expect(root.querySelector<HTMLInputElement>('[name="draftEmail"]')!.form).toBeNull();
        expect(Object.fromEntries(new FormData(nativeForm))).toEqual({});
        submit();
        expect(submissions).not.toHaveBeenCalled();
        expect(changes).not.toHaveBeenCalled();
        const oldContext = context;
        await context.next();
        expect((form as any)._STEPPER_VIEW.stepper.getElement()).toBe(stepperElement);
        expect(root.contains(stepperElement)).toBe(true);
        expect(activeBody().querySelector('[data-custom-form-step-body]')).not.toBeNull();
        expect(root.querySelector('[data-step-name="email"] [data-part-name="part-stepper-body"]')).toBeNull();
        expect(cleanup).toHaveBeenCalledOnce();
        expect(oldContext.signal.aborted).toBe(true);
        oldContext.updateDraft({email: "stale@example.com"});
        expect(form.call_getStepperState()!.draft.email).toBe("a@example.com");
        await (form as any)._STEPPER_VIEW.controller.next();
        expect(changes).toHaveBeenCalledOnce();
        expect(form.call_getStepperState()!.completed).toBe(true);
        expect(Object.fromEntries(new FormData(nativeForm))).toEqual({account: '{"email":"a@example.com","verified":true}'});
        const draftValidator = document.createElement("script");
        draftValidator.type = "application/json";
        draftValidator.className = "component-validate";
        draftValidator.textContent = JSON.stringify({title: "Draft only", validates: ["Not a submission validator"]});
        activeBody().append(draftValidator);
        submit();
        expect(submissions).toHaveBeenCalledOnce();
        form.call_resetStepper();
        expect(Object.fromEntries(new FormData(nativeForm))).toEqual({});
        submit();
        expect(submissions).toHaveBeenCalledOnce();
        form.dispose();
        expect(context.signal.aborted).toBe(true);
    });

    it("blocks a controller request until completion and invalidates the result when edited again", async () => {
        let context!: CustomFormStepContext;
        const controller = vi.fn(async () => ({status: true, messages: []}));
        const {root, form} = createForm({name: "result", steps: [{id: "one", title: "One", render(ctx) {context = ctx; return render();}}]}, CustomFormMode.RUN, {prop_controller: controller});
        await vi.waitFor(() => expect(form.call_getStepperState()).not.toBeNull());
        const submit = () => root.querySelector("form")!.dispatchEvent(new Event("submit", {cancelable: true}));
        submit();
        expect(controller).not.toHaveBeenCalled();
        await context.next();
        submit();
        expect(controller).toHaveBeenCalledOnce();
        context.updateDraft({changed: true});
        submit();
        expect(controller).toHaveBeenCalledOnce();
        expect(root.querySelector<HTMLInputElement>('[name="result"]')!.disabled).toBe(true);
    });

    it("excludes runtime callbacks from schema and ignores stepper configuration in EDIT", async () => {
        const renderStep = vi.fn(render);
        const {form, root} = createForm({name: "value", steps: [{id: "one", title: "One", render: renderStep}]}, CustomFormMode.EDIT);
        expect(form.call_getSchema()).toEqual({version: 1, groups: []});
        expect(form.call_getStepperState()).toBeNull();
        expect(root.querySelector("[data-custom-form-stepper]")).toBeNull();
        expect(renderStep).not.toHaveBeenCalled();
    });
});
