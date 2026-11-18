import type {TCategoryComponentDefinition} from "@/ui_categories";
import {Keys} from "../../../../languages";

import {ChartLiner} from "./ChartLiner";

export const Definition: TCategoryComponentDefinition = {
    id: "charts",
    name: Keys.category.components.charts.chartsCategory.name,
    description: Keys.category.components.charts.chartsCategory.description,
    components: [ChartLiner],
};
