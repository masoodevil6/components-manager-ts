import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelHierarchyUser.name,
    Keys.icons.panelHierarchyUser.description,
    [
        {d: "M12 3v3M7 6h10M7 6v2M17 6v2"},
        {d: "M9 2h6v3H9zM4 8h6v4H4z"},
        {d: "M18 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM15 17c.2-2.4 1.2-3.6 3-3.6s2.8 1.2 3 3.6"},
    ],
);
