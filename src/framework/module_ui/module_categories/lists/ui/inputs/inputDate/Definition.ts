import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputDate} from "../../../../../module_components/lists/componentInputDate/ComponentInputDate";
import {Definition as ComponentInputDateDefinition} from "../../../../../module_components/lists/componentInputDate/Definition";
import type {PropsType as ComponentInputDatePropsType} from "../../../../../module_components/lists/componentInputDate/Props";
import type {MethodsConfigType as ComponentInputDateMethodsConfigType} from "../../../../../module_components/lists/componentInputDate/Methods";

export const InputDate = CreateCategoryComponent<
    ComponentInputDate,
    ComponentStructurePropsType & ComponentInputDatePropsType,
    ComponentInputDateMethodsConfigType<any>
>(ComponentInputDateDefinition, ComponentInputDate);
