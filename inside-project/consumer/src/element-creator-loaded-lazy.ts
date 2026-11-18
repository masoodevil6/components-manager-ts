import {loadComponent} from "component-manager/lazy";
import "component-manager/bootstrap.css";
import "component-manager/styles.css";

type ResourceSample = {
    path: string;
    transferBytes: number;
    decodedBytes: number;
};

type InteractionSample = {
    label: string;
    role: string | null;
    tagName: string | null;
    elapsedMs: number;
    resourceCount: number;
    transferBytes: number;
    decodedBytes: number;
    resources: ResourceSample[];
};

const root = document.documentElement;
const interactionSamples: InteractionSample[] = [];
const quietWindowMs = 500;
const interactionTimeoutMs = 10000;

function resourceEntries(): PerformanceResourceTiming[] {
    return performance.getEntriesByType("resource") as PerformanceResourceTiming[];
}

function snapshotResources(entries = resourceEntries()): ResourceSample[] {
    return entries.map((entry) => ({
        path: new URL(entry.name).pathname,
        transferBytes: Number.isFinite(entry.transferSize) ? entry.transferSize : 0,
        decodedBytes: Number.isFinite(entry.decodedBodySize) ? entry.decodedBodySize : 0,
    }));
}

function captureNavigation(): void {
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (!navigation) return;
    const resources = snapshotResources();
    root.dataset.performanceNavigation = JSON.stringify({
        domReadyMs: navigation.domContentLoadedEventEnd - navigation.startTime,
        pageLoadMs: navigation.loadEventEnd - navigation.startTime,
        resourceCount: resources.length,
        transferBytes: navigation.transferSize + resources.reduce((total, entry) => total + entry.transferBytes, 0),
        decodedBytes: navigation.decodedBodySize + resources.reduce((total, entry) => total + entry.decodedBytes, 0),
    });
}

async function waitForResourceQuiet(): Promise<PerformanceResourceTiming[]> {
    const startedAt = performance.now();
    let entries = resourceEntries();
    let previousCount = entries.length;
    let quietSince = performance.now();
    while (performance.now() - startedAt < interactionTimeoutMs) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        entries = resourceEntries();
        if (entries.length !== previousCount) {
            previousCount = entries.length;
            quietSince = performance.now();
        }
        if (performance.now() - quietSince >= quietWindowMs) break;
    }
    return entries;
}

document.addEventListener("click", (event) => {
    const path = event.composedPath();
    const interactiveElement = path.find((item): item is HTMLElement =>
        item instanceof HTMLElement && item.matches("button,[role=button],[role=tab],[role=option],[role=combobox]"),
    );
    const clickedElement = interactiveElement ?? path.find((item): item is HTMLElement =>
        item instanceof HTMLElement && Boolean(item.innerText?.trim()),
    );
    const label = clickedElement?.getAttribute("aria-label") || clickedElement?.innerText?.trim().replace(/\s+/g, " ").slice(0, 100) || "unknown";
    const beforeCount = resourceEntries().length;
    const startedAt = performance.now();
    void waitForResourceQuiet().then((afterEntries) => {
        const resources = snapshotResources(afterEntries.slice(beforeCount));
        const largestResources = [...resources].sort((left, right) => right.transferBytes - left.transferBytes).slice(0, 16);
        interactionSamples.push({
            label,
            role: clickedElement?.getAttribute("role") ?? null,
            tagName: clickedElement?.tagName ?? null,
            elapsedMs: performance.now() - startedAt,
            resourceCount: resources.length,
            transferBytes: resources.reduce((total, entry) => total + entry.transferBytes, 0),
            decodedBytes: resources.reduce((total, entry) => total + entry.decodedBytes, 0),
            resources: largestResources,
        });
        root.dataset.performanceInteractions = JSON.stringify(interactionSamples);
    });
}, true);

const ready = document.querySelector<HTMLMetaElement>('meta[name="internal-project-ready"]');
if (ready) {
    new MutationObserver(() => {
        if (ready.content === "ready") captureNavigation();
    }).observe(ready, {attributes: true, attributeFilter: ["content"]});
}
window.addEventListener("load", () => setTimeout(captureNavigation, 0), {once: true});

async function mountElementCreatorLazy() {
const ElementCreator = await loadComponent("element-creator");
const creator = ElementCreator({
    prop_componentProperties: {
        prop_name: "consumer-element-creator",
        prop_labelTitle: "Consumer input",
        prop_placeholder: "Type something",
        prop_value: "ElementCreator via consumer",
    },
});
const openSettings = document.createElement("button");
openSettings.type = "button";
openSettings.textContent = "Open component settings";
openSettings.style.position = "relative";
openSettings.style.zIndex = "10000";
openSettings.addEventListener("click", (event) => creator.call_openSettings(event));

const app = document.querySelector("#app")!;
app.append(creator.getElement(), openSettings);
document.querySelector('meta[name="internal-project-ready"]')!.setAttribute("content", "ready");
}

void mountElementCreatorLazy();
