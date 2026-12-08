import {Keys} from "../../../module_categories/languages/keys/components/workflow";
import type {WorkflowConfig} from "./Props";
import type {ExtractMethodsType, ExtractMethodsConfigType} from "../../tools/type/TypeHelpers";

export const Methods = {
    CONFIG_CONFIRM: {
        name: "fn_onConfigConfirm",
        description: Keys.category.components.workflow.configs.confirmDescription,
        args: {},
        dataArgs: {} as {CONFIG: WorkflowConfig; CONFIGS: WorkflowConfig[]},
    },
    CONFIG_DELETE: {
        name: "fn_onConfigDelete",
        description: Keys.category.components.workflow.configs.deleteDescription,
        args: {},
        dataArgs: {} as {CONFIG: WorkflowConfig; CONFIGS: WorkflowConfig[]},
    },
} as const;

export type MethodsType = ExtractMethodsType<typeof Methods>;
export type MethodsConfigType<TThis = any> = ExtractMethodsConfigType<typeof Methods, TThis>;
