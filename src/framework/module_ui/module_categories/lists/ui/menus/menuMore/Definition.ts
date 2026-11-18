import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentMenuMore} from "../../../../../module_components/lists/componentMenuMore/ComponentMenuMore";
import {Definition as ComponentMenuMoreDefinition} from "../../../../../module_components/lists/componentMenuMore/Definition";
import type {PropsType as ComponentMenuMorePropsType} from "../../../../../module_components/lists/componentMenuMore/Props";
import type {MethodsConfigType as ComponentMenuMoreMethodsConfigType} from "../../../../../module_components/lists/componentMenuMore/Methods";

export const MenuMore = CreateCategoryComponent<
    ComponentMenuMore,
    ComponentStructurePropsType & ComponentMenuMorePropsType,
    ComponentMenuMoreMethodsConfigType<ComponentMenuMore>
>(ComponentMenuMoreDefinition, ComponentMenuMore);
