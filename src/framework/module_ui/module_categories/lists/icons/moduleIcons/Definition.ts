import {TCategoryIconDefinition} from "../../../basic/types/TCategoryIconDefinition";
import {Keys} from "../../../languages";
import {Definition as GroupsDefinition} from "./groups";
import {Definition as ModulesDefinition} from "./modules";
export {Site} from "./modules";

export const Definition: TCategoryIconDefinition = {
    id: "ModuleIcons",
    name: Keys.category.icons.moduleIcons.name,
    description: Keys.category.icons.moduleIcons.description,
    children: [GroupsDefinition, ModulesDefinition],
};
