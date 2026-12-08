import {Keys} from "../../../module_categories/languages/keys/components/fetch";
import {Props} from "./Props";
import type {WidgetFetchConfig, WidgetResponseContent} from "./Props";
import type {
    ExtractMethodsType,
    ExtractMethodsComponentArgs,
    ExtractMethodsDataArgs,
    ExtractMethodsConfigType,
} from "../../tools/type/TypeHelpers";

const methodKeys = Keys.category.components.fetch.widget.methods;

export const Methods = {
    BEFORE_FETCH: {
        name: "fn_onBeforeFetch",
        description: methodKeys.beforeFetch.description,
        args: {FETCH: Props.prop_fetch},
        dataArgs: {} as {REQUEST_DATA: unknown},
    },
    GET_RESPONSE: {
        name: "fn_onGetResponse",
        description: methodKeys.getResponse.description,
        args: {},
        dataArgs: {} as {PROMISE: Promise<unknown>},
    },
    RESPONSE: {
        name: "fn_onResponse",
        description: methodKeys.response.description,
        args: {},
        dataArgs: {} as {RESULT_EXP: unknown; RESPONSE: unknown; REQUEST_DATA: unknown},
    },
    RENDER_RESPONSE: {
        name: "fn_onRenderResponse",
        description: methodKeys.renderResponse.description,
        args: {},
        dataArgs: {} as {RESULT_EXP: unknown; RESPONSE: unknown; REQUEST_DATA: unknown},
    },
    RETRY_CLICK: {
        name: "fn_onRetryClick",
        description: methodKeys.retryClick.description,
        args: {},
        dataArgs: {} as {FETCH: WidgetFetchConfig},
    },
} as const;

type GeneratedMethodsType = ExtractMethodsType<typeof Methods>;
export type MethodsComponentArgs = ExtractMethodsComponentArgs<typeof Methods>;
export type MethodsDataArgs = ExtractMethodsDataArgs<typeof Methods>;
export type MethodsType = Omit<GeneratedMethodsType, "RENDER_RESPONSE"> & {
    RENDER_RESPONSE: (
        event: Event,
        dataArgs: MethodsDataArgs["RENDER_RESPONSE"],
        componentArgs: MethodsComponentArgs["RENDER_RESPONSE"],
    ) => WidgetResponseContent;
};
type GeneratedMethodsConfigType<TThis = any> = ExtractMethodsConfigType<typeof Methods, TThis>;
export type MethodsConfigType<TThis = any> = Omit<GeneratedMethodsConfigType<TThis>, "RENDER_RESPONSE"> & {
    RENDER_RESPONSE?: (
        this: TThis,
        event: Event,
        dataArgs: MethodsDataArgs["RENDER_RESPONSE"],
        componentArgs: MethodsComponentArgs["RENDER_RESPONSE"],
    ) => WidgetResponseContent;
};
