import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import {Keys} from "../../../../module_categories/languages";

export const WithoutIconExample: ComponentExample = {
    id: "input_date_without_icon",
    name: Keys.category.components.inputDate.examples.withoutIcon.name,
    description: Keys.category.components.inputDate.examples.withoutIcon.description,
    render: (): HTMLElement => UiCategory.UI.Inputs.InputDate({prop_iconShow: false}, {}).getElement() as HTMLElement,
};
