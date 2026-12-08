import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelSettingModules.name,
    Keys.icons.panelSettingModules.description,
    [
        {d: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"},
        {d: "M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"},
        {d: "M15 15h6v6h-6zM17 17h.01M19 17h.01"},
    ],
);
