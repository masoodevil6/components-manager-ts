import * as Observable from "@/core_observable";
import * as Reactive from "@/core_reactive";

type Item = {id: number; label: string};
const host = document.querySelector<HTMLElement>("#host")!;
const frame = () => new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
const summary = (values: number[]) => {
    const sorted = [...values].sort((a, b) => a - b);
    return {median: sorted[Math.floor(sorted.length / 2)], p95: sorted[Math.ceil(sorted.length * .95) - 1]};
};

async function run(mode: "replace" | "keyed" = "keyed", scenario: "update" | "reorder" = "update", rows = 1000, samples = 30) {
    const scope = new Observable.Scope();
    const source = new Observable.App<Item[]>(Array.from({length: rows}, (_, id) => ({id, label: `Item ${id}`})));
    let created = 0, disposed = 0;
    const create = (value: Item) => {
        created++;
        const element = document.createElement("div");
        element.dataset.id = String(value.id);
        const text = document.createElement("span");
        text.textContent = value.label;
        const input = document.createElement("input");
        input.value = "unsaved editor";
        element.append(text, input);
        return element;
    };
    const children = mode === "keyed"
        ? Reactive.App.keyed(source, {
            key: item => item.id,
            create: (item, _index, rowScope) => {
                const element = create(item.get());
                item.subscribe(value => { element.firstChild!.firstChild!.nodeValue = value.label; }, rowScope);
                rowScope.track(() => disposed++);
                return element;
            },
        }, scope)
        : source.map(items => items.map(create), scope);
    const parent = Reactive.App.div({children});
    host.append(parent.getElement());
    const original = host.querySelector<HTMLElement>('[data-id="0"]')!;
    const input = scenario === "reorder"
        ? host.querySelector<HTMLInputElement>(`[data-id="${rows - 1}"] input`)!
        : original.querySelector("input")!;
    input.focus();
    input.setSelectionRange(1, 6, "backward");
    await frame();
    const times: number[] = [];
    let added = 0, removed = 0, createdInSamples = 0;
    try {
        for (let i = 0; i < samples + 5; i++) {
            const values = source.get();
            const next = scenario === "update"
                ? values.map(item => item.id === rows - 1 ? {...item, label: `Changed ${i}`} : item)
                : [values[values.length - 1], ...values.slice(0, -1)];
            const observer = new MutationObserver(() => {});
            observer.observe(parent.getElement(), {childList: true, subtree: true});
            const before = created;
            const start = performance.now();
            source.set(next);
            const elapsed = performance.now() - start;
            const records = observer.takeRecords();
            observer.disconnect();
            if (i >= 5) {
                times.push(elapsed);
                createdInSamples += created - before;
                records.forEach(record => { added += record.addedNodes.length; removed += record.removedNodes.length; });
            }
            await frame();
        }
        const result = {
            mode, scenario, rows, samples, warmup: 5, syncMs: summary(times),
            createdInSamples, addedRoots: added, removedRoots: removed,
            unrelatedNodePreserved: host.querySelector('[data-id="0"]') === original,
            focusPreserved: document.activeElement === input,
            selection: [input.selectionStart, input.selectionEnd, input.selectionDirection],
            moveBeforeSupported: typeof (parent.getElement() as any).moveBefore === "function",
            userAgent: navigator.userAgent, hardwareConcurrency: navigator.hardwareConcurrency,
            viewport: {width: innerWidth, height: innerHeight, devicePixelRatio},
            note: "Single synchronous update per sample; excludes data preparation and initial mount. MutationObserver counts roots including text replacements and moves, not all descendants. No paint/INP/heap measurement.",
        };
        document.querySelector("#result")!.textContent = JSON.stringify(result, null, 2);
        return result;
    } finally {
        scope.dispose();
        host.replaceChildren();
    }
}

(window as any).keyedRenderPerformance = {run};
