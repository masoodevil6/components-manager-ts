import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputRadioBox} from "../../../../../module_components/lists/componentInputRadioBox/ComponentInputRadioBox";
import {Definition as ComponentInputRadioBoxDefinition} from "../../../../../module_components/lists/componentInputRadioBox/Definition";
import type {PropsType as ComponentInputRadioBoxPropsType} from "../../../../../module_components/lists/componentInputRadioBox/Props";
import type {MethodsConfigType as ComponentInputRadioBoxMethodsConfigType} from "../../../../../module_components/lists/componentInputRadioBox/Methods";

export const InputRadioBox = CreateCategoryComponent<
    ComponentInputRadioBox,
    ComponentStructurePropsType & ComponentInputRadioBoxPropsType,
    ComponentInputRadioBoxMethodsConfigType<any>
>(ComponentInputRadioBoxDefinition, ComponentInputRadioBox);
