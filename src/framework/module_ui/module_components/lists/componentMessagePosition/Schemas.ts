import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Props} from "./Props";
import {Keys} from "../../../module_categories/languages/keys/components/messagePosition";
import type {ExtractSchemasType} from "../../tools/type/TypeHelpers";

export const Schemas = {
    ...ComponentStructureTrait.schemas,
    POSITION_BORDER: {
        part: "part-position-border",
        name: Keys.name,
        description: Keys.description,
        props: [
            Props.prop_type, Props.prop_backgroundColor, Props.prop_textColor,
            Props.prop_borderColor, Props.prop_iconColor, Props.prop_message,
            Props.prop_position, Props.prop_distance, Props.prop_duration,
            Props.prop_icon, Props.prop_width, Props.prop_iconWidth, Props.prop_padding,
        ],
    },
};
export type SchemasType = ExtractSchemasType<typeof Schemas>;
