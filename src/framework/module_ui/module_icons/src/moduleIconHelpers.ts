import * as CoreReactive from "@/core_reactive";
import type {IconDefinition} from "../basic/interface";

export type ModuleIconPath = {
    d: string;
    fill?: "primary" | "secondary";
};

/** Creates the shared, theme-aware outline style used by module icons. */
export function createModuleIcon(
    title: IconDefinition["title"],
    description: IconDefinition["description"],
    paths: readonly ModuleIconPath[],
): IconDefinition {
    return {
        title,
        description,
        viewBoxX: 24,
        viewBoxY: 24,
        render(context) {
            return paths.map(({d, fill}) => CoreReactive.App.svgPath({
                attrs: {
                    d,
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                },
                attrsBind: {
                    fill: fill === "primary"
                        ? context.primaryColor
                        : fill === "secondary"
                            ? context.secondaryColor
                            : "none",
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                },
            }));
        },
    };
}
