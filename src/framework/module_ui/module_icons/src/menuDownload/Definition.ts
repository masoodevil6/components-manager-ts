import * as CoreReactive from "@/core_reactive";
import {IconDefinition} from "../../basic/interface";
import {Keys} from "../../languages";

export const Definition: IconDefinition = {
    title: Keys.icons.menuDownload.name,
    description: Keys.icons.menuDownload.description,
    viewBoxX: 24,
    viewBoxY: 24,
    render(context) {
        return [CoreReactive.App.svgPath({
            attrs: {d: "M12 3v13m-5-5 5 5 5-5M4 15v5h16v-5", "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none"},
            attrsBind: {stroke: context.primaryColor, "stroke-width": context.strokeWidth},
        })];
    },
};
