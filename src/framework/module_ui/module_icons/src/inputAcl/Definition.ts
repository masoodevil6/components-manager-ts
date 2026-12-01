import * as CoreReactive from "@/core_reactive";
import {IconDefinition} from "../../basic/interface";
import {Keys} from "../../languages";

/** A searchable selection list represented by a square list and magnifier. */
export const Definition: IconDefinition = {
    title: Keys.icons.inputAcl.name,
    description: Keys.icons.inputAcl.description,
    viewBoxX: 24,
    viewBoxY: 24,
    render(context) {
        return [
            CoreReactive.App.svgRect({
                attrs: {x: "3", y: "3", width: "17", height: "18", rx: "2.5"},
                attrsBind: {
                    fill: context.secondaryColor,
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                },
            }),
            CoreReactive.App.svgPath({
                attrs: {d: "m5.5 7.5.8.8 1.4-1.6m2.3.8h4.5m-9 5 .8.8 1.4-1.6m2.3.8h3"},
                attrsBind: {
                    fill: "none",
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                },
            }),
            CoreReactive.App.svgCircle({
                attrs: {cx: "16", cy: "16", r: "3.1"},
                attrsBind: {
                    fill: context.secondaryColor,
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                },
            }),
            CoreReactive.App.svgLine({
                attrs: {x1: "18.3", y1: "18.3", x2: "22", y2: "22"},
                attrsBind: {
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                    "stroke-linecap": "round",
                },
            }),
        ];
    },
};
