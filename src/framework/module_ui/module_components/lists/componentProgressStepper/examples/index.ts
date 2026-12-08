import type {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import {Keys} from "../../../../module_categories/languages/keys/components/progressStepper";
import {ProgressStepperDirection, ProgressStepperStatus, type ProgressStepperStep} from "../Props";

const k = Keys.category.components.progressStepper;

const exampleSteps: ProgressStepperStep[] = [
    {name: "account", title: "Account", description: "Create your account", status: ProgressStepperStatus.SUCCESS},
    {name: "profile", title: "Profile", description: "Verify your profile", status: ProgressStepperStatus.PROGRESS},
    {name: "review", title: "Review", description: "Finish setup", status: ProgressStepperStatus.INIT},
];

export const Examples = {
    DEFAULT: {
        id: "progress_stepper_default",
        name: k.examples.default.name,
        description: k.examples.default.description,
        render: (): HTMLElement => UiCategory.UI.Fetch.ProgressStepper({
            prop_progressStepperSteps: exampleSteps,
            prop_progressStepperAutoStart: false,
        }).getElement() as HTMLElement,
    },
    STATUSES: {
        id: "progress_stepper_statuses",
        name: k.examples.statuses.name,
        description: k.examples.statuses.description,
        render: (): HTMLElement => UiCategory.UI.Fetch.ProgressStepper({
            prop_progressStepperSteps: [
                {name: "queued", title: "Queued", status: ProgressStepperStatus.INIT},
                {name: "running", title: "Running", status: ProgressStepperStatus.PROGRESS},
                {name: "failed", title: "Failed", description: "The request needs attention", status: ProgressStepperStatus.FAILED},
                {name: "complete", title: "Complete", status: ProgressStepperStatus.SUCCESS},
            ],
            prop_progressStepperAutoStart: false,
            prop_progressStepperColorFailed: "var(--errorColor1)",
            prop_progressStepperColorSuccess: "var(--successColor1)",
        }).getElement() as HTMLElement,
    },
    VERTICAL: {
        id: "progress_stepper_vertical",
        name: k.examples.vertical.name,
        description: k.examples.vertical.description,
        render: (): HTMLElement => UiCategory.UI.Fetch.ProgressStepper({
            prop_progressStepperDirection: ProgressStepperDirection.VERTICAL,
            prop_progressStepperSteps: [
                {name: "request", title: "Send request", description: "The request was accepted", status: ProgressStepperStatus.SUCCESS},
                {name: "process", title: "Process data", description: "Waiting for the response", status: ProgressStepperStatus.PROGRESS},
                {name: "finish", title: "Finish", description: "This step starts next", status: ProgressStepperStatus.INIT},
            ],
            prop_progressStepperAutoStart: false,
        }).getElement() as HTMLElement,
    },
} satisfies Record<string, ComponentExample>;
