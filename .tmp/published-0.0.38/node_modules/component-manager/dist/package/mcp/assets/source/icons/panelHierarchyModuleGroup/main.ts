import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelHierarchyModuleGroup.name,
    Keys.icons.panelHierarchyModuleGroup.description,
    [
        {d: "M12 4v5M6 10h12M6 10v4M18 10v4"},
        {d: "M9 4a3 3 0 1 1 6 0 3 3 0 0 1-6 0Z"},
        {d: "M3 17a3 3 0 1 1 6 0 3 3 0 0 1-6 0Z"},
        {d: "M15 17a3 3 0 1 1 6 0 3 3 0 0 1-6 0Z"},
    ],
);
