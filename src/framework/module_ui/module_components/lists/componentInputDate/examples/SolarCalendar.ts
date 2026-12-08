import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import {Keys} from "../../../../module_categories/languages";
import {InputDateType} from "../Props";

export const SolarCalendarExample: ComponentExample = {
    id: "input_date_solar_calendar",
    name: Keys.category.components.inputDate.examples.solarCalendar.name,
    description: Keys.category.components.inputDate.examples.solarCalendar.description,
    render: (): HTMLElement => UiCategory.UI.Inputs.InputDate({
        prop_name: "persianDate",
        prop_value: Math.floor(Date.now() / 1000),
        prop_type: InputDateType.SOLAR,
        prop_prevYears: 80,
        prop_nextYears: 10,
    }, {}).getElement() as HTMLElement,
};
