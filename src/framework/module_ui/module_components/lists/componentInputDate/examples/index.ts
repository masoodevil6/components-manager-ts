import * as CoreComponents from "@/core_components";
import {DefaultExample} from "./Default";
import {WithoutIconExample} from "./WithoutIcon";
import {SolarCalendarExample} from "./SolarCalendar";

export const Examples = {
    WithIcon: DefaultExample,
    WithoutIcon: WithoutIconExample,
    SolarCalendar: SolarCalendarExample,
} satisfies Record<string, CoreComponents.ComponentExample>;
