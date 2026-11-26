import {ComponentExample} from "@/core_components";
import {DefaultExample} from "./Default";
import {DisabledExample} from "./Disabled";
import {CustomColorsExample} from "./CustomColors";

export const Examples = {
    DEFAULT: DefaultExample,
    DISABLED: DisabledExample,
    CUSTOM_COLORS: CustomColorsExample,
} satisfies Record<string, ComponentExample>;

export type ComponentButtonRoundExamplesType = typeof Examples;
