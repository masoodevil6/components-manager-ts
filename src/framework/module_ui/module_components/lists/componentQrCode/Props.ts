import * as CoreComponents from "@/core_components";
import {DefineProp} from "@/core_components";
import {Keys} from "../../../module_categories/languages/keys/components/qrCode";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";

const p = Keys.category.components.qrCode.props;
export const Props = {
    ...ComponentLabelTraitDefinition.props,
    prop_value: DefineProp<string>({prop: "prop_value", default: "", ...p.value}),
    prop_size: DefineProp<number>({prop: "prop_size", default: 4, ...p.size}),
    prop_version: DefineProp<number>({prop: "prop_version", default: 3, ...p.version}),
    prop_formClass: DefineProp<string[]>({prop: "prop_formClass", default: ["border", "rounded", "shadow-sm", "text-center"], ...p.formClass}),
    prop_formStyles: DefineProp<Record<string, string>>({prop: "prop_formStyles", default: {}, ...p.formStyles}),
} satisfies CoreComponents.ComponentProps;

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
