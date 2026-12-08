import type {ComponentExample} from "@/core_components";
import {validates} from "@/util_validators";
import {ComponentInputColorSimple} from "../ComponentInputColorSimple";
import {Keys} from "../../../../module_categories/languages/keys/components/inputColorSimple";

export const WithValidationExample: ComponentExample = {
    id: "input_color_simple_validation",
    ...Keys.category.components.inputColorSimple.examples.validation,
    render: () => new ComponentInputColorSimple({prop_labelTitle: "Required color", prop_allowClear: false, prop_hasRules: true, prop_listRules: [new validates.NotEmpty()]}).getElement() as HTMLElement,
};
