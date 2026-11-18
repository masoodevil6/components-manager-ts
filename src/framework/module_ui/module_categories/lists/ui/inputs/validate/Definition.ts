import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentValidate} from "../../../../../module_components/lists/componentValidate/ComponentValidate";
import {Definition as ComponentValidateDefinition} from "../../../../../module_components/lists/componentValidate/Definition";
import type {PropsType as ComponentValidatePropsType} from "../../../../../module_components/lists/componentValidate/Props";
import type {MethodsConfigType as ComponentValidateMethodsConfigType} from "../../../../../module_components/lists/componentValidate/Methods";
// --------------------------------


/**
 * Validate Totality — callable + .info (Plan 15.1.0)
 *
 * استفاده:
 *   const validate = UiCategory.UI.Inputs.Validate(config, methods, identity);
 *   validate.set("prop_listRules", [...]);
 *   validate.getElement();
 *   UiCategory.UI.Inputs.Validate.info  // → ComponentDefinition
 */
export const Validate = CreateCategoryComponent<
    ComponentValidate,
    ComponentStructurePropsType &
    ComponentValidatePropsType,
    ComponentValidateMethodsConfigType<any>
>(
    ComponentValidateDefinition,
    ComponentValidate,
);
