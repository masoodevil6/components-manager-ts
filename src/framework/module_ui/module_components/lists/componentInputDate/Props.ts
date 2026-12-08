import * as CoreComponents from "@/core_components";
import {DefineProp as Define_ComponentProp} from "@/core_components";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";
import {Keys} from "../../../module_categories/languages/keys/components/inputDate";

export enum InputDateType {
    GREGORIAN = "gregorian",
    SOLAR = "solar",
}

/** Calendar-relative preset resolved once into the normal Unix timestamp value. */
export enum InputDateValuePreset {
    CURRENT_YEAR_START = "current-year-start",
    CURRENT_YEAR_END = "current-year-end",
    CURRENT_SEASON_START = "current-season-start",
    CURRENT_SEASON_END = "current-season-end",
    CURRENT_MONTH_START = "current-month-start",
    CURRENT_MONTH_END = "current-month-end",
    CURRENT_WEEK_START = "current-week-start",
    CURRENT_WEEK_END = "current-week-end",
    TODAY = "today",
}

export const Props = {
    prop_labelTitle: Define_ComponentProp<string | null>({
        prop: "prop_labelTitle",
        default: null,
        name: Keys.category.components.inputDate.props.labelTitle.name,
        description: Keys.category.components.inputDate.props.labelTitle.description,
    }),
    prop_status: Define_ComponentProp<boolean>({
        prop: "prop_status",
        default: true,
        name: Keys.category.components.inputDate.props.status.name,
        description: Keys.category.components.inputDate.props.status.description,
    }),
    prop_name: Define_ComponentProp<string | null>({
        prop: "prop_name",
        default: null,
        name: Keys.category.components.inputDate.props.name.name,
        description: Keys.category.components.inputDate.props.name.description,
    }),
    /** Unix timestamp in seconds, matching the former ComponentInputDate contract. */
    prop_value: Define_ComponentProp<number | null>({
        prop: "prop_value",
        default: null,
        name: Keys.category.components.inputDate.props.value.name,
        description: Keys.category.components.inputDate.props.value.description,
    }),
    prop_initialValuePreset: Define_ComponentProp<InputDateValuePreset | null>({
        prop: "prop_initialValuePreset",
        default: null,
        name: Keys.category.components.inputDate.props.initialValuePreset.name,
        description: Keys.category.components.inputDate.props.initialValuePreset.description,
    }),
    prop_prevYears: Define_ComponentProp<number>({
        prop: "prop_prevYears",
        default: 100,
        name: Keys.category.components.inputDate.props.prevYears.name,
        description: Keys.category.components.inputDate.props.prevYears.description,
    }),
    prop_nextYears: Define_ComponentProp<number>({
        prop: "prop_nextYears",
        default: 25,
        name: Keys.category.components.inputDate.props.nextYears.name,
        description: Keys.category.components.inputDate.props.nextYears.description,
    }),
    prop_iconShow: Define_ComponentProp<boolean>({
        prop: "prop_iconShow",
        default: true,
        name: Keys.category.components.inputDate.props.iconShow.name,
        description: Keys.category.components.inputDate.props.iconShow.description,
    }),
    prop_type: Define_ComponentProp<InputDateType | null>({
        prop: "prop_type",
        default: null,
        name: Keys.category.components.inputDate.props.type.name,
        description: Keys.category.components.inputDate.props.type.description,
    }),
} satisfies CoreComponents.ComponentProps;

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
