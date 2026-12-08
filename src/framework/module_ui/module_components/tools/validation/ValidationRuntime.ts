import {App as Validators, ValidatorRule} from "@/util_validators";
import * as CoreConfig from "@/core_configs";
import * as CoreEvent from "@/core_event";
import {ClValidateIsEmail} from "../../../../module_util/module_validators/validates/ClValidateIsEmail";
import {Keys} from "../../../module_categories/languages/keys/components/fetch";
import {CustomFormValidationMessages} from "../../../module_categories/languages/keys/components/customFormValidation";
import {fieldValidationError} from "./FieldValidation";
import type {FieldValidationRule, FieldValidation} from "./FieldValidation";

export type ValidationField = {id: string; name: string; label: string; type: string; required?: boolean; validation?: FieldValidation};

const messages = Keys.category.components.fetch.form.customForm.validation.messages;
const email = new ClValidateIsEmail();
const empty = (value: unknown) => value == null || (typeof value === "string" && !value.trim())
    || (Array.isArray(value) && value.length === 0);
type RuntimeRule = FieldValidationRule | {type: "required"; message?: string};

function passes(rule: RuntimeRule, value: unknown): boolean {
    if (rule.type === "required") return !empty(value) && value !== false;
    if (rule.type === "accepted") return value === true;
    const params = "params" in rule ? rule.params as {min?: number; max?: number; accept?: string} : {};
    if (rule.type === "minItems" || rule.type === "maxItems") {
        const count = value == null ? 0 : Array.isArray(value) ? value.length : NaN;
        return rule.type === "minItems" ? count >= params.min! : count <= params.max!;
    }
    if (empty(value)) return true;
    switch (rule.type) {
        case "lowercaseIdentifier": return typeof value === "string" && !/[^a-z0-9_]/.test(value);
        case "email": return typeof value === "string" && email.validate(value)[0];
        case "minLength": return typeof value === "string" && value.length >= params.min!;
        case "maxLength": return typeof value === "string" && value.length <= params.max!;
        case "min":
        case "max": {
            const number = typeof value === "number" || typeof value === "string" ? Number(value) : NaN;
            return Number.isFinite(number) && (rule.type === "min" ? number >= params.min! : number <= params.max!);
        }
        case "minDate": return typeof value === "number" && Number.isFinite(value) && value >= params.min!;
        case "maxDate": return typeof value === "number" && Number.isFinite(value) && value <= params.max!;
        case "maxFileSize": return Array.isArray(value) && value.every((file) =>
            typeof file?.size === "number" && Number.isFinite(file.size) && file.size >= 0 && file.size <= params.max!);
        case "fileAccept": {
            const allowed = params.accept!.toLowerCase().split(",").map((item) => item.trim());
            return Array.isArray(value) && value.every((file) => typeof file?.name === "string" && allowed.some((accept) => {
                if (accept.startsWith(".")) return file.name.toLowerCase().endsWith(accept);
                const type = String(file.type ?? "").toLowerCase();
                return accept.endsWith("/*") ? type.startsWith(accept.slice(0, -1)) : type === accept;
            }));
        }
    }
    return false;
}

/** Adapt typed field values to the framework's existing ValidatorRule contract. */
class FieldRule extends ValidatorRule<any> {
    constructor(private readonly rule: RuntimeRule, private readonly value: () => unknown) {
        super(rule.type, rule.message?.trim() ? rule.message : messages[rule.type], "params" in rule ? {...rule.params} : {});
    }
    validate(_input: string): [boolean, string] {
        const translated = this.getDescription();
        const language = CoreConfig.Settings.Language.get()?.code === "fa" ? "fa" : "en";
        const fallback = CustomFormValidationMessages[language][this.rule.type].replace(/{{(.*?)}}/g,
            (_match, key: string) => String(this.params[key.trim()] ?? ""));
        return [passes(this.rule, this.value()), translated.trim() ? translated : fallback];
    }
}

export function createFieldRules(field: ValidationField, value: () => unknown): ValidatorRule[] {
    if (field.validation !== undefined) {
        const error = fieldValidationError(field.validation, field.type);
        if (error) throw new Error(`Invalid field ${field.id}: ${error}`);
    }
    const rules: RuntimeRule[] = field.required ? [{type: "required", message: field.validation?.requiredMessage}] : [];
    if (field.validation?.enabled !== false) rules.push(...field.validation?.rules ?? []);
    return rules.map((rule) => new FieldRule(rule, value));
}

let nextId = 0;

/** Publish the same marker consumed by ComponentForm, with immediate synchronous updates. */
export function bindFieldValidation(field: ValidationField, element: HTMLElement, initialValue: unknown) {
    const dispatcher = CoreEvent.getDispatcherFor();
    let current = initialValue;
    const rules = createFieldRules(field, () => current);
    const marker = document.createElement("script");
    marker.type = "application/json";
    marker.className = "component-validate";
    marker.dataset.customFormValidation = field.id;
    const feedback = document.createElement("div");
    feedback.id = `custom-form-validation-${++nextId}`;
    feedback.className = "visually-hidden";
    feedback.setAttribute("role", "alert");
    feedback.setAttribute("aria-live", "polite");
    feedback.dataset.customFormValidationMessages = field.id;
    element.append(marker, feedback);
    if (field.required) element.setAttribute("aria-required", "true");

    let disposed = false;
    let request = 0;
    let popup: ReturnType<typeof import("./ValidationPopup").createValidationPopup> | undefined;
    let anchor: HTMLElement | null = null;
    const title = () => field.label || field.name || field.id;
    const closePopup = () => {
        request++;
        anchor = null;
        popup?.dispose();
        popup = undefined;
    };
    const onFocusIn = (event: FocusEvent) => {
        const target = event.target;
        if (!(target instanceof HTMLElement) || !rules.length || target.closest('[inert], [disabled], [aria-disabled="true"]')) return;
        // Cell editors display their own rules; the add-row control displays collection rules.
        if (field.type === "TABLE_EDIT" && target.closest("[data-table-edit-row]")) return;
        if (anchor === target) return;
        closePopup();
        anchor = target;
        const currentRequest = ++request;
        void import("./ValidationPopup").then(({createValidationPopup}) => {
            if (disposed || request !== currentRequest || !element.isConnected || anchor !== target) return;
            popup = CoreEvent.withDispatcher(dispatcher, () => createValidationPopup(target, rules, title(),
                {"data-custom-form-validation-popup": field.id}));
        }).catch((error) => console.error("[CustomForm] Could not load validation support.", error));
    };
    const onFocusOut = (event: FocusEvent) => {
        if (event.relatedTarget !== anchor) closePopup();
    };
    element.addEventListener("focusin", onFocusIn);
    element.addEventListener("focusout", onFocusOut);

    const update = (value: unknown) => {
        current = value;
        const errors = Validators.validate("", rules).filter(([valid]) => !valid).map(([, message]) => message);
        marker.textContent = JSON.stringify({title: field.label || field.name || field.id, validates: errors});
        feedback.replaceChildren(...errors.map((message) => {
            const line = document.createElement("div");
            line.textContent = message;
            return line;
        }));
        feedback.hidden = errors.length === 0;
        popup?.update([...rules], title());
        element.setAttribute("aria-invalid", String(errors.length > 0));
        element.querySelectorAll<HTMLElement>('input:not([type="hidden"]), textarea, select, [role="checkbox"], [role="combobox"]').forEach((control) => {
            // Table-level rules describe the row collection; cells own their individual feedback.
            if (field.type === "TABLE_EDIT" && control.closest("[data-table-edit-row]")) return;
            control.setAttribute("aria-invalid", String(errors.length > 0));
            const describedBy = new Set((control.getAttribute("aria-describedby") ?? "").split(/\s+/).filter(Boolean));
            describedBy.add(feedback.id);
            control.setAttribute("aria-describedby", [...describedBy].join(" "));
            if (field.required) control.setAttribute("aria-required", "true");
        });
    };
    const language = CoreConfig.Settings.Language.observable();
    const unsubscribe = language.subscribe(() => update(current));
    update(initialValue);
    return {
        update,
        dispose: () => {
            disposed = true;
            closePopup();
            element.removeEventListener("focusin", onFocusIn);
            element.removeEventListener("focusout", onFocusOut);
            unsubscribe();
            marker.remove();
            feedback.remove();
        },
    };
}
