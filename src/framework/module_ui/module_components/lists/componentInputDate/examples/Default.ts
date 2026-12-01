import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import {Keys} from "../../../../module_categories/languages";

export const DefaultExample: ComponentExample = {
    id: "input_date_with_icon",
    name: Keys.category.components.inputDate.examples.withIcon.name,
    description: Keys.category.components.inputDate.examples.withIcon.description,
    render: (): HTMLElement => UiCategory.UI.Inputs.InputDate({}, {}).getElement() as HTMLElement,
};
