import {Props} from "./Props";
import type {ExtractMethodsType, ExtractMethodsConfigType} from "../../tools/type/TypeHelpers";

export const Methods = {
    SELECT: {
        name: "fn_onSelectCard", description: "Called each time the user activates the card.",
        args: {TITLE: Props.prop_title}, dataArgs: {} as const,
    },
} as const;
export type MethodsType = ExtractMethodsType<typeof Methods>;
export type MethodsConfigType<TThis = any> = ExtractMethodsConfigType<typeof Methods, TThis>;
