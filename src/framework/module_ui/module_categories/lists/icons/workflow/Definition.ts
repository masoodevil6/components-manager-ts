import * as UiIcons from "@/ui_icons";
import {TCategoryIconDefinition} from "../../../basic/types/TCategoryIconDefinition";
import {TCategoryIconTotality} from "../../../basic/types/TCategoryIconTotality";
import {CreateCategoryIcon} from "../../../basic/methods";
import {Keys} from "../../../languages";

export const EventWorkflow: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.EventWorkflow.Definition);

export const Definition: TCategoryIconDefinition = {
    id: "Workflow",
    name: Keys.category.icons.workflow.name,
    description: Keys.category.icons.workflow.description,
    icons: [EventWorkflow],
};
