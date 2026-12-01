import * as CoreReactive from "@/core_reactive";
import {IconDefinition} from "../../basic/interface";
import {Keys} from "../../languages";

export const Definition: IconDefinition = {
    title: Keys.icons.menuFloat.name,
    description: Keys.icons.menuFloat.description,
    viewBoxX: 24,
    viewBoxY: 24,
    render(context) {
        return [
            [5, 5],
            [13, 5],
            [5, 13],
            [13, 13],
        ].map(([x, y]) => CoreReactive.App.svgRect({
            attrs: {
                x: String(x),
                y: String(y),
                width: "6",
                height: "6",
                rx: "1.1",
                fill: "none",
            },
            attrsBind: {
                stroke: context.primaryColor,
                "stroke-width": context.strokeWidth,
            },
        }));
    },
};
