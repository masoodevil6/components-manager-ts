import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import * as UiIcons from "@/ui_icons";
import {Keys} from "../../../../module_categories/languages";

export const DisabledExample: ComponentExample = {
    id: "button_round_disabled",
    name: Keys.category.components.buttonRound.examples.disabled.name,
    description: Keys.category.components.buttonRound.examples.disabled.description,
    render: (): HTMLElement => UiCategory.UI.Fetch.Inputs.V1.ButtonRound({
        prop_btnTitle: "Set up",
        prop_btnIcon: UiIcons.Src.FileSetting.Definition,
        prop_btnDisabled: true,
    }).getElement() as HTMLElement,
};
