import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentTabs} from "../../../../../module_components/lists/componentTabs/ComponentTabs";
import {Definition as ComponentTabsDefinition} from "../../../../../module_components/lists/componentTabs/Definition";
import type {PropsType as ComponentTabsPropsType} from "../../../../../module_components/lists/componentTabs/Props";
import type {MethodsConfigType as ComponentTabsMethodsConfigType} from "../../../../../module_components/lists/componentTabs/Methods";
// --------------------------------


/**
 * Tabs Totality — callable + .info (Plan 15.1.0)
 *
 * استفاده:
 *   const tabs = UiCategory.UI.Contents.Tabs(config, methods, identity);
 *   tabs.set("prop_tabSelected", 2);
 *   tabs.getElement();
 *   UiCategory.UI.Contents.Tabs.info  // → ComponentDefinition
 */
export const Tabs = CreateCategoryComponent<
    ComponentTabs,
    ComponentStructurePropsType &
    ComponentTabsPropsType,
    ComponentTabsMethodsConfigType<any>
>(
    ComponentTabsDefinition,
    ComponentTabs,
);
