import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import * as UiIcons from "@/ui_icons";
import {Keys} from "../../../../module_categories/languages";

export const RecyclerViewExample: ComponentExample = {
    id: "button_round_recycler_view",
    name: Keys.category.components.buttonRound.examples.recyclerView.name,
    description: Keys.category.components.buttonRound.examples.recyclerView.description,
    render: (): HTMLElement => {
        const buttons = [
            UiCategory.UI.Fetch.Inputs.V1.ButtonRound({
                prop_workflowChildName: "setupAction",
                prop_btnTitle: "Set up",
                prop_btnIcon: UiIcons.Src.FileSetting.Definition,
            }, {
                CLICK: () => console.log("Set up clicked"),
            }),
            UiCategory.UI.Fetch.Inputs.V1.ButtonRound({
                prop_workflowChildName: "searchAction",
                prop_btnTitle: "Search",
                prop_btnIcon: UiIcons.Src.FileSearch.Definition,
            }, {
                CLICK: () => console.log("Search clicked"),
            }),
            UiCategory.UI.Fetch.Inputs.V1.ButtonRound({
                prop_workflowChildName: "siteAction",
                prop_btnTitle: "Open site",
                prop_btnIcon: UiIcons.Src.Site.Definition,
            }, {
                CLICK: () => console.log("Open site clicked"),
            }),
        ];

        return UiCategory.UI.Contents.RecyclerView({
            prop_formDirection: "horizontal",
            prop_formClass: ["flex-wrap", "justify-content-center"],
            prop_formStyles: {
                width: "100%",
                gap: "var(--marginMedium)",
            },
            prop_formComponents: buttons,
        }).getElement() as HTMLElement;
    },
};
