import {loadComponent} from "component-manager/lazy";
import "component-manager/styles.css";

async function mountCustomFormLazy() {
const CustomForm = await loadComponent("custom-form");
const form = CustomForm({
    prop_customFormGroups: [
        {
            id: "account",
            title: "Account details",
            columns: 2,
            fields: [
                {id: "name", name: "name", label: "Name", type: "INPUT" as any, placeholder: "Your name", required: true},
                {id: "email", name: "email", label: "Email", type: "INPUT" as any, placeholder: "you@example.com"},
            ],
        },
    ],
});

document.querySelector("#app")!.appendChild(form.getElement());
document.querySelector('meta[name="internal-project-ready"]')!.setAttribute("content", "ready");
}

void mountCustomFormLazy();
