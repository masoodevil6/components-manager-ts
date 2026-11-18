import {loadComponent} from "component-manager/lazy";
import "component-manager/styles.css";

async function mountJsonTreeLazy() {
const JsonTree = await loadComponent("json-tree");
const tree = JsonTree({
    prop_data: {project: "consumer", component: "JSON Tree", items: ["one", "two", "three"]},
});
document.querySelector("#app")!.appendChild(tree.getElement());
document.querySelector('meta[name="internal-project-ready"]')!.setAttribute("content", "ready");
}

void mountJsonTreeLazy();
