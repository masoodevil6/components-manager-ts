import * as CoreComponents from "@/core_components";
import {DefineProp as Define_ComponentProp} from "@/core_components";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";
import {Keys} from "../../../module_categories/languages/keys/components/inputDate";

export enum InputDateType {
    GREGORIAN = "gregorian",
    SOLAR = "solar",
}

/**
 * Calendar-system selection is available now; selected-date value and constraint
 * behavior remain outside this initial structural version.
 */
export const Props = {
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
