import * as CoreObservable from "@/core_observable";
import {ClReactiveElement} from "../../../src/framework/module_core/module_reactive/class/ClReactiveElement";

const frame = () => new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
const stats = (values: number[]) => {
    const sorted = [...values].sort((a, b) => a - b);
    return {median: sorted[Math.floor(sorted.length / 2)], p95: sorted[Math.ceil(sorted.length * .95) - 1]};
};

async function run(updates = 1000, samples = 30) {
    const value = new CoreObservable.App("initial");
    const element = ClReactiveElement.span({children: value}).element;
    document.querySelector("#fixture")!.replaceChildren(element);
    let sequence = 0;
    const update = () => {
        for (let index = 0; index < updates; index++) value.set(`value ${++sequence}`);
    };
    for (let index = 0; index < 5; index++) { update(); await frame(); }
    const original = element.childNodes[1];
    const observer = new MutationObserver(() => {});
    observer.observe(element, {childList: true});
    const sync: number[] = [];
    const twoFrames: number[] = [];
    let added = 0;
    let removed = 0;
    for (let index = 0; index < samples; index++) {
        const start = performance.now();
        update();
        sync.push(performance.now() - start);
        for (const record of observer.takeRecords()) {
            added += record.addedNodes.length;
            removed += record.removedNodes.length;
        }
        await frame();
        await frame();
        twoFrames.push(performance.now() - start);
    }
    observer.disconnect();
    const result = {
        updates, samples, warmup: 5, sync: stats(sync), twoFrames: stats(twoFrames),
        added, removed, textNodePreserved: element.childNodes[1] === original,
        finalText: element.textContent,
        environment: {userAgent: navigator.userAgent, hardwareConcurrency: navigator.hardwareConcurrency,
            viewport: [innerWidth, innerHeight], dpr: devicePixelRatio},
    };
    document.querySelector("#result")!.textContent = JSON.stringify(result, null, 2);
    return result;
}

(window as any).textRenderPerformance = {run};
