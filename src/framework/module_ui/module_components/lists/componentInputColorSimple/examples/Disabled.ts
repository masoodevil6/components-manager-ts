import type {ComponentExample} from "@/core_components";
import {ComponentInputColorSimple} from "../ComponentInputColorSimple";
import {Keys} from "../../../../module_categories/languages/keys/components/inputColorSimple";

export const DisabledExample: ComponentExample = {
    id: "input_color_simple_disabled",
    ...Keys.category.components.inputColorSimple.examples.disabled,
    render: () => new ComponentInputColorSimple({prop_labelTitle: "Color", prop_value: "#ef4444", prop_isDisable: true}).getElement() as HTMLElement,
};
