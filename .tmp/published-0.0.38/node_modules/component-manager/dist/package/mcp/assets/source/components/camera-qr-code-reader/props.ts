import * as CoreComponents from "@/core_components";
import {DefineProp} from "@/core_components";
import {Keys} from "../../../module_categories/languages/keys/components/qrCode";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";

const p = Keys.category.components.qrCode.props;
export const Props = {
    ...ComponentLabelTraitDefinition.props,
    prop_name: DefineProp<string>({prop: "prop_name", default: "camera_qr_code", ...p.name}),
    prop_value: DefineProp<string>({prop: "prop_value", default: "", ...p.value}),
    prop_placeholder: DefineProp<string>({prop: "prop_placeholder", default: "", ...p.placeholder}),
    prop_showInput: DefineProp<boolean>({prop: "prop_showInput", default: true, ...p.showInput}),
    prop_fps: DefineProp<number>({prop: "prop_fps", default: 10, ...p.fps}),
    prop_qrbox: DefineProp<number>({prop: "prop_qrbox", default: 250, ...p.qrbox}),
    prop_formMinHeight: DefineProp<string>({prop: "prop_formMinHeight", default: "150px", ...p.formMinHeight}),
    prop_titleErrorNoCamera: DefineProp<string>({prop: "prop_titleErrorNoCamera", default: "", ...p.titleErrorNoCamera}),
    prop_titleErrorCameraPermission: DefineProp<string>({prop: "prop_titleErrorCameraPermission", default: "", ...p.titleErrorCameraPermission}),
    prop_titleBtnRetry: DefineProp<string>({prop: "prop_titleBtnRetry", default: "", ...p.titleBtnRetry}),
} satisfies CoreComponents.ComponentProps;

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
