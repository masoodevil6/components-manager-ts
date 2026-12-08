import * as CoreReactive from "@/core_reactive";
import {IconDefinition} from "../../basic/interface";
import {Keys} from "../../languages";

export const Definition: IconDefinition = {
    title: Keys.icons.menuLanguage.name,
    description: Keys.icons.menuLanguage.description,
    viewBoxX: 24,
    viewBoxY: 24,
    render(context) {
        return [
            CoreReactive.App.svgCircle({
                attrs: {cx: "10", cy: "10", r: "7.5", fill: "none"},
                attrsBind: {stroke: context.primaryColor, "stroke-width": context.strokeWidth},
            }),
            CoreReactive.App.svgPath({
                attrs: {
                    d: "M10 2.5c2 2 3 4.5 3 7.5s-1 5.5-3 7.5M10 2.5C8 4.5 7 7 7 10s1 5.5 3 7.5M3 8h14M3.5 12h13",
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                },
                attrsBind: {fill: "none", stroke: context.primaryColor, "stroke-width": context.strokeWidth},
            }),
            CoreReactive.App.svgRect({
                attrs: {x: "13.5", y: "14", width: "10", height: "7.5", rx: "1.8"},
                attrsBind: {
                    fill: context.secondaryColor,
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                },
            }),
            CoreReactive.App.svgText({
                attrs: {
                    x: "18.5",
                    y: "19.3",
                    "text-anchor": "middle",
                    "font-size": "4.8",
                    "font-weight": "700",
                    "font-family": "Arial, sans-serif",
                },
                attrsBind: {fill: context.primaryColor},
                children: ["A文"],
            }),
        ];
    },
};
