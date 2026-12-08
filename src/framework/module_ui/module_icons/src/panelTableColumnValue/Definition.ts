import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelTableColumnValue.name,
    Keys.icons.panelTableColumnValue.description,
    [
        {d: "M4 4h7v16H4zM4 9h7M7 4v16"},
        {d: "M13 5v10"},
        {d: "M13 5h7l-2 2.5 2 2.5h-7"},
    ],
);
