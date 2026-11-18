import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentBreadcrumb} from "../../../../../module_components/lists/componentBreadcrumb/ComponentBreadcrumb";
import {Definition as ComponentBreadcrumbDefinition} from "../../../../../module_components/lists/componentBreadcrumb/Definition";
import type {PropsType as ComponentBreadcrumbPropsType} from "../../../../../module_components/lists/componentBreadcrumb/Props";
import type {MethodsConfigType as ComponentBreadcrumbMethodsConfigType} from "../../../../../module_components/lists/componentBreadcrumb/Methods";

export const Breadcrumb = CreateCategoryComponent<
    ComponentBreadcrumb,
    ComponentStructurePropsType & ComponentBreadcrumbPropsType,
    ComponentBreadcrumbMethodsConfigType<ComponentBreadcrumb>
>(ComponentBreadcrumbDefinition, ComponentBreadcrumb);
