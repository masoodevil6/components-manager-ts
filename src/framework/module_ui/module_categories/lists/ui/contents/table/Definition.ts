import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentTable} from "../../../../../module_components/lists/componentTable/ComponentTable";
import {Definition as ComponentTableDefinition} from "../../../../../module_components/lists/componentTable/Definition";
import type {PropsType as ComponentTablePropsType} from "../../../../../module_components/lists/componentTable/Props";
import type {MethodsConfigType as ComponentTableMethodsConfigType} from "../../../../../module_components/lists/componentTable/Methods";
// --------------------------------


/**
 * Table Totality — callable + .info
 *
 * استفاده:
 *   const table = UiCategory.UI.Contents.Table(config, methods, identity);
 *   table.set("prop_data", [...]);
 *   table.getElement();
 *   UiCategory.UI.Contents.Table.info  // → ComponentDefinition
 */
export const Table = CreateCategoryComponent<
    ComponentTable,
    ComponentStructurePropsType &
    ComponentTablePropsType,
    ComponentTableMethodsConfigType<any>
>(
    ComponentTableDefinition,
    ComponentTable,
);
