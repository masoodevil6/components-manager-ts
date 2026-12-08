import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelHierarchyModules.name,
    Keys.icons.panelHierarchyModules.description,
    [
        {d: "M12 3v3M7 6h10M7 6v2M17 6v2"},
        {d: "M9 2h6v3H9zM4 8h6v4H4z"},
        {d: "M14 10h4v4h-4zM18 10h4v4h-4z"},
    ],
);
