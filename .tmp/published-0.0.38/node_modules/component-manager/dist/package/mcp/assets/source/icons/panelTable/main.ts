import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelTable.name,
    Keys.icons.panelTable.description,
    [
        {d: "M3 4h18v16H3z"},
        {d: "M3 9h18M3 14h18"},
        {d: "M9 9v11M15 9v11"},
    ],
);
