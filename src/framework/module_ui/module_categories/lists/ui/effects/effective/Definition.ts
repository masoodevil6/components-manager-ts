import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentEffective} from "../../../../../module_components/lists/componentEffective/ComponentEffective";
import {Definition as ComponentEffectiveDefinition} from "../../../../../module_components/lists/componentEffective/Definition";
import type {PropsType as ComponentEffectivePropsType} from "../../../../../module_components/lists/componentEffective/Props";
import type {MethodsConfigType as ComponentEffectiveMethodsConfigType} from "../../../../../module_components/lists/componentEffective/Methods";

export const Effective = CreateCategoryComponent<
    ComponentEffective,
    ComponentStructurePropsType & ComponentEffectivePropsType,
    ComponentEffectiveMethodsConfigType<ComponentEffective>
>(
    ComponentEffectiveDefinition,
    ComponentEffective,
);
