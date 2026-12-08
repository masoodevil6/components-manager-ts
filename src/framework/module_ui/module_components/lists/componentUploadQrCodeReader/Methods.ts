import {Keys} from "../../../module_categories/languages/keys/components/qrCode";
import type {ExtractMethodsType, ExtractMethodsComponentArgs, ExtractMethodsDataArgs, ExtractMethodsConfigType} from "../../tools/type/TypeHelpers";

export const Methods = {
    SCAN_SUCCESS: {name: "fn_onScanSuccess", description: Keys.category.components.qrCode.methods.scanSuccess.description, args: {}, dataArgs: {TEXT: "" as string}},
    SCAN_ERROR: {name: "fn_onScanError", description: Keys.category.components.qrCode.methods.scanError.description, args: {}, dataArgs: {MESSAGE: "" as string}},
} as const;
export type MethodsType = ExtractMethodsType<typeof Methods>;
export type MethodsComponentArgs = ExtractMethodsComponentArgs<typeof Methods>;
export type MethodsDataArgs = ExtractMethodsDataArgs<typeof Methods>;
export type MethodsConfigType<TThis = any> = ExtractMethodsConfigType<typeof Methods, TThis>;
