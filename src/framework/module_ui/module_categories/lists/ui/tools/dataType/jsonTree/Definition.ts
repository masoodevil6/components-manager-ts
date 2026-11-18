import {CreateCategoryComponent} from "../../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../../module_components/lists/componentStructure/Props";
import {ComponentJsonTree} from "../../../../../../module_components/lists/componentJsonTree/ComponentJsonTree";
import {Definition as ComponentJsonTreeDefinition} from "../../../../../../module_components/lists/componentJsonTree/Definition";
import type {PropsType as ComponentJsonTreePropsType} from "../../../../../../module_components/lists/componentJsonTree/Props";
import type {MethodsConfigType as ComponentJsonTreeMethodsConfigType} from "../../../../../../module_components/lists/componentJsonTree/Methods";

export const JsonTree = CreateCategoryComponent<
    ComponentJsonTree,
    ComponentStructurePropsType & ComponentJsonTreePropsType,
    ComponentJsonTreeMethodsConfigType<ComponentJsonTree>
>(
    ComponentJsonTreeDefinition,
    ComponentJsonTree,
);
