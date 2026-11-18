import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentCardViewInfo} from "../../../../../module_components/lists/componentCardViewInfo/ComponentCardViewInfo";
import {Definition as ComponentCardViewInfoDefinition} from "../../../../../module_components/lists/componentCardViewInfo/Definition";
import type {PropsType as ComponentCardViewInfoPropsType} from "../../../../../module_components/lists/componentCardViewInfo/Props";
import type {MethodsConfigType as ComponentCardViewInfoMethodsConfigType} from "../../../../../module_components/lists/componentCardViewInfo/Methods";

export const CardViewInfo = CreateCategoryComponent<
    ComponentCardViewInfo,
    ComponentStructurePropsType & ComponentCardViewInfoPropsType,
    ComponentCardViewInfoMethodsConfigType<ComponentCardViewInfo>
>(ComponentCardViewInfoDefinition, ComponentCardViewInfo);
