import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import ComponentTooltip from "../../../../../module_components/lists/componentTooltip/ComponentTooltip";
import {Definition as ComponentTooltipDefinition} from "../../../../../module_components/lists/componentTooltip/Definition";
import type {PropsType as ComponentTooltipPropsType} from "../../../../../module_components/lists/componentTooltip/Props";
import type {MethodsConfigType as ComponentTooltipMethodsConfigType} from "../../../../../module_components/lists/componentTooltip/Methods";
// --------------------------------


/**
 * Tooltip Totality — callable + .info
 *
 * استفاده:
 *   const tooltip = UiCategory.UI.Positions.Tooltip(config, methods, identity);
 *   tooltip.set("prop_tooltipDescription", ...);   // ← set روی instance
 *   tooltip.getElement();                           // ← HTMLElement برای DOM
 *   UiCategory.UI.Positions.Tooltip.info            // → ComponentDefinition
 */
export const Tooltip = CreateCategoryComponent<
    ComponentTooltip,
    ComponentStructurePropsType &
    ComponentTooltipPropsType,
    ComponentTooltipMethodsConfigType<any>
>(
    ComponentTooltipDefinition,
    ComponentTooltip,
);
