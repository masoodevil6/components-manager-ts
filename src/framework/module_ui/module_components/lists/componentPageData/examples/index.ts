import type {ComponentExample} from "@/core_components";
import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import {Keys} from "../../../../module_categories/languages";
import {ComponentPageData} from "../ComponentPageData";

const k = Keys.category.components.pageData;
const example = (id: string, name: any, config: any): ComponentExample => ({
    id, name, description: k.description,
    render: () => new ComponentPageData(config).getElement() as HTMLElement,
});

export const Examples = {
    DEFAULT: example("page_data_default", k.examples.default.name, {prop_fromData: 1, prop_toData: 10, prop_totalData: 240}),
    PERSIAN: example("page_data_persian", k.examples.persian.name, {
        prop_fromData: 1, prop_toData: 10, prop_totalData: 240,
        prop_langSelected: "fa", styles: {direction: "rtl"},
    }),
    CUSTOM_COLORS: example("page_data_custom_colors", k.examples.customColors.name, {
        prop_fromData: 21, prop_toData: 30, prop_totalData: 96,
        prop_colorDescription: "var(--errorColor1)",
        prop_colorData: "var(--errorColor2)",
    }),
    REACTIVE: {
        id: "page_data_reactive", name: k.examples.reactive.name, description: k.description,
        render: () => {
            const total = new CoreObservable.App(120);
            const component = new ComponentPageData({prop_fromData: 1, prop_toData: 10, prop_totalData: total});
            return CoreReactive.App.div({children: [
                component.getElement(),
                CoreReactive.App.create("button", {
                    attrs: {type: "button"}, className: ["btn", "btn-secondary", "mt-2"],
                    children: ["Load more"],
                    on: {click: () => total.set(total.get() + 20)},
                }),
            ]}).getElement();
        },
    },
} satisfies Record<string, ComponentExample>;
