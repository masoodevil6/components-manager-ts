import {ComponentExample} from "@/core_components";
import {DefaultExample} from "./Default";
import {ExplicitRtlExample} from "./ExplicitRtl";
import {CustomColorsExample} from "./CustomColors";
import {CustomAngleExample} from "./CustomAngle";
import {DescriptionExample} from "./Description";

export const Examples = {
    DEFAULT: DefaultExample,
    EXPLICIT_RTL: ExplicitRtlExample,
    CUSTOM_COLORS: CustomColorsExample,
    CUSTOM_ANGLE: CustomAngleExample,
    DESCRIPTION: DescriptionExample,
} satisfies Record<string, ComponentExample>;

export type ComponentTitleMagnificExamplesType = typeof Examples;
