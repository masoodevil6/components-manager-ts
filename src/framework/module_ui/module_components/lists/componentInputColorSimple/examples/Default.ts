import type {ComponentExample} from "@/core_components";
import {ComponentInputColorSimple} from "../ComponentInputColorSimple";
import {Keys} from "../../../../module_categories/languages/keys/components/inputColorSimple";

export const DefaultExample: ComponentExample = {
    id: "input_color_simple_default",
    ...Keys.category.components.inputColorSimple.examples.default,
    render: () => new ComponentInputColorSimple({prop_labelTitle: "Color", prop_value: "#8b5cf6"}).getElement() as HTMLElement,
};
