import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as StructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentTitleBar} from "../../../../../module_components/lists/componentTitleBar/ComponentTitleBar";
import {Definition} from "../../../../../module_components/lists/componentTitleBar/Definition";
import type {PropsType} from "../../../../../module_components/lists/componentTitleBar/Props";
import type {MethodsConfigType} from "../../../../../module_components/lists/componentTitleBar/Methods";

export const TitleBar = CreateCategoryComponent<ComponentTitleBar, StructurePropsType & PropsType, MethodsConfigType<ComponentTitleBar>>(Definition, ComponentTitleBar);
