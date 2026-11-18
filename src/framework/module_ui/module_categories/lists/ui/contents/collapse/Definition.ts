import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentCollapse} from "../../../../../module_components/lists/componentCollapse/ComponentCollapse";
import {Definition as ComponentCollapseDefinition} from "../../../../../module_components/lists/componentCollapse/Definition";
import type {PropsType as ComponentCollapsePropsType} from "../../../../../module_components/lists/componentCollapse/Props";
import type {MethodsConfigType as ComponentCollapseMethodsConfigType} from "../../../../../module_components/lists/componentCollapse/Methods";
// --------------------------------


/**
 * Collapse Totality — callable + .info (Plan 15.1.0)
 *
 * استفاده:
 *   const collapse = UiCategory.UI.Contents.Collapse(config, methods, identity);
 *   collapse.set("prop_collapseTitle", ...);
 *   collapse.getElement();
 *   UiCategory.UI.Contents.Collapse.info  // → ComponentDefinition
 */
export const Collapse = CreateCategoryComponent<
    ComponentCollapse,
    ComponentStructurePropsType &
    ComponentCollapsePropsType,
    ComponentCollapseMethodsConfigType<any>
>(
    ComponentCollapseDefinition,
    ComponentCollapse,
);
