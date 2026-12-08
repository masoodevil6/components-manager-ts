import * as CoreComponents from "@/core_components";
import * as CoreObservable from "@/core_observable";
import {DefineProp as Define_ComponentProp} from "@/core_components";
import * as UtilStyle from "@/util_styles";
import * as UtilConst from "@/util_consts";
import {Keys} from "../../../module_categories/languages/keys/components/inputAcl";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import type {ComponentLabelPropsType} from "../../traits/componentLabelTrait/Trait";
import type {ValidatorRule} from "@/util_validators";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";
import type {IconDefinition} from "../../../module_icons/basic/interface";
import {Definition as FileSearchIcon} from "../../../module_icons/src/fileSearch/Definition";
import {Definition as InputAclIcon} from "../../../module_icons/src/inputAcl/Definition";

export type AclItem = {id: string | number; name: string};
export const AclSourceType = {SERVER:"server", STATIC:"static"} as const;
export type AclSourceType = typeof AclSourceType[keyof typeof AclSourceType];

export const Props = {
    prop_name: Define_ComponentProp<string>({prop:"prop_name", default:"", name:Keys.category.components.inputAcl.props.name.name, description:Keys.category.components.inputAcl.props.name.description}),
    prop_value: Define_ComponentProp<AclItem[] | CoreObservable.App<AclItem[]>>({prop:"prop_value", default:[], name:Keys.category.components.inputAcl.props.value.name, description:Keys.category.components.inputAcl.props.value.description}),
    prop_title: Define_ComponentProp<string>({prop:"prop_title", default:"", name:Keys.category.components.inputAcl.props.title.name, description:Keys.category.components.inputAcl.props.title.description}),
    prop_isDisable: Define_ComponentProp<boolean>({prop:"prop_isDisable", default:false, name:Keys.category.components.inputAcl.props.isDisable.name, description:Keys.category.components.inputAcl.props.isDisable.description}),
    prop_type: Define_ComponentProp<AclSourceType>({prop:"prop_type", default:AclSourceType.SERVER, name:Keys.category.components.inputAcl.props.sourceType.name, description:Keys.category.components.inputAcl.props.sourceType.description}),
    prop_list: Define_ComponentProp<AclItem[]>({prop:"prop_list", default:[], name:Keys.category.components.inputAcl.props.list.name, description:Keys.category.components.inputAcl.props.list.description}),
    prop_requestUrl: Define_ComponentProp<string>({prop:"prop_requestUrl", default:"", name:Keys.category.components.inputAcl.props.requestUrl.name, description:Keys.category.components.inputAcl.props.requestUrl.description}),
    prop_requestHeaders: Define_ComponentProp<HeadersInit | null>({prop:"prop_requestHeaders", default:null, name:Keys.category.components.inputAcl.props.requestHeaders.name, description:Keys.category.components.inputAcl.props.requestHeaders.description}),
    prop_requestData: Define_ComponentProp<Record<string, unknown>>({prop:"prop_requestData", default:{}, name:Keys.category.components.inputAcl.props.requestData.name, description:Keys.category.components.inputAcl.props.requestData.description}),
    prop_responseItemsPath: Define_ComponentProp<string>({prop:"prop_responseItemsPath", default:"", name:Keys.category.components.inputAcl.props.responseItemsPath.name, description:Keys.category.components.inputAcl.props.responseItemsPath.description}),
    prop_requestCount: Define_ComponentProp<number>({prop:"prop_requestCount", default:100, name:Keys.category.components.inputAcl.props.requestCount.name, description:Keys.category.components.inputAcl.props.requestCount.description}),
    prop_requestTimout: Define_ComponentProp<number>({prop:"prop_requestTimout", default:400, name:Keys.category.components.inputAcl.props.requestTimout.name, description:Keys.category.components.inputAcl.props.requestTimout.description}),
    prop_concat: Define_ComponentProp<string>({prop:"prop_concat", default:",", name:Keys.category.components.inputAcl.props.concat.name, description:Keys.category.components.inputAcl.props.concat.description}),
    prop_multiSelect: Define_ComponentProp<boolean>({prop:"prop_multiSelect", default:true, name:Keys.category.components.inputAcl.props.multiSelect.name, description:Keys.category.components.inputAcl.props.multiSelect.description}),
    prop_bodyHeight: Define_ComponentProp<number>({prop:"prop_bodyHeight", default:300, name:Keys.category.components.inputAcl.props.bodyHeight.name, description:Keys.category.components.inputAcl.props.bodyHeight.description}),
    prop_bodyTop: Define_ComponentProp<number>({prop:"prop_bodyTop", default:5, name:Keys.category.components.inputAcl.props.bodyTop.name, description:Keys.category.components.inputAcl.props.bodyTop.description}),
    prop_icon: Define_ComponentProp<IconDefinition | null>({prop:"prop_icon", default:InputAclIcon, name:Keys.category.components.inputAcl.props.icon.name, description:Keys.category.components.inputAcl.props.icon.description}),
    prop_iconColor: Define_ComponentProp<string | null>({prop:"prop_iconColor", default:null, name:Keys.category.components.inputAcl.props.iconColor.name, description:Keys.category.components.inputAcl.props.iconColor.description}),
    prop_iconSearch: Define_ComponentProp<IconDefinition | null>({prop:"prop_iconSearch", default:FileSearchIcon, name:Keys.category.components.inputAcl.props.iconSearch.name, description:Keys.category.components.inputAcl.props.iconSearch.description}),
    prop_iconSearchColor: Define_ComponentProp<string | null>({prop:"prop_iconSearchColor", default:null, name:Keys.category.components.inputAcl.props.iconSearchColor.name, description:Keys.category.components.inputAcl.props.iconSearchColor.description}),
    prop_backgroundColorHeaderList: Define_ComponentProp<string | null>({prop:"prop_backgroundColorHeaderList", default:null, name:Keys.category.components.inputAcl.props.backgroundColorHeaderList.name, description:Keys.category.components.inputAcl.props.backgroundColorHeaderList.description}),
    prop_backgroundColorBodyHeader: Define_ComponentProp<string | null>({prop:"prop_backgroundColorBodyHeader", default:null, name:Keys.category.components.inputAcl.props.backgroundColorBodyHeader.name, description:Keys.category.components.inputAcl.props.backgroundColorBodyHeader.description}),
    prop_backgroundColorBodyFoter: Define_ComponentProp<string | null>({prop:"prop_backgroundColorBodyFoter", default:null, name:Keys.category.components.inputAcl.props.backgroundColorBodyFoter.name, description:Keys.category.components.inputAcl.props.backgroundColorBodyFoter.description}),
    prop_borderColorSelector: Define_ComponentProp<string | null>({prop:"prop_borderColorSelector", default:null, name:Keys.category.components.inputAcl.props.borderColorSelector.name, description:Keys.category.components.inputAcl.props.borderColorSelector.description}),
    prop_btnColor: Define_ComponentProp<string | null>({prop:"prop_btnColor", default:null, name:Keys.category.components.inputAcl.props.btnColor.name, description:Keys.category.components.inputAcl.props.btnColor.description}),
    prop_itemAclColorUnSelected: Define_ComponentProp<string | null>({prop:"prop_itemAclColorUnSelected", default:null, name:Keys.category.components.inputAcl.props.itemAclColorUnSelected.name, description:Keys.category.components.inputAcl.props.itemAclColorUnSelected.description}),
    prop_itemAclIconColorUnSelected: Define_ComponentProp<string | null>({prop:"prop_itemAclIconColorUnSelected", default:null, name:Keys.category.components.inputAcl.props.itemAclIconColorUnSelected.name, description:Keys.category.components.inputAcl.props.itemAclIconColorUnSelected.description}),
    prop_itemAclBorderColorUnSelected: Define_ComponentProp<string | null>({prop:"prop_itemAclBorderColorUnSelected", default:UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY,UtilConst.ColorGrad.GRADE_1), name:Keys.category.components.inputAcl.props.itemAclBorderColorUnSelected.name, description:Keys.category.components.inputAcl.props.itemAclBorderColorUnSelected.description}),
    prop_itemAclBackgroundColorUnSelected: Define_ComponentProp<string | null>({prop:"prop_itemAclBackgroundColorUnSelected", default:UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY,UtilConst.ColorGrad.GRADE_4), name:Keys.category.components.inputAcl.props.itemAclBackgroundColorUnSelected.name, description:Keys.category.components.inputAcl.props.itemAclBackgroundColorUnSelected.description}),
    prop_itemAclColorUnSelectedHover: Define_ComponentProp<string | null>({prop:"prop_itemAclColorUnSelectedHover", default:null, name:Keys.category.components.inputAcl.props.itemAclColorUnSelectedHover.name, description:Keys.category.components.inputAcl.props.itemAclColorUnSelectedHover.description}),
    prop_itemAclBackgroundColorUnSelectedHover: Define_ComponentProp<string | null>({prop:"prop_itemAclBackgroundColorUnSelectedHover", default:null, name:Keys.category.components.inputAcl.props.itemAclBackgroundColorUnSelectedHover.name, description:Keys.category.components.inputAcl.props.itemAclBackgroundColorUnSelectedHover.description}),
    prop_itemAclColorSelected: Define_ComponentProp<string | null>({prop:"prop_itemAclColorSelected", default:null, name:Keys.category.components.inputAcl.props.itemAclColorSelected.name, description:Keys.category.components.inputAcl.props.itemAclColorSelected.description}),
    prop_itemAclIconColorSelected: Define_ComponentProp<string | null>({prop:"prop_itemAclIconColorSelected", default:null, name:Keys.category.components.inputAcl.props.itemAclIconColorSelected.name, description:Keys.category.components.inputAcl.props.itemAclIconColorSelected.description}),
    prop_itemAclBorderColorSelected: Define_ComponentProp<string | null>({prop:"prop_itemAclBorderColorSelected", default:UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY,UtilConst.ColorGrad.GRADE_1), name:Keys.category.components.inputAcl.props.itemAclBorderColorSelected.name, description:Keys.category.components.inputAcl.props.itemAclBorderColorSelected.description}),
    prop_itemAclBackgroundColorSelected: Define_ComponentProp<string | null>({prop:"prop_itemAclBackgroundColorSelected", default:null, name:Keys.category.components.inputAcl.props.itemAclBackgroundColorSelected.name, description:Keys.category.components.inputAcl.props.itemAclBackgroundColorSelected.description}),
    prop_itemAclColorSelectedHover: Define_ComponentProp<string | null>({prop:"prop_itemAclColorSelectedHover", default:null, name:Keys.category.components.inputAcl.props.itemAclColorSelectedHover.name, description:Keys.category.components.inputAcl.props.itemAclColorSelectedHover.description}),
    prop_itemAclBackgroundColorSelectedHover: Define_ComponentProp<string | null>({prop:"prop_itemAclBackgroundColorSelectedHover", default:null, name:Keys.category.components.inputAcl.props.itemAclBackgroundColorSelectedHover.name, description:Keys.category.components.inputAcl.props.itemAclBackgroundColorSelectedHover.description}),
    prop_hasRules: Define_ComponentProp<boolean>({prop:"prop_hasRules", default:false, name:Keys.category.components.inputAcl.props.hasRules.name, description:Keys.category.components.inputAcl.props.hasRules.description}),
    prop_isAbsoluteRule: Define_ComponentProp<boolean>({prop:"prop_isAbsoluteRule", default:false, name:Keys.category.components.inputAcl.props.isAbsoluteRule.name, description:Keys.category.components.inputAcl.props.isAbsoluteRule.description}),
    prop_listRules: Define_ComponentProp<ValidatorRule[]>({prop:"prop_listRules", default:[], name:Keys.category.components.inputAcl.props.listRules.name, description:Keys.category.components.inputAcl.props.listRules.description}),
    prop_msgRules: Define_ComponentProp<Record<string,string>>({prop:"prop_msgRules", default:{}, name:Keys.category.components.inputAcl.props.msgRules.name, description:Keys.category.components.inputAcl.props.msgRules.description}),
    ...ComponentLabelTraitDefinition.props,
} satisfies CoreComponents.ComponentProps;

export type PropsType = ExtractPropsType<typeof Props> & ComponentLabelPropsType;
export type PropsConfigType = ExtractPropsConfigType<typeof Props> & ExtractPropsConfigType<typeof ComponentLabelTraitDefinition.props>;
