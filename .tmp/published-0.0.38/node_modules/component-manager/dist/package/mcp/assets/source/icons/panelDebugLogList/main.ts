import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelDebugLogList.name,
    Keys.icons.panelDebugLogList.description,
    [
        {d: "M4 3h11l4 4v6M15 3v5h4M7 11h6M7 14h4"},
        {d: "M17 14a3 3 0 0 1 3 3v1a3 3 0 0 1-6 0v-1a3 3 0 0 1 3-3Z"},
        {d: "M17 14v-1M14 15h-1M21 15h-1M14 19h-1M21 19h-1M17 19v2"},
    ],
);
