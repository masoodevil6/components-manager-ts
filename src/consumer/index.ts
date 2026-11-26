import {create} from "./application";
export {RequestMethod} from "../framework/module_ui/module_controller/module_requests/types/RequestMethod";

/** Consumer application facade, exported from the dedicated package entry. */
export const Consumer = Object.freeze({create});

/** Create a scoped consumer application without importing the eager Framework entry. */
export {create};
export type {
    ConsumerApplication,
    ConsumerApplicationOptions,
    ConsumerMountOptions,
} from "./application";
export type {ConsumerEvents} from "./event";
export type {
    ConsumerCustomErrorDefinition,
    ConsumerErrorEntryDefinition,
    ConsumerErrorFamilyDefinition,
    ConsumerErrorRegistration,
    ConsumerErrors,
} from "./errors";
export type {
    ConsumerConfig,
    ConsumerConfigReadonlySetting,
    ConsumerConfigSetting,
    ConsumerConfigSettings,
} from "./config";
export type {ConsumerControllerDefinition, ConsumerControllerFactoryContext} from "./controllers/types";
export type {RequestState} from "../framework/module_ui/module_controller/module_requests/types/RequestState";
