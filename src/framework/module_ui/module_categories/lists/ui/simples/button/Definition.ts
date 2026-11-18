import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentButton} from "../../../../../module_components/lists/componentButton/ComponentButton";
import {Definition as ComponentButtonDefinition} from "../../../../../module_components/lists/componentButton/Definition";
import type {PropsType as ComponentButtonPropsType} from "../../../../../module_components/lists/componentButton/Props";
import type {MethodsConfigType as ComponentButtonMethodsConfigType} from "../../../../../module_components/lists/componentButton/Methods";
// --------------------------------


/**
 * Button Totality — callable + .info
 *
 * استفاده:
 *   const button = UiCategory.UI.Simples.Button(config, methods, identity);
 *   button.set("prop_btnTitle", ...);
 *   button.getElement();
 *   UiCategory.UI.Simples.Button.info  // → ComponentDefinition
 */
export const Button = CreateCategoryComponent<
    ComponentButton,
    ComponentStructurePropsType &
    ComponentButtonPropsType,
    ComponentButtonMethodsConfigType<any>
>(
    ComponentButtonDefinition,
    ComponentButton,
);
