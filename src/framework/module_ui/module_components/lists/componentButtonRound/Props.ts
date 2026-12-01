import * as CoreComponents from "@/core_components";
import {DefineProp as Define_ComponentProp} from "@/core_components";
import * as UiIcons from "@/ui_icons";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import {Keys} from "../../../module_categories/languages/keys/components/buttonRound";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";

export const Props = {
    prop_btnTitle: Define_ComponentProp<string>({
        prop: "prop_btnTitle",
        default: "",
        name: Keys.category.components.buttonRound.props.btnTitle.name,
        description: Keys.category.components.buttonRound.props.btnTitle.description,
    }),
    prop_btnAriaLabel: Define_ComponentProp<string | null>({
        prop: "prop_btnAriaLabel",
        default: null,
        name: Keys.category.components.buttonRound.props.btnAriaLabel.name,
        description: Keys.category.components.buttonRound.props.btnAriaLabel.description,
    }),
    prop_btnIcon: Define_ComponentProp<UiIcons.IIconDefinition | null>({
        prop: "prop_btnIcon",
        default: null,
        name: Keys.category.components.buttonRound.props.btnIcon.name,
        description: Keys.category.components.buttonRound.props.btnIcon.description,
    }),
    prop_btnDisabled: Define_ComponentProp<boolean>({
        prop: "prop_btnDisabled",
        default: false,
        name: Keys.category.components.buttonRound.props.btnDisabled.name,
        description: Keys.category.components.buttonRound.props.btnDisabled.description,
    }),
    prop_buttonPadding: Define_ComponentProp<UtilStyle.TSizeExp>({
        prop: "prop_buttonPadding",
        default: UtilStyle.Css_SizeUnit(10, UtilConst.Units.PEXEL),
        name: Keys.category.components.buttonRound.props.buttonPadding.name,
        description: Keys.category.components.buttonRound.props.buttonPadding.description,
    }),
    prop_btnIconBackgroundColor: Define_ComponentProp<string | null>({
        prop: "prop_btnIconBackgroundColor",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
        name: Keys.category.components.buttonRound.props.btnIconBackgroundColor.name,
        description: Keys.category.components.buttonRound.props.btnIconBackgroundColor.description,
    }),
    prop_btnIconBackgroundColor_hover: Define_ComponentProp<string | null>({
        prop: "prop_btnIconBackgroundColor_hover",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_3),
        name: Keys.category.components.buttonRound.props.btnIconBackgroundColorHover.name,
        description: Keys.category.components.buttonRound.props.btnIconBackgroundColorHover.description,
    }),
    prop_btnIconBorderColor: Define_ComponentProp<string | null>({
        prop: "prop_btnIconBorderColor",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_3),
        name: Keys.category.components.buttonRound.props.btnIconBorderColor.name,
        description: Keys.category.components.buttonRound.props.btnIconBorderColor.description,
    }),
    prop_btnIconBorderColor_hover: Define_ComponentProp<string | null>({
        prop: "prop_btnIconBorderColor_hover",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
        name: Keys.category.components.buttonRound.props.btnIconBorderColorHover.name,
        description: Keys.category.components.buttonRound.props.btnIconBorderColorHover.description,
    }),
    prop_btnIconColor: Define_ComponentProp<string | null>({
        prop: "prop_btnIconColor",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
        name: Keys.category.components.buttonRound.props.btnIconColor.name,
        description: Keys.category.components.buttonRound.props.btnIconColor.description,
    }),
    prop_btnTitleColor: Define_ComponentProp<string | null>({
        prop: "prop_btnTitleColor",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_3),
        name: Keys.category.components.buttonRound.props.btnTitleColor.name,
        description: Keys.category.components.buttonRound.props.btnTitleColor.description,
    }),
    prop_btnTitleColor_hover: Define_ComponentProp<string | null>({
        prop: "prop_btnTitleColor_hover",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
        name: Keys.category.components.buttonRound.props.btnTitleColorHover.name,
        description: Keys.category.components.buttonRound.props.btnTitleColorHover.description,
    }),
    prop_btnClass: Define_ComponentProp<string[]>({
        prop: "prop_btnClass",
        default: [],
        name: Keys.category.components.buttonRound.props.btnClass.name,
        description: Keys.category.components.buttonRound.props.btnClass.description,
    }),
    prop_btnStyles: Define_ComponentProp<Record<string, string>>({
        prop: "prop_btnStyles",
        default: {},
        name: Keys.category.components.buttonRound.props.btnStyles.name,
        description: Keys.category.components.buttonRound.props.btnStyles.description,
    }),
    prop_btnIconContainerClass: Define_ComponentProp<string[]>({
        prop: "prop_btnIconContainerClass",
        default: [],
        name: Keys.category.components.buttonRound.props.btnIconContainerClass.name,
        description: Keys.category.components.buttonRound.props.btnIconContainerClass.description,
    }),
    prop_btnIconContainerStyles: Define_ComponentProp<Record<string, string>>({
        prop: "prop_btnIconContainerStyles",
        default: {},
        name: Keys.category.components.buttonRound.props.btnIconContainerStyles.name,
        description: Keys.category.components.buttonRound.props.btnIconContainerStyles.description,
    }),
    prop_btnIconClass: Define_ComponentProp<string[]>({
        prop: "prop_btnIconClass",
        default: [],
        name: Keys.category.components.buttonRound.props.btnIconClass.name,
        description: Keys.category.components.buttonRound.props.btnIconClass.description,
    }),
    prop_btnIconStyles: Define_ComponentProp<Record<string, string>>({
        prop: "prop_btnIconStyles",
        default: {},
        name: Keys.category.components.buttonRound.props.btnIconStyles.name,
        description: Keys.category.components.buttonRound.props.btnIconStyles.description,
    }),
    prop_btnTitleClass: Define_ComponentProp<string[]>({
        prop: "prop_btnTitleClass",
        default: [],
        name: Keys.category.components.buttonRound.props.btnTitleClass.name,
        description: Keys.category.components.buttonRound.props.btnTitleClass.description,
    }),
    prop_btnTitleStyles: Define_ComponentProp<Record<string, string>>({
        prop: "prop_btnTitleStyles",
        default: {},
        name: Keys.category.components.buttonRound.props.btnTitleStyles.name,
        description: Keys.category.components.buttonRound.props.btnTitleStyles.description,
    }),
} satisfies CoreComponents.ComponentProps;

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
