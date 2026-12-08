import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelProjects.name,
    Keys.icons.panelProjects.description,
    [
        {d: "M7 7h10v10H7zM10 10h4v4h-4z"},
        {d: "M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"},
    ],
);
