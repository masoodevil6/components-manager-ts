import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentBreadcrumbWithArrow} from "../../../../../module_components/lists/componentBreadcrumbWithArrow/ComponentBreadcrumbWithArrow";
import {Definition as ComponentBreadcrumbWithArrowDefinition} from "../../../../../module_components/lists/componentBreadcrumbWithArrow/Definition";
import type {PropsType as ComponentBreadcrumbWithArrowPropsType} from "../../../../../module_components/lists/componentBreadcrumbWithArrow/Props";
import type {MethodsConfigType as ComponentBreadcrumbWithArrowMethodsConfigType} from "../../../../../module_components/lists/componentBreadcrumbWithArrow/Methods";

export const BreadcrumbWithArrow = CreateCategoryComponent<
    ComponentBreadcrumbWithArrow,
    ComponentStructurePropsType & ComponentBreadcrumbWithArrowPropsType,
    ComponentBreadcrumbWithArrowMethodsConfigType<ComponentBreadcrumbWithArrow>
>(ComponentBreadcrumbWithArrowDefinition, ComponentBreadcrumbWithArrow);
