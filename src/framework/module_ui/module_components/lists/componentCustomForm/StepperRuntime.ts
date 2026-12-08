import {ComponentStepper} from "../componentStepper/ComponentStepper";
import * as CoreEvent from "@/core_event";
import {StepperStepStatus} from "../componentStepper/Props";
import {CustomFormStepperController} from "./Stepper";
import type {CustomFormStepperOptions, CustomFormStepContext, CustomFormStepValue} from "./Stepper";

/** Draft controls live outside the inner form; only the committed hidden value is submitted. */
export class CustomFormStepperView {
    readonly element = document.createElement("section");
    readonly value = document.createElement("input");
    readonly validation = document.createElement("script");
    readonly controller: CustomFormStepperController;
    private readonly stepper: ComponentStepper;
    private readonly body = document.createElement("section");
    private lifetime = new AbortController();
    private cleanups: Array<() => void> = [];
    private disposed = false;
    private renderFailed = false;
    private presentation = "";
    private readonly dispatcher = CoreEvent.getDispatcherFor();

    constructor(private readonly options: CustomFormStepperOptions, commit: (value: CustomFormStepValue) => void) {
        this.controller = new CustomFormStepperController(options, (mount) => this.refresh(mount), (value) => {
            this.value.value = JSON.stringify(value);
            commit(value);
        });
        this.value.type = "hidden";
        this.value.name = options.name;
        this.value.disabled = true;
        this.validation.type = "application/json";
        this.validation.className = "component-validate";
        this.element.dataset.customFormStepper = options.name;
        this.body.dataset.customFormStepBody = "";
        this.stepper = new ComponentStepper({prop_stepperClickable: false, prop_stepperShowBody: true});
        this.element.className = "d-flex flex-column gap-2";
        this.body.className = "d-flex flex-column gap-2";
        this.element.append(this.stepper.getElement());
        this.refresh(true);
    }

    private refresh(mount: boolean): void {
        if (this.disposed) return;
        const state = this.controller.getState();
        this.value.disabled = !state.completed;
        this.validation.textContent = JSON.stringify({title: this.options.name,
            validates: state.completed ? [] : [state.error || this.options.labels?.incomplete || "Complete all steps before submitting."]});
        this.element.setAttribute("aria-busy", String(state.busy));
        const presentation = JSON.stringify([state.index, state.completed, state.error]);
        if (presentation !== this.presentation) {
            this.presentation = presentation;
            const focused = this.body.contains(document.activeElement) ? document.activeElement as HTMLElement : null;
            if (this.stepper.get("prop_stepperCurrent") !== state.index + 1) {
                this.stepper.set("prop_stepperCurrent", state.index + 1);
            }
            this.stepper.set("prop_stepperSteps", this.options.steps.map((step, index) => ({name: step.id, title: step.title,
                body: index === state.index ? this.body : null,
                description: step.description,
                error: index === state.index ? state.error : null,
                status: state.completed || index < state.index ? StepperStepStatus.COMPLETED
                    : index === state.index ? state.error ? StepperStepStatus.ERROR : StepperStepStatus.ACTIVE : StepperStepStatus.PENDING})));
            if (!mount) focused?.focus({preventScroll: true});
        }
        if (!mount) return;
        this.unmount();
        this.renderFailed = false;
        this.lifetime = new AbortController();
        const lifetime = this.lifetime;
        const live = () => !this.disposed && !lifetime.signal.aborted;
        const controller = this.controller;
        const context: CustomFormStepContext = {
            stepId: state.stepId,
            get draft() {return controller.getState().draft;},
            get busy() {return controller.getState().busy;},
            signal: lifetime.signal,
            updateDraft: (patch) => {if (live()) controller.updateDraft(patch);},
            next: () => live() && !this.renderFailed ? controller.next() : Promise.resolve(false),
            previous: () => {if (live()) controller.previous();},
            setError: (message) => {if (live()) controller.setError(message);},
            clearError: () => {if (live()) controller.setError("");},
            onCleanup: (cleanup) => {if (live()) this.cleanups.push(cleanup); else cleanup();},
        };
        try {
            const content = CoreEvent.withDispatcher(this.dispatcher, () => this.options.steps[state.index].render(context));
            this.body.append(content instanceof HTMLElement ? content : content.getElement() as HTMLElement);
        } catch (error) {
            this.renderFailed = true;
            controller.setError(error instanceof Error ? error.message : String(error));
        }
    }

    private unmount(): void {
        this.lifetime.abort();
        for (const cleanup of this.cleanups.splice(0).reverse()) {
            try {CoreEvent.withDispatcher(this.dispatcher, cleanup);} catch (error) {console.error("CustomForm step cleanup failed", error);}
        }
        this.body.replaceChildren();
    }

    dispose(): void {
        if (this.disposed) return;
        this.disposed = true;
        this.controller.dispose();
        this.unmount();
        this.stepper.dispose();
        this.element.remove();
        this.value.remove();
        this.validation.remove();
    }
}
