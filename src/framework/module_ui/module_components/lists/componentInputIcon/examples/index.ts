import type {ComponentExample} from "@/core_components";
import {ComponentInputIcon} from "../ComponentInputIcon";
import {Keys} from "../../../../module_categories/languages/keys/components/inputIcon";
import {CustomSelectorExample} from "./CustomSelector";
const e = Keys.category.components.inputIcon.examples;
export const Examples = {
    Default: {id: "input_icon_default", ...e.default, render: () => new ComponentInputIcon({prop_labelTitle: "Icon", prop_value: {icon: "statusSun", size: 32, primaryColor: "#3b82f6", secondaryColor: "#ffffff"}}).getElement() as HTMLElement},
    CustomSelector: CustomSelectorExample,
    Disabled: {id: "input_icon_disabled", ...e.disabled, render: () => new ComponentInputIcon({prop_isDisable: true, prop_value: {icon: "statusMoon", size: 24, primaryColor: null, secondaryColor: null}}).getElement() as HTMLElement},
} satisfies Record<string, ComponentExample>;
