import {DefineProp as Define_ComponentProp} from "@/core_components";
import * as UtilConst from "@/util_consts";
import {Keys} from "../../../module_categories/languages/keys/components/progressStepper";
import type {TFetchRequestData} from "@/util_tools";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";

const k = Keys.category.components.progressStepper.props;

export enum ProgressStepperStatus {
    INIT = "init",
    PROGRESS = "progress",
    FAILED = "failed",
    SUCCESS = "success",
}

export enum ProgressStepperDirection {
    HORIZONTAL = "horizontal",
    VERTICAL = "vertical",
}

export type ProgressStepperCondition = (
    response: unknown,
    params?: Readonly<Record<string, unknown>>,
) => boolean;

/** A sequential request step. `repeat` is the maximum number of attempts. */
export interface ProgressStepperStep {
    name: string;
    title?: string;
    description?: string | null;
    url?: string | null;
    condition?: ProgressStepperCondition | null;
    delay?: number;
    repeat?: number;
    method?: string;
    headers?: HeadersInit;
    contentType?: TFetchRequestData["contentType"];
    /** Optional initial presentation state, useful for static previews. */
    status?: ProgressStepperStatus;
}

export const Props = {
    prop_progressStepperSteps: Define_ComponentProp<ProgressStepperStep[]>({
        prop: "prop_progressStepperSteps",
        default: [],
        name: k.steps.name,
        description: k.steps.description,
    }),
    prop_progressStepperParams: Define_ComponentProp<Record<string, unknown>>({
        prop: "prop_progressStepperParams",
        default: {},
        name: k.params.name,
        description: k.params.description,
    }),
    prop_progressStepperSize: Define_ComponentProp<UtilConst.Sizes>({
        prop: "prop_progressStepperSize",
        default: UtilConst.Sizes.M,
        name: k.size.name,
        description: k.size.description,
    }),
    prop_progressStepperDirection: Define_ComponentProp<ProgressStepperDirection>({
        prop: "prop_progressStepperDirection",
        default: ProgressStepperDirection.HORIZONTAL,
        name: k.direction.name,
        description: k.direction.description,
    }),
    prop_progressStepperAutoStart: Define_ComponentProp<boolean>({
        prop: "prop_progressStepperAutoStart",
        default: true,
        name: k.autoStart.name,
        description: k.autoStart.description,
    }),
    prop_progressStepperColorInit: Define_ComponentProp<string>({
        prop: "prop_progressStepperColorInit",
        default: "black",
        name: k.colorInit.name,
        description: k.colorInit.description,
    }),
    prop_progressStepperColorProgress: Define_ComponentProp<string>({
        prop: "prop_progressStepperColorProgress",
        default: "black",
        name: k.colorProgress.name,
        description: k.colorProgress.description,
    }),
    prop_progressStepperColorFailed: Define_ComponentProp<string>({
        prop: "prop_progressStepperColorFailed",
        default: "red",
        name: k.colorFailed.name,
        description: k.colorFailed.description,
    }),
    prop_progressStepperColorSuccess: Define_ComponentProp<string>({
        prop: "prop_progressStepperColorSuccess",
        default: "green",
        name: k.colorSuccess.name,
        description: k.colorSuccess.description,
    }),
    prop_progressStepperClass: Define_ComponentProp<string[]>({
        prop: "prop_progressStepperClass",
        default: [],
        name: k.class.name,
        description: k.class.description,
    }),
    prop_progressStepperStyles: Define_ComponentProp<Record<string, string>>({
        prop: "prop_progressStepperStyles",
        default: {},
        name: k.styles.name,
        description: k.styles.description,
    }),
} as const;

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
