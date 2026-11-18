import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentErrorIsEmpty} from "../../../../../module_components/lists/componentErrorIsEmpty/ComponentErrorIsEmpty";
import {Definition as ComponentErrorIsEmptyDefinition} from "../../../../../module_components/lists/componentErrorIsEmpty/Definition";
import type {PropsType as ComponentErrorIsEmptyPropsType} from "../../../../../module_components/lists/componentErrorIsEmpty/Props";
import type {MethodsConfigType as ComponentErrorIsEmptyMethodsConfigType} from "../../../../../module_components/lists/componentErrorIsEmpty/Methods";
// --------------------------------


/**
 * ErrorIsEmpty Totality — callable + .info
 *
 * استفاده:
 *   const errorIsEmpty = UiCategory.UI.Contents.ErrorIsEmpty(config, methods, identity);
 *   errorIsEmpty.set("prop_title", ...);
 *   errorIsEmpty.getElement();
 *   UiCategory.UI.Contents.ErrorIsEmpty.info  // → ComponentDefinition
 */
export const ErrorIsEmpty = CreateCategoryComponent<
    ComponentErrorIsEmpty,
    ComponentStructurePropsType &
    ComponentErrorIsEmptyPropsType,
    ComponentErrorIsEmptyMethodsConfigType<any>
>(
    ComponentErrorIsEmptyDefinition,
    ComponentErrorIsEmpty,
);
