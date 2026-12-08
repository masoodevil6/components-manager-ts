import {Keys} from "../../../module_categories/languages/keys/components/inputColorSimple";
import type {ExtractMethodsType, ExtractMethodsComponentArgs, ExtractMethodsDataArgs, ExtractMethodsConfigType} from "../../tools/type/TypeHelpers";
import {Props} from "./Props";

export const Methods = {
    CHANGE: {
        name: "fn_onChangeColorSimple",
        description: Keys.category.components.inputColorSimple.methods.change.description,
        args: {COLOR: Props.prop_value},
        dataArgs: {PREVIOUS_COLOR: null as string | null} as const,
    },
} as const;
export type MethodsType = ExtractMethodsType<typeof Methods>;
export type MethodsComponentArgs = ExtractMethodsComponentArgs<typeof Methods>;
export type MethodsDataArgs = ExtractMethodsDataArgs<typeof Methods>;
export type MethodsConfigType<TThis = any> = ExtractMethodsConfigType<typeof Methods, TThis>;
