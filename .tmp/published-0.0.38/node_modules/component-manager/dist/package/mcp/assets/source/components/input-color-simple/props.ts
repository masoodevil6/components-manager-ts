import * as CoreComponents from "@/core_components";
import {DefineProp} from "@/core_components";
import type {ValidatorRule} from "@/util_validators";
import {Keys} from "../../../module_categories/languages/keys/components/inputColorSimple";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";

const p = Keys.category.components.inputColorSimple.props;
export const Props = {
    ...ComponentLabelTraitDefinition.props,
    prop_name: DefineProp<string | null>({prop: "prop_name", default: null, ...p.name}),
    prop_value: DefineProp<string | null>({prop: "prop_value", default: null, ...p.value}),
    prop_isDisable: DefineProp<boolean>({prop: "prop_isDisable", default: false, ...p.isDisable}),
    prop_placeholder: DefineProp<string | null>({prop: "prop_placeholder", default: null, ...p.placeholder}),
    prop_showColorName: DefineProp<boolean>({prop: "prop_showColorName", default: true, ...p.showColorName}),
    prop_allowClear: DefineProp<boolean>({prop: "prop_allowClear", default: true, ...p.allowClear}),
    prop_confirmSelection: DefineProp<boolean>({prop: "prop_confirmSelection", default: true, ...p.confirmSelection}),
    prop_hasRules: DefineProp<boolean>({prop: "prop_hasRules", default: false, ...p.hasRules}),
    prop_listRules: DefineProp<ValidatorRule[]>({prop: "prop_listRules", default: [], ...p.listRules}),
    prop_msgRules: DefineProp<Record<string, string> | null>({prop: "prop_msgRules", default: null, ...p.msgRules}),
    prop_isAbsoluteRule: DefineProp<boolean>({prop: "prop_isAbsoluteRule", default: false, ...p.isAbsoluteRule}),
} satisfies CoreComponents.ComponentProps;

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
