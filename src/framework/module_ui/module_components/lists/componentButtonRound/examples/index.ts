import {ComponentExample} from "@/core_components";
import {DefaultExample} from "./Default";
import {DisabledExample} from "./Disabled";
import {CustomColorsExample} from "./CustomColors";
import {RecyclerViewExample} from "./RecyclerView";

export const Examples = {
    DEFAULT: DefaultExample,
    DISABLED: DisabledExample,
    CUSTOM_COLORS: CustomColorsExample,
    RECYCLER_VIEW: RecyclerViewExample,
} satisfies Record<string, ComponentExample>;

export type ComponentButtonRoundExamplesType = typeof Examples;
