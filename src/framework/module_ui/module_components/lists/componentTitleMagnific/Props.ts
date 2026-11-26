import * as CoreComponents from "@/core_components";
import {DefineProp as Define_ComponentProp} from "@/core_components";
import * as UiIcons from "@/ui_icons";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import {Keys} from "../../../module_categories/languages/keys/components/titleMagnific";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";

export enum TitleMagnificDirection {
    AUTO = "auto",
    LTR = "ltr",
    RTL = "rtl",
}

export const Props = {
    prop_title: Define_ComponentProp<string>({
        prop: "prop_title",
        default: "",
        name: Keys.category.components.titleMagnific.props.title.name,
        description: Keys.category.components.titleMagnific.props.title.description,
    }),
    prop_icon: Define_ComponentProp<UiIcons.IIconDefinition | null>({
        prop: "prop_icon",
        default: null,
        name: Keys.category.components.titleMagnific.props.icon.name,
        description: Keys.category.components.titleMagnific.props.icon.description,
    }),
    prop_direction: Define_ComponentProp<TitleMagnificDirection>({
        prop: "prop_direction",
        default: TitleMagnificDirection.AUTO,
        name: Keys.category.components.titleMagnific.props.direction.name,
        description: Keys.category.components.titleMagnific.props.direction.description,
    }),
    prop_paddingHeight: Define_ComponentProp<UtilStyle.TSizeExp>({
        prop: "prop_paddingHeight",
        default: UtilStyle.Css_SizeUnit(20, UtilConst.Units.PEXEL),
        name: Keys.category.components.titleMagnific.props.paddingHeight.name,
        description: Keys.category.components.titleMagnific.props.paddingHeight.description,
    }),
    prop_svgAngle: Define_ComponentProp<UtilStyle.TSizeExp>({
        prop: "prop_svgAngle",
        default: UtilStyle.Css_SizeUnit(15, UtilConst.Units.DEGREE),
        name: Keys.category.components.titleMagnific.props.svgAngle.name,
        description: Keys.category.components.titleMagnific.props.svgAngle.description,
    }),
    prop_description: Define_ComponentProp<string>({
        prop: "prop_description",
        default: "",
        name: Keys.category.components.titleMagnific.props.description.name,
        description: Keys.category.components.titleMagnific.props.description.description,
    }),
    prop_descriptionWidth: Define_ComponentProp<UtilStyle.TSizeExp>({
        prop: "prop_descriptionWidth",
        default: UtilStyle.Css_SizeUnit(50, UtilConst.Units.PERCENT),
        name: Keys.category.components.titleMagnific.props.descriptionWidth.name,
        description: Keys.category.components.titleMagnific.props.descriptionWidth.description,
    }),
    prop_descriptionBackgroundColor: Define_ComponentProp<string | null>({
        prop: "prop_descriptionBackgroundColor",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1),
        name: Keys.category.components.titleMagnific.props.descriptionBackgroundColor.name,
        description: Keys.category.components.titleMagnific.props.descriptionBackgroundColor.description,
    }),
    prop_descriptionColor: Define_ComponentProp<string | null>({
        prop: "prop_descriptionColor",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
        name: Keys.category.components.titleMagnific.props.descriptionColor.name,
        description: Keys.category.components.titleMagnific.props.descriptionColor.description,
    }),
    prop_logoBackgroundColor: Define_ComponentProp<string | null>({
        prop: "prop_logoBackgroundColor",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_2),
        name: Keys.category.components.titleMagnific.props.logoBackgroundColor.name,
        description: Keys.category.components.titleMagnific.props.logoBackgroundColor.description,
    }),
    prop_titleBackgroundColor: Define_ComponentProp<string | null>({
        prop: "prop_titleBackgroundColor",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_2),
        name: Keys.category.components.titleMagnific.props.titleBackgroundColor.name,
        description: Keys.category.components.titleMagnific.props.titleBackgroundColor.description,
    }),
    prop_titleColor: Define_ComponentProp<string | null>({
        prop: "prop_titleColor",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
        name: Keys.category.components.titleMagnific.props.titleColor.name,
        description: Keys.category.components.titleMagnific.props.titleColor.description,
    }),
    prop_iconColor: Define_ComponentProp<string | null>({
        prop: "prop_iconColor",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
        name: Keys.category.components.titleMagnific.props.iconColor.name,
        description: Keys.category.components.titleMagnific.props.iconColor.description,
    }),
    prop_iconClass: Define_ComponentProp<string[]>({
        prop: "prop_iconClass",
        default: [],
        name: Keys.category.components.titleMagnific.props.iconClass.name,
        description: Keys.category.components.titleMagnific.props.iconClass.description,
    }),
    prop_iconStyles: Define_ComponentProp<Record<string, string>>({
        prop: "prop_iconStyles",
        default: {},
        name: Keys.category.components.titleMagnific.props.iconStyles.name,
        description: Keys.category.components.titleMagnific.props.iconStyles.description,
    }),
    prop_titleClass: Define_ComponentProp<string[]>({
        prop: "prop_titleClass",
        default: [],
        name: Keys.category.components.titleMagnific.props.titleClass.name,
        description: Keys.category.components.titleMagnific.props.titleClass.description,
    }),
    prop_titleStyles: Define_ComponentProp<Record<string, string>>({
        prop: "prop_titleStyles",
        default: {},
        name: Keys.category.components.titleMagnific.props.titleStyles.name,
        description: Keys.category.components.titleMagnific.props.titleStyles.description,
    }),
} satisfies CoreComponents.ComponentProps;

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
