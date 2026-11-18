import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountLazyTable() {
    const tableEntry = Framework.UI.Category.UI.Contents.Table;
    const query = new URLSearchParams(location.search);
    const hasColumnSelector = query.get("columnSelector") !== "off";
    const tableConfig = {
        prop_header: [{id: "name", content: "Name"}, {id: "state", content: "State"}],
        prop_order: ["name", "state"],
        prop_data: [{name: "Button", state: "Ready"}],
        prop_hasColSelector: hasColumnSelector,
    };
    const mode = query.get("loadMode") === "factory" ? "factory" : "direct";
    if (document.readyState !== "complete") {
        await new Promise<void>((resolve) => window.addEventListener("load", () => resolve(), {once: true}));
    }
    const entriesBeforeLoad = performance.getEntriesByType("resource");
    const loadStartedAt = performance.now();
    let factoryReadyMs: number | null = null;
    let constructMs: number | null = null;
    const table = await (async () => {
        if (mode === "factory") {
            const TableFactory = await tableEntry.load();
            factoryReadyMs = performance.now() - loadStartedAt;
            const constructStartedAt = performance.now();
            const instance = TableFactory(tableConfig);
            constructMs = performance.now() - constructStartedAt;
            return instance;
        }
        return tableEntry.load(tableConfig);
    })();

    const instanceReadyAt = performance.now();
    document.querySelector("#app")!.appendChild(table.getElement());
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    const renderedAt = performance.now();
    await new Promise<void>((resolve) => {
        const timeoutAt = performance.now() + 5000;
        let lastResourceChangeAt = performance.now();
        let previousResourceCount = performance.getEntriesByType("resource").length;
        const checkForQuiet = () => {
            window.setTimeout(() => {
                const currentResourceCount = performance.getEntriesByType("resource").length;
                if (currentResourceCount !== previousResourceCount) {
                    previousResourceCount = currentResourceCount;
                    lastResourceChangeAt = performance.now();
                }
                if (performance.now() - lastResourceChangeAt >= 500 || performance.now() >= timeoutAt) {
                    resolve();
                } else {
                    checkForQuiet();
                }
            }, 50);
        };
        checkForQuiet();
    });
    const entriesAfterLoad = performance.getEntriesByType("resource");
    const priorResourceNames = new Set(entriesBeforeLoad.map((entry) => entry.name));
    const newlyLoadedResources = entriesAfterLoad
        .filter((entry) => !priorResourceNames.has(entry.name) && new URL(entry.name).pathname.includes("/assets/"))
        .map((entry) => {
            const resource = entry as PerformanceResourceTiming;
            return {path: new URL(resource.name).pathname, transferBytes: resource.transferSize};
        });
    document.documentElement.dataset.consumerLoadMetrics = JSON.stringify({
        mode,
        hasColumnSelector,
        factoryReadyMs,
        constructMs,
        instanceReadyMs: instanceReadyAt - loadStartedAt,
        loadToRenderMs: renderedAt - loadStartedAt,
        onDemandResourceSettleMs: performance.now() - renderedAt,
        onDemandTransferBytes: newlyLoadedResources.reduce((total, resource) => total + resource.transferBytes, 0),
        onDemandResourceCount: newlyLoadedResources.length,
        onDemandResources: newlyLoadedResources,
    });

    const repeatButton = document.querySelector<HTMLButtonElement>("#load-table-again")!;
    repeatButton.addEventListener("click", async () => {
        const startedAt = performance.now();
        const before = performance.getEntriesByType("resource");
        const transferBefore = before.reduce((total, entry) => total + entry.transferSize, 0);
        await tableEntry.load();
        const after = performance.getEntriesByType("resource");
        const transferAfter = after.reduce((total, entry) => total + entry.transferSize, 0);
        repeatButton.dataset.repeatLoadMs = String(performance.now() - startedAt);
        repeatButton.dataset.repeatResourceDelta = String(after.length - before.length);
        repeatButton.dataset.repeatTransferDelta = String(transferAfter - transferBefore);
    });
    document.querySelector('meta[name="internal-project-ready"]')!.setAttribute("content", "ready");
}

void mountLazyTable();
