import {Keys} from "../../../module_categories/languages/keys/components/progressStepper";
import {Props, type ProgressStepperStep} from "./Props";
import type {
    ExtractMethodsType,
    ExtractMethodsComponentArgs,
    ExtractMethodsDataArgs,
    ExtractMethodsConfigType,
} from "../../tools/type/TypeHelpers";

const k = Keys.category.components.progressStepper.methods;

export const Methods = {
    START: {
        name: "fn_onStartProgressStepper",
        description: k.start.description,
        args: {STEPS: Props.prop_progressStepperSteps},
        dataArgs: {} as {COUNT: number},
    },
    STEP_START: {
        name: "fn_onStartProgressStep",
        description: k.stepStart.description,
        args: {STEPS: Props.prop_progressStepperSteps},
        dataArgs: {} as {STEP: ProgressStepperStep; INDEX: number; ATTEMPT: number},
    },
    STEP_SUCCESS: {
        name: "fn_onSuccessProgressStep",
        description: k.stepSuccess.description,
        args: {STEPS: Props.prop_progressStepperSteps},
        dataArgs: {} as {STEP: ProgressStepperStep; INDEX: number; ATTEMPT: number; RESPONSE: unknown},
    },
    STEP_FAILURE: {
        name: "fn_onFailureProgressStep",
        description: k.stepFailure.description,
        args: {STEPS: Props.prop_progressStepperSteps},
        dataArgs: {} as {STEP: ProgressStepperStep; INDEX: number; ATTEMPTS: number; RESPONSE: unknown; ERROR: unknown},
    },
    COMPLETE: {
        name: "fn_onCompleteProgressStepper",
        description: k.complete.description,
        args: {STEPS: Props.prop_progressStepperSteps},
        dataArgs: {} as {STATUS: boolean; FAILED_STEPS: string[]; PARAMS: Record<string, unknown>},
    },
} as const;

export type MethodsType = ExtractMethodsType<typeof Methods>;
export type MethodsComponentArgs = ExtractMethodsComponentArgs<typeof Methods>;
export type MethodsDataArgs = ExtractMethodsDataArgs<typeof Methods>;
export type MethodsConfigType<TThis = any> = ExtractMethodsConfigType<typeof Methods, TThis>;
