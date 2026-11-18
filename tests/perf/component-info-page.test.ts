// @vitest-environment jsdom
import {describe, expect, it} from "vitest";
import {componentInfoPage} from "../../src/framework/module_ui/module_controller/module_requests/module_static/v1/MyPageComponentInfoPage";

describe("component info page Consumer preview", () => {
    it("embeds the requested component in the Consumer preview through ComponentIframe", () => {
        const response = componentInfoPage({componentName: "componentButton"});
        const content = response.data.content.getElement();
        const frame = content.querySelector<HTMLIFrameElement>("component-iframe iframe");
        const iframeComponent = content.querySelector<HTMLElement>("component-iframe");
        const previewCollapse = content.querySelector("component-collapse");

        expect(frame).not.toBeNull();
        expect(previewCollapse).not.toBeNull();
        expect(previewCollapse?.contains(frame)).toBe(true);
        expect(new URL(frame!.getAttribute("src")!, location.href).pathname)
            .toBe("/internal-projects/consumer/component-preview.html");
        expect(new URL(frame!.getAttribute("src")!, location.href).searchParams.get("componentName"))
            .toBe("componentButton");
        expect(Array.from(iframeComponent!.querySelectorAll<HTMLElement>("*"))
            .some((element) => Boolean(element.style.borderColor))).toBe(true);
        expect(content.textContent).toContain("Consumer preview");
    });

    it("offers the component examples and starts the Consumer preview with the first example selected", () => {
        const response = componentInfoPage({componentName: "componentChartStatus"});
        const content = response.data.content.getElement();
        const frame = content.querySelector<HTMLIFrameElement>("component-iframe iframe");
        const selector = content.querySelector<HTMLInputElement>('[name="consumer-preview-example"]');

        expect(selector).not.toBeNull();
        expect(selector?.value).toBe("chart_status_good");
        expect(new URL(frame!.getAttribute("src")!, location.href).searchParams.get("exampleId"))
            .toBe("chart_status_good");
        expect(content.querySelector("[data-consumer-performance-summary]")?.textContent)
            .toContain("Waiting for the Consumer measurement");
    });

    it("renders the live Consumer report with the chart components", () => {
        const response = componentInfoPage({componentName: "componentChartStatus"});
        const content = response.data.content.getElement();
        const frame = content.querySelector<HTMLIFrameElement>("component-iframe iframe")!;
        const report = {
            target: "componentChartStatus/chart_status_good",
            benchmark: {target: "componentChartStatus/chart_status_good", median: 0.42, p95: 0.73, min: 0.31, max: 0.91, samples: 7},
            metrics: [
                {name: "domElementCount", value: 10, unit: "count", category: "structure", status: "measured"},
                {name: "memoryHeapDeltaMB", unit: "MB", category: "memory", status: "unavailable"},
            ],
            regression: null,
        };

        window.dispatchEvent(new MessageEvent("message", {
            origin: window.location.origin,
            source: frame.contentWindow,
            data: {
                type: "component-manager:consumer-preview:performance",
                componentName: "componentChartStatus",
                exampleId: "chart_status_good",
                report,
                consumer: {moduleLoadMs: 3.2, moduleResourceCount: 2, transferredBytes: 4096, decodedBytes: 8192, iterations: 7, warmup: 2, visibleMountMs: 0.18},
            },
        }));

        const statusChart = content.querySelector("component-chart-status");
        const reportTable = content.querySelector<HTMLElement>("[data-consumer-performance-table]");
        expect(statusChart).not.toBeNull();
        expect(content.querySelector("component-chart-liner")).not.toBeNull();
        expect(reportTable).not.toBeNull();
        expect(statusChart?.parentElement).toBe(reportTable?.parentElement);
        expect(reportTable?.textContent).toContain("Create median / p95");
        expect(reportTable?.textContent).toContain("0.42 / 0.73 ms");
        expect(reportTable?.textContent).toContain("Visible DOM mount");
        expect(reportTable?.textContent).toContain("0.18 ms (single run)");
    });
});
