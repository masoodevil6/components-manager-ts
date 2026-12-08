import {Props} from "./Props";
import {Keys} from "../../../module_categories/languages/keys/components/inputDate";
import type {ExtractMethodsType, ExtractMethodsConfigType} from "../../tools/type/TypeHelpers";

export const Methods = {
    CHANGE: {
        name: "fn_onChange",
        description: Keys.category.components.inputDate.methods.change.description,
        args: {VALUE: Props.prop_value},
        dataArgs: {
            DATE: null as Date | null,
            CALENDAR_TYPE: "" as string,
        } as const,
    },
} as const;

export type MethodsType = ExtractMethodsType<typeof Methods>;
export type MethodsConfigType<TThis = any> = ExtractMethodsConfigType<typeof Methods, TThis>;
