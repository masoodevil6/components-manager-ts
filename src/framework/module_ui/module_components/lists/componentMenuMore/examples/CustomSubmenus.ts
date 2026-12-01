import type {ComponentExample} from "@/core_components";
import * as CoreReactive from "@/core_reactive";
import * as UiCategory from "@/ui_categories";
import * as UiIcons from "@/ui_icons";
import {Keys} from "../../../../module_categories/languages";
import {MenuMoreOrientation} from "../Props";

export const CustomProfileExample: ComponentExample = {
    id: "menu_more_custom_profile",
    name: Keys.category.components.menuMore.examples.customProfile.name,
    description: Keys.category.components.menuMore.examples.customProfile.description,
    render: (): HTMLElement => UiCategory.UI.Menus.MenuMore({
        prop_orientation: MenuMoreOrientation.VERTICAL,
        prop_items: [{
            type: "custom",
            id: "profile-panel",
            title: "Profile",
            icon: UiIcons.Src.UserEmail1.Definition,
            openOn: "click",
            width: "18rem",
            height: "11rem",
            render: ({close}) => CoreReactive.App.section({
                className: ["d-flex", "flex-column", "gap-2", "p-3"],
                styles: {width: "100%", height: "100%", boxSizing: "border-box"},
                children: [
                    CoreReactive.App.b({children: ["Alex Morgan"]}),
                    CoreReactive.App.span({children: ["Product designer · alex@example.com"]}),
                    CoreReactive.App.button({
                        attrs: {type: "button", class: "btn btn-primary mt-auto"},
                        children: ["Close panel"],
                        on: {click: close},
                    }),
                ],
            }),
        }],
    }).getElement() as HTMLElement,
};

export const CustomSearchExample: ComponentExample = {
    id: "menu_more_custom_search",
    name: Keys.category.components.menuMore.examples.customSearch.name,
    description: Keys.category.components.menuMore.examples.customSearch.description,
    render: (): HTMLElement => UiCategory.UI.Menus.MenuMore({
        prop_orientation: MenuMoreOrientation.VERTICAL,
        prop_items: [{
            type: "custom",
            id: "search-panel",
            title: "Search",
            icon: UiIcons.Src.FileSearch.Definition,
            openOn: "click",
            width: "22rem",
            height: "10rem",
            render: ({close}) => {
                const input = CoreReactive.App.input({
                    attrs: {type: "search", placeholder: "Search records"},
                    className: ["form-control"],
                });
                return CoreReactive.App.section({
                    className: ["d-flex", "flex-column", "gap-2", "p-3"],
                    styles: {width: "100%", height: "100%", boxSizing: "border-box"},
                    children: [
                        CoreReactive.App.b({children: ["Find a record"]}),
                        input,
                        CoreReactive.App.button({
                            attrs: {type: "button", class: "btn btn-primary mt-auto"},
                            children: ["Search"],
                            on: {click: () => {
                                console.log("Search query:", (input.getElement() as HTMLInputElement).value);
                                close();
                            }},
                        }),
                    ],
                });
            },
        }],
    }).getElement() as HTMLElement,
};

export const CustomScrollableExample: ComponentExample = {
    id: "menu_more_custom_scrollable",
    name: Keys.category.components.menuMore.examples.customScrollable.name,
    description: Keys.category.components.menuMore.examples.customScrollable.description,
    render: (): HTMLElement => UiCategory.UI.Menus.MenuMore({
        prop_orientation: MenuMoreOrientation.VERTICAL,
        prop_items: [{
            type: "custom",
            id: "recent-items-panel",
            title: "Recent items",
            openOn: "click",
            width: "17rem",
            height: "12rem",
            scrollMode: "menu",
            render: () => CoreReactive.App.section({
                className: ["d-flex", "flex-column", "p-2"],
                styles: {width: "100%", boxSizing: "border-box"},
                children: [
                    CoreReactive.App.b({className: ["px-2", "py-1"], children: ["Recent items"]}),
                    ...Array.from({length: 10}, (_, index) => CoreReactive.App.section({
                        className: ["px-2", "py-1", "border-top"],
                        children: [`Document ${index + 1}`],
                    })),
                ],
            }),
        }],
    }).getElement() as HTMLElement,
};
