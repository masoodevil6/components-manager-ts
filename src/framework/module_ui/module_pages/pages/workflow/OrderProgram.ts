import * as CoreReactive from "@/core_reactive";
import {ComponentInput} from "../../../module_components/lists/componentInput/ComponentInput";
import {ComponentInputCheckBox} from "../../../module_components/lists/componentInputCheckBox/ComponentInputCheckBox";
import {InputSimpleTypes} from "../../../module_components/lists/componentInputSimple/Props";
import type {WorkflowProgram, WorkflowProgramContext, WorkflowProgramEditor} from "../../../module_components/lists/componentWorkflow/Program";
import type {WorkflowSettingValue} from "../../../module_components/lists/componentWorkflow/WorkflowSchema";

type Field = {name: string; title: string; type?: "number" | "boolean"; required?: boolean; min?: number};
type Group = {title: string; description: string; fields: Field[]};

export function renderSettings(context: WorkflowProgramContext, groups: Group[]): WorkflowProgramEditor {
    const values: Record<string, WorkflowSettingValue> = context.value && typeof context.value === "object" && !Array.isArray(context.value)
        ? {...context.value} : {};
    const components: Array<ComponentInput | ComponentInputCheckBox> = [];
    const children = groups.map((group) => CoreReactive.App.section({
        className: ["d-flex", "flex-column", "gap-3", "border", "rounded", "p-3"],
        children: [
            CoreReactive.App.create("h4", {children: [group.title]}),
            CoreReactive.App.create("p", {children: [group.description]}),
            ...group.fields.map((field) => {
                const update = (value: WorkflowSettingValue) => {
                    values[field.name] = field.type === "number" && value !== "" && Number.isFinite(Number(value)) ? Number(value) : value;
                    context.setValue(values);
                };
                const component = field.type === "boolean"
                    ? new ComponentInputCheckBox({prop_value: values[field.name] === true, prop_title: field.title}, {
                        CLICK: (_event, _data, args) => update(args.VALUE === true),
                    })
                    : new ComponentInput({
                        prop_value: String(values[field.name] ?? ""), prop_title: field.title, prop_labelTitle: field.title,
                        prop_type: field.type === "number" ? InputSimpleTypes.NUMBER : InputSimpleTypes.STRING,
                    }, {
                        INPUT_CHANGE: (_event, _data, args) => update(args.VALUE ?? ""),
                    });
                component.getElement().setAttribute("data-order-setting", `${context.name}.${field.name}`);
                component.getElement().querySelector("input")?.setAttribute("aria-label", field.title);
                components.push(component);
                return component.getElement();
            }),
        ],
    }));
    return {
        content: CoreReactive.App.section({
            attrs: {dir: "rtl", "data-order-editor": context.name},
            className: ["d-flex", "flex-column", "gap-3"],
            children: [CoreReactive.App.create("p", {children: [`تنظیمات مرحلهٔ «${context.node.title}»`]}), ...children],
        }),
        validate: () => {
            const errors: string[] = [];
            for (const field of groups.flatMap((group) => group.fields)) {
                const value = values[field.name];
                if (field.required && (typeof value !== "string" || !value.trim())) errors.push(`${field.title} الزامی است.`);
                if (field.type === "number" && (typeof value !== "number" || !Number.isInteger(value) || value < (field.min ?? 0))) {
                    errors.push(`${field.title} باید عدد صحیح و حداقل ${field.min ?? 0} باشد.`);
                }
            }
            if (context.name === "operation") {
                if (typeof values.endpoint !== "string" || !/^https?:\/\/\S+$/.test(values.endpoint)) errors.push("نشانی سرویس باید با http:// یا https:// شروع شود.");
                if (typeof values.method !== "string" || !["GET", "POST", "PUT", "PATCH", "DELETE"].includes(values.method)) errors.push("متد درخواست باید GET، POST، PUT، PATCH یا DELETE باشد.");
            }
            if (context.name === "notification" && values.enabled === true) {
                if (typeof values.recipient !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.recipient)) errors.push("ایمیل گیرنده معتبر نیست.");
                if (typeof values.message !== "string" || !values.message.trim()) errors.push("متن پیام الزامی است.");
            }
            return {status: errors.length === 0, errors};
        },
        dispose: () => components.forEach((component) => {component.dispose(); component.getScope().dispose();}),
    };
}

export function createOrderProgram(): WorkflowProgram[] {
    return [
        {name: "operation", title: "عملیات", initialValue: {action: "custom_step", endpoint: "https://demo.example.invalid/custom", method: "POST", timeout: 15},
            render: (context) => renderSettings(context, [
                {title: "وظیفهٔ مرحله", description: "نام عملیات مشخص می‌کند این مرحله چه کاری انجام می‌دهد.", fields: [{name: "action", title: "نام عملیات", required: true}]},
                {title: "سرویس آزمایشی", description: "این نشانی‌ها ساختگی هستند و در این مثال فراخوانی نمی‌شوند.", fields: [
                    {name: "endpoint", title: "نشانی سرویس", required: true}, {name: "method", title: "متد درخواست", required: true}, {name: "timeout", title: "مهلت پاسخ (ثانیه)", type: "number", min: 1},
                ]},
            ])},
        {name: "retry", title: "تلاش مجدد", initialValue: {enabled: false, attempts: 1, delay: 5},
            render: (context) => renderSettings(context, [
                {title: "رفتار در صورت خطا", description: "برای هر مرحله می‌توان سیاست تکرار مستقلی ذخیره کرد.", fields: [
                    {name: "enabled", title: "تلاش مجدد فعال باشد", type: "boolean"}, {name: "attempts", title: "حداکثر تعداد تلاش", type: "number", min: 1}, {name: "delay", title: "فاصلهٔ تلاش‌ها (ثانیه)", type: "number", min: 0},
                ]},
            ])},
        {name: "notification", title: "اطلاع‌رسانی", initialValue: {enabled: false, recipient: "customer@example.invalid", message: ""},
            render: (context) => renderSettings(context, [
                {title: "پیام به مشتری", description: "با فعال‌کردن این بخش، ایمیل گیرنده و متن پیام باید معتبر باشند. پیامی ارسال نمی‌شود.", fields: [
                    {name: "enabled", title: "اطلاع‌رسانی فعال باشد", type: "boolean"}, {name: "recipient", title: "ایمیل گیرنده"}, {name: "message", title: "متن پیام"},
                ]},
            ])},
    ];
}
