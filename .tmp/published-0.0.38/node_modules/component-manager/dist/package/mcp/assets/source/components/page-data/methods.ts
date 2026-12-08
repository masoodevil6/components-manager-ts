import type {
    ExtractMethodsType,
    ExtractMethodsConfigType,
} from "../../tools/type/TypeHelpers";

/** ComponentPageData رفتار تعاملی ندارد؛ فقط متن خلاصه را نمایش می‌دهد. */
export const Methods = {} as const;

export type MethodsType = ExtractMethodsType<typeof Methods>;
export type MethodsConfigType<TThis = any> = ExtractMethodsConfigType<typeof Methods, TThis>;
