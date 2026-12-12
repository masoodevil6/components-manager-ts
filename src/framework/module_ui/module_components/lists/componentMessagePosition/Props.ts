import {Props as MessageProps} from "../componentMessages/Props";
import type {TIconInstance} from "@/ui_icons";
import * as UtilConst from "@/util_consts";
import {Keys} from "../../../module_categories/languages/keys/components/messagePosition";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";
import {DefineProp} from "@/core_components";

export type MessagePosition = "bottom" | "top" | "left" | "right";
export type MessagePositionIcon = "error" | "warning" | "success" | TIconInstance | null;
export const Props = {
    prop_type: MessageProps.prop_type,
    prop_backgroundColor: MessageProps.prop_backgroundColor,
    prop_textColor: MessageProps.prop_textColor,
    prop_borderColor: MessageProps.prop_borderColor,
    prop_iconColor: MessageProps.prop_iconColor,
    prop_message: DefineProp<string>({prop: "prop_message", default: "", name: Keys.props.message, description: Keys.props.message}),
    prop_position: DefineProp<MessagePosition>({prop: "prop_position", default: "bottom", name: Keys.props.position, description: Keys.props.position}),
    prop_distance: DefineProp<string>({prop: "prop_distance", default: "50px", name: Keys.props.distance, description: Keys.props.distance}),
    prop_duration: DefineProp<number>({prop: "prop_duration", default: 1500, name: Keys.props.duration, description: Keys.props.duration}),
    prop_icon: DefineProp<MessagePositionIcon>({prop: "prop_icon", default: null, name: Keys.props.icon, description: Keys.props.icon}),
    prop_width: DefineProp<string>({prop: "prop_width", default: "300px", name: Keys.props.width, description: Keys.props.width}),
    prop_iconWidth: DefineProp<string>({prop: "prop_iconWidth", default: "60px", name: Keys.props.iconWidth, description: Keys.props.iconWidth}),
    prop_padding: DefineProp<UtilConst.Sizes>({prop: "prop_padding", default: UtilConst.Sizes.M, name: Keys.props.padding, description: Keys.props.padding}),
};
export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
