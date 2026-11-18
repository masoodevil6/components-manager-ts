import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputListSelector} from "../../../../../module_components/lists/componentInputListSelector/ComponentInputListSelector";
import {Definition as ComponentInputListSelectorDefinition} from "../../../../../module_components/lists/componentInputListSelector/Definition";
import type {PropsType as ComponentInputListSelectorPropsType} from "../../../../../module_components/lists/componentInputListSelector/Props";
import type {MethodsConfigType as ComponentInputListSelectorMethodsConfigType} from "../../../../../module_components/lists/componentInputListSelector/Methods";
// --------------------------------


export const InputListSelector = CreateCategoryComponent<
    ComponentInputListSelector,
    ComponentStructurePropsType &
    ComponentInputListSelectorPropsType,
    ComponentInputListSelectorMethodsConfigType<any>
>(
    ComponentInputListSelectorDefinition,
    ComponentInputListSelector,
);
