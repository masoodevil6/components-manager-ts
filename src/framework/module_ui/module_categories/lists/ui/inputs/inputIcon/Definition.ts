import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as StructureProps} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputIcon} from "../../../../../module_components/lists/componentInputIcon/ComponentInputIcon";
import {Definition} from "../../../../../module_components/lists/componentInputIcon/Definition";
import type {PropsType} from "../../../../../module_components/lists/componentInputIcon/Props";
import type {MethodsConfigType} from "../../../../../module_components/lists/componentInputIcon/Methods";
export const InputIcon = CreateCategoryComponent<ComponentInputIcon, StructureProps & PropsType, MethodsConfigType<ComponentInputIcon>>(Definition, ComponentInputIcon);
