import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelHierarchy.name,
    Keys.icons.panelHierarchy.description,
    [
        {d: "M12 6v4M6 10h12M6 10v3M18 10v3"},
        {d: "M9 2h6v4H9z"},
        {d: "M3 13h6v5H3zM15 13h6v5h-6z"},
    ],
);
