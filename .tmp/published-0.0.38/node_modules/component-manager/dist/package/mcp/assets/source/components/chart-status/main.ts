import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import * as CoreLanguage from "@/core_languages";
import * as CoreConfig from "@/core_configs";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import type {PartAttrDefault} from "@/core_components";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Keys} from "../../../module_categories/languages/keys/components/charts";
import {ComponentChartStatusBase} from "./ComponentChartStatusBase";
import {Schemas} from "./Schemas";
import type {ChartStatusOption, PropsConfigType} from "./Props";
import type {MethodsConfigType} from "./Methods";

type StatusBorderCell = {
    component: any;
    borderColor: CoreObservable.App<string>;
    backgroundColor: CoreObservable.App<string>;
    element: HTMLElement;
};

export class ComponentChartStatus extends ComponentChartStatusBase {
    private disposed = false;
    private borderComponent: any = null;
    private borderLoadPromise: Promise<void> | null = null;
    private borderCells: StatusBorderCell[] = [];
    private statusScaleElement: HTMLElement | null = null;

    constructor(config?: Partial<StructurePropsType & PropsConfigType>, methods?: MethodsConfigType<ComponentChartStatus>, identity?: {unique?: any; emit?: any; events?: Record<string, any> | null}) {
        super(identity);
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
    }

    override getElement(): HTMLElement { return super.getElement() as HTMLElement; }

    dispose(): void {
        if (this.disposed) return;
        this.disposed = true;
        this.disposeBorderCells();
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
        const k = Keys.category.components.charts.monitor.chartStatus;
        const root = CoreReactive.App.section({attrs: {...attrs}});
        const element = root.getElement() as HTMLElement;
        const statusSource = data.prop_status ?? p.prop_status;
        const selectedSource = data.prop_value ?? p.prop_value;
        const emptyText = CoreLanguage.App.translate(k.empty);
        const statusLabel = CoreLanguage.App.translate(k.status);
        const cellMetrics = CoreObservable.App.computed(
            (sizeName: any, isRtl: boolean) => {
                const padding = UtilStyle.Css_Padding(sizeName);
                const dimension = UtilStyle.Css_SizeCalc(
                    padding as any,
                    UtilConst.Operation.ADD,
                    UtilStyle.Css_Height(sizeName) as any,
                    UtilConst.Operation.ADD,
                    padding as any,
                );
                const margin = UtilStyle.Css_Margin(sizeName);
                return {sizeName, dimension, marginLeft: isRtl ? margin : "0px", marginRight: isRtl ? "0px" : margin};
            },
            [CoreConfig.Settings.SizeName.observable(), CoreConfig.Settings.DirectionRtl.observable()],
            this.getScope(),
        );
        const borderPartStyles = CoreObservable.App.computed((metrics: ReturnType<typeof cellMetrics.get>) => ({
            display: "block",
            width: metrics.dimension,
            minWidth: metrics.dimension,
            maxWidth: metrics.dimension,
            height: metrics.dimension,
            minHeight: metrics.dimension,
            maxHeight: metrics.dimension,
            padding: "0",
            boxSizing: "border-box",
            boxShadow: "none",
            borderWidth: UtilStyle.Css_BorderWidth(metrics.sizeName),
            borderRadius: UtilStyle.Css_BorderRadius(metrics.sizeName),
        }), [cellMetrics], this.getScope());
        const applyCellLayout = (cell: HTMLElement, metrics = cellMetrics.get()) => Object.assign(cell.style, {
            display: "block",
            width: metrics.dimension,
            minWidth: metrics.dimension,
            maxWidth: metrics.dimension,
            height: metrics.dimension,
            minHeight: metrics.dimension,
            maxHeight: metrics.dimension,
            flex: `0 0 ${metrics.dimension}`,
            marginLeft: metrics.marginLeft,
            marginRight: metrics.marginRight,
            padding: "0",
            boxSizing: "border-box",
        });
        cellMetrics.subscribe((metrics) => {
            for (const cell of this.borderCells) applyCellLayout(cell.element, metrics);
        }, this.getScope());
        const scale = document.createElement("div");
        scale.dataset.chartStatusScale = "";
        scale.setAttribute("role", "meter");
        scale.setAttribute("aria-valuemin", "0");
        scale.style.display = "flex";
        scale.style.alignItems = "center";
        scale.style.gap = "0px";
        scale.style.marginBottom = "var(--marginSmall)";

        const title = document.createElement("b");
        title.dataset.chartStatusTitle = "";
        title.style.display = "block";

        const description = document.createElement("span");
        description.dataset.chartStatusDescription = "";
        description.style.display = "block";

        const summary = document.createElement("div");
        summary.append(title, description);
        element.append(scale, summary);
        this.statusScaleElement = scale;

        const state = CoreObservable.App.computed(
            (statuses: ChartStatusOption[], selectedId: string | null, empty: string, label: string) => ({statuses: Array.isArray(statuses) ? statuses : [], selectedId, empty, label}),
            [statusSource, selectedSource, emptyText, statusLabel],
            this.getScope(),
        );
        let latestState = state.get();
        let render: (current: typeof latestState) => void = () => {};
        render = (current) => {
            if (this.disposed) return;
            latestState = current;
            const statuses = current.statuses.filter((status) => status && typeof status.id === "string");
            const selectedIndex = statuses.findIndex((status) => status.id === current.selectedId);
            const selectedStatus = selectedIndex >= 0 ? statuses[selectedIndex] : null;
            const selectedColor = selectedStatus?.color || "currentColor";

            scale.setAttribute("aria-label", current.label || "Statuses");
            scale.setAttribute("aria-valuemax", String(statuses.length));
            scale.setAttribute("aria-valuenow", String(selectedIndex + 1));
            scale.setAttribute("aria-valuetext", selectedStatus
                ? [selectedStatus.title, selectedStatus.description].filter(Boolean).join(". ")
                : current.empty || "No status selected");

            title.textContent = selectedStatus?.title ?? "";
            title.style.color = selectedStatus?.color || "";
            title.hidden = !selectedStatus;
            title.dataset.statusId = selectedStatus?.id ?? "";
            description.textContent = selectedStatus?.description ?? "";
            description.hidden = !selectedStatus?.description;

            if (statuses.length === 0) {
                this.disposeBorderCells();
                scale.hidden = true;
                const emptyElement = document.createElement("span");
                emptyElement.className = "small text-muted";
                emptyElement.dataset.chartStatusEmpty = "";
                emptyElement.textContent = current.empty || "No statuses to display";
                element.querySelector("[data-chart-status-empty]")?.remove();
                element.appendChild(emptyElement);
                title.hidden = true;
                description.hidden = true;
                return;
            }

            scale.hidden = false;
            element.querySelector("[data-chart-status-empty]")?.remove();
            if (!this.borderComponent) {
                if (!this.borderLoadPromise) {
                    this.borderLoadPromise = import("../componentBorder/runtime").then(({Component}) => {
                        this.borderComponent = Component;
                        this.borderLoadPromise = null;
                        if (!this.disposed) render(latestState);
                    }).catch(() => {
                        this.borderLoadPromise = null;
                    });
                }
                return;
            }

            if (this.borderCells.length !== statuses.length) {
                this.disposeBorderCells();
                for (let index = 0; index < statuses.length; index++) {
                    const borderColor = new CoreObservable.App<string>(selectedColor);
                    const backgroundColor = new CoreObservable.App<string>("transparent");
                    const component = new this.borderComponent({
                        prop_content: "",
                        prop_borderClass: [],
                        prop_borderColor: borderColor,
                        prop_contentBackgroundColor: backgroundColor,
                        prop_borderStyles: borderPartStyles,
                    });
                    const borderElement = component.getElement() as HTMLElement;
                    borderElement.dataset.chartStatusCell = statuses[index].id;
                    borderElement.setAttribute("aria-hidden", "true");
                    applyCellLayout(borderElement);
                    const borderPart = borderElement.querySelector<HTMLElement>('[data-part-name="part-border"]');
                    if (borderPart) {
                        borderPart.setAttribute("aria-hidden", "true");
                    }
                    scale.appendChild(borderElement);
                    this.borderCells.push({component, borderColor, backgroundColor, element: borderElement});
                }
            }

            this.borderCells.forEach((cell, index) => {
                // prop_status order defines the level: the selected item and all prior items are active.
                const active = selectedIndex >= 0 && index <= selectedIndex;
                cell.borderColor.set(selectedColor);
                cell.backgroundColor.set(active ? selectedColor : "transparent");
                cell.element.dataset.active = String(active);
                cell.element.dataset.statusId = statuses[index].id;
            });
        };

        render(latestState);
        state.subscribe(render, this.getScope());
        return root;
    }

    private disposeBorderCells(): void {
        for (const cell of this.borderCells) cell.component.dispose?.();
        this.borderCells = [];
        this.statusScaleElement?.replaceChildren();
    }
}
