import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentTableResponsible} from "../../../../../module_components/lists/componentTableResponsible/ComponentTableResponsible";
import {Definition as ComponentTableResponsibleDefinition} from "../../../../../module_components/lists/componentTableResponsible/Definition";
import type {PropsType as ComponentTableResponsiblePropsType} from "../../../../../module_components/lists/componentTableResponsible/Props";
import type {MethodsConfigType as ComponentTableResponsibleMethodsConfigType} from "../../../../../module_components/lists/componentTableResponsible/Methods";

export const TableResponsible = CreateCategoryComponent<
    ComponentTableResponsible,
    ComponentStructurePropsType & ComponentTableResponsiblePropsType,
    ComponentTableResponsibleMethodsConfigType<any>
>(
    ComponentTableResponsibleDefinition,
    ComponentTableResponsible,
);
