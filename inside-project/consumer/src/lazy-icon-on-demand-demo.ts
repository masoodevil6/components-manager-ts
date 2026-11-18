import {loadComponent} from "component-manager/lazy";
import type {LazyIconDefinition} from "component-manager/lazy/icons";
import "component-manager/styles.css";

function waitForSvg(root: HTMLElement): Promise<SVGSVGElement> {
    const current = root.querySelector("svg");
    if (current) return Promise.resolve(current);

    return new Promise((resolve, reject) => {
        let timeout = 0;
        const observer = new MutationObserver(() => {
            const svg = root.querySelector("svg");
            if (!svg) return;
            observer.disconnect();
            window.clearTimeout(timeout);
            resolve(svg);
        });
        timeout = window.setTimeout(() => {
            observer.disconnect();
            reject(new Error("The loaded icon did not render an SVG."));
        }, 5000);
        observer.observe(root, {childList: true, subtree: true});
    });
}

export async function installLazyIconDemo(loadIcon: () => Promise<LazyIconDefinition>): Promise<void> {
    const loadButton = document.querySelector<HTMLButtonElement>("#load-file-application")!;
    const app = document.querySelector<HTMLElement>("#app")!;
    const status = document.querySelector<HTMLOutputElement>("#icon-load-status")!;
    const Button = await loadComponent("button");

    loadButton.addEventListener("click", async () => {
        loadButton.disabled = true;
        status.textContent = "Loading...";
        const startedAt = performance.now();
        const entriesBefore = performance.getEntriesByType("resource");
        const transferBefore = entriesBefore.reduce((total, entry) => total + entry.transferSize, 0);

        try {
            const icon = await loadIcon();
            const button = Button({prop_btnTitle: "FileApplication loaded", prop_btnIcon: icon});
            app.appendChild(button.getElement());
            const svg = await waitForSvg(button.getElement());
            loadButton.dataset.iconAriaLabel = svg.getAttribute("aria-label") ?? "";
            if (!loadButton.dataset.iconAriaLabel.trim()) throw new Error("The loaded icon has no accessible label.");

            const entriesAfter = performance.getEntriesByType("resource");
            const transferAfter = entriesAfter.reduce((total, entry) => total + entry.transferSize, 0);
            loadButton.dataset.iconLoadMs = String(performance.now() - startedAt);
            loadButton.dataset.resourceDelta = String(entriesAfter.length - entriesBefore.length);
            loadButton.dataset.transferDeltaBytes = String(transferAfter - transferBefore);
            loadButton.dataset.resourceDetails = JSON.stringify(entriesAfter.slice(entriesBefore.length).map((entry) => {
                const resource = entry as PerformanceResourceTiming;
                return {path: new URL(resource.name).pathname, transferSize: resource.transferSize};
            }));
            loadButton.dataset.iconLoaded = "true";
            loadButton.textContent = "FileApplication loaded";
            status.textContent = "The requested icon is rendered in the button.";
        } catch (error) {
            loadButton.disabled = false;
            status.textContent = "Could not load the icon: " + String(error);
        }
    }, {once: true});

    document.querySelector('meta[name="internal-project-ready"]')!.setAttribute("content", "ready");
}
