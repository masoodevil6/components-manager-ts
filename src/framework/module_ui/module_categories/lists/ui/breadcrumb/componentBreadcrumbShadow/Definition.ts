import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentBreadcrumbShadow} from "../../../../../module_components/lists/componentBreadcrumbShadow/ComponentBreadcrumbShadow";
import {Definition as ComponentBreadcrumbShadowDefinition} from "../../../../../module_components/lists/componentBreadcrumbShadow/Definition";
import type {PropsType as ComponentBreadcrumbShadowPropsType} from "../../../../../module_components/lists/componentBreadcrumbShadow/Props";
import type {MethodsConfigType as ComponentBreadcrumbShadowMethodsConfigType} from "../../../../../module_components/lists/componentBreadcrumbShadow/Methods";

export const BreadcrumbShadow = CreateCategoryComponent<
    ComponentBreadcrumbShadow,
    ComponentStructurePropsType & ComponentBreadcrumbShadowPropsType,
    ComponentBreadcrumbShadowMethodsConfigType<ComponentBreadcrumbShadow>
>(ComponentBreadcrumbShadowDefinition, ComponentBreadcrumbShadow);
