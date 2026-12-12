import {DefineProp} from "@/core_components";
import {Css_Color} from "@/util_styles";
import {ColorMain, ColorGrad} from "@/util_consts";
import type {IconDefinition} from "../../../module_icons/basic/interface";
import {Keys} from "../../../module_categories/languages/keys/components/titleBar";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";

export const Props = {
    prop_title: DefineProp<string>({prop: "prop_title", default: "", name: Keys.title, description: Keys.title}),
    prop_icon: DefineProp<IconDefinition | null>({prop: "prop_icon", default: null, name: Keys.icon, description: Keys.icon}),
    prop_dir: DefineProp<"rtl" | "ltr" | null>({prop: "prop_dir", default: null, name: Keys.direction, description: Keys.direction}),
    prop_backgroundColor: DefineProp<string>({prop: "prop_backgroundColor", default: Css_Color(ColorMain.PRIMARY, ColorGrad.GRADE_1), name: Keys.background, description: Keys.background}),
    prop_color: DefineProp<string>({prop: "prop_color", default: Css_Color(ColorMain.SHAN, ColorGrad.GRADE_1), name: Keys.color, description: Keys.color}),
    prop_iconColor: DefineProp<string>({prop: "prop_iconColor", default: "currentColor", name: Keys.iconColor, description: Keys.iconColor}),
    prop_height: DefineProp<string>({prop: "prop_height", default: "60px", name: Keys.height, description: Keys.height}),
    prop_iconSize: DefineProp<string>({prop: "prop_iconSize", default: "36px", name: Keys.iconSize, description: Keys.iconSize}),
    prop_fontSize: DefineProp<string>({prop: "prop_fontSize", default: "24px", name: Keys.fontSize, description: Keys.fontSize}),
    prop_gap: DefineProp<string>({prop: "prop_gap", default: "16px", name: Keys.gap, description: Keys.gap}),
    prop_paddingInline: DefineProp<string>({prop: "prop_paddingInline", default: "20px", name: Keys.padding, description: Keys.padding}),
} as const;
export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
