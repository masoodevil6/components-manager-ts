import * as CoreReactive from "@/core_reactive";
import type {IconDefinition} from "../basic/interface";

const LETTER_PATHS: Record<string, string> = {
    A: "M0 7 L2.5 0 L5 7 M1 4.25 H4",
    E: "M5 0 H0 V7 H5 M0 3.5 H4",
    F: "M0 7 V0 H5 M0 3.5 H4",
    H: "M0 0 V7 M5 0 V7 M0 3.5 H5",
    N: "M0 7 V0 L5 7 V0",
    R: "M0 7 V0 H3.1 C5.6 0 5.6 3.5 3.1 3.5 H0 M2.5 3.5 L5 7",
    S: "M5 0 H1.5 C-0.5 0 -0.5 3.5 1.5 3.5 H3.5 C5.5 3.5 5.5 7 3.5 7 H0",
    Z: "M0 0 H5 L0 7 H5",
};

const LETTER_SCALE = 1.7;
const LETTER_GAP = 1.5;
const LETTER_STEP = (5 + LETTER_GAP) * LETTER_SCALE;
const FIRST_LETTER_X = (24 - (LETTER_STEP + 5 * LETTER_SCALE)) / 2;
const LETTER_Y = (24 - 7 * LETTER_SCALE) / 2;

export function createLanguageIcon(
    title: IconDefinition["title"],
    description: IconDefinition["description"],
    languageCode: string,
): IconDefinition {
    const letters = [...languageCode.toUpperCase()];
    if (letters.length !== 2 || letters.some((letter) => !LETTER_PATHS[letter])) {
        throw new Error(`[LanguageIcon] Unsupported language code: ${languageCode}`);
    }

    return {
        title,
        description,
        viewBoxX: 24,
        viewBoxY: 24,
        render(context) {
            return letters.map((letter, index) => CoreReactive.App.svgPath({
                attrs: {
                    d: LETTER_PATHS[letter],
                    transform: `translate(${FIRST_LETTER_X + index * LETTER_STEP} ${LETTER_Y}) scale(${LETTER_SCALE})`,
                    fill: "none",
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                },
                attrsBind: {
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                },
            }));
        },
    };
}
