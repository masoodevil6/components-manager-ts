import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import ComponentLabel from "../../../../../module_components/lists/componentLabel/ComponentLabel";
import {Definition as ComponentLabelDefinition} from "../../../../../module_components/lists/componentLabel/Definition";
import type {PropsType as ComponentLabelPropsType} from "../../../../../module_components/lists/componentLabel/Props";
import type {MethodsConfigType as ComponentLabelMethodsConfigType} from "../../../../../module_components/lists/componentLabel/Methods";
// --------------------------------


/**
 * Label Totality — callable + .info (Plan 13.1.0)
 *
 * استفاده:
 *   const label = UiCategory.UI.Simples.Label(config, methods, identity);
 *   label.set("prop_labelTitle", ...);
 *   label.getElement();
 *   UiCategory.UI.Simples.Label.info  // → ComponentDefinition
 */
export const Label = CreateCategoryComponent<
    ComponentLabel,
    ComponentStructurePropsType &
    ComponentLabelPropsType,
    ComponentLabelMethodsConfigType<any>
>(
    ComponentLabelDefinition,
    ComponentLabel,
);
