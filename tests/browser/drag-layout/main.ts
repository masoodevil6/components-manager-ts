import {ComponentDraggableOrdersY} from "../../../src/framework/module_ui/module_components/lists/componentDraggableOrdersY/ComponentDraggableOrdersY";

const host = document.querySelector<HTMLElement>("#host")!;
const frame = () => new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
const summary = (values: number[]) => {
    const sorted = [...values].sort((a, b) => a - b);
    return {median: sorted[Math.floor(sorted.length / 2)], p95: sorted[Math.ceil(sorted.length * .95) - 1]};
};

async function run(rows = 200, samples = 30) {
    host.replaceChildren(...Array.from({length: rows}, (_, i) => {
        const node = document.createElement("div");
        node.dataset.order = String(i);
        node.textContent = `Row ${i}`;
        return node;
    }));
    // Isolate the real component's FLIP method from unrelated component construction.
    const component = Object.create(ComponentDraggableOrdersY.prototype) as any;
    const nativeRaf = window.requestAnimationFrame;
    let callbackMs = 0;
    const times: number[] = [];
    window.requestAnimationFrame = callback => nativeRaf(time => {
        const start = performance.now();
        try { callback(time); } finally { callbackMs = performance.now() - start; }
    });
    try {
        await frame();
        for (let i = 0; i < samples + 5; i++) {
            performance.mark("drag-preview-start");
            component.pr_animateReorderPreview(host);
            host.prepend(host.lastElementChild!);
            // The preview callback was registered first, so it runs before this one.
            await new Promise<void>(resolve => nativeRaf(() => resolve()));
            performance.mark("drag-preview-end");
            performance.measure("drag-preview", "drag-preview-start", "drag-preview-end");
            if (i >= 5) times.push(callbackMs);
            await new Promise<void>(resolve => nativeRaf(() => resolve()));
        }
        const result = {
            rows, samples, warmup: 5, callbackSyncMs: summary(times),
            orderCount: host.querySelectorAll("[data-order]").length,
            finalTransformsCleared: [...host.children].every(node => !(node as HTMLElement).style.transform),
            userAgent: navigator.userAgent, hardwareConcurrency: navigator.hardwareConcurrency,
            viewport: {width: innerWidth, height: innerHeight, devicePixelRatio},
            note: "Real component FLIP method on native fixed-height rows, rotating last to first. Callback time excludes initial before-rect snapshot and DOM reorder. Not the complete pointer gesture or exact paint/frame latency.",
        };
        document.querySelector("#result")!.textContent = JSON.stringify(result, null, 2);
        return result;
    } finally { window.requestAnimationFrame = nativeRaf; }
}
async function verifyAnimation() {
    host.replaceChildren(...[24, 45, 32, 60].map((height, index) => {
        const node = document.createElement("div");
        node.dataset.order = String(index);
        node.style.height = `${height}px`;
        node.textContent = `Variable height row ${index}`;
        return node;
    }));
    await frame();
    const component = Object.create(ComponentDraggableOrdersY.prototype) as any;
    component.pr_animateReorderPreview(host);
    host.prepend(host.lastElementChild!);
    await frame();
    const nodes = [...host.children] as HTMLElement[];
    const transitionsStarted = nodes.every(node => getComputedStyle(node).transitionDuration === "0.18s");
    await new Promise(resolve => setTimeout(resolve, 250));
    const hostTop = host.getBoundingClientRect().top;
    let top = hostTop;
    const positionsMatch = nodes.every(node => {
        const rect = node.getBoundingClientRect();
        const matches = Math.abs(rect.top - top) < 1;
        top += rect.height;
        return matches;
    });
    return {
        order: nodes.map(node => node.dataset.order), transitionsStarted, positionsMatch,
        transformsSettled: nodes.every(node => getComputedStyle(node).transform === "none"),
    };
}
(window as any).dragLayoutPerformance = {run, verifyAnimation};
