import { CreateCategoryComponent } from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputGroup} from "../../../../../module_components/lists/componentInputGroup/ComponentInputGroup";
import {Definition as ComponentInputGroupDefinition} from "../../../../../module_components/lists/componentInputGroup/Definition";
import type {PropsType as ComponentInputGroupPropsType} from "../../../../../module_components/lists/componentInputGroup/Props";
import type {MethodsConfigType as ComponentInputGroupMethodsConfigType} from "../../../../../module_components/lists/componentInputGroup/Methods";

export const InputGroup = CreateCategoryComponent<
  ComponentInputGroup,
  ComponentStructurePropsType &
    ComponentInputGroupPropsType,
  ComponentInputGroupMethodsConfigType<ComponentInputGroup>
>(
  ComponentInputGroupDefinition,
  ComponentInputGroup,
);
