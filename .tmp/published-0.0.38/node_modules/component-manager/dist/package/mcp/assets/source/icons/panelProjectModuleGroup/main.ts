import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelProjectModuleGroup.name,
    Keys.icons.panelProjectModuleGroup.description,
    [
        {d: "M12 3 21 7.5 12 12 3 7.5 12 3Z"},
        {d: "M3 7.5v9L12 21v-9"},
        {d: "M21 7.5v9L12 21"},
        {d: "M12 12v9"},
        {d: "M7.5 5.3l9 4.5"},
    ],
);
