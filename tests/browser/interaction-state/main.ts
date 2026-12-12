import {ClReactiveElement} from "../../../src/framework/module_core/module_reactive/class/ClReactiveElement";

const stats = (values: number[]) => {
    const sorted = [...values].sort((a, b) => a - b);
    return {median: sorted[Math.floor(sorted.length / 2)], p95: sorted[Math.ceil(sorted.length * .95) - 1]};
};

function measure(count: number, accessStates: boolean, countResources = false) {
    const host = document.querySelector("#fixture")!;
    const add = EventTarget.prototype.addEventListener;
    let interactionListeners = 0;
    const handlers = new Set();
    if (countResources) EventTarget.prototype.addEventListener = function(type: string, ...rest: any[]) {
        if (["mouseenter", "mouseleave", "focus", "blur", "mousedown", "mouseup"].includes(type)) {
            interactionListeners++;
            handlers.add(rest[0]);
        }
        return add.call(this, type, ...rest);
    };
    try {
        const start = performance.now();
        const elements = Array.from({length: count}, () => ClReactiveElement.div({children: "display"}));
        if (accessStates) elements.forEach(element => { void element.hover; void element.focus; void element.active; });
        const duration = performance.now() - start;
        const attachStart = performance.now();
        const tree = document.createElement("section");
        tree.append(...elements.map(element => element.element));
        host.append(tree);
        const attachDuration = performance.now() - attachStart;
        const stateAllocations = elements.reduce((total, element) => total +
            ["hover", "focus", "active"].reduce((sum, state) => sum + Number(Boolean(
                (element as any)[`_${state}State`] || Object.getOwnPropertyDescriptor(element, state)?.value,
            )), 0), 0);
        elements.forEach(element => element.remove());
        return {duration, attachDuration, interactionListeners, interactionHandlers: handlers.size, stateAllocations};
    } finally {
        if (countResources) EventTarget.prototype.addEventListener = add;
        host.replaceChildren();
    }
}

function run(count = 5000, samples = 30) {
    const lazy: number[] = [], eager: number[] = [];
    const lazyAttach: number[] = [], eagerAttach: number[] = [];
    // Resource instrumentation is separate so Set bookkeeping cannot bias timing comparisons.
    const lazyResources = measure(count, false, true);
    const eagerResources = measure(count, true, true);
    for (let index = 0; index < samples + 5; index++) {
        const lazyResult = measure(count, false);
        const eagerResult = measure(count, true);
        if (index >= 5) {
            lazy.push(lazyResult.duration); eager.push(eagerResult.duration);
            lazyAttach.push(lazyResult.attachDuration); eagerAttach.push(eagerResult.attachDuration);
        }
    }
    const result = {
        count, samples, warmup: 5,
        lazy: {...stats(lazy), interactionListenersPerSample: lazyResources.interactionListeners,
            stateAllocationsPerSample: lazyResources.stateAllocations, interactionHandlersPerSample: lazyResources.interactionHandlers,
            attach: stats(lazyAttach)},
        eagerAccess: {...stats(eager), interactionListenersPerSample: eagerResources.interactionListeners,
            stateAllocationsPerSample: eagerResources.stateAllocations, interactionHandlersPerSample: eagerResources.interactionHandlers,
            attach: stats(eagerAttach)},
        environment: {userAgent: navigator.userAgent, hardwareConcurrency: navigator.hardwareConcurrency,
            viewport: [innerWidth, innerHeight], dpr: devicePixelRatio},
        note: "eagerAccess deliberately accesses all three states after construction; this estimates their allocation cost and is not a before/after measurement or layout/paint metric.",
    };
    document.querySelector("#result")!.textContent = JSON.stringify(result, null, 2);
    return result;
}

(window as any).interactionStatePerformance = {run};
