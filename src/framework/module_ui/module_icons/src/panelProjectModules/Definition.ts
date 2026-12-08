import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelProjectModules.name,
    Keys.icons.panelProjectModules.description,
    [
        {d: "M3 9l5-2.5L13 9v6l-5 2.5L3 15V9Z"},
        {d: "M3 9l5 2.5L13 9M8 11.5V18"},
        {d: "M15 4h4v4h-4zM15 10h4v4h-4zM15 16h4v4h-4z"},
    ],
);
