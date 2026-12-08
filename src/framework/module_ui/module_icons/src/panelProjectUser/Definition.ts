import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelProjectUser.name,
    Keys.icons.panelProjectUser.description,
    [
        {d: "M3 8l6-3 6 3v8l-6 3-6-3V8Z"},
        {d: "M3 8l6 3 6-3M9 11v8"},
        {d: "M18 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM14.5 18c.2-2.4 1.3-3.6 3.5-3.6s3.3 1.2 3.5 3.6"},
    ],
);
