import type {ComponentExample} from "@/core_components";
import {DefaultExample} from "./Default";
import {ImmediateSelectionExample} from "./ImmediateSelection";
import {DisabledExample} from "./Disabled";
import {WithValidationExample} from "./WithValidation";

export const Examples = {
    Default: DefaultExample,
    ImmediateSelection: ImmediateSelectionExample,
    Disabled: DisabledExample,
    WithValidation: WithValidationExample,
} satisfies Record<string, ComponentExample>;
