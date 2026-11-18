import {loadComponent} from "component-manager/lazy";
import "component-manager/styles.css";

async function mountSelector(): Promise<void> {
    const InputListSelector = await loadComponent("input-list-selector");
    const selector = InputListSelector({
        prop_labelTitle: "Choose columns",
        prop_labelShow: true,
        prop_showListSelected: true,
        prop_columns: [
            {id: "name", title: "Name", selected: true},
            {id: "state", title: "State", selected: true},
            {id: "owner", title: "Owner", selected: false},
        ],
    });
    document.querySelector("#app")!.appendChild(selector.getElement());
    document.querySelector('meta[name="internal-project-ready"]')!.setAttribute("content", "ready");
}

void mountSelector().catch((error: unknown) => {
    console.error("Could not mount InputListSelector from its lazy entry.", error);
    document.querySelector('meta[name="internal-project-ready"]')!.setAttribute("content", "error");
});
