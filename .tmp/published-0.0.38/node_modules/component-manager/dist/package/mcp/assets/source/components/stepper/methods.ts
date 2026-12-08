import {Keys} from "../../../module_categories/languages/keys/components/stepper";
import {Props, type StepperStep} from "./Props";
import type {
    ExtractMethodsType,
    ExtractMethodsComponentArgs,
    ExtractMethodsDataArgs,
    ExtractMethodsConfigType,
} from "../../tools/type/TypeHelpers";

const k = Keys.category.components.stepper.methods;

export const Methods = {
    CHANGE: {
        name: "fn_onChangeStepper",
        description: k.change.description,
        args: {
            CURRENT: Props.prop_stepperCurrent,
        },
        dataArgs: {} as {STEP: StepperStep | null; INDEX: number; PREVIOUS: number},
    },
    CLICK: {
        name: "fn_onClickStepper",
        description: k.click.description,
        args: {
            CURRENT: Props.prop_stepperCurrent,
        },
        dataArgs: {} as {STEP: StepperStep | null; INDEX: number},
    },
} as const;

export type MethodsType = ExtractMethodsType<typeof Methods>;
export type MethodsComponentArgs = ExtractMethodsComponentArgs<typeof Methods>;
export type MethodsDataArgs = ExtractMethodsDataArgs<typeof Methods>;
export type MethodsConfigType<TThis = any> = ExtractMethodsConfigType<typeof Methods, TThis>;
