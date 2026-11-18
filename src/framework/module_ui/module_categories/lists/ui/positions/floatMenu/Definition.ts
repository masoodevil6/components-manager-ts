import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentFloatMenu} from "../../../../../module_components/lists/componentFloatMenu/ComponentFloatMenu";
import {Definition as ComponentFloatMenuDefinition} from "../../../../../module_components/lists/componentFloatMenu/Definition";
import type {PropsType as ComponentFloatMenuPropsType} from "../../../../../module_components/lists/componentFloatMenu/Props";
import type {MethodsConfigType as ComponentFloatMenuMethodsConfigType} from "../../../../../module_components/lists/componentFloatMenu/Methods";
// --------------------------------


/**
 * FloatMenu Totality — callable + .info
 *
 * استفاده:
 *   const floatMenu = UiCategory.UI.Positions.FloatMenu(config, methods, identity);
 *   floatMenu.set("prop_floatIsShow", ...);   // ← set روی instance
 *   floatMenu.getElement();                    // ← HTMLElement برای DOM
 *   UiCategory.UI.Positions.FloatMenu.info  // → ComponentDefinition
 */
export const FloatMenu = CreateCategoryComponent<
    ComponentFloatMenu,
    ComponentStructurePropsType &
    ComponentFloatMenuPropsType,
    ComponentFloatMenuMethodsConfigType<any>
>(
    ComponentFloatMenuDefinition,
    ComponentFloatMenu,
);
