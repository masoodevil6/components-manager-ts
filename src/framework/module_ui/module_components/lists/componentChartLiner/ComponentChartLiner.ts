import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import * as CoreLanguage from "@/core_languages";
import type {PartAttrDefault} from "@/core_components";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Keys} from "../../../module_categories/languages/keys/components/charts";
import {ComponentChartLinerBase} from "./ComponentChartLinerBase";
import {Schemas} from "./Schemas";
import {ChartLinerAnimation, ChartLinerDirection, type ChartAxisItem, type ChartLinerSeries, type PropsConfigType} from "./Props";
import type {MethodsConfigType} from "./Methods";
import type {TabType} from "../componentTabs/Props";
import {buildChartLinerModel, type ChartLinerModel} from "./Model";

const SVG_NS = "http://www.w3.org/2000/svg";
const VIEW_WIDTH = 720;
const VIEW_HEIGHT = 360;
const PLOT = {left: 86, right: 22, top: 22, bottom: 282};

type ChartLinerState = {
    axis: ChartAxisItem[];
    xTitle: string;
    yTitle: string;
    direction: ChartLinerDirection;
    animation: ChartLinerAnimation;
    series: ChartLinerSeries[];
    empty: string;
    emptyAxis: string;
    derivedAxisTitle: string;
    allSeries: string;
    tabsShow: boolean;
};

export class ComponentChartLiner extends ComponentChartLinerBase {
    private disposed = false;
    private activeAnimations: Animation[] = [];
    private tabsComponent: any = null;
    private tabsLoadPromise: Promise<void> | null = null;
    private selectedSeriesTabId = "all";

    constructor(config?: Partial<StructurePropsType & PropsConfigType>, methods?: MethodsConfigType<ComponentChartLiner>, identity?: {unique?: any; emit?: any; events?: Record<string, any> | null}) {
        super(identity);
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
    }

    override getElement(): HTMLElement { return super.getElement() as HTMLElement; }

    dispose(): void {
        if (this.disposed) return;
        this.disposed = true;
        this.cancelAnimations();
        this.tabsComponent?.dispose?.();
        this.tabsComponent = null;
        this.getScope().dispose();
    }

    override renderContentComponent(): CoreReactive.App {
        return this.executeSchemaPart(Schemas.ROOT.part, {});
    }

    override renderManagerComponent(part: string, attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>, extra?: any): CoreReactive.App {
        switch (part) {
            case ComponentStructureTrait.schemas.COMPONENT.part: return ComponentStructureTrait.renderComponentSchema(this, attrs, data);
            case ComponentStructureTrait.schemas.STRUCTURE.part: return ComponentStructureTrait.renderStructureSchema(this, attrs, data);
            case Schemas.ROOT.part: return this.renderRoot(attrs, data);
            default: return super.renderManagerComponent(part, attrs, data, extra);
        }
    }

    private renderRoot(attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const p = this._COMPONENT_PROPS_BIND;
        const k = Keys.category.components.charts.chartLiner;
        const root = CoreReactive.App.section({attrs: {...attrs}});
        const element = root.getElement() as HTMLElement;
        const filterContainer = document.createElement("div");
        filterContainer.dataset.chartLinerFilterContainer = "";
        const svg = document.createElementNS(SVG_NS, "svg");
        svg.setAttribute("viewBox", `0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`);
        svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
        svg.setAttribute("role", "img");
        svg.style.display = "block";
        svg.style.width = "100%";
        svg.style.height = "auto";
        svg.style.minHeight = "15rem";
        svg.dataset.chartLiner = "";

        const legend = document.createElement("div");
        legend.className = "d-flex flex-wrap gap-2 mt-2";
        legend.setAttribute("data-chart-liner-legend", "");
        element.append(filterContainer, svg, legend);

        const axisSource = data.prop_axis ?? p.prop_axis;
        const xTitleSource = data.prop_x_title ?? p.prop_x_title;
        const yTitleSource = data.prop_y_title ?? p.prop_y_title;
        const directionSource = data.prop_direction ?? p.prop_direction;
        const animationSource = data.prop_animation ?? p.prop_animation;
        const valueSource = data.prop_value ?? p.prop_value;
        const tabsShowSource = data.prop_tabsShow ?? p.prop_tabsShow;
        const emptyText = CoreLanguage.App.translate(k.empty);
        const emptyAxisText = CoreLanguage.App.translate(k.emptyAxis);
        const derivedAxisTitleText = CoreLanguage.App.translate(k.derivedAxisTitle);
        const allSeriesText = CoreLanguage.App.translate(k.allSeries);
        const state = CoreObservable.App.computed(
            (axis: ChartAxisItem[], xTitle: string, yTitle: string, direction: ChartLinerDirection, animation: ChartLinerAnimation, series: ChartLinerSeries[], tabsShow: boolean, empty: string, emptyAxis: string, derivedAxisTitle: string, allSeries: string): ChartLinerState => ({
                axis: Array.isArray(axis) ? axis : [], xTitle: xTitle ?? "", yTitle: yTitle ?? "",
                direction: direction === ChartLinerDirection.HORIZONTAL ? direction : ChartLinerDirection.VERTICAL,
                animation: Object.values(ChartLinerAnimation).includes(animation) ? animation : ChartLinerAnimation.NONE,
                series: Array.isArray(series) ? series : [], tabsShow: Boolean(tabsShow), empty, emptyAxis,
                derivedAxisTitle: derivedAxisTitle || "Derived result", allSeries: allSeries || "All",
            }),
            [axisSource, xTitleSource, yTitleSource, directionSource, animationSource, valueSource, tabsShowSource, emptyText, emptyAxisText, derivedAxisTitleText, allSeriesText],
            this.getScope(),
        );

        let previousDataSignature: string | null = null;
        let latestState: ChartLinerState | null = null;
        let render: (current: ChartLinerState) => void = () => {};
        const getSeriesTabs = (current: ChartLinerState): TabType[] => {
            const tabs: TabType[] = [{id: "all", title: current.allSeries}];
            const seen = new Set<string>();
            for (const item of current.series) {
                if (!item || typeof item.id !== "string" || item.id.length === 0 || seen.has(item.id)) continue;
                seen.add(item.id);
                tabs.push({id: `series:${item.id}`, title: item.title || item.id});
            }
            return tabs;
        };
        const syncTabs = (current: ChartLinerState) => {
            if (!current.tabsShow) {
                this.tabsComponent?.dispose?.();
                this.tabsComponent = null;
                this.selectedSeriesTabId = "all";
                filterContainer.replaceChildren();
                return;
            }

            if (this.selectedSeriesTabId !== "all") {
                const selectedId = this.selectedSeriesTabId.slice("series:".length);
                if (!current.series.some((item) => item?.id === selectedId)) this.selectedSeriesTabId = "all";
            }

            if (this.tabsComponent) {
                this.tabsComponent.set("prop_tabs", getSeriesTabs(current));
                this.tabsComponent.set("prop_tabSelected", this.selectedSeriesTabId);
                return;
            }
            if (this.tabsLoadPromise) return;

            this.tabsLoadPromise = import("../componentTabs/runtime").then(({Component}) => {
                this.tabsLoadPromise = null;
                if (this.disposed || !latestState?.tabsShow) return;
                this.tabsComponent = new Component({
                    prop_tabsView: "full_width",
                    prop_tabSelected: this.selectedSeriesTabId,
                    prop_tabs: getSeriesTabs(latestState),
                    prop_bodyStyles: {display: "none"},
                } as any, {
                    CLICK_TAB: (_event: Event, _dataArgs: any, componentArgs: {TAB_SELECTED: string | number | null}) => {
                        this.selectedSeriesTabId = String(componentArgs.TAB_SELECTED ?? "all");
                        if (latestState) render(latestState);
                    },
                } as any);
                const tabsElement = this.tabsComponent.getElement() as HTMLElement;
                tabsElement.dataset.chartLinerFilters = "";
                filterContainer.replaceChildren(tabsElement);
                if (latestState) render(latestState);
            }).catch(() => {
                this.tabsLoadPromise = null;
            });
        };
        render = (current: ChartLinerState) => {
            if (this.disposed) return;
            latestState = current;
            syncTabs(current);
            const visibleSeries = this.selectedSeriesTabId === "all"
                ? current.series
                : current.series.filter((item) => item?.id === this.selectedSeriesTabId.slice("series:".length));
            const model = buildChartLinerModel(current.axis, visibleSeries, current.direction);
            const signature = JSON.stringify([
                current.direction,
                model.primaryAxis.map((item) => item.id),
                model.series.map((item) => [item.id, item.points.map((point) => [point.xId, point.yId])]),
            ]);
            const shouldAnimate = current.animation !== ChartLinerAnimation.NONE && signature !== previousDataSignature && !this.prefersReducedMotion();
            previousDataSignature = signature;
            this.cancelAnimations();
            this.draw(svg, legend, model, current);
            if (shouldAnimate) this.animate(svg, current.animation);
        };

        render(state.get());
        state.subscribe(render, this.getScope());
        return root;
    }

    private draw(svg: SVGSVGElement, legend: HTMLDivElement, model: ChartLinerModel, state: ChartLinerState): void {
        svg.replaceChildren();
        const hasDerivedAxis = model.secondaryAxis.length > 0;
        const xTitle = state.xTitle || (!model.primaryIsX && hasDerivedAxis ? state.derivedAxisTitle : "");
        const yTitle = state.yTitle || (model.primaryIsX && hasDerivedAxis ? state.derivedAxisTitle : "");
        svg.setAttribute("aria-label", [xTitle, yTitle, ...model.series.map((item) => item.title)].filter(Boolean).join(". ") || "Line chart");
        const title = this.svgNode("title");
        title.textContent = svg.getAttribute("aria-label") || "Line chart";
        svg.appendChild(title);

        const plotWidth = VIEW_WIDTH - PLOT.left - PLOT.right;
        const plotHeight = PLOT.bottom - PLOT.top;
        const main = model.primaryAxis;
        const secondary = model.secondaryAxis.map((item) => ({id: item.id, label: item.value}));
        const xCategories = model.primaryIsX ? main.map((item) => ({id: item.id, label: item.value ?? ""})) : secondary;
        const yCategories = model.primaryIsX ? secondary : main.map((item) => ({id: item.id, label: item.value ?? ""}));
        const xPosition = (index: number, count: number) => PLOT.left + (count <= 1 ? 0.5 : index / (count - 1)) * plotWidth;
        const yPosition = (index: number, count: number) => PLOT.bottom - (count <= 1 ? 0.5 : index / (count - 1)) * plotHeight;
        const make = (tag: string, attributes: Record<string, string> = {}, text?: string): SVGElement => {
            const node = this.svgNode(tag);
            Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
            if (text !== undefined) node.textContent = text;
            svg.appendChild(node);
            return node;
        };

        make("line", {x1: String(PLOT.left), y1: String(PLOT.bottom), x2: String(VIEW_WIDTH - PLOT.right), y2: String(PLOT.bottom), stroke: "currentColor", "stroke-opacity": "0.45"});
        make("line", {x1: String(PLOT.left), y1: String(PLOT.top), x2: String(PLOT.left), y2: String(PLOT.bottom), stroke: "currentColor", "stroke-opacity": "0.45"});

        xCategories.forEach((item, index) => {
            const x = xPosition(index, xCategories.length);
            make("line", {x1: String(x), y1: String(PLOT.top), x2: String(x), y2: String(PLOT.bottom), stroke: "currentColor", "stroke-opacity": "0.10"});
            make("text", {x: String(x), y: String(PLOT.bottom + 20), "text-anchor": "middle", "font-size": "11", fill: "currentColor", "data-axis": "x", "data-axis-id": item.id}, item.label);
        });
        yCategories.forEach((item, index) => {
            const y = yPosition(index, yCategories.length);
            make("line", {x1: String(PLOT.left), y1: String(y), x2: String(VIEW_WIDTH - PLOT.right), y2: String(y), stroke: "currentColor", "stroke-opacity": "0.10"});
            make("text", {x: String(PLOT.left - 8), y: String(y + 4), "text-anchor": "end", "font-size": "11", fill: "currentColor", "data-axis": "y", "data-axis-id": item.id}, item.label);
        });

        make("text", {x: String(PLOT.left + plotWidth / 2), y: "344", "text-anchor": "middle", "font-size": "12", fill: "currentColor", "data-axis-title": "x"}, xTitle);
        make("text", {x: "18", y: String(PLOT.top + plotHeight / 2), transform: `rotate(-90 18 ${PLOT.top + plotHeight / 2})`, "text-anchor": "middle", "font-size": "12", fill: "currentColor", "data-axis-title": "y"}, yTitle);

        const colorFallbacks = ["#0d6efd", "#198754", "#dc3545", "#6f42c1", "#fd7e14"];
        const legendItems: HTMLElement[] = [];
        model.series.forEach((series, seriesIndex) => {
            const color = series.color || colorFallbacks[seriesIndex % colorFallbacks.length];
            const points = series.points;
            if (points.length > 0) {
                const d = points.map((point, index) => `${index === 0 ? "M" : "L"} ${xPosition(point.x, xCategories.length)} ${yPosition(point.y, yCategories.length)}`).join(" ");
                const path = make("path", {d, fill: "none", stroke: color, "stroke-width": "2.5", "stroke-linecap": "round", "stroke-linejoin": "round", "data-series-id": series.id, "data-point-count": String(points.length)}) as SVGPathElement;
                const pathTitle = this.svgNode("title");
                pathTitle.textContent = [series.title, series.description].filter(Boolean).join(": ");
                path.appendChild(pathTitle);
                points.forEach((point) => make("circle", {cx: String(xPosition(point.x, xCategories.length)), cy: String(yPosition(point.y, yCategories.length)), r: "4", fill: color, stroke: "Canvas", "stroke-width": "1.5", "data-series-id": series.id, "data-x-id": point.xId, "data-y-id": point.yId}));
            }
            const legendItem = document.createElement("span");
            legendItem.className = "d-inline-flex align-items-center gap-1 small";
            legendItem.title = series.description;
            legendItem.dataset.seriesId = series.id;
            const marker = document.createElement("span");
            marker.setAttribute("aria-hidden", "true");
            marker.style.width = "0.65rem";
            marker.style.height = "0.2rem";
            marker.style.backgroundColor = color;
            const label = document.createElement("span");
            label.textContent = series.title;
            legendItem.append(marker, label);
            legendItems.push(legendItem);
        });

        if (model.primaryAxis.length === 0) {
            make("text", {x: String(PLOT.left + plotWidth / 2), y: String(PLOT.top + plotHeight / 2), "text-anchor": "middle", "font-size": "13", fill: "currentColor"}, state.emptyAxis || "Set the primary axis categories to display the chart");
        } else if (model.series.every((series) => series.points.length === 0)) {
            make("text", {x: String(PLOT.left + plotWidth / 2), y: String(PLOT.top + plotHeight / 2), "text-anchor": "middle", "font-size": "13", fill: "currentColor"}, state.empty || "No data to display");
        }
        legend.replaceChildren(...(model.primaryAxis.length === 0 ? [] : legendItems));
    }

    private svgNode(tag: string): SVGElement {
        return document.createElementNS(SVG_NS, tag);
    }

    private prefersReducedMotion(): boolean {
        return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    private animate(svg: SVGSVGElement, mode: ChartLinerAnimation): void {
        if (typeof svg.animate !== "function") return;
        if (mode === ChartLinerAnimation.FADE) {
            this.activeAnimations.push(svg.animate([{opacity: 0}, {opacity: 1}], {duration: 280, easing: "ease-out"}));
            return;
        }
        if (mode === ChartLinerAnimation.DRAW) {
            svg.querySelectorAll<SVGPathElement>("path[data-series-id]").forEach((path, index) => {
                if (typeof path.getTotalLength !== "function") return;
                let length = 0;
                try { length = path.getTotalLength(); } catch { return; }
                if (!Number.isFinite(length) || length <= 0) return;
                path.style.strokeDasharray = String(length);
                path.style.strokeDashoffset = String(length);
                this.activeAnimations.push(path.animate([{strokeDashoffset: String(length)}, {strokeDashoffset: "0"}], {duration: 420, delay: index * 70, easing: "ease-out", fill: "forwards"}));
            });
        }
    }

    private cancelAnimations(): void {
        for (const animation of this.activeAnimations) animation.cancel();
        this.activeAnimations = [];
    }
}
