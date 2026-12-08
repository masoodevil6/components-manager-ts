import {Keys} from "../../languages";
import {createModuleIcon} from "../moduleIconHelpers";

export const Definition = createModuleIcon(
    Keys.icons.panelTableDiagram.name,
    Keys.icons.panelTableDiagram.description,
    [
        {d: "M2.5 4h7v6h-7zM14.5 14h7v6h-7zM14.5 4h7v5h-7z"},
        {d: "M9.5 7h3v9h2M12.5 7h2M12.5 16h2"},
        {d: "M4.5 6.5h3M4.5 8.5h3M16.5 6h3M16.5 8h3M16.5 16h3M16.5 18h3"},
    ],
);
