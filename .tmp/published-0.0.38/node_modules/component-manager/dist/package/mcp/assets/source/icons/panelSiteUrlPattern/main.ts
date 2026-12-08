import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelSiteUrlPattern.name,
    Keys.icons.panelSiteUrlPattern.description,
    [
        {d: "M10 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z"},
        {d: "M10 4c1.8 2 2.7 4.3 2.7 7S11.8 16 10 18M3 11h14"},
        {d: "M15 14l-2 2 2 2M21 14l-2 2 2 2"},
    ],
);
