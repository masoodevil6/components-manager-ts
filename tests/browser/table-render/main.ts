import {Consumer} from "../../../src/consumer";
import {ComponentTable} from "../../../src/framework/module_ui/module_components/lists/componentTable/ComponentTable";
import {TableSelectedType} from "../../../src/framework/module_ui/module_components/lists/componentTable/Props";
import "../../../src/files/styles/bootstrap.css";

const host = document.querySelector<HTMLElement>("#table")!;
const app = Consumer.create({id: "table-render-performance"});
let table: ComponentTable | null = null;
const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
const summary = (values: number[]) => {
    const sorted = [...values].sort((a, b) => a - b);
    return {median: sorted[Math.floor(sorted.length / 2)], p95: sorted[Math.ceil(sorted.length * .95) - 1]};
};

async function run(rowCount = 100, samples = 30) {
    table?.dispose();
    host.replaceChildren();
    let renderedCells = 0;
    const columns = Array.from({length: 10}, (_, index) => `c${index}`);
    const data = Array.from({length: rowCount}, (_, index) => Object.fromEntries(columns.map((id) => [id, `${index}:${id}`])));
    const mountStart = performance.now();
    app.events.run(() => {
        table = new ComponentTable({
            prop_hasColNumber: false,
            prop_hasColSelector: false,
            prop_valueType: TableSelectedType.BOTH,
            prop_header: columns.map((id) => ({id, renderCell: (row) => {
                renderedCells++;
                const span = document.createElement("span");
                span.textContent = String(row[id]);
                return span;
            }})),
            prop_data: data,
        });
        host.append(table.getElement());
    });
    const mountSyncMs = performance.now() - mountStart;
    await frame();
    await frame();
    const mountThroughFrameMs = performance.now() - mountStart;
    const tbody = host.querySelector("tbody")!;
    // Hold a node from an unrelated row to detect replacements.
    const originalRow = tbody.rows[rowCount - 1];
    const durations: number[] = [];
    const throughFrame: number[] = [];
    let addedNodes = 0;
    let removedNodes = 0;
    for (let i = 0; i < samples + 3; i++) {
        const observer = new MutationObserver(() => {});
        observer.observe(tbody, {childList: true, subtree: true});
        const start = performance.now();
        app.events.run(() => {
            const target = tbody.rows[i % 2].cells[i % 2].firstElementChild as HTMLElement;
            target.click();
        });
        const syncMs = performance.now() - start;
        const records = observer.takeRecords();
        observer.disconnect();
        await frame();
        await frame();
        if (i >= 3) {
            durations.push(syncMs);
            throughFrame.push(performance.now() - start);
            for (const record of records) {
                addedNodes += record.addedNodes.length;
                removedNodes += record.removedNodes.length;
            }
        }
    }
    const result = {
        rowCount, columns: columns.length, samples, warmup: 3,
        mountSyncMs, mountThroughFrameMs,
        selectionSyncMs: summary(durations), selectionThroughFrameMs: summary(throughFrame),
        addedNodes, removedNodes, renderedCells,
        unrelatedRowPreserved: originalRow === tbody.rows[rowCount - 1],
        userAgent: navigator.userAgent, hardwareConcurrency: navigator.hardwareConcurrency,
        viewport: {width: innerWidth, height: innerHeight, devicePixelRatio},
        note: "Two animation frames are a presentation proxy, not an exact paint timestamp. Node mutations count inserted/removed roots, not all descendants. Mount is one sample.",
    };
    document.querySelector("#result")!.textContent = JSON.stringify(result, null, 2);
    return result;
}

async function runPagination(rowCount = 1000, pageSize: number | null = 25, samples = 30) {
    table?.dispose();
    table = null;
    host.replaceChildren();
    const columns = Array.from({length: 10}, (_, i) => `c${i}`);
    const data = Array.from({length: rowCount}, (_, i) => Object.fromEntries(columns.map(id => [id, `${i}:${id}`])));
    const mount: number[] = [], pageChange: number[] = [];
    let renderedCells = 0, domRows = 0, domElements = 0;
    for (let i = 0; i < samples + 5; i++) {
        let current!: ComponentTable;
        let cells = 0;
        const start = performance.now();
        app.events.run(() => {
            current = new ComponentTable({
                prop_hasColNumber: true, prop_hasColSelector: false,
                prop_pageSize: pageSize, prop_pageSelected: 1,
                prop_header: columns.map(id => ({id, renderCell: row => {
                    cells++;
                    return Object.assign(document.createElement("span"), {textContent: String(row[id])});
                }})),
                prop_data: data,
            });
            host.append(current.getElement());
        });
        const elapsed = performance.now() - start;
        if (i >= 5) mount.push(elapsed);
        renderedCells = cells;
        domRows = host.querySelectorAll("tbody tr").length;
        domElements = host.querySelectorAll("tbody *").length;
        await frame();
        const changeStart = performance.now();
        app.events.run(() => current.set("prop_pageSelected", 2));
        if (i >= 5) pageChange.push(performance.now() - changeStart);
        await frame();
        current.dispose();
        host.replaceChildren();
    }
    const result = {
        rowCount, columns: columns.length, pageSize, samples, warmup: 5,
        mountSyncMs: summary(mount), pageChangeSyncMs: summary(pageChange),
        renderedCellsOnMount: renderedCells, domRows, domElements,
        userAgent: navigator.userAgent, hardwareConcurrency: navigator.hardwareConcurrency,
        viewport: {width: innerWidth, height: innerHeight, devicePixelRatio},
        note: "Mount includes construction and attachment, excludes data generation. Page change rebuilds the displayed body. No paint/INP/heap measurement. Disabled pagination still observes page changes.",
    };
    document.querySelector("#result")!.textContent = JSON.stringify(result, null, 2);
    return result;
}

(window as any).tableRenderPerformance = {run, runPagination};
