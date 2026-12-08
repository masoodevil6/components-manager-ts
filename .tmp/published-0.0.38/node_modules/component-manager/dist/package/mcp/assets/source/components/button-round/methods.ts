import {Props as ButtonRoundProps} from "./Props";
import type {
    ExtractMethodsType,
    ExtractMethodsComponentArgs,
    ExtractMethodsDataArgs,
    ExtractMethodsConfigType,
} from "../../tools/type/TypeHelpers";

export const Methods = {
    CLICK: {
        name: "fn_onClickButtonRound",
        description: "Callback when the round button is clicked",
        args: {
            TITLE: ButtonRoundProps.prop_btnTitle,
            DISABLED: ButtonRoundProps.prop_btnDisabled,
        },
        dataArgs: {} as const,
    },
} as const;

export type MethodsType = ExtractMethodsType<typeof Methods>;
export type MethodsComponentArgs = ExtractMethodsComponentArgs<typeof Methods>;
export type MethodsDataArgs = ExtractMethodsDataArgs<typeof Methods>;
export type MethodsConfigType<TThis = any> = ExtractMethodsConfigType<typeof Methods, TThis>;
