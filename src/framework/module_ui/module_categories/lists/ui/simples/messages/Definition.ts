import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import ComponentMessages from "../../../../../module_components/lists/componentMessages/ComponentMessages";
import {Definition as ComponentMessagesDefinition} from "../../../../../module_components/lists/componentMessages/Definition";
import type {PropsType as ComponentMessagesPropsType} from "../../../../../module_components/lists/componentMessages/Props";
import type {MethodsConfigType as ComponentMessagesMethodsConfigType} from "../../../../../module_components/lists/componentMessages/Methods";
// --------------------------------


/**
 * Messages Totality — callable + .info
 *
 * استفاده:
 *   const msgs = UiCategory.UI.Simples.Messages(config, methods, identity);
 *   msgs.set("prop_type", "error");        // ← set روی instance
 *   msgs.getElement();                       // ← HTMLElement برای DOM
 *   UiCategory.UI.Simples.Messages.info      // → ComponentDefinition
 *
 * Type Safety:
 *   config  — Partial<StructurePropsType & MessagesPropsType> (autocomplete دارد)
 *   methods — MethodsConfigType (autocomplete دارد برای CLOSE_MESSAGE + event/dataArgs/componentArgs)
 */
export const Messages = CreateCategoryComponent<
    ComponentMessages,
    ComponentStructurePropsType &
    ComponentMessagesPropsType,
    ComponentMessagesMethodsConfigType<any>
>(
    ComponentMessagesDefinition,
    ComponentMessages,
);
