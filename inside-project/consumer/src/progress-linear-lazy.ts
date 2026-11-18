import {loadComponent} from "component-manager/lazy";
import "component-manager/styles.css";

async function mountProgressLinearLazy() {
const ProgressLinear = await loadComponent("progress-linear");
const progress = ProgressLinear({
    prop_title: "Processing records",
    prop_statusText: "48 of 100 records",
    prop_value: 48,
});
document.querySelector("#app")!.appendChild(progress.getElement());
document.querySelector('meta[name="internal-project-ready"]')!.setAttribute("content", "ready");
}

void mountProgressLinearLazy();
