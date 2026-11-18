import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentCollapseLine} from "../../../../../module_components/lists/componentCollapseLine/ComponentCollapseLine";
import {Definition as ComponentCollapseLineDefinition} from "../../../../../module_components/lists/componentCollapseLine/Definition";
import type {PropsType as ComponentCollapseLinePropsType} from "../../../../../module_components/lists/componentCollapseLine/Props";
import type {MethodsConfigType as ComponentCollapseLineMethodsConfigType} from "../../../../../module_components/lists/componentCollapseLine/Methods";

export const CollapseLine = CreateCategoryComponent<
    ComponentCollapseLine,
    ComponentStructurePropsType & ComponentCollapseLinePropsType,
    ComponentCollapseLineMethodsConfigType<any>
>(
    ComponentCollapseLineDefinition,
    ComponentCollapseLine,
);
