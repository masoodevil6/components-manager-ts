import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentLayoutCreator} from "../../../../../module_components/lists/componentLayoutCreator/ComponentLayoutCreator";
import {Definition as ComponentLayoutCreatorDefinition} from "../../../../../module_components/lists/componentLayoutCreator/Definition";
import type {PropsConfigType as ComponentLayoutCreatorPropsConfigType} from "../../../../../module_components/lists/componentLayoutCreator/Props";
import {CreateCategoryComponent} from "../../../../basic/methods";

export const LayoutCreator = CreateCategoryComponent<
    ComponentLayoutCreator,
    ComponentStructurePropsType & ComponentLayoutCreatorPropsConfigType,
    Record<string, any>
>(
    ComponentLayoutCreatorDefinition,
    ComponentLayoutCreator,
);
