import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelCategories.name,
    Keys.icons.panelCategories.description,
    [
        {d: "M3 6 7 4l4 2-4 2-4-2ZM3 6v5l4 2 4-2V6M7 8v5"},
        {d: "M13 6l4-2 4 2-4 2-4-2ZM13 6v5l4 2 4-2V6M17 8v5"},
        {d: "M8 15l4-2 4 2-4 2-4-2ZM8 15v5l4 2 4-2v-5M12 17v5"},
    ],
);
