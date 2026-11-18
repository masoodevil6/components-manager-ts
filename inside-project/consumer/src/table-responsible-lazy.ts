import {loadComponent} from "component-manager/lazy";
import "component-manager/styles.css";

async function mountTableResponsibleLazy() {
const TableResponsible = await loadComponent("table-responsible");
const table = TableResponsible({
    prop_viewMode: "table" as any,
    prop_doColSelector: false,
    prop_header: [{id: "name", content: "Name"}, {id: "state", content: "State", inCards: true}],
    prop_order: ["name", "state"],
    prop_data: [{name: "Button", state: "Ready"}, {name: "Progress", state: "Running"}],
});
document.querySelector("#app")!.appendChild(table.getElement());
document.querySelector('meta[name="internal-project-ready"]')!.setAttribute("content", "ready");
}

void mountTableResponsibleLazy();
