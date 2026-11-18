import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentIcon} from "../../../../../module_components/lists/componentIcon/ComponentIcon";
import {Definition as ComponentIconDefinition} from "../../../../../module_components/lists/componentIcon/Definition";
import type {PropsType as ComponentIconPropsType} from "../../../../../module_components/lists/componentIcon/Props";
import type {MethodsConfigType as ComponentIconMethodsConfigType} from "../../../../../module_components/lists/componentIcon/Methods";
// --------------------------------


/**
 * Icon Totality — callable + .info
 *
 * استفاده:
 *   const icon = UiCategory.UI.Simples.Icon(config, methods, identity);
 *   icon.set("prop_icon", ...);     // ← set روی instance
 *   icon.getElement();               // ← HTMLElement برای DOM
 *   UiCategory.UI.Simples.Icon.info  // → ComponentDefinition
 *
 * Type Safety:
 *   config  — Partial<StructurePropsType & IconPropsType> (autocomplete دارد)
 *   methods — MethodsConfigType (autocomplete دارد برای CLICK/HOVER/BLUR + event/dataArgs/componentArgs)
 *
 * نکته: TThis در MethodsConfigType در اینجا any است چون ComponentIcon در این فایل
 * قابل import نیست (circular dependency). autocomplete برای this در constructor
 * ComponentIcon با MethodsConfigType<ComponentIcon> فعال است.
 */
export const Icon = CreateCategoryComponent<
    ComponentIcon,
    ComponentStructurePropsType &
    ComponentIconPropsType,
    ComponentIconMethodsConfigType<any>
>(
    ComponentIconDefinition,
    ComponentIcon,
);
