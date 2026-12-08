/** Compatibility exports; form and table validation share the same contract. */
export {FIELD_VALIDATION_RULES as CUSTOM_FORM_VALIDATION_RULES, fieldValidationError as customFormValidationError} from "../../tools/validation/FieldValidation";
export type {FieldValidation as CustomFormValidation, FieldValidationRule as CustomFormValidationRule, FieldValidationRuleType as CustomFormValidationRuleType} from "../../tools/validation/FieldValidation";
