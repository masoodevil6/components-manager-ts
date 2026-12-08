import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelProjectModule.name,
    Keys.icons.panelProjectModule.description,
    [
        {d: "M4 8l6-3 6 3v8l-6 3-6-3V8Z"},
        {d: "M4 8l6 3 6-3M10 11v8"},
        {d: "M16 3h5v5h-5zM18 5h.01"},
    ],
);
