import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelTableColumn.name,
    Keys.icons.panelTableColumn.description,
    [
        {d: "M3 4h18v16H3z"},
        {d: "M3 9h18M9 9v11M15 9v11"},
        {d: "M9 9h6v11H9z"},
    ],
);
