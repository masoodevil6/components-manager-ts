import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentWindowConfirm} from "../../../../../module_components/lists/componentWindowConfirm/ComponentWindowConfirm";
import {Definition as ComponentWindowConfirmDefinition} from "../../../../../module_components/lists/componentWindowConfirm/Definition";
import type {PropsType as ComponentWindowConfirmPropsType} from "../../../../../module_components/lists/componentWindowConfirm/Props";
import type {MethodsConfigType as ComponentWindowConfirmMethodsConfigType} from "../../../../../module_components/lists/componentWindowConfirm/Methods";
// --------------------------------


/**
 * WindowConfirm Totality — callable + .info
 *
 * استفاده:
 *   const confirm = UiCategory.UI.Contents.WindowConfirm(config, methods, identity);
 *   confirm.set("prop_message", ...);
 *   confirm.getElement();
 *   UiCategory.UI.Contents.WindowConfirm.info  // → ComponentDefinition
 */
export const WindowConfirm = CreateCategoryComponent<
    ComponentWindowConfirm,
    ComponentStructurePropsType &
    ComponentWindowConfirmPropsType,
    ComponentWindowConfirmMethodsConfigType<any>
>(
    ComponentWindowConfirmDefinition,
    ComponentWindowConfirm,
);
