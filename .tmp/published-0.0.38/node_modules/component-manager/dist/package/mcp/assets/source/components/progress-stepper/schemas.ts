import * as CoreComponents from "@/core_components";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Keys} from "../../../module_categories/languages/keys/components/progressStepper";
import {Props} from "./Props";
import type {ExtractSchemasType} from "../../tools/type/TypeHelpers";

const k = Keys.category.components.progressStepper.schemas;

export const Schemas = {
    COMPONENT: ComponentStructureTrait.schemas.COMPONENT,
    STRUCTURE: ComponentStructureTrait.schemas.STRUCTURE,
    ROOT: {
        part: "part-progress-stepper-root",
        props: [Props.prop_progressStepperClass, Props.prop_progressStepperStyles],
        name: k.root.name,
        description: k.root.description,
    },
    LIST: {
        part: "part-progress-stepper-list",
        props: [Props.prop_progressStepperSteps, Props.prop_progressStepperParams, Props.prop_progressStepperDirection],
        name: k.list.name,
        description: k.list.description,
    },
    ITEM: {
        part: "part-progress-stepper-item",
        props: [Props.prop_progressStepperSteps],
        name: k.item.name,
        description: k.item.description,
    },
    INDICATOR: {
        part: "part-progress-stepper-indicator",
        props: [
            Props.prop_progressStepperSize,
            Props.prop_progressStepperColorInit,
            Props.prop_progressStepperColorProgress,
            Props.prop_progressStepperColorFailed,
            Props.prop_progressStepperColorSuccess,
        ],
        name: k.indicator.name,
        description: k.indicator.description,
    },
    TITLE: {
        part: "part-progress-stepper-title",
        props: [Props.prop_progressStepperColorFailed],
        name: k.title.name,
        description: k.title.description,
    },
    CONNECTOR: {
        part: "part-progress-stepper-connector",
        props: [Props.prop_progressStepperColorInit, Props.prop_progressStepperColorSuccess],
        name: k.connector.name,
        description: k.connector.description,
    },
    DESCRIPTION: {
        part: "part-progress-stepper-description",
        props: [Props.prop_progressStepperSize],
        name: k.description.name,
        description: k.description.description,
    },
} satisfies CoreComponents.ComponentSchemas;

export type SchemasType = ExtractSchemasType<typeof Schemas>;
