import {DefineProp} from "@/core_components";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import {Keys} from "../../../module_categories/languages/keys/components/stepper";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";

const k = Keys.category.components.stepper.props;

export enum StepperStepStatus {
    PENDING = "pending",
    ACTIVE = "active",
    COMPLETED = "completed",
    ERROR = "error",
}

export interface StepperStep {
    name: string;
    title: string;
    description?: string | null;
    body?: unknown;
    message?: string | null;
    error?: string | null;
    status?: StepperStepStatus | null;
    condition?: ((params: Record<string, unknown>) => boolean) | null;
}

/**
 * Props اختصاصی ComponentStepper
 *
 * بازآفرینی Props قدیمی:
 *   prop_size, prop_steps, prop_params, prop_body,
 *   prop_selectedBackground, prop_unSelectedBackground
 */
export const Props = {
    prop_stepperSteps: DefineProp<StepperStep[]>({
        prop: "prop_stepperSteps",
        default: [],
        name: k.steps.name,
        description: k.steps.description,
    }),
    prop_stepperCurrent: DefineProp<number>({
        prop: "prop_stepperCurrent",
        default: 1,
        name: k.current.name,
        description: k.current.description,
    }),
    prop_stepperParams: DefineProp<Record<string, unknown>>({
        prop: "prop_stepperParams",
        default: {},
        name: k.params.name,
        description: k.params.description,
    }),
    prop_stepperSize: DefineProp<UtilConst.Sizes>({
        prop: "prop_stepperSize",
        default: UtilConst.Sizes.M,
        name: k.size.name,
        description: k.size.description,
    }),
    prop_stepperClickable: DefineProp<boolean | "completed">({
        prop: "prop_stepperClickable",
        default: "completed",
        name: k.clickable.name,
        description: k.clickable.description,
    }),
    prop_stepperShowBody: DefineProp<boolean>({
        prop: "prop_stepperShowBody",
        default: true,
        name: k.showBody.name,
        description: k.showBody.description,
    }),
    prop_stepperSelectedBackground: DefineProp<string>({
        prop: "prop_stepperSelectedBackground",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
        name: k.selectedBackground.name,
        description: k.selectedBackground.description,
    }),
    prop_stepperUnselectedBackground: DefineProp<string>({
        prop: "prop_stepperUnselectedBackground",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_2),
        name: k.unselectedBackground.name,
        description: k.unselectedBackground.description,
    }),
    prop_stepperSelectedColor: DefineProp<string>({
        prop: "prop_stepperSelectedColor",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
        name: k.selectedColor.name,
        description: k.selectedColor.description,
    }),
    prop_stepperUnselectedColor: DefineProp<string>({
        prop: "prop_stepperUnselectedColor",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
        name: k.unselectedColor.name,
        description: k.unselectedColor.description,
    }),
    prop_stepperErrorBackground: DefineProp<string>({
        prop: "prop_stepperErrorBackground",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.ERROR, UtilConst.ColorGrad.GRADE_1),
        name: k.errorBackground.name,
        description: k.errorBackground.description,
    }),
    prop_stepperClass: DefineProp<string[]>({
        prop: "prop_stepperClass",
        default: [],
        name: k.class.name,
        description: k.class.description,
    }),
    prop_stepperStyles: DefineProp<Record<string, string>>({
        prop: "prop_stepperStyles",
        default: {},
        name: k.styles.name,
        description: k.styles.description,
    }),
};

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
