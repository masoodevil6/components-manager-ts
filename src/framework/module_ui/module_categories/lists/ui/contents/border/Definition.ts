import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentBorder} from "../../../../../module_components/lists/componentBorder/ComponentBorder";
import {Definition as ComponentBorderDefinition} from "../../../../../module_components/lists/componentBorder/Definition";
import type {PropsType as ComponentBorderPropsType} from "../../../../../module_components/lists/componentBorder/Props";
import type {MethodsConfigType as ComponentBorderMethodsConfigType} from "../../../../../module_components/lists/componentBorder/Methods";
// --------------------------------


/**
 * Border Totality — callable + .info
 *
 * استفاده:
 *   const border = UiCategory.UI.Contents.Border(config, methods, identity);
 *   border.set("prop_content", ...);   // ← set روی instance
 *   border.getElement();                // ← HTMLElement برای DOM
 *   UiCategory.UI.Contents.Border.info  // → ComponentDefinition
 */
export const Border = CreateCategoryComponent<
    ComponentBorder,
    ComponentStructurePropsType &
    ComponentBorderPropsType,
    ComponentBorderMethodsConfigType<any>
>(
    ComponentBorderDefinition,
    ComponentBorder,
);
