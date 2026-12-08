import type {ComponentExample} from "@/core_components";
import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import {Keys} from "../../../../module_categories/languages";
import {ComponentPageNumber} from "../ComponentPageNumber";

const k = Keys.category.components.pageNumber;
const example = (id: string, name: any, config: any): ComponentExample => ({
    id, name, description: k.description,
    render: () => new ComponentPageNumber(config).getElement() as HTMLElement,
});

export const Examples = {
    DEFAULT: example("page_number_default", k.examples.default.name, {prop_pageSelected: 3, prop_pageTotal: 12}),
    FEW_PAGES: example("page_number_few", k.examples.fewPages.name, {prop_pageSelected: 1, prop_pageTotal: 3, prop_pageGap: 2}),
    CUSTOM_COLORS: example("page_number_custom_colors", k.examples.customColors.name, {
        prop_pageSelected: 5, prop_pageTotal: 20,
        prop_backgroundColorSelected: "var(--errorColor1)",
        prop_backgroundColorSelected2: "var(--errorColor2)",
    }),
    RTL: example("page_number_rtl", k.examples.rtl.name, {prop_pageSelected: 4, prop_pageTotal: 10, styles: {direction: "rtl"}}),
    REACTIVE: {
        id: "page_number_reactive", name: k.examples.reactive.name, description: k.description,
        render: () => {
            const page = new CoreObservable.App(2);
            const component = new ComponentPageNumber({prop_pageSelected: page, prop_pageTotal: 15});
            return CoreReactive.App.div({children: [
                component.getElement(),
                CoreReactive.App.create("button", {
                    attrs: {type: "button"}, className: ["btn", "btn-secondary", "mt-2"],
                    children: ["Next page"],
                    on: {click: () => page.set(Math.min(15, page.get() + 1))},
                }),
            ]}).getElement();
        },
    },
} satisfies Record<string, ComponentExample>;
