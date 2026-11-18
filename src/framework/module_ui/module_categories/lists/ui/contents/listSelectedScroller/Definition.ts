import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentListSelectedScroller} from "../../../../../module_components/lists/componentListSelectedScroller/ComponentListSelectedScroller";
import {Definition as ComponentListSelectedScrollerDefinition} from "../../../../../module_components/lists/componentListSelectedScroller/Definition";
import type {PropsType as ComponentListSelectedScrollerPropsType} from "../../../../../module_components/lists/componentListSelectedScroller/Props";
import type {MethodsConfigType as ComponentListSelectedScrollerMethodsConfigType} from "../../../../../module_components/lists/componentListSelectedScroller/Methods";
// --------------------------------


/**
 * ListSelectedScroller Totality — callable + .info
 *
 * استفاده:
 *   const scroller = UiCategory.UI.Contents.ListSelectedScroller(config, methods, identity);
 *   scroller.set("prop_value", [1, 2]);
 *   scroller.getElement();
 *   UiCategory.UI.Contents.ListSelectedScroller.info  // → ComponentDefinition
 */
export const ListSelectedScroller = CreateCategoryComponent<
    ComponentListSelectedScroller,
    ComponentStructurePropsType &
    ComponentListSelectedScrollerPropsType,
    ComponentListSelectedScrollerMethodsConfigType<any>
>(
    ComponentListSelectedScrollerDefinition,
    ComponentListSelectedScroller,
);
