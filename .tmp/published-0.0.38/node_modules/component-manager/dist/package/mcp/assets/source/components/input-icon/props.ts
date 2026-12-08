import {DefineProp, type ComponentProps} from "@/core_components";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import {Keys} from "../../../module_categories/languages/keys/components/inputIcon";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";
import type {App as ReactiveElement} from "@/core_reactive";

/** Serializable selection. Icon is the framework icon directory name, e.g. statusSun. */
export type InputIconValue = {
    icon: string;
    size: number;
    primaryColor?: string | null;
    secondaryColor?: string | null;
    /** @deprecated Use primaryColor. Accepted for existing selections. */
    color?: string | null;
};
const p = Keys.category.components.inputIcon.props;
export const Props = {
    ...ComponentLabelTraitDefinition.props,
    prop_name: DefineProp<string | null>({prop: "prop_name", default: null, ...p.name}),
    prop_value: DefineProp<InputIconValue | null>({prop: "prop_value", default: null, ...p.value}),
    prop_isDisable: DefineProp<boolean>({prop: "prop_isDisable", default: false, ...p.isDisable}),
    prop_placeholder: DefineProp<string | null>({prop: "prop_placeholder", default: null, ...p.placeholder}),
    prop_menuSelector: DefineProp<HTMLElement | ReactiveElement | null>({prop: "prop_menuSelector", default: null, ...p.menuSelector}),
    prop_allowClear: DefineProp<boolean>({prop: "prop_allowClear", default: true, ...p.allowClear}),
} satisfies ComponentProps;
export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
