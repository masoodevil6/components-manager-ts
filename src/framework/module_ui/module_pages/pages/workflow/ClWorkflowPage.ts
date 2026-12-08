import {Navigate} from "@/core_route";
import type {ITemplate} from "@/core_route";
import * as UiCategory from "@/ui_categories";
import {createWorkflowPageContent} from "./Content";

export class ClWorkflowPage implements ITemplate {
    render(): HTMLElement {
        const header = UiCategory.UI.Pages.Header.PageHeader({
            prop_pageTitle: "Workflow",
            prop_hasIconBack: true,
            prop_pageNav: [
                {name: "home", title: "Home"},
            ],
        }, {
            BACK: () => { Navigate("/"); },
            SELECT_NAV_ITEM: (_event: Event, args: any) => {
                if (args?.NAME === "home") Navigate("/");
            },
        } as any).getElement();
        const content = createWorkflowPageContent();
        return UiCategory.UI.Pages.Page({
            prop_header: header,
            prop_content: content.getElement(),
        } as any).getElement() as HTMLElement;
    }

    onLoad(_pageElement: HTMLElement): void {
    }
}
