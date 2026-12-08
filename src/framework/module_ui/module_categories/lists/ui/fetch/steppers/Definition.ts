import * as UICategories from "@/ui_categories";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentStepper} from "../../../../../module_components/lists/componentStepper/ComponentStepper";
import {Definition as ComponentStepperDefinition} from "../../../../../module_components/lists/componentStepper/Definition";
import type {PropsType as ComponentStepperPropsType} from "../../../../../module_components/lists/componentStepper/Props";
import type {MethodsConfigType as ComponentStepperMethodsConfigType} from "../../../../../module_components/lists/componentStepper/Methods";
import {Keys} from "../../../../languages";
import {CreateCategoryComponent} from "../../../../basic/methods";
import {ComponentProgressStepper} from "../../../../../module_components/lists/componentProgressStepper/ComponentProgressStepper";
import {Definition as ComponentProgressStepperDefinition} from "../../../../../module_components/lists/componentProgressStepper/Definition";
import type {PropsType as ComponentProgressStepperPropsType} from "../../../../../module_components/lists/componentProgressStepper/Props";
import type {MethodsConfigType as ComponentProgressStepperMethodsConfigType} from "../../../../../module_components/lists/componentProgressStepper/Methods";

export const Stepper = CreateCategoryComponent<
    ComponentStepper,
    ComponentStructurePropsType & ComponentStepperPropsType,
    ComponentStepperMethodsConfigType<ComponentStepper>
>(ComponentStepperDefinition, ComponentStepper);

export const ProgressStepper = CreateCategoryComponent<
    ComponentProgressStepper,
    ComponentStructurePropsType & ComponentProgressStepperPropsType,
    ComponentProgressStepperMethodsConfigType<ComponentProgressStepper>
>(ComponentProgressStepperDefinition, ComponentProgressStepper);

export const Definition: UICategories.TCategoryComponentDefinition = {
    id: "steppers",
    name: Keys.category.components.fetch.steppers.name,
    description: Keys.category.components.fetch.steppers.description,
    components: [Stepper as any, ProgressStepper as any],
};
