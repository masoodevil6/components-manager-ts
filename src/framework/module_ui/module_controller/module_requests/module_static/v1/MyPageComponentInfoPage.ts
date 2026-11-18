import * as CoreComponents from "@/core_components";
import * as CoreConfig from "@/core_configs";
import * as CoreEvent from "@/core_event";
import * as CoreLanguage from "@/core_languages";
import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import * as UiCategory from "@/ui_categories";
import * as UiIcons from "@/ui_icons";
import * as UtilConsts from "@/util_consts";
import * as UtilStyles from "@/util_styles";
import {CodeMirrorLanguage} from "../../../../module_components/lists/componentCodeMirror/Props";
import type {CodeMirrorRunContext} from "../../../../module_components/lists/componentCodeMirror/Props";
import * as ComponentCollapse from "../../../../module_components/lists/componentCollapse";
import * as ComponentJsonTree from "../../../../module_components/lists/componentJsonTree";
import {
    executeExampleSource,
    formatExampleSource,
    readComponentWorkflow,
} from "../../../../module_pages/pages/components/ClComponentDetailsPage";
import {RequestManager} from "../../class/RequestManager";
import {HttpStatusCode} from "@/util_consts";
import {RequestMethod} from "../../types/RequestMethod";

export const MY_PAGE_COMPONENT_INFO_PAGE_SOURCE = "framework.ui.controller.requests.static.v1.myPage.componentInfo.componentInfoPage";

export type ComponentInfoPageControllerParams = Record<string, unknown> & {
    componentName?: string | null;
    widget?: Record<string, unknown> | null;
};

/** Supplies the existing component-details content to the shared v2 page shell. */
export const componentInfoPage = (params: ComponentInfoPageControllerParams = {}) => {
    const componentName = getRequestedComponentName(params.componentName);
    const entry = CoreComponents.ComponentManager.list().find(({definition}) =>
        definition.name === componentName || definition.id === componentName,
    );

    if (!entry) {
        const content = CoreReactive.App.section({
            className: ["w-100", "p-3"],
            children: [
                CoreReactive.App.h2({children: ["Component not found"]}),
                CoreReactive.App.p({
                    className: ["text-muted"],
                    children: [`No component is registered as “${componentName}”.`],
                }),
            ],
        });
        return new RequestManager({
            state: HttpStatusCode.OK,
            status: true,
            messages: [`No component is registered as “${componentName}”.`],
            widget: params.widget ?? null,
            data: {
                content,
                sidebar: null,
                pageTitle: "Component not found",
                pageNav: componentPageNavigation(),
            },
            reference: {
                source: MY_PAGE_COMPONENT_INFO_PAGE_SOURCE,
                method: RequestMethod.INTERNAL,
                respondedAt: new Date(),
            },
        }).get();
    }

    const examples = CoreComponents.ComponentManager.getExamples(entry.definition.id);
    const workflowTree = new ComponentJsonTree.Component({
        styles: {width: "100%", minWidth: "0"},
        prop_data: readComponentWorkflow(entry),
        prop_initialExpandDepth: 4,
        prop_treeHorizontalScroll: true,
    } as any);
    const workflowCollapse = new ComponentCollapse.Component({
        prop_collapseTitle: "Component event workflow",
        prop_collapseIcon: UiIcons.Src.EventWorkflow.Definition,
        prop_collapseBody: workflowTree.getElement(),
        prop_collapseBodyIsOpen: false,
    } as any);
    const pageWorkflow = CoreEvent.Step({
        children: {
            showWorkflow: CoreEvent.Step({
                request: CoreEvent.Request(),
                response: CoreEvent.Response(),
            }),
        },
    });
    const exampleTargets: HTMLElement[] = [];
    const contentStyles = CoreObservable.App.computed((sizeName: any) => {
        const padding = UtilStyles.Css_Padding(sizeName) as any;
        return {
            height: UtilStyles.Css_SizeCalc(
                UtilStyles.Css_SizeUnit(100, UtilConsts.Units.VH) as any,
                UtilConsts.Operation.MINUS,
                UtilStyles.Css_Height(sizeName) as any,
                UtilConsts.Operation.MINUS,
                UtilStyles.Css_Margin(sizeName) as any,
                UtilConsts.Operation.MINUS,
                padding,
                UtilConsts.Operation.MINUS,
                padding,
                UtilConsts.Operation.MINUS,
                padding,
                UtilConsts.Operation.MINUS,
                padding,
                UtilConsts.Operation.MINUS,
                padding,
                UtilConsts.Operation.MINUS,
                padding,
            ),
            minHeight: "0",
            overflowY: "auto",
            overflowX: "hidden",
            boxSizing: "border-box",
        };
    }, [CoreConfig.Settings.SizeName.observable()]);
    const consumerPreviewUrl = new URL(
        "/internal-projects/consumer/component-preview.html",
        typeof window === "undefined" ? "http://localhost" : window.location.origin,
    );
    consumerPreviewUrl.searchParams.set("componentName", entry.definition.name);
    const initialExample = examples[0] ?? null;
    let selectedExample = initialExample;
    if (initialExample) consumerPreviewUrl.searchParams.set("exampleId", initialExample.id);
    const consumerPreview = UiCategory.UI.Fetch.Iframe({
        prop_url: `${consumerPreviewUrl.pathname}${consumerPreviewUrl.search}`,
        prop_width: "100%",
        prop_heightAuto: false,
        prop_widgetWidth: "100%",
        prop_widgetHeight: "360px",
        prop_iframeClass: ["d-block"],
        prop_iframeStyles: {width: "100%"},
        prop_componentBorderShow: true,
        prop_componentBorderColor: UtilStyles.Css_Color(UtilConsts.ColorMain.PRIMARY, UtilConsts.ColorGrad.GRADE_1),
        prop_componentBorderStyles: {overflow: "hidden"},
    } as any);
    const consumerPreviewElement = consumerPreview.getElement() as HTMLElement;
    const consumerFrame = consumerPreviewElement.querySelector<HTMLIFrameElement>("iframe");
    const consumerReportSummary = document.createElement("p");
    consumerReportSummary.className = "small text-muted mb-2";
    consumerReportSummary.dataset.consumerPerformanceSummary = "";
    consumerReportSummary.textContent = "Waiting for the Consumer measurement…";
    const consumerReportRows = new CoreObservable.App<Array<{metric: string; value: string}>>([]);
    const consumerReportTable = UiCategory.UI.Contents.Table({
        prop_header: [{id: "metric", content: "Metric"}, {id: "value", content: "Result"}],
        prop_order: ["metric", "value"],
        prop_data: consumerReportRows,
        prop_hasColNumber: false,
        prop_hasColSelector: false,
        prop_doColSelector: false,
        prop_tableClass: ["table", "table-sm", "table-striped", "mb-0"],
        prop_tableItemHeadStyles: {padding: "var(--paddingSmall)"},
        prop_tableItemBodyStyles: {padding: "var(--paddingSmall)", overflowWrap: "anywhere"},
    } as any);
    const consumerReportTableWrapper = document.createElement("div");
    consumerReportTableWrapper.className = "mt-3";
    consumerReportTableWrapper.dataset.consumerPerformanceTable = "";
    consumerReportTableWrapper.style.display = "none";
    consumerReportTableWrapper.style.overflowX = "auto";
    consumerReportTableWrapper.append(consumerReportTable.getElement());
    const consumerReportCharts = document.createElement("div");
    consumerReportCharts.className = "d-flex flex-row flex-wrap gap-3";
    consumerReportCharts.dataset.consumerPerformanceCharts = "";
    const consumerReportBody = CoreReactive.App.section({
        className: ["w-100", "mt-3"],
        children: [
            CoreReactive.App.h3({className: ["mb-2"], children: ["Consumer performance"]}),
            CoreReactive.App.p({
                className: ["small", "text-muted"],
                children: ["Status follows SvgReporter median thresholds. Benchmarks measure synchronous JavaScript; visible mount measures DOM replacement, not layout or paint. Exact values are listed below."],
            }),
            consumerReportCharts,
            consumerReportSummary,
        ],
    });
    let consumerReportComponents: Array<{dispose?: () => void}> = [];
    const renderConsumerReport = (report: any, consumer: any): void => {
        const benchmark = report?.benchmark;
        if (!benchmark || ![benchmark.min, benchmark.median, benchmark.p95, benchmark.max].every(Number.isFinite)) return;
        consumerReportComponents.forEach((component) => {
            try { component.dispose?.(); } catch { /* Keep later live reports available if a chart has already been disposed. */ }
        });
        const rating = getPerformanceRating(benchmark.median);
        const statusOptions = getPerformanceStatusOptions();
        const statistics = [
            {id: "minimum", title: "Min", value: benchmark.min},
            {id: "median", title: "Median", value: benchmark.median},
            {id: "p95", title: "P95", value: benchmark.p95},
            {id: "maximum", title: "Max", value: benchmark.max},
        ];
        const status = UiCategory.UI.Charts.Monitor.ChartStatus({
            classList: ["w-100", "mb-2"],
            prop_status: statusOptions,
            prop_value: rating.id,
        } as any);
        const lineChart = UiCategory.UI.Charts.Charts.ChartLiner({
            classList: ["w-100"],
            prop_axis: statistics.map(({id, title}) => ({id, value: title})),
            prop_x_title: "Benchmark statistic",
            prop_y_title: "Rating",
            prop_direction: "vertical",
            prop_animation: "none",
            prop_value: [{
                id: "consumer-render",
                title: "Consumer component render",
                color: rating.color,
                description: statistics.map(({title, value}) => `${title}: ${value.toFixed(2)} ms`).join(" · "),
                value: [...statistics]
                    .sort((first, second) => first.value - second.value)
                    .map(({id, value}) => ({x: id, y: getPerformanceRating(value).id})),
            }],
        } as any);
        consumerReportComponents = [status, lineChart];
        const statusChartContainer = document.createElement("div");
        statusChartContainer.style.flex = "1 1 320px";
        statusChartContainer.style.minWidth = "0";
        statusChartContainer.append(status.getElement());
        statusChartContainer.append(consumerReportTableWrapper);
        const lineChartContainer = document.createElement("div");
        lineChartContainer.style.flex = "1 1 320px";
        lineChartContainer.style.minWidth = "0";
        lineChartContainer.append(lineChart.getElement());
        consumerReportCharts.replaceChildren(statusChartContainer, lineChartContainer);

        const domCount = report.metrics?.find((metric: any) => metric.name === "domElementCount");
        const heapDelta = report.metrics?.find((metric: any) => metric.name === "memoryHeapDeltaMB");
        const heapSummary = heapDelta?.status === "measured" && Number.isFinite(heapDelta.value)
            ? `observed heap delta ${heapDelta.value.toFixed(2)} MB (diagnostic)`
            : "heap measurement unavailable";
        const transferSummary = `${(Number(consumer?.transferredBytes ?? 0) / 1024).toFixed(1)} KiB transferred / ${
            Number.isFinite(consumer?.decodedBytes) ? `${(consumer.decodedBytes / 1024).toFixed(1)} KiB decoded` : "decoded size unavailable"
        }`;
        const mountSummary = Number.isFinite(consumer?.visibleMountMs)
            ? `visible DOM mount: ${consumer.visibleMountMs.toFixed(2)} ms (single run)`
            : "visible DOM mount unavailable";
        consumerReportRows.set([
            {metric: "Measured runs + warm-up", value: `${benchmark.samples} + ${consumer?.warmup ?? 0}`},
            {metric: "Create median / p95", value: `${benchmark.median.toFixed(2)} / ${benchmark.p95.toFixed(2)} ms`},
            {metric: "Create min / max", value: `${benchmark.min.toFixed(2)} / ${benchmark.max.toFixed(2)} ms`},
            {metric: "Module load", value: `${Number(consumer?.moduleLoadMs ?? 0).toFixed(2)} ms`},
            {metric: "JavaScript resources", value: `${Number(consumer?.moduleResourceCount ?? 0)}`},
            {metric: "Transferred / decoded", value: transferSummary},
            {metric: "Visible DOM mount", value: mountSummary.replace("visible DOM mount: ", "")},
            {metric: "DOM descendants", value: `${domCount?.status === "measured" ? domCount.value : "unavailable"}`},
            {metric: "Heap delta (diagnostic)", value: heapSummary.replace("observed heap delta ", "")},
        ]);
        consumerReportSummary.textContent = "Consumer measurement complete.";
        consumerReportSummary.style.display = "none";
        consumerReportTableWrapper.style.display = "block";
    };
    const clearConsumerReport = (message: string): void => {
        consumerReportComponents.forEach((component) => {
            try { component.dispose?.(); } catch { /* Ignore a component that has already been disposed. */ }
        });
        consumerReportComponents = [];
        consumerReportCharts.replaceChildren();
        consumerReportRows.set([]);
        consumerReportTableWrapper.style.display = "none";
        consumerReportSummary.style.display = "";
        consumerReportSummary.textContent = message;
    };
    const receiveConsumerReport = (event: MessageEvent<unknown>): void => {
        if (event.source !== consumerFrame?.contentWindow || event.origin !== window.location.origin) return;
        const message = event.data as any;
        if (message?.componentName !== entry.definition.name) return;
        if (message.type === "component-manager:consumer-preview:error") {
            if (message.exampleId != null && message.exampleId !== (selectedExample?.id ?? null)) return;
            clearConsumerReport(`Consumer measurement failed: ${String(message.message ?? "Unknown error")}`);
            return;
        }
        if (
            message.type === "component-manager:consumer-preview:performance" &&
            message.exampleId === (selectedExample?.id ?? null)
        ) renderConsumerReport(message.report, message.consumer);
    };
    window.addEventListener("message", receiveConsumerReport);
    const sendExampleToConsumer = (example: typeof examples[number] | null): void => {
        selectedExample = example;
        clearConsumerReport("Measuring the selected Consumer example...");
        if (!consumerFrame?.contentWindow) return;
        consumerFrame.contentWindow.postMessage({
            type: "component-manager:consumer-preview:render",
            componentName: entry.definition.name,
            exampleId: example?.id ?? null,
            props: example?.consumerProps ?? {},
            hasExampleProps: example?.consumerProps != null,
        }, window.location.origin);
    };
    consumerFrame?.addEventListener("load", () => sendExampleToConsumer(selectedExample));
    const exampleSelector = examples.length
        ? UiCategory.UI.Inputs.InputSelectOption({
            classList: ["w-100", "mb-3"],
            prop_structureStyles: {width: "100%", minWidth: "0"},
            prop_name: "consumer-preview-example",
            prop_labelShow: true,
            prop_labelTitle: "Example",
            prop_itemSelected: initialExample?.id ?? null,
            prop_options: examples.map((example) => ({
                id: example.id,
                name: CoreLanguage.App.translate(example.name).get(),
            })),
        }, {
            SELECT_CHANGE: (_event: Event, _dataArgs: unknown, componentArgs: {VALUE?: string | number | null}) => {
                const selected = examples.find((example) => example.id === componentArgs?.VALUE) ?? null;
                sendExampleToConsumer(selected);
            },
        } as any).getElement() as HTMLElement
        : null;
    const consumerPreviewBody = CoreReactive.App.section({
        className: ["w-100"],
        children: [
            CoreReactive.App.p({
                className: ["small", "text-muted"],
                children: ["This component is loaded through the public lazy Consumer API in a separate frame."],
            }),
            ...(exampleSelector ? [exampleSelector] : []),
            consumerPreviewElement,
            consumerReportBody.getElement(),
        ],
    });
    const consumerPreviewCollapse = new ComponentCollapse.Component({
        prop_collapseTitle: "Consumer preview",
        prop_collapseBody: consumerPreviewBody.getElement(),
        prop_collapseBodyIsOpen: true,
    } as any);
    const content = CoreReactive.App.section({
        className: ["w-100", "p-3"],
        stylesBind: contentStyles as any,
        children: [
            consumerPreviewCollapse.getElement(),
            workflowCollapse.getElement(),
            CoreReactive.App.h3({className: ["mb-3"], children: ["Examples"]}),
            ...(examples.length
                ? examples.map((example, index) => {
                    const source = formatExampleSource(example.render);
                    const codeMirror = UiCategory.UI.Tools.Code.CodeMirror({
                        classList: ["w-100", "mb-3"],
                        prop_title: "Example code",
                        prop_language: CodeMirrorLanguage.JAVASCRIPT,
                        prop_canRun: true,
                        prop_value: source,
                        prop_editorHeight: "280px",
                        prop_run: (editedSource: string, _language: CodeMirrorLanguage, context?: CodeMirrorRunContext) =>
                            executeExampleSource(example.render, source, editedSource, context, {pageWorkflow}),
                    } as any);
                    queueMicrotask(() => codeMirror.run());
                    const card = UiCategory.UI.Contents.CardViewInfo({
                        classList: ["mb-3"],
                        prop_title: CoreLanguage.App.translate(example.name).get(),
                        prop_content: CoreReactive.App.section({
                            children: [
                                ...(example.description ? [
                                    CoreReactive.App.p({children: [CoreLanguage.App.translate(example.description).get()]}),
                                ] : []),
                                codeMirror.getElement(),
                            ],
                        }).getElement(),
                    });
                    const cardElement = card.getElement() as HTMLElement;
                    cardElement.id = `component-info-example-${index}`;
                    cardElement.style.scrollMarginTop = "var(--marginMedium)";
                    exampleTargets.push(cardElement);
                    return cardElement;
                })
                : [CoreReactive.App.p({className: ["text-muted"], children: ["No examples are available."]})]),
        ],
    });
    const sidebar = UiCategory.UI.Controllers.MyPage.Tools.sideBarMenu({
        title: "Examples",
        items: examples.map((example, index) => ({
            id: String(index),
            title: CoreLanguage.App.translate(example.name).get(),
            action: "scroll-to-example",
        })),
        methods: {
            SELECT_ITEM: (_event: Event, dataArgs: {ITEM?: {id?: string}}) => {
                const targetIndex = Number(dataArgs?.ITEM?.id);
                if (!Number.isInteger(targetIndex)) return;
                scrollToExample(exampleTargets[targetIndex]);
            },
        },
    });

    return new RequestManager({
        state: HttpStatusCode.OK,
        status: true,
        messages: [`Component details for ${entry.definition.name} are ready.`],
        widget: params.widget ?? null,
        data: {
            content,
            sidebar,
            pageTitle: entry.definition.name,
            pageNav: componentPageNavigation(),
        },
        reference: {
            source: MY_PAGE_COMPONENT_INFO_PAGE_SOURCE,
            method: RequestMethod.INTERNAL,
            respondedAt: new Date(),
        },
    }).get();
};

type PerformanceRating = {id: string; title: string; color: string};

function getPerformanceRating(milliseconds: number): PerformanceRating {
    if (milliseconds < 0.5) return {id: "excellent", title: "Excellent", color: "#4ecca3"};
    if (milliseconds < 1) return {id: "very-good", title: "Very good", color: "#7ee87a"};
    if (milliseconds < 5) return {id: "good", title: "Good", color: "#e8d838"};
    if (milliseconds < 50) return {id: "bad", title: "Bad", color: "#e8a838"};
    return {id: "very-bad", title: "Very bad", color: "#e85d75"};
}

function getPerformanceStatusOptions(): Array<PerformanceRating & {description: string}> {
    return [
        {id: "very-bad", title: "Very bad", color: "#e85d75", description: "Median render time: 50 ms or more"},
        {id: "bad", title: "Bad", color: "#e8a838", description: "Median render time: 5 ms to under 50 ms"},
        {id: "good", title: "Good", color: "#e8d838", description: "Median render time: 1 ms to under 5 ms"},
        {id: "very-good", title: "Very good", color: "#7ee87a", description: "Median render time: 0.5 ms to under 1 ms"},
        {id: "excellent", title: "Excellent", color: "#4ecca3", description: "Median render time: under 0.5 ms"},
    ];
}

function getRequestedComponentName(value: unknown): string {
    const provided = typeof value === "string" ? value.trim() : "";
    if (provided) return provided;
    const pathSegments = window.location.pathname.split("/").filter(Boolean);
    const segment = pathSegments[pathSegments.length - 1] ?? "";
    try {
        return decodeURIComponent(segment);
    } catch {
        return segment;
    }
}

function scrollToExample(target: HTMLElement | undefined): void {
    if (!target?.isConnected) return;

    const scrollMargin = Number.parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
    let ancestor = target.parentElement;
    while (ancestor && ancestor !== document.body && ancestor !== document.documentElement) {
        const styles = window.getComputedStyle(ancestor);
        const canScrollY = (styles.overflowY === "auto" || styles.overflowY === "scroll") &&
            ancestor.scrollHeight > ancestor.clientHeight;
        if (canScrollY) {
            const targetTop = target.getBoundingClientRect().top - ancestor.getBoundingClientRect().top + ancestor.scrollTop;
            ancestor.scrollTo({top: Math.max(0, targetTop - scrollMargin), behavior: "smooth"});
            return;
        }
        ancestor = ancestor.parentElement;
    }

    const scrollRoot = document.scrollingElement as HTMLElement | null ?? document.documentElement;
    const targetTop = target.getBoundingClientRect().top + scrollRoot.scrollTop;
    scrollRoot.scrollTo({top: Math.max(0, targetTop - scrollMargin), behavior: "smooth"});
}

function componentPageNavigation(): Array<{name: string; title: string}> {
    return [
        {name: "home", title: "Home"},
        {name: "components", title: "Components"},
    ];
}
