import * as CoreComponents from "@/core_components";
import {DefaultExample} from "./Default";
import {WithoutIconExample} from "./WithoutIcon";

export const Examples = {
    WithIcon: DefaultExample,
    WithoutIcon: WithoutIconExample,
} satisfies Record<string, CoreComponents.ComponentExample>;
