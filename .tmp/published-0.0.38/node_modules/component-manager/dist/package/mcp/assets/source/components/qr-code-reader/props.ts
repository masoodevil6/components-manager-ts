import * as CoreComponents from "@/core_components";
import {DefineProp} from "@/core_components";
import {Keys} from "../../../module_categories/languages/keys/components/qrCode";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";

const p = Keys.category.components.qrCode.props;
export const Props = {
    ...ComponentLabelTraitDefinition.props,
    prop_name: DefineProp<string>({prop: "prop_name", default: "", ...p.name}),
    prop_value: DefineProp<string>({prop: "prop_value", default: "", ...p.value}),
    prop_placeholder: DefineProp<string>({prop: "prop_placeholder", default: "", ...p.placeholder}),
    prop_fps: DefineProp<number>({prop: "prop_fps", default: 10, ...p.fps}),
    prop_qrbox: DefineProp<number>({prop: "prop_qrbox", default: 250, ...p.qrbox}),
    prop_formMinHeight: DefineProp<string>({prop: "prop_formMinHeight", default: "180px", ...p.formMinHeight}),
    prop_titleTabCamera: DefineProp<string>({prop: "prop_titleTabCamera", default: "", ...p.titleTabCamera}),
    prop_titleTabFile: DefineProp<string>({prop: "prop_titleTabFile", default: "", ...p.titleTabFile}),
    prop_titleTabInput: DefineProp<string>({prop: "prop_titleTabInput", default: "", ...p.titleTabInput}),
} satisfies CoreComponents.ComponentProps;

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
