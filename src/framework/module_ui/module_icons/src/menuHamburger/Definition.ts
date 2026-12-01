import * as CoreReactive from "@/core_reactive";
import {IconDefinition} from "../../basic/interface";
import {Keys} from "../../languages";

export const Definition: IconDefinition = {
    title: Keys.icons.menuHamburger.name,
    description: Keys.icons.menuHamburger.description,
    viewBoxX: 24,
    viewBoxY: 24,
    render(context) {
        return [6, 12, 18].map((y) => CoreReactive.App.svgLine({
            attrs: {x1: "4", y1: String(y), x2: "20", y2: String(y)},
            attrsBind: {
                stroke: context.primaryColor,
                "stroke-width": context.strokeWidth,
                "stroke-linecap": "round",
            },
        }));
    },
};
