import {Keys} from "../../../module_categories/languages/keys/components/pageNumber";
import {Props} from "./Props";
import type {
    ExtractMethodsType,
    ExtractMethodsConfigType,
} from "../../tools/type/TypeHelpers";

const k = Keys.category.components.pageNumber.methods;

/**
 * Methods اختصاصی ComponentPageNumber
 * Legacy: fn_onBackClick(event, page)
 */
export const Methods = {
    CHANGE_PAGE: {
        name: "fn_onChangePage",
        description: k.changePage.description,
        args: {PAGE: Props.prop_pageSelected},
        dataArgs: {} as const,
    },
} as const;

export type MethodsType = ExtractMethodsType<typeof Methods>;
export type MethodsConfigType<TThis = any> = ExtractMethodsConfigType<typeof Methods, TThis>;
