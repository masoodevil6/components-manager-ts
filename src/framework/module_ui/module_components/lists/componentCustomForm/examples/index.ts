import {ComponentExample} from "@/core_components";
import {EditMode} from "./EditMode";
import {RunMode} from "./RunMode";
import {StepperMode} from "./StepperMode";
import {Validation} from "./Validation";

export const Examples = {
    EDIT_MODE: EditMode,
    RUN_MODE: RunMode,
    VALIDATION: Validation,
    STEPPER_MODE: StepperMode,
} satisfies Record<string, ComponentExample>;

export type ComponentCustomFormExamplesType = typeof Examples;
