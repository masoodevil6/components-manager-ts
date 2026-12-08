import * as CoreReactive from "@/core_reactive";
import {IconDefinition} from "../../basic/interface";
import {Keys} from "../../languages";

export const Definition: IconDefinition = {
    title: Keys.icons.menuNested.name,
    description: Keys.icons.menuNested.description,
    viewBoxX: 24,
    viewBoxY: 24,
    render(context) {
        return [
            CoreReactive.App.svgLine({
                attrs: {x1: "5", y1: "5", x2: "20", y2: "5"},
                attrsBind: {
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                    "stroke-linecap": "round",
                },
            }),
            CoreReactive.App.svgLine({
                attrs: {x1: "6", y1: "5", x2: "6", y2: "19"},
                attrsBind: {
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                    "stroke-linecap": "round",
                },
            }),
            CoreReactive.App.svgLine({
                attrs: {x1: "6", y1: "12", x2: "9", y2: "12"},
                attrsBind: {
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                    "stroke-linecap": "round",
                },
            }),
            CoreReactive.App.svgLine({
                attrs: {x1: "10", y1: "12", x2: "20", y2: "12"},
                attrsBind: {
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                    "stroke-linecap": "round",
                },
            }),
            CoreReactive.App.svgLine({
                attrs: {x1: "6", y1: "19", x2: "9", y2: "19"},
                attrsBind: {
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                    "stroke-linecap": "round",
                },
            }),
            CoreReactive.App.svgLine({
                attrs: {x1: "10", y1: "19", x2: "17", y2: "19"},
                attrsBind: {
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                    "stroke-linecap": "round",
                },
            }),
        ];
    },
};
