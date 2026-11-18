import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentSidebar} from "../../../../../module_components/lists/componentSidebar/ComponentSidebar";
import {Definition as ComponentSidebarDefinition} from "../../../../../module_components/lists/componentSidebar/Definition";
import type {PropsType as ComponentSidebarPropsType} from "../../../../../module_components/lists/componentSidebar/Props";
import type {MethodsConfigType as ComponentSidebarMethodsConfigType} from "../../../../../module_components/lists/componentSidebar/Methods";
// --------------------------------


/**
 * Sidebar Totality — callable + .info
 *
 * استفاده:
 *   const sidebar = UiCategory.UI.Contents.Sidebar(config, methods, identity);
 *   sidebar.set("prop_sidebarIsOpen", true);
 *   sidebar.getElement();
 *   UiCategory.UI.Contents.Sidebar.info  // → ComponentDefinition
 */
export const Sidebar = CreateCategoryComponent<
    ComponentSidebar,
    ComponentStructurePropsType &
    ComponentSidebarPropsType,
    ComponentSidebarMethodsConfigType<any>
>(
    ComponentSidebarDefinition,
    ComponentSidebar,
);
