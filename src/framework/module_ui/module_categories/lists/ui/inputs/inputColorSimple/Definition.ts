import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as StructureProps} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputColorSimple} from "../../../../../module_components/lists/componentInputColorSimple/ComponentInputColorSimple";
import {Definition} from "../../../../../module_components/lists/componentInputColorSimple/Definition";
import type {PropsType} from "../../../../../module_components/lists/componentInputColorSimple/Props";
import type {MethodsConfigType} from "../../../../../module_components/lists/componentInputColorSimple/Methods";

export const InputColorSimple = CreateCategoryComponent<ComponentInputColorSimple, StructureProps & PropsType, MethodsConfigType<ComponentInputColorSimple>>(Definition, ComponentInputColorSimple);
