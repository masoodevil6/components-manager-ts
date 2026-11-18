import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentMouseScroller} from "../../../../../module_components/lists/componentMouseScroller/ComponentMouseScroller";
import {Definition as ComponentMouseScrollerDefinition} from "../../../../../module_components/lists/componentMouseScroller/Definition";
import type {PropsType as ComponentMouseScrollerPropsType} from "../../../../../module_components/lists/componentMouseScroller/Props";
import type {MethodsConfigType as ComponentMouseScrollerMethodsConfigType} from "../../../../../module_components/lists/componentMouseScroller/Methods";
// --------------------------------


/**
 * MouseScroller Totality — callable + .info
 *
 * استفاده:
 *   const scroller = UiCategory.UI.Contents.MouseScroller(config, methods, identity);
 *   scroller.set("prop_zoom", 1.5);
 *   scroller.getElement();
 *   UiCategory.UI.Contents.MouseScroller.info  // → ComponentDefinition
 */
export const MouseScroller = CreateCategoryComponent<
    ComponentMouseScroller,
    ComponentStructurePropsType &
    ComponentMouseScrollerPropsType,
    ComponentMouseScrollerMethodsConfigType<any>
>(
    ComponentMouseScrollerDefinition,
    ComponentMouseScroller,
);
