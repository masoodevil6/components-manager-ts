import {createValidationPopup as createPopup} from "../../tools/validation/ValidationPopup";
import type {ValidatorRule} from "@/util_validators";

export function createValidationPopup(anchor: HTMLElement, rules: ValidatorRule[], title: string) {
    return createPopup(anchor, rules, title, {"data-table-edit-validation-popup": ""});
}
