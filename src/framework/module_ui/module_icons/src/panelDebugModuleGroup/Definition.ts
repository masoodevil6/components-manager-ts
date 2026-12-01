import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelDebugModuleGroup.name,
    Keys.icons.panelDebugModuleGroup.description,
    [
        {d: "M9 7 7 4M15 7l2-3"},
        {d: "M8 8c0-2 1.7-3 4-3s4 1 4 3v8c0 2-1.7 3-4 3s-4-1-4-3V8Z"},
        {d: "M8 10H4M8 14H3M16 10h4M16 14h5"},
        {d: "M10 9v1M14 9v1M10 15h4"},
    ],
);
