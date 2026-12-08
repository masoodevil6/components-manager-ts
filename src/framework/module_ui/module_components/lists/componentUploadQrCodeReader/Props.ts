import * as CoreComponents from "@/core_components";
import {DefineProp} from "@/core_components";
import {Keys} from "../../../module_categories/languages/keys/components/qrCode";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";

const p = Keys.category.components.qrCode.props;
export const Props = {
    ...ComponentLabelTraitDefinition.props,
    prop_name: DefineProp<string>({prop: "prop_name", default: "upload_qr_code", ...p.name}),
    prop_value: DefineProp<string>({prop: "prop_value", default: "", ...p.value}),
    prop_placeholder: DefineProp<string>({prop: "prop_placeholder", default: "", ...p.placeholder}),
    prop_showInput: DefineProp<boolean>({prop: "prop_showInput", default: true, ...p.showInput}),
    prop_formHeight: DefineProp<number>({prop: "prop_formHeight", default: 150, ...p.formMinHeight}),
    prop_titleUpload: DefineProp<string>({prop: "prop_titleUpload", default: "", ...p.titleUpload}),
    prop_titleErrorScan: DefineProp<string>({prop: "prop_titleErrorScan", default: "", ...p.titleErrorScan}),
} satisfies CoreComponents.ComponentProps;

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
