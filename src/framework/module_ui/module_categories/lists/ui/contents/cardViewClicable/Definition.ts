import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentCardViewClicable} from "../../../../../module_components/lists/componentCardViewClicable/ComponentCardViewClicable";
import {Definition as ComponentCardViewClicableDefinition} from "../../../../../module_components/lists/componentCardViewClicable/Definition";
import type {PropsType as ComponentCardViewClicablePropsType} from "../../../../../module_components/lists/componentCardViewClicable/Props";
import type {MethodsConfigType as ComponentCardViewClicableMethodsConfigType} from "../../../../../module_components/lists/componentCardViewClicable/Methods";

export const CardViewClicable = CreateCategoryComponent<
    ComponentCardViewClicable,
    ComponentStructurePropsType & ComponentCardViewClicablePropsType,
    ComponentCardViewClicableMethodsConfigType<ComponentCardViewClicable>
>(ComponentCardViewClicableDefinition, ComponentCardViewClicable);
