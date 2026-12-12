import {DefineProp} from "@/core_components";
import {Css_Color} from "@/util_styles";
import {ColorMain, ColorGrad} from "@/util_consts";
import type {IconDefinition} from "../../../module_icons/basic/interface";
import {Keys} from "../../../module_categories/languages/keys/components/selectionCard";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";

export const Props = {
    prop_title: DefineProp<string>({prop: "prop_title", default: "", name: Keys.title, description: Keys.title}),
    prop_description: DefineProp<string>({prop: "prop_description", default: "", name: Keys.content, description: Keys.content}),
    prop_buttonTitle: DefineProp<string>({prop: "prop_buttonTitle", default: "Select", name: Keys.button, description: Keys.button}),
    prop_icon: DefineProp<IconDefinition | null>({prop: "prop_icon", default: null, name: Keys.icon, description: Keys.icon}),
    prop_decorationIcons: DefineProp<IconDefinition[]>({prop: "prop_decorationIcons", default: [], name: Keys.decorations, description: Keys.decorations}),
    prop_color: DefineProp<string>({prop: "prop_color", default: Css_Color(ColorMain.PRIMARY, ColorGrad.GRADE_1), name: Keys.color, description: Keys.color}),
    prop_iconColor: DefineProp<string>({prop: "prop_iconColor", default: "#e000ef", name: Keys.iconColor, description: Keys.iconColor}),
    prop_backgroundColor: DefineProp<string>({prop: "prop_backgroundColor", default: Css_Color(ColorMain.SHAN, ColorGrad.GRADE_1), name: Keys.background, description: Keys.background}),
    prop_disabled: DefineProp<boolean>({prop: "prop_disabled", default: false, name: Keys.disabled, description: Keys.disabled}),
    prop_decorationSeed: DefineProp<number | null>({prop: "prop_decorationSeed", default: null, name: Keys.seed, description: Keys.seed}),
} as const;
export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
