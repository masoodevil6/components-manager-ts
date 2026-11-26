import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentTitleMagnific} from "../../../../../module_components/lists/componentTitleMagnific/ComponentTitleMagnific";
import {Definition as ComponentTitleMagnificDefinition} from "../../../../../module_components/lists/componentTitleMagnific/Definition";
import type {PropsType as ComponentTitleMagnificPropsType} from "../../../../../module_components/lists/componentTitleMagnific/Props";
import type {MethodsConfigType as ComponentTitleMagnificMethodsConfigType} from "../../../../../module_components/lists/componentTitleMagnific/Methods";

export const TitleMagnific = CreateCategoryComponent<
    ComponentTitleMagnific,
    ComponentStructurePropsType & ComponentTitleMagnificPropsType,
    ComponentTitleMagnificMethodsConfigType<ComponentTitleMagnific>
>(ComponentTitleMagnificDefinition, ComponentTitleMagnific);
