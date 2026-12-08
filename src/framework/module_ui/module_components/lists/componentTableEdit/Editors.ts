import {ComponentInput} from "../componentInput/ComponentInput";
import {InputTypes} from "../componentInput/Props";
import {ComponentInputCheckBox} from "../componentInputCheckBox/ComponentInputCheckBox";
import {ComponentInputDate} from "../componentInputDate/ComponentInputDate";
import {ComponentSelectCustomSimple} from "../componentSelectCustomSimple/ComponentSelectCustomSimple";
import {SelectTypeShow} from "../componentSelectCustomSimple/Props";
import type {TableEditEditor, TableEditEditorContext, TableEditEditorRegistry, TableEditValue} from "./Types";

function changedValue(data: unknown, args: unknown): TableEditValue {
    return (data as {VALUE?: TableEditValue})?.VALUE ?? (args as {VALUE?: TableEditValue})?.VALUE ?? null;
}

function wrap(component: any, property: string, convert: (value: TableEditValue) => any = (value) => value): TableEditEditor {
    return {
        getElement: () => component.getElement(),
        setValue: (value) => component.set(property, convert(value)),
        dispose: () => {component.dispose(); component.getScope().dispose();},
    };
}

function text(context: TableEditEditorContext, type: InputTypes): TableEditEditor {
    const convert = (value: TableEditValue) => value == null ? "" : String(value);
    const component = new ComponentInput({
        ...context.column.props,
        prop_type: type,
        prop_value: convert(context.value),
        prop_isDisable: context.disabled,
        prop_name: context.column.id,
    }, {
        INPUT_CHANGE: (event, data, args) => {
            const value = changedValue(data, args) ?? "";
            context.onChange(type === InputTypes.NUMBER ? (value === "" ? null : Number(value)) : String(value), event);
        },
    });
    return wrap(component, "prop_value", convert);
}

export const DefaultEditors: TableEditEditorRegistry = {
    text: (context) => text(context, InputTypes.STRING),
    number: (context) => text(context, InputTypes.NUMBER),
    email: (context) => text(context, InputTypes.EMAIL),
    checkbox: (context) => wrap(new ComponentInputCheckBox({
        ...context.column.props,
        prop_value: context.value === true,
        prop_isDisable: context.disabled,
    }, {CLICK: (event, data, args) => context.onChange(Boolean(changedValue(data, args)), event)}), "prop_value", (value) => value === true),
    date: (context) => {
        const component = new ComponentInputDate({
            ...context.column.props,
            prop_value: typeof context.value === "number" ? context.value : null,
            prop_status: typeof context.value === "number",
        });
        let syncing = false;
        component.getObservable("prop_value").subscribe((value: number | null) => {
            if (!syncing) context.onChange(value);
        }, component.getScope());
        return {
            getElement: () => component.getElement(),
            setValue: (value) => {
                syncing = true;
                try {
                    component.set("prop_status", typeof value === "number");
                    component.set("prop_value", typeof value === "number" ? value : null);
                } finally {syncing = false;}
            },
            dispose: () => {component.dispose(); component.getScope().dispose();},
        };
    },
    select: (context) => wrap(new ComponentSelectCustomSimple({
        ...context.column.props,
        prop_selectValue: typeof context.value === "boolean" ? null : context.value,
        prop_selectDisable: context.disabled,
        prop_selectTypeShow: SelectTypeShow.JUST_NAME,
        prop_selectOptions: (context.column.options ?? []).map((option) => ({...option, prefix: ""})),
    }, {SELECT_CHANGE: (event, data, args) => context.onChange(changedValue(data, args), event)}), "prop_selectValue"),
};
