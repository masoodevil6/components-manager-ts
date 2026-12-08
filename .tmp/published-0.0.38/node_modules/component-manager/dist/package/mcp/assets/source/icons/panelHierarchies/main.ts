import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelHierarchies.name,
    Keys.icons.panelHierarchies.description,
    [
        {d: "M12 4v5M6 10h12M6 10v3M18 10v3"},
        {d: "M9 2h6v4H9zM3 14h6v5H3zM15 14h6v5h-6z"},
        {d: "M10 3.5h4M4 16.5h4M16 16.5h4"},
    ],
);
