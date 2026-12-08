import {Keys} from "../../../module_categories/languages/keys/components/inputIcon";
import {Props, type InputIconValue} from "./Props";
import type {ExtractMethodsType, ExtractMethodsComponentArgs, ExtractMethodsDataArgs, ExtractMethodsConfigType} from "../../tools/type/TypeHelpers";
export const Methods = {
    CHANGE: {
        name: "fn_onChangeIcon",
        description: Keys.category.components.inputIcon.methods.change.description,
        args: {VALUE: Props.prop_value},
        dataArgs: {PREVIOUS_VALUE: null as InputIconValue | null} as const,
    },
} as const;
export type MethodsType = ExtractMethodsType<typeof Methods>;
export type MethodsComponentArgs = ExtractMethodsComponentArgs<typeof Methods>;
export type MethodsDataArgs = ExtractMethodsDataArgs<typeof Methods>;
export type MethodsConfigType<TThis = any> = ExtractMethodsConfigType<typeof Methods, TThis>;
