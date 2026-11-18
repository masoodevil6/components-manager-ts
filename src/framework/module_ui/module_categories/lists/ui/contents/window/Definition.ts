import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentWindow} from "../../../../../module_components/lists/componentWindow/ComponentWindow";
import {Definition as ComponentWindowDefinition} from "../../../../../module_components/lists/componentWindow/Definition";
import type {PropsType as ComponentWindowPropsType} from "../../../../../module_components/lists/componentWindow/Props";
import type {MethodsConfigType as ComponentWindowMethodsConfigType} from "../../../../../module_components/lists/componentWindow/Methods";
// --------------------------------


/**
 * Window Totality — callable + .info
 *
 * استفاده:
 *   const window = UiCategory.UI.Contents.Window(config, methods, identity);
 *   window.set("prop_title", ...);
 *   window.getElement();
 *   UiCategory.UI.Contents.Window.info  // → ComponentDefinition
 */
export const Window = CreateCategoryComponent<
    ComponentWindow,
    ComponentStructurePropsType &
    ComponentWindowPropsType,
    ComponentWindowMethodsConfigType<any>
>(
    ComponentWindowDefinition,
    ComponentWindow,
);
