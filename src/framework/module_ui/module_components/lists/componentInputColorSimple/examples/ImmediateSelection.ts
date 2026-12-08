import type {ComponentExample} from "@/core_components";
import {ComponentInputColorSimple} from "../ComponentInputColorSimple";
import {Keys} from "../../../../module_categories/languages/keys/components/inputColorSimple";

export const ImmediateSelectionExample: ComponentExample = {
    id: "input_color_simple_immediate",
    ...Keys.category.components.inputColorSimple.examples.immediate,
    render: () => new ComponentInputColorSimple({prop_labelTitle: "Color", prop_confirmSelection: false, prop_value: "#3b82f6"}).getElement() as HTMLElement,
};
