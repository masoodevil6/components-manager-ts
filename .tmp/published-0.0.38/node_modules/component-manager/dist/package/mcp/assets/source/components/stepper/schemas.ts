import * as CoreComponents from "@/core_components";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Keys} from "../../../module_categories/languages/keys/components/stepper";
import {Props} from "./Props";
import type {ExtractSchemasType} from "../../tools/type/TypeHelpers";

const k = Keys.category.components.stepper.schemas;

export const Schemas = {
    COMPONENT: ComponentStructureTrait.schemas.COMPONENT,
    STRUCTURE: ComponentStructureTrait.schemas.STRUCTURE,
    ROOT: {
        part: "part-stepper-root",
        props: [Props.prop_stepperClass, Props.prop_stepperStyles],
        name: k.root.name,
        description: k.root.description,
    },
    LIST: {
        part: "part-stepper-list",
        props: [
            Props.prop_stepperSteps,
            Props.prop_stepperCurrent,
            Props.prop_stepperParams,
            Props.prop_stepperSize,
            Props.prop_stepperClickable,
            Props.prop_stepperShowBody,
        ],
        name: k.list.name,
        description: k.list.description,
    },
    ITEM: {
        part: "part-stepper-item",
        props: [Props.prop_stepperSteps, Props.prop_stepperCurrent, Props.prop_stepperParams],
        name: k.item.name,
        description: k.item.description,
    },
    RAIL: {
        part: "part-stepper-rail",
        props: [Props.prop_stepperSize],
        name: k.rail.name,
        description: k.rail.description,
    },
    NUMBER: {
        part: "part-stepper-number",
        props: [
            Props.prop_stepperSize,
            Props.prop_stepperSelectedBackground,
            Props.prop_stepperUnselectedBackground,
            Props.prop_stepperSelectedColor,
            Props.prop_stepperUnselectedColor,
            Props.prop_stepperErrorBackground,
        ],
        name: k.number.name,
        description: k.number.description,
    },
    CONNECTOR: {
        part: "part-stepper-connector",
        props: [Props.prop_stepperSize, Props.prop_stepperSelectedBackground, Props.prop_stepperUnselectedBackground],
        name: k.connector.name,
        description: k.connector.description,
    },
    CONTENT: {
        part: "part-stepper-content",
        props: [Props.prop_stepperSize],
        name: k.content.name,
        description: k.content.description,
    },
    HEADER: {
        part: "part-stepper-header",
        props: [Props.prop_stepperClickable, Props.prop_stepperSelectedBackground, Props.prop_stepperUnselectedColor],
        name: k.header.name,
        description: k.header.description,
    },
    TITLE: {
        part: "part-stepper-title",
        props: [Props.prop_stepperSelectedBackground, Props.prop_stepperUnselectedColor],
        name: k.title.name,
        description: k.title.description,
    },
    DESCRIPTION: {
        part: "part-stepper-description",
        props: [Props.prop_stepperUnselectedColor],
        name: k.description.name,
        description: k.description.description,
    },
    BODY: {
        part: "part-stepper-body",
        props: [Props.prop_stepperShowBody, Props.prop_stepperSize],
        name: k.body.name,
        description: k.body.description,
    },
    MESSAGE: {
        part: "part-stepper-message",
        props: [Props.prop_stepperErrorBackground, Props.prop_stepperSize],
        name: k.message.name,
        description: k.message.description,
    },
} satisfies CoreComponents.ComponentSchemas;

export type SchemasType = ExtractSchemasType<typeof Schemas>;
