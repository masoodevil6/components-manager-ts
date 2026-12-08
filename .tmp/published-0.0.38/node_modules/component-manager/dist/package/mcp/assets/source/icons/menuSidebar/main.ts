import * as CoreReactive from "@/core_reactive";
import {IconDefinition} from "../../basic/interface";
import {Keys} from "../../languages";

export const Definition: IconDefinition = {
    title: Keys.icons.menuSidebar.name,
    description: Keys.icons.menuSidebar.description,
    viewBoxX: 24,
    viewBoxY: 24,
    render(context) {
        return [
            CoreReactive.App.svgRect({
                attrs: {x: "3.5", y: "4.5", width: "17", height: "15", rx: "1.8", fill: "none"},
                attrsBind: {
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                },
            }),
            CoreReactive.App.svgLine({
                attrs: {x1: "10", y1: "5", x2: "10", y2: "19"},
                attrsBind: {
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                },
            }),
            ...[8, 12, 16].map((y) => CoreReactive.App.svgLine({
                attrs: {x1: "5.2", y1: String(y), x2: "8.3", y2: String(y)},
                attrsBind: {
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                    "stroke-linecap": "round",
                },
            })),
        ];
    },
};
