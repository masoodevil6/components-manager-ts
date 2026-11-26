import * as CoreReactive from "@/core_reactive";
import {IconDefinition} from "../../basic/interface";
import {Keys} from "../../languages";

export const Definition: IconDefinition = {
    title: Keys.icons.site.name,
    description: Keys.icons.site.description,
    viewBoxX: 24,
    viewBoxY: 24,
    render(context) {
        return [
            CoreReactive.App.svgCircle({
                attrs: {cx: "11", cy: "11", r: "8.5", fill: "none"},
                attrsBind: {stroke: context.primaryColor, "stroke-width": context.strokeWidth},
            }),
            CoreReactive.App.svgPath({
                attrs: {
                    d: "M11 2.5c2.2 2.3 3.3 5.1 3.3 8.5s-1.1 6.2-3.3 8.5M11 2.5C8.8 4.8 7.7 7.6 7.7 11s1.1 6.2 3.3 8.5M3.1 8h15.8M3.1 14h12.7",
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                },
                attrsBind: {fill: "none", stroke: context.primaryColor, "stroke-width": context.strokeWidth},
            }),
            CoreReactive.App.svgRect({
                attrs: {x: "14.5", y: "14.5", width: "8", height: "7", rx: "1.4"},
                attrsBind: {
                    fill: context.secondaryColor,
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                },
            }),
            CoreReactive.App.svgPath({
                attrs: {
                    d: "M14.8 16.8h7.4M16.4 18.4h1.1M19.1 18.4h1.1M16.4 20h4.1",
                    "stroke-linecap": "round",
                },
                attrsBind: {fill: "none", stroke: context.primaryColor, "stroke-width": context.strokeWidth},
            }),
        ];
    },
};
