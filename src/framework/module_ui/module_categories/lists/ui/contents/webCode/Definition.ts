import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentWebCode} from "../../../../../module_components/lists/componentWebCode/ComponentWebCode";
import {Definition as ComponentWebCodeDefinition} from "../../../../../module_components/lists/componentWebCode/Definition";
import type {PropsType as ComponentWebCodePropsType} from "../../../../../module_components/lists/componentWebCode/Props";
import type {MethodsConfigType as ComponentWebCodeMethodsConfigType} from "../../../../../module_components/lists/componentWebCode/Methods";
// --------------------------------


/**
 * WebCode Totality — callable + .info
 *
 * استفاده:
 *   const webCode = UiCategory.UI.Contents.WebCode(config, methods, identity);
 *   webCode.set("prop_icon", ...);
 *   webCode.getElement();
 *   UiCategory.UI.Contents.WebCode.info  // → ComponentDefinition
 */
export const WebCode = CreateCategoryComponent<
    ComponentWebCode,
    ComponentStructurePropsType &
    ComponentWebCodePropsType,
    ComponentWebCodeMethodsConfigType<any>
>(
    ComponentWebCodeDefinition,
    ComponentWebCode,
);
