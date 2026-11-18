import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentRecyclerView} from "../../../../../module_components/lists/componentRecyclerView/ComponentRecyclerView";
import {Definition as ComponentRecyclerViewDefinition} from "../../../../../module_components/lists/componentRecyclerView/Definition";
import type {PropsType as ComponentRecyclerViewPropsType} from "../../../../../module_components/lists/componentRecyclerView/Props";
import type {MethodsConfigType as ComponentRecyclerViewMethodsConfigType} from "../../../../../module_components/lists/componentRecyclerView/Methods";
// --------------------------------


/**
 * RecyclerView Totality — callable + .info (Plan 15.1.0)
 *
 * استفاده:
 *   const rv = UiCategory.UI.Contents.RecyclerView(config, methods, identity);
 *   rv.set("prop_formDirection", "horizontal");
 *   rv.getElement();
 *   UiCategory.UI.Contents.RecyclerView.info  // → ComponentDefinition
 */
export const RecyclerView = CreateCategoryComponent<
    ComponentRecyclerView,
    ComponentStructurePropsType &
    ComponentRecyclerViewPropsType,
    ComponentRecyclerViewMethodsConfigType<any>
>(
    ComponentRecyclerViewDefinition,
    ComponentRecyclerView,
);
