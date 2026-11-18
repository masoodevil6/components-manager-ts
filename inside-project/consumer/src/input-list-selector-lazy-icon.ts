import {Framework} from "component-manager/lazy/framework";
import {loadComponent} from "component-manager/lazy";
import "component-manager/styles.css";

async function mountSelectorWithLazyIcon(): Promise<void> {
    const InputListSelector = await loadComponent("input-list-selector");
    const selector = InputListSelector({
        prop_labelTitle: "Choose columns",
        prop_labelShow: true,
        prop_showListSelected: true,
        prop_icon: null,
        prop_columns: [
            {id: "name", title: "Name", selected: true},
            {id: "state", title: "State", selected: true},
            {id: "owner", title: "Owner", selected: false},
        ],
    });

    document.querySelector("#app")!.appendChild(selector.getElement());
    document.querySelector('meta[name="internal-project-ready"]')!.setAttribute("content", "ready");
    const loadButton = document.querySelector<HTMLButtonElement>("#load-icon")!;
    const iconStatus = document.querySelector<HTMLOutputElement>("#icon-status")!;
    loadButton.addEventListener("click", async () => {
        loadButton.disabled = true;
        const resourcesBefore = performance.getEntriesByType("resource").length;
        const transferBefore = performance.getEntriesByType("resource").reduce(
            (total, entry) => total + (entry as PerformanceResourceTiming).transferSize,
            0,
        );
        try {
            const icon = await Framework.Icons.InputSelectColumn.load();
            selector.set("prop_icon", icon);
            const resourcesAfter = performance.getEntriesByType("resource");
            const requestedResources = resourcesAfter.slice(resourcesBefore) as PerformanceResourceTiming[];
            const transferAfter = resourcesAfter.reduce(
                (total, entry) => total + (entry as PerformanceResourceTiming).transferSize,
                0,
            );
            document.documentElement.dataset.iconRequestMetrics = JSON.stringify({
                resources: requestedResources.length,
                transferBytes: transferAfter - transferBefore,
            });
            iconStatus.textContent = "InputSelectColumn loaded";
        } catch (error) {
            iconStatus.textContent = "Could not load InputSelectColumn";
            console.error("Could not load the InputSelectColumn icon.", error);
        } finally {
            loadButton.disabled = false;
        }
    }, {once: true});
}

void mountSelectorWithLazyIcon().catch((error: unknown) => {
    console.error("Could not mount InputListSelector with its lazy icon.", error);
    document.querySelector('meta[name="internal-project-ready"]')!.setAttribute("content", "error");
});
