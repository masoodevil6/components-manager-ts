import * as UICategories from "@/ui_categories";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentDraggableOrdersY} from "../../../../../module_components/lists/componentDraggableOrdersY/ComponentDraggableOrdersY";
import {Definition as ComponentDraggableOrdersYDefinition} from "../../../../../module_components/lists/componentDraggableOrdersY/Definition";
import type {PropsType as ComponentDraggableOrdersYPropsType} from "../../../../../module_components/lists/componentDraggableOrdersY/Props";
import type {MethodsConfigType as ComponentDraggableOrdersYMethodsConfigType} from "../../../../../module_components/lists/componentDraggableOrdersY/Methods";
import {CreateCategoryComponent} from "../../../../basic/methods";
import {Keys} from "../../../../languages";

export const DraggableOrdersY = CreateCategoryComponent<
    ComponentDraggableOrdersY,
    ComponentStructurePropsType & ComponentDraggableOrdersYPropsType,
    ComponentDraggableOrdersYMethodsConfigType<any>
>(
    ComponentDraggableOrdersYDefinition,
    ComponentDraggableOrdersY,
);

export const Definition: UICategories.TCategoryComponentDefinition = {
    id: "draggable",
    name: Keys.category.components.tools.draggable.name,
    description: Keys.category.components.tools.draggable.description,
    components: [DraggableOrdersY as any],
};
