import {Keys} from "../../../module_categories/languages/keys/components/fetch";
import {CUSTOM_FORM_VALIDATION_RULES, customFormValidationError} from "./CustomFormValidation";
import type {CustomFormValidationRule, CustomFormValidationRuleType} from "./CustomFormValidation";
import type {CustomFormField} from "./Props";

type ValidationPatch = Pick<CustomFormField, "required" | "validation">;

/** Keep builder configuration outside the child input's runtime-only props. */
export function createCustomFormValidationEditor(
    groupId: string,
    initialFields: CustomFormField[],
    translate: (key: any) => string,
    onChange: (fieldId: string, patch: ValidationPatch, event: Event) => void,
) {
    const keys = Keys.category.components.fetch.form.customForm.validation;
    const root = document.createElement("details");
    root.dataset.customFormValidationEditorGroup = groupId;
    const summary = document.createElement("summary");
    summary.textContent = translate(keys.title);
    const content = document.createElement("div");
    content.className = "d-flex flex-column gap-2";
    root.append(summary, content);

    const update = (fields: CustomFormField[]) => {
        const opened = new Set(Array.from(content.querySelectorAll<HTMLDetailsElement>("details[open]"), (item) => item.dataset.customFormValidationField));
        content.replaceChildren();
        for (const source of fields) {
            let field = source;
            const details = document.createElement("details");
            details.dataset.customFormValidationField = field.id;
            details.open = opened.has(field.id);
            const title = document.createElement("summary");
            title.textContent = field.label || field.name || field.id;
            const controls = document.createElement("div");
            controls.className = "d-flex flex-column gap-2";
            details.append(title, controls);
            content.appendChild(details);

            const commit = (patch: ValidationPatch, event: Event) => {
                field = {...field, ...patch};
                onChange(field.id, patch, event);
            };
            const validation = (patch: NonNullable<CustomFormField["validation"]>, event: Event) =>
                commit({validation: {...field.validation, ...patch}}, event);
            const input = (parent: HTMLElement, key: any, setting: string, value: string | boolean, change: (control: HTMLInputElement, event: Event) => void) => {
                const label = document.createElement("label");
                label.className = "d-flex gap-1";
                const caption = document.createElement("span");
                caption.textContent = translate(key);
                const control = document.createElement("input");
                control.dataset.validationSetting = setting;
                control.setAttribute("aria-label", translate(key));
                control.type = typeof value === "boolean" ? "checkbox" : "text";
                if (typeof value === "boolean") control.checked = value;
                else {control.value = value; control.className = "form-control";}
                control.addEventListener("change", (event) => change(control, event));
                label.append(caption, control);
                parent.appendChild(label);
                return control;
            };
            input(controls, Keys.category.components.fetch.form.customForm.editor.required, "required", field.required ?? false,
                (control, event) => commit({required: control.checked}, event));
            input(controls, keys.requiredMessage, "requiredMessage", field.validation?.requiredMessage ?? "",
                (control, event) => validation({requiredMessage: control.value}, event));
            const enabled = input(controls, keys.enabled, "enabled", field.validation?.enabled !== false, (control, event) => {
                validation({enabled: control.checked}, event);
                rulesBody.disabled = !control.checked;
            });
            const rulesBody = document.createElement("fieldset");
            rulesBody.className = "d-flex flex-column gap-2";
            rulesBody.style.cssText = "border:0;padding:0;margin:0;min-width:0";
            rulesBody.disabled = !enabled.checked;
            rulesBody.setAttribute("aria-label", translate(keys.title));
            controls.appendChild(rulesBody);
            const ruleList = document.createElement("div");
            ruleList.className = "d-flex flex-column gap-2";
            rulesBody.appendChild(ruleList);

            const available = (Object.keys(CUSTOM_FORM_VALIDATION_RULES) as CustomFormValidationRuleType[])
                .filter((type) => (CUSTOM_FORM_VALIDATION_RULES[type].fields as readonly string[]).includes(field.type));
            const newRule = (type: CustomFormValidationRuleType): CustomFormValidationRule => {
                const parameter = CUSTOM_FORM_VALIDATION_RULES[type].parameter;
                return (parameter === null ? {type} : {type, params: {[parameter]: parameter === "accept" ? ".pdf" : 1}}) as CustomFormValidationRule;
            };
            const setRule = (index: number, rule: CustomFormValidationRule, event: Event) => {
                const rules = [...field.validation?.rules ?? []];
                rules[index] = rule;
                validation({rules}, event);
            };
            const renderRules = () => {
                ruleList.replaceChildren();
                (field.validation?.rules ?? []).forEach((rule, index) => {
                    const row = document.createElement("div");
                    row.dataset.validationRuleIndex = String(index);
                    row.className = "d-flex flex-column gap-1";
                    const selectLabel = document.createElement("label");
                    const caption = document.createElement("span");
                    caption.textContent = translate(keys.ruleType);
                    const select = document.createElement("select");
                    select.className = "form-select";
                    select.dataset.validationSetting = "type";
                    select.setAttribute("aria-label", translate(keys.ruleType));
                    for (const type of available) {
                        const option = document.createElement("option");
                        option.value = type;
                        option.textContent = translate(keys.rules[type]);
                        select.appendChild(option);
                    }
                    select.value = rule.type;
                    select.addEventListener("change", (event) => {
                        setRule(index, {...newRule(select.value as CustomFormValidationRuleType), ...(rule.message !== undefined ? {message: rule.message} : {})}, event);
                        renderRules();
                    });
                    selectLabel.append(caption, select);
                    row.appendChild(selectLabel);
                    const parameter = CUSTOM_FORM_VALIDATION_RULES[rule.type].parameter;
                    if (parameter !== null) {
                        const value = (rule as {params: Record<string, unknown>}).params[parameter];
                        const control = input(row, keys[parameter], parameter, String(value), (target, event) => {
                            const argument = parameter === "accept" ? target.value : target.value.trim() ? Number(target.value) : NaN;
                            const next = {...field.validation!.rules![index], params: {[parameter]: argument}} as CustomFormValidationRule;
                            const error = customFormValidationError({rules: [next]}, field.type);
                            target.setAttribute("aria-invalid", String(Boolean(error)));
                            if (error) {target.value = String((field.validation!.rules![index] as any).params[parameter]); return;}
                            setRule(index, next, event);
                        });
                        if (parameter !== "accept") {control.type = "number"; control.step = "any";}
                    }
                    input(row, keys.message, "message", rule.message ?? "", (control, event) =>
                        setRule(index, {...field.validation!.rules![index], message: control.value}, event));
                    const remove = document.createElement("button");
                    remove.type = "button";
                    remove.className = "btn btn-outline-secondary align-self-start";
                    remove.dataset.validationAction = "remove";
                    remove.textContent = translate(keys.removeRule);
                    remove.addEventListener("click", (event) => {
                        validation({rules: field.validation!.rules!.filter((_, itemIndex) => itemIndex !== index)}, event);
                        renderRules();
                    });
                    row.appendChild(remove);
                    ruleList.appendChild(row);
                });
            };
            const add = document.createElement("button");
            add.type = "button";
            add.className = "btn btn-outline-secondary align-self-start";
            add.dataset.validationAction = "add";
            add.textContent = translate(keys.addRule);
            add.disabled = available.length === 0;
            add.addEventListener("click", (event) => {
                if (!available.length) return;
                validation({rules: [...field.validation?.rules ?? [], newRule(available[0])]}, event);
                renderRules();
            });
            rulesBody.appendChild(add);
            renderRules();
        }
    };
    update(initialFields);
    return {element: root, update};
}
