import {DefineProp} from "@/core_components";
import {Keys} from "../../../module_categories/languages/keys/components/charts";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";

const k = Keys.category.components.charts.monitor.chartStatus;

export type ChartStatusOption = {
    id: string;
    title?: string;
    color: string;
    description?: string;
};

export const Props = {
    // Array order defines the level: the selected status and all preceding cells are filled.
    prop_status: DefineProp<ChartStatusOption[]>({prop: "prop_status", default: [], name: k.status, description: k.description}),
    // Selects the status whose color, title, and description are shown.
    prop_value: DefineProp<string | null>({prop: "prop_value", default: null, name: k.value, description: k.description}),
};

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
