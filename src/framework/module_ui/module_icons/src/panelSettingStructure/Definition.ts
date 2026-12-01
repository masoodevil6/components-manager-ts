import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelSettingStructure.name,
    Keys.icons.panelSettingStructure.description,
    [
        {d: "M3 8h18v12H3zM8 8V5h8v3M3 12h18M10 12v2h4v-2"},
        {d: "M7 15h2M15 15h2M7 18h2M15 18h2"},
    ],
);
