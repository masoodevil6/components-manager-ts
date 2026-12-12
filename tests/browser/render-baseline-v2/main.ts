import {Consumer} from "../../../src/consumer";
import * as Reactive from "../../../src/framework/module_core/module_reactive";
import {ComponentTable} from "../../../src/framework/module_ui/module_components/lists/componentTable/ComponentTable";
import {TableSelectedType} from "../../../src/framework/module_ui/module_components/lists/componentTable/Props";
import {ComponentInputPrice} from "../../../src/framework/module_ui/module_components/lists/componentInputPrice/ComponentInputPrice";
import {ComponentCustomForm} from "../../../src/framework/module_ui/module_components/lists/componentCustomForm/ComponentCustomForm";
import {CustomFormFieldType, CustomFormMode} from "../../../src/framework/module_ui/module_components/lists/componentCustomForm/Props";
import {ComponentInputListSelector} from "../../../src/framework/module_ui/module_components/lists/componentInputListSelector/ComponentInputListSelector";
import {ComponentFloatMenu} from "../../../src/framework/module_ui/module_components/lists/componentFloatMenu/ComponentFloatMenu";
import {ComponentDraggableOrdersY} from "../../../src/framework/module_ui/module_components/lists/componentDraggableOrdersY/ComponentDraggableOrdersY";
import {ComponentMouseScroller} from "../../../src/framework/module_ui/module_components/lists/componentMouseScroller/ComponentMouseScroller";
import "../../../src/files/styles/bootstrap.css";

const host = document.querySelector<HTMLElement>("#host")!;
const app = Consumer.create({id: "render-baseline-v2"});
const frame = () => new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const inContext = <T>(fn: () => T): T => app.events.run(fn) as T;
const results: any[] = [];
let busy = false;
const env = () => ({userAgent: navigator.userAgent, hardwareConcurrency: navigator.hardwareConcurrency,
    viewport: {width: innerWidth, height: innerHeight, devicePixelRatio}, timestamp: new Date().toISOString()});
const summarize = (values: number[]) => {
    const sorted = [...values].sort((a, b) => a - b);
    return {median: sorted[Math.floor(sorted.length / 2)], p95: sorted[Math.ceil(sorted.length * .95) - 1], raw: values};
};
function check(condition: unknown, message: string): asserts condition { if (!condition) throw new Error(message); }
async function until(predicate: () => boolean, timeout = 15000) {
    const start = performance.now();
    while (!predicate()) {
        if (performance.now() - start > timeout) throw new Error("Readiness timeout");
        await frame();
    }
}
function dispose(component: any) {
    component?.dispose?.();
    component?.getScope?.()?.dispose();
    host.replaceChildren();
}
type Scenario = {prepare?: (i: number) => unknown; action: (i: number) => unknown; ready?: () => Promise<unknown>; verify: () => unknown; cleanup: () => void; metadata?: unknown};
async function measure(name: string, scenario: Scenario, samples: number, instrument: boolean) {
    check(Number.isInteger(samples) && samples > 0 && samples <= 100, "Invalid sample count");
    const sync: number[] = [], throughFrames: number[] = [];
    const mutations = {addedRoots: 0, removedRoots: 0};
    const warmup = instrument ? 0 : 5;
    let verification: unknown, firstIteration: unknown;
    try {
        for (let i = 0; i < samples + warmup; i++) {
            await scenario.prepare?.(i);
            await frame();
            const collect = (records: MutationRecord[]) => {
                for (const record of records) {
                    mutations.addedRoots += record.addedNodes.length;
                    mutations.removedRoots += record.removedNodes.length;
                }
            };
            const observer = instrument ? new MutationObserver(collect) : null;
            observer?.observe(document.body, {childList: true, subtree: true});
            performance.mark("v2-action-start");
            const start = performance.now();
            try {
                inContext(() => scenario.action(i));
                const elapsed = performance.now() - start;
                await scenario.ready?.();
                await frame(); await frame();
                if (i === 0) firstIteration = {syncMs: elapsed, throughTwoFramesMs: performance.now() - start};
                if (i >= warmup) { sync.push(elapsed); throughFrames.push(performance.now() - start); }
                verification = scenario.verify();
            } finally {
                collect(observer?.takeRecords() ?? []);
                observer?.disconnect();
                performance.mark("v2-action-end");
                performance.measure("v2-action", "v2-action-start", "v2-action-end");
            }
        }
        const result = {name, samples, warmup, instrument, syncMs: summarize(sync), throughTwoFramesMs: summarize(throughFrames),
            mutations: instrument ? mutations : null, firstIteration, verification, metadata: scenario.metadata, environment: env()};
        results.push(result);
        document.querySelector("#result")!.textContent = JSON.stringify(result, null, 2);
        return result;
    } finally { scenario.cleanup(); }
}
async function exclusive(fn: () => Promise<unknown>) {
    check(!busy, "A baseline scenario is already running"); busy = true;
    try { return await fn(); } finally { busy = false; }
}

async function table(rows = 100, pageSize: number | null = null, operation = "update", samples = 30, instrument = false) {
    return exclusive(async () => {
        check(["mount", "select", "update", "insert", "delete"].includes(operation), "Unknown table operation");
        const columns = Array.from({length: 10}, (_, i) => `c${i}`);
        const data = Array.from({length: rows}, (_, i) => Object.fromEntries(columns.map(id => [id, `${i}:${id}`])));
        let current: ComponentTable | null = null, renderedCells = 0, initialCells = 0, rowReference: Element | null = null;
        let next = data;
        const create = () => {
            current = new ComponentTable({prop_hasColNumber: false, prop_hasColSelector: false,
                prop_pageSize: pageSize, prop_valueType: TableSelectedType.BOTH, prop_data: data,
                prop_header: columns.map(id => ({id, renderCell: row => {
                    if (instrument) renderedCells++;
                    return Object.assign(document.createElement("span"), {textContent: String(row[id])});
                }})),
            });
            host.append(current.getElement());
        };
        if (operation !== "mount") inContext(create);
        return measure(`table-${rows}-${pageSize ?? "full"}-${operation}`, {
            metadata: {rows, columns: 10, pageSize, operation, dataGenerationTimed: false},
            prepare: () => {
                if (operation === "mount") { dispose(current); current = null; }
                else if (operation !== "select") inContext(() => current!.set("prop_data", data));
                renderedCells = 0;
                rowReference = host.querySelector("tbody tr:last-child");
                initialCells = host.querySelectorAll("tbody td").length;
                next = operation === "update" ? [{...data[0], c0: "changed"}, ...data.slice(1)]
                    : operation === "insert" ? [{...data[0], c0: "inserted"}, ...data] : data.slice(1);
            },
            action: i => {
                if (operation === "mount") create();
                else if (operation === "select") (host.querySelectorAll("tbody tr")[i % 2].querySelectorAll("td")[i % 2].firstElementChild as HTMLElement).click();
                else {
                    // Mutate the visible first row, including in paginated mode.
                    current!.set("prop_data", next);
                }
            },
            verify: () => {
                const expected = Math.min(pageSize ?? Infinity, rows + (operation === "insert" ? 1 : operation === "delete" ? -1 : 0));
                check(host.querySelectorAll("tbody tr").length === expected, "Table row count mismatch");
                const text = host.querySelector("tbody td")?.textContent;
                if (operation === "update") check(text?.includes("changed"), "Cell update missing");
                if (operation === "insert") check(text?.includes("inserted"), "Inserted row missing");
                if (operation === "delete") check(text?.includes("1:c0"), "Wrong row deleted");
                if (operation === "select") check(rowReference === host.querySelector("tbody tr:last-child"), "Selection replaced rows");
                return {domRows: expected, bodyElements: host.querySelectorAll("tbody *").length,
                    renderedCells: instrument ? renderedCells : null, cellsBefore: initialCells,
                    unrelatedRowPreserved: rowReference === host.querySelector("tbody tr:last-child")};
            },
            cleanup: () => dispose(current),
        }, samples, instrument);
    });
}

async function input(kind: "price" | "form" = "price", samples = 30, instrument = false) {
    return exclusive(async () => {
        let current: any;
        inContext(() => {
            current = kind === "price" ? new ComponentInputPrice({prop_hasRules: false, prop_labelShow: false, prop_value: 10,
                prop_calculator: [{name: "double", title: "Double", coefficient: 2, extension: " USD"}]})
                : new ComponentCustomForm({prop_customFormMode: CustomFormMode.RUN,
                    prop_customFormValues: {title: "initial"}, prop_customFormGroups: [{id: "main", title: "Main", fields:
                        Array.from({length: 10}, (_, i) => ({id: `f${i}`, name: i ? `field${i}` : "title", label: `Field ${i}`, type: CustomFormFieldType.INPUT}))}] } as any);
            host.append(current.getElement());
        });
        try {
            if (kind === "form") await current._VIEW_READY;
            await until(() => !!host.querySelector("input"));
        } catch (error) { dispose(current); throw error; }
        const editor = host.querySelector<HTMLInputElement>(kind === "form" ? 'input[name="title"]' : "input")!;
        editor.focus();
        let expected = "";
        return measure(`typing-${kind}`, {
            metadata: {charactersPerSample: 6, fields: kind === "form" ? 10 : 1, syntheticInput: true},
            action: i => {
                expected = String(120000 + i);
                for (let length = 1; length <= expected.length; length++) {
                    editor.value = expected.slice(0, length);
                    editor.dispatchEvent(new Event("input", {bubbles: true}));
                }
            },
            verify: () => {
                check(host.contains(editor) && document.activeElement === editor, "Typing lost editor/focus");
                if (kind === "price") check(host.querySelector('[data-calc-name="double"]')?.textContent?.replace(/\D/g, "") === String(Number(expected) * 2), "Calculator not updated");
                else check(new FormData(host.querySelector("form")!).get("title") === expected, "Form value mismatch");
                return {value: editor.value, focusPreserved: true, elements: host.querySelectorAll("*").length};
            }, cleanup: () => dispose(current),
        }, samples, instrument);
    });
}

async function selector(options = 100, samples = 30, instrument = false) {
    return exclusive(async () => {
        const columns = Array.from({length: options}, (_, id) => ({id: `option-${id}`, title: `Option ${id}`, selected: false}));
        let current: any = null;
        return measure(`selector-open-${options}`, {
            metadata: {options, syntheticData: true, cache: "first sample separately; remaining instances use warm module cache", search: "Not exposed by this selector"},
            prepare: async () => {
                dispose(current);
                inContext(() => {
                    current = new ComponentInputListSelector({prop_columns: columns, prop_labelShow: false, prop_showListSelected: false, prop_draggable: false});
                    host.append(current.getElement());
                });
            },
            action: () => {
                const trigger = host.querySelector<HTMLElement>('[data-part-name="part-main-form-float-menu"]')
                    ?? host.querySelector<HTMLElement>('[data-part-name="part-main-formFloatMenu"]')
                    ?? host.querySelector<HTMLElement>('[data-part-name="part-formFloatMenu"]');
                check(trigger, "Selector trigger not found"); trigger.click();
            },
            ready: () => until(() => !!current._checkBoxInstance && current._checkBoxInstance.getElement().querySelectorAll('component-input-checkbox').length >= options, 30000),
            verify: () => ({checkboxes: current._checkBoxInstance.getElement().querySelectorAll('component-input-checkbox').length,
                open: current.var_showPopup.get(), elements: host.querySelectorAll("*").length}),
            cleanup: () => dispose(current),
        }, samples, instrument);
    });
}

async function interaction(kind: "menu" | "drag" | "pan" | "zoom" = "menu", samples = 30, instrument = false) {
    return exclusive(async () => {
        let current: any = null, target: HTMLElement | null = null;
        let expectedOrders: any[] = [];
        const pointer = (type: string, x: number, y: number) => new PointerEvent(type, {bubbles: true, cancelable: true, pointerId: 1, button: 0, clientX: x, clientY: y});
        return measure(`interaction-${kind}`, {
            metadata: {syntheticEvents: true, dragRows: kind === "drag" ? 20 : undefined,
                readiness: kind === "zoom" ? "300ms fixed wait then two frames; not exact animation-end latency" : "component state then two frames"},
            prepare: async () => {
                dispose(current);
                inContext(() => {
                    if (kind === "menu") current = new ComponentFloatMenu({prop_selectorContent: "Open menu", prop_floatUsePortal: true,
                        prop_floatContent: Array.from({length: 50}, (_, i) => `<div>Menu item ${i}</div>`).join("")});
                    else if (kind === "drag") current = new ComponentDraggableOrdersY({prop_draggableItems: Array.from({length: 20}, (_, id) => ({id,
                        body: () => Reactive.App.div({attrs: {"data-benchmark-row": "true"}, children: [`Row ${id}`]})})), prop_draggableOrders: Array.from({length: 20}, (_, i) => i)});
                    else current = new ComponentMouseScroller({styles: {height: "350px", width: "800px"}, prop_content: Reactive.App.div({styles: {width: "1600px", height: "1200px"}, children: ["Large canvas"]})} as any);
                    host.append(current.getElement());
                });
                await frame(); await frame();
                target = host.querySelector<HTMLElement>(kind === "menu" ? '[data-float-menu-trigger]' : kind === "drag" ? '[data-order="0"]' : '[data-part-name="part-border-content"]');
                check(target, "Interaction target missing");
            },
            action: () => {
                const rect = target!.getBoundingClientRect();
                if (kind === "menu") target!.click();
                else if (kind === "zoom") target!.dispatchEvent(new WheelEvent("wheel", {bubbles: true, cancelable: true, deltaY: -100, clientX: rect.left + 100, clientY: rect.top + 100}));
                else {
                    const end = kind === "drag" ? host.querySelector<HTMLElement>('[data-order="5"]')!.getBoundingClientRect() : rect;
                    const x = rect.left + 50, y = rect.top + 10;
                    target!.dispatchEvent(pointer("pointerdown", x, y));
                    const receiver = kind === "drag" ? window : target!;
                    receiver.dispatchEvent(pointer("pointermove", x + (kind === "pan" ? -80 : 0), kind === "drag" ? end.bottom - 1 : y - 80));
                    receiver.dispatchEvent(pointer("pointerup", x - 80, kind === "drag" ? end.bottom - 1 : y - 80));
                    if (kind === "drag") window.dispatchEvent(new MouseEvent("click", {bubbles: true, cancelable: true}));
                }
            },
            ready: async () => {
                if (kind === "zoom") await delay(300);
                else if (kind === "menu") await until(() => !!current._PORTALLED_POPUP && current._PORTALLED_POPUP.style.visibility === "visible");
            },
            verify: () => {
                if (kind === "drag") { expectedOrders = current.get("prop_draggableOrders"); check(expectedOrders[0] === 1 && expectedOrders.indexOf(0) > 1, "Drag did not reorder"); }
                if (kind === "pan") check(current.get("prop_scrollTop") > 0, "Pan did not scroll");
                if (kind === "zoom") check(current.get("prop_zoom") > 1, "Wheel did not zoom");
                return {orders: kind === "drag" ? expectedOrders : undefined,
                    scrollTop: kind === "pan" ? current.get("prop_scrollTop") : undefined,
                    zoom: kind === "zoom" ? current.get("prop_zoom") : undefined,
                    popupVisible: kind === "menu" ? current._PORTALLED_POPUP?.style.visibility : undefined};
            }, cleanup: () => dispose(current),
        }, samples, instrument);
    });
}

// Export via a normal browser download. No server writes or production API changes.
function download() {
    const link = document.createElement("a");
    const url = URL.createObjectURL(new Blob([JSON.stringify({schemaVersion: 1, results}, null, 2)], {type: "application/json"}));
    link.href = url; link.download = "render-baseline-v2-results.json"; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
(window as any).renderBaselineV2 = {table, input, selector, interaction, results, download, get busy() { return busy; }};
