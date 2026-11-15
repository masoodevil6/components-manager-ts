import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

async function mountLazyTable() {
    const TableFactory = await Framework.UI.Category.UI.Contents.Table.load();
    const table = TableFactory({
        prop_header: [{id: "name", content: "Name"}, {id: "state", content: "State"}],
        prop_order: ["name", "state"],
        prop_data: [{name: "Button", state: "Ready"}],
    });
    document.querySelector("#app")!.appendChild(table.getElement());
    const repeatButton = document.querySelector<HTMLButtonElement>("#load-table-again")!;
    repeatButton.addEventListener("click", async () => {
        const startedAt = performance.now();
        const before = performance.getEntriesByType("resource");
        const transferBefore = before.reduce((total, entry) => total + entry.transferSize, 0);
        await Framework.UI.Category.UI.Contents.Table.load();
        const after = performance.getEntriesByType("resource");
        const transferAfter = after.reduce((total, entry) => total + entry.transferSize, 0);
        repeatButton.dataset.repeatLoadMs = String(performance.now() - startedAt);
        repeatButton.dataset.repeatResourceDelta = String(after.length - before.length);
        repeatButton.dataset.repeatTransferDelta = String(transferAfter - transferBefore);
    });
    document.querySelector('meta[name="internal-project-ready"]')!.setAttribute("content", "ready");
}

void mountLazyTable();
