import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelUserLogins.name,
    Keys.icons.panelUserLogins.description,
    [
        {d: "M3 10h18v10H3zM5 10V5h14v5"},
        {d: "M8 15h8M10 13l-2 2 2 2"},
        {d: "M16 13l2 2-2 2"},
    ],
);
