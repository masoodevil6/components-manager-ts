import {DefineProp} from "@/core_components";
import {Keys} from "../../../module_categories/languages/keys/components/charts";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";

const k = Keys.category.components.charts.chartLiner;

export enum ChartLinerDirection {
    HORIZONTAL = "horizontal",
    VERTICAL = "vertical",
}

export enum ChartLinerAnimation {
    NONE = "none",
    FADE = "fade",
    DRAW = "draw",
}

export type ChartAxisItem = {id: string; value?: string};
export type ChartLinerPointInput = {x: string; y: string};
export type ChartLinerSeries = {id: string; title: string; color: string; description: string; value: ChartLinerPointInput[]};

export const Props = {
    prop_axis: DefineProp<ChartAxisItem[]>({prop: "prop_axis", default: [], name: k.axis, description: k.description}),
    prop_x_title: DefineProp<string>({prop: "prop_x_title", default: "", name: k.xTitle, description: k.description}),
    prop_y_title: DefineProp<string>({prop: "prop_y_title", default: "", name: k.yTitle, description: k.description}),
    prop_direction: DefineProp<ChartLinerDirection>({prop: "prop_direction", default: ChartLinerDirection.VERTICAL, name: k.direction, description: k.description}),
    prop_animation: DefineProp<ChartLinerAnimation>({prop: "prop_animation", default: ChartLinerAnimation.NONE, name: k.animation, description: k.description}),
    prop_value: DefineProp<ChartLinerSeries[]>({prop: "prop_value", default: [], name: k.value, description: k.description}),
    prop_tabsShow: DefineProp<boolean>({prop: "prop_tabsShow", default: false, name: k.tabsShow, description: k.description}),
};

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
