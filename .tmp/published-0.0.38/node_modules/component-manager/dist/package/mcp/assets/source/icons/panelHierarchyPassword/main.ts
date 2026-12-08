import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelHierarchyPassword.name,
    Keys.icons.panelHierarchyPassword.description,
    [
        {d: "M12 3v3M7 6h10M7 6v2M17 6v2"},
        {d: "M9 2h6v3H9zM4 8h6v4H4z"},
        {d: "M14 11h7v7h-7zM15.5 11V9.5a2 2 0 0 1 4 0V11M17.5 14v1.5"},
    ],
);
