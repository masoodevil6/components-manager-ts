import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentElementPosition} from "../../../../../module_components/lists/componentElementPosition/ComponentElementPosition";
import {Definition as ComponentElementPositionDefinition} from "../../../../../module_components/lists/componentElementPosition/Definition";
import type {PropsType as ComponentElementPositionPropsType} from "../../../../../module_components/lists/componentElementPosition/Props";
import type {MethodsConfigType as ComponentElementPositionMethodsConfigType} from "../../../../../module_components/lists/componentElementPosition/Methods";

export const ElementPosition = CreateCategoryComponent<
    ComponentElementPosition,
    ComponentStructurePropsType & ComponentElementPositionPropsType,
    ComponentElementPositionMethodsConfigType<any>
>(
    ComponentElementPositionDefinition,
    ComponentElementPosition,
);
