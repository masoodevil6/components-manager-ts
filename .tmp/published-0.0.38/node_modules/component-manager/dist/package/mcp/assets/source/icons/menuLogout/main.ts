import * as CoreReactive from "@/core_reactive";
import {IconDefinition} from "../../basic/interface";
import {Keys} from "../../languages";

export const Definition: IconDefinition = {
    title: Keys.icons.menuLogout.name,
    description: Keys.icons.menuLogout.description,
    viewBoxX: 24,
    viewBoxY: 24,
    render(context) {
        return [
            CoreReactive.App.svgRect({
                attrs: {x: "3.5", y: "3.5", width: "9.5", height: "17", rx: "1.8", fill: "none"},
                attrsBind: {
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                },
            }),
            CoreReactive.App.svgPath({
                attrs: {
                    d: "M9.5 12h10.5M16 8l4 4-4 4",
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                },
                attrsBind: {
                    fill: "none",
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                },
            }),
            CoreReactive.App.svgCircle({
                attrs: {cx: "10.2", cy: "12", r: "0.9"},
                attrsBind: {fill: context.primaryColor},
            }),
        ];
    },
};
