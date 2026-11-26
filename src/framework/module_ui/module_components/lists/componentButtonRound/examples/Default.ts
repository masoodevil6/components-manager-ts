import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import * as UiIcons from "@/ui_icons";
import {Keys} from "../../../../module_categories/languages";

export const DefaultExample: ComponentExample = {
    id: "button_round_default",
    name: Keys.category.components.buttonRound.examples.default.name,
    description: Keys.category.components.buttonRound.examples.default.description,
    render: (): HTMLElement => UiCategory.UI.Fetch.Inputs.V1.ButtonRound({
        prop_btnTitle: "Set up",
        prop_btnIcon: UiIcons.Src.FileSetting.Definition,
    }, {
        CLICK: () => console.log("Set up clicked"),
    }).getElement() as HTMLElement,
};
