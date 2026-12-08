import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as StructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentTableEdit} from "../../../../../module_components/lists/componentTableEdit/ComponentTableEdit";
import {Definition} from "../../../../../module_components/lists/componentTableEdit/Definition";
import type {PropsType} from "../../../../../module_components/lists/componentTableEdit/Props";
import type {MethodsConfigType} from "../../../../../module_components/lists/componentTableEdit/Methods";

export const TableEdit = CreateCategoryComponent<ComponentTableEdit, StructurePropsType & PropsType, MethodsConfigType>(Definition, ComponentTableEdit);
