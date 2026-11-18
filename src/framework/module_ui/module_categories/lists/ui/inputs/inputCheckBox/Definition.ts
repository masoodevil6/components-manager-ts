import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputCheckBox} from "../../../../../module_components/lists/componentInputCheckBox/ComponentInputCheckBox";
import {Definition as ComponentInputCheckBoxDefinition} from "../../../../../module_components/lists/componentInputCheckBox/Definition";
import type {PropsType as ComponentInputCheckBoxPropsType} from "../../../../../module_components/lists/componentInputCheckBox/Props";
import type {MethodsConfigType as ComponentInputCheckBoxMethodsConfigType} from "../../../../../module_components/lists/componentInputCheckBox/Methods";
// --------------------------------


export const InputCheckBox = CreateCategoryComponent<
    ComponentInputCheckBox,
    ComponentStructurePropsType &
    ComponentInputCheckBoxPropsType,
    ComponentInputCheckBoxMethodsConfigType<any>
>(
    ComponentInputCheckBoxDefinition,
    ComponentInputCheckBox,
);
