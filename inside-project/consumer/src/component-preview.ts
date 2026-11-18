import {Framework, lazyComponentManifest} from "component-manager/lazy/framework";
import "component-manager/styles.css";
import {benchmark} from "../../../src/framework/module_performance/benchmarks/BenchmarkEngine";
import {createReport} from "../../../src/framework/module_performance/core/ReportBuilder";
import {toMetricValue} from "../../../src/framework/module_performance/core/PerformanceMetric";
import {ComponentMetric} from "../../../src/framework/module_performance/metrics/ComponentMetric";
import {DomMetric} from "../../../src/framework/module_performance/metrics/DomMetric";
import {MemoryMetric} from "../../../src/framework/module_performance/metrics/MemoryMetric";
import {RenderMetric} from "../../../src/framework/module_performance/metrics/RenderMetric";

type LazyComponentFactory = (...args: any[]) => any;
type LazyComponentEntry = {load?: () => Promise<LazyComponentFactory>; info?: {slug?: string}};
type ConsumerPreviewMessage = {
    type: "component-manager:consumer-preview:render";
    componentName: string;
    exampleId: string | null;
    props: Record<string, unknown>;
    hasExampleProps: boolean;
};
type ConsumerPerformanceMessage = {
    type: "component-manager:consumer-preview:performance";
    componentName: string;
    exampleId: string | null;
    report: ReturnType<typeof createReport>;
    consumer: {
        moduleLoadMs: number;
        moduleResourceCount: number;
        transferredBytes: number;
        decodedBytes: number;
        iterations: number;
        warmup: number;
        visibleMountMs: number;
    };
};

const requestedName = new URLSearchParams(location.search).get("componentName")?.trim() ?? "";
const host = document.querySelector<HTMLElement>("#app")!;
const status = document.querySelector<HTMLElement>("#preview-status")!;
const ready = document.querySelector<HTMLMetaElement>('meta[name="internal-project-ready"]');
let renderVersion = 0;
let componentFactory: LazyComponentFactory | null = null;
let currentComponent: {dispose?: () => void} | null = null;
let componentLoad: Promise<void> | null = null;
let consumerModuleMeasurement = {moduleLoadMs: 0, moduleResourceCount: 0, transferredBytes: 0, decodedBytes: 0};
const CONSUMER_BENCHMARK = {warmup: 2, iterations: 7};

function isRecord(value: unknown): value is Record<string, unknown> {
    return value != null && typeof value === "object" && !Array.isArray(value);
}

async function loadComponentFromConsumer(): Promise<void> {
    try {
        if (!requestedName) throw new Error("No component was selected for the Consumer preview.");

        const metadata = lazyComponentManifest.components.find((item) =>
            item.name === requestedName || item.id === requestedName || item.component === requestedName,
        );
        if (!metadata) throw new Error(`The Consumer API does not expose ${requestedName}.`);

        let entry: any = Framework.UI.Category.UI;
        for (const pathSegment of metadata.categoryPath.slice(1)) entry = entry?.[pathSegment];
        const componentEntry = entry as LazyComponentEntry | undefined;
        if (!componentEntry || typeof componentEntry.load !== "function" || componentEntry.info?.slug !== metadata.slug) {
            throw new Error(`Could not resolve the Consumer loader for ${requestedName}.`);
        }

        const resourceCountBefore = performance.getEntriesByType("resource").length;
        const loadStartedAt = performance.now();
        componentFactory = await componentEntry.load();
        consumerModuleMeasurement = {
            moduleLoadMs: performance.now() - loadStartedAt,
            ...measureNewModuleResources(resourceCountBefore),
        };
        document.documentElement.dataset.consumerComponent = metadata.slug;
    } catch (error) {
        const message = error instanceof Error ? error.message : "The Consumer preview could not load this component.";
        status.className = "small text-danger";
        status.setAttribute("role", "alert");
        status.textContent = message;
        document.documentElement.dataset.consumerComponentError = message;
        window.parent.postMessage({
            type: "component-manager:consumer-preview:error",
            componentName: requestedName,
            exampleId: null,
            message,
        }, window.location.origin);
    } finally {
        ready?.setAttribute("content", "ready");
        if (componentFactory) status.textContent = "Consumer API ready. Waiting for the selected example.";
    }
}

async function renderComponentFromConsumer(props: Record<string, unknown> = {}, exampleId: string | null = null, hasExampleProps = false): Promise<void> {
    const version = ++renderVersion;
    if (!componentLoad) componentLoad = loadComponentFromConsumer();
    await componentLoad;
    if (!componentFactory || version !== renderVersion) return;

    try {
        const report = measureConsumerComponent(props, exampleId);
        if (version !== renderVersion) return;
        const component = componentFactory(props);
        const element = component?.getElement?.();
        if (!(element instanceof HTMLElement)) throw new Error(`The Consumer factory for ${requestedName} did not return a component element.`);
        if (version !== renderVersion) {
            component?.dispose?.();
            return;
        }

        const previous = currentComponent;
        currentComponent = component;
        const mountStartedAt = performance.now();
        host.replaceChildren(element);
        const visibleMountMs = performance.now() - mountStartedAt;
        previous?.dispose?.();
        report.metrics.push({
            name: "visibleMountExecutionMs",
            value: visibleMountMs,
            unit: "ms",
            category: "execution",
            status: "measured",
        });
        host.dataset.componentName = requestedName;
        if (exampleId) host.dataset.exampleId = exampleId;
        else delete host.dataset.exampleId;
        status.className = hasExampleProps ? "small text-success" : "small text-muted";
        status.removeAttribute("role");
        status.textContent = hasExampleProps
            ? `Rendered ${requestedName} example ${exampleId} through the public lazy Consumer API.`
            : `Rendered ${requestedName} through the public lazy Consumer API. This example has no Consumer props configured yet.`;
        delete document.documentElement.dataset.consumerComponentError;
        const message: ConsumerPerformanceMessage = {
            type: "component-manager:consumer-preview:performance",
            componentName: requestedName,
            exampleId,
            report,
            consumer: {
                ...consumerModuleMeasurement,
                iterations: CONSUMER_BENCHMARK.iterations,
                warmup: CONSUMER_BENCHMARK.warmup,
                visibleMountMs,
            },
        };
        window.parent.postMessage(message, window.location.origin);
    } catch (error) {
        const message = error instanceof Error ? error.message : "The Consumer preview could not render this component.";
        status.className = "small text-danger";
        status.setAttribute("role", "alert");
        status.textContent = message;
        document.documentElement.dataset.consumerComponentError = message;
        window.parent.postMessage({
            type: "component-manager:consumer-preview:error",
            componentName: requestedName,
            exampleId,
            message,
        }, window.location.origin);
    }
}

function measureConsumerComponent(props: Record<string, unknown>, exampleId: string | null) {
    const instances: Array<{getElement?: () => HTMLElement; dispose?: () => void}> = [];
    const render = (): HTMLElement => {
        if (!componentFactory) throw new Error(`The Consumer factory for ${requestedName} is not ready.`);
        const instance = componentFactory(props);
        instances.push(instance);
        const element = instance?.getElement?.();
        if (!(element instanceof HTMLElement)) throw new Error(`The Consumer factory for ${requestedName} did not return a component element.`);
        return element;
    };
    const target = `${requestedName}/${exampleId ?? "default"}`;
    try {
        const benchmarkResult = benchmark(target, render, CONSUMER_BENCHMARK);
        const representativeElement = instances[instances.length - 1]?.getElement?.();
        if (!(representativeElement instanceof HTMLElement)) throw new Error("Could not read the measured Consumer component DOM.");
        const metrics = [
            toMetricValue(RenderMetric, render),
            toMetricValue(DomMetric, representativeElement),
            toMetricValue(ComponentMetric, representativeElement),
            toMetricValue(MemoryMetric, render),
        ];
        return createReport(target, benchmarkResult, metrics);
    } finally {
        for (const instance of instances) {
            try { instance.dispose?.(); } catch { /* A measurement should not leave earlier instances alive. */ }
        }
    }
}

function measureNewModuleResources(startIndex: number): {moduleResourceCount: number; transferredBytes: number; decodedBytes: number} {
    const entries = performance.getEntriesByType("resource").slice(startIndex);
    const moduleEntries = entries.filter((entry) => {
        const resource = entry as PerformanceResourceTiming;
        const path = resource.name.split(/[?#]/, 1)[0];
        return resource.initiatorType === "script" || /\.(?:m?js|tsx?)$/i.test(path);
    }) as PerformanceResourceTiming[];
    return {
        moduleResourceCount: moduleEntries.length,
        transferredBytes: moduleEntries.reduce((total, entry) => total + (Number.isFinite(entry.transferSize) ? entry.transferSize : 0), 0),
        decodedBytes: moduleEntries.reduce((total, entry) => total + (Number.isFinite(entry.decodedBodySize) ? entry.decodedBodySize : 0), 0),
    };
}

window.addEventListener("message", (event: MessageEvent<unknown>) => {
    if (event.source !== window.parent || event.origin !== window.location.origin) return;
    const message = event.data as Partial<ConsumerPreviewMessage> | null;
    if (
        !message ||
        message.type !== "component-manager:consumer-preview:render" ||
        message.componentName !== requestedName ||
        !isRecord(message.props)
    ) return;

    void renderComponentFromConsumer(message.props, typeof message.exampleId === "string" ? message.exampleId : null, message.hasExampleProps === true);
});

componentLoad = loadComponentFromConsumer();
void componentLoad;
