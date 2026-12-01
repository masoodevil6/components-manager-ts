import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelDebugLog.name,
    Keys.icons.panelDebugLog.description,
    [
        {d: "M4 3h12l4 4v9M16 3v5h4M7 11h7M7 14h5M7 17h4"},
        {d: "M17 16v3M17 22h.01"},
        {d: "M4 7v14h9"},
    ],
);
