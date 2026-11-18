import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentPositionMenu} from "../../../../../module_components/lists/componentPositionMenu/ComponentPositionMenu";
import {Definition as ComponentPositionMenuDefinition} from "../../../../../module_components/lists/componentPositionMenu/Definition";
import type {PropsType as ComponentPositionMenuPropsType} from "../../../../../module_components/lists/componentPositionMenu/Props";
import type {MethodsConfigType as ComponentPositionMenuMethodsConfigType} from "../../../../../module_components/lists/componentPositionMenu/Methods";
// --------------------------------


/**
 * PositionMenu Totality — callable + .info
 *
 * استفاده:
 *   const positionMenu = UiCategory.UI.Positions.PositionMenu(config, methods, identity);
 *   positionMenu.set("prop_menuIsOpen", ...);   // ← set روی instance
 *   positionMenu.getElement();                    // ← HTMLElement برای DOM
 *   UiCategory.UI.Positions.PositionMenu.info  // → ComponentDefinition
 */
export const PositionMenu = CreateCategoryComponent<
    ComponentPositionMenu,
    ComponentStructurePropsType &
    ComponentPositionMenuPropsType,
    ComponentPositionMenuMethodsConfigType<any>
>(
    ComponentPositionMenuDefinition,
    ComponentPositionMenu,
);
