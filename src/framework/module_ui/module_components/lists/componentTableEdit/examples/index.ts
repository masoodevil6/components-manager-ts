import type {ComponentExample} from "@/core_components";
import {ComponentTableEdit} from "../ComponentTableEdit";
import {Keys} from "../../../../module_categories/languages/keys/components/tableEdit";

export const Examples: ComponentExample[] = [{
    id: "table_edit_default",
    name: Keys.name,
    description: Keys.description,
    render: () => new ComponentTableEdit({
        prop_columns: [
            {id: "name", title: "Name", type: "text", required: true},
            {id: "quantity", title: "Quantity", type: "number", defaultValue: 1, min: 0},
            {id: "active", title: "Active", type: "checkbox", defaultValue: true},
            {id: "role", title: "Role", type: "select", options: [{id: "editor", name: "Editor"}, {id: "viewer", name: "Viewer"}]},
        ],
        prop_data: [{id: "person-1", name: "Ava", quantity: 2, active: true, role: "editor"}],
    }).getElement(),
}];
