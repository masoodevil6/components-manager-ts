import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentEffectChange} from "../../../../../module_components/lists/componentEffectChange/ComponentEffectChange";
import {Definition as ComponentEffectChangeDefinition} from "../../../../../module_components/lists/componentEffectChange/Definition";
import type {PropsType as ComponentEffectChangePropsType} from "../../../../../module_components/lists/componentEffectChange/Props";
import type {MethodsConfigType as ComponentEffectChangeMethodsConfigType} from "../../../../../module_components/lists/componentEffectChange/Methods";

export const EffectChange = CreateCategoryComponent<
    ComponentEffectChange,
    ComponentStructurePropsType & ComponentEffectChangePropsType,
    ComponentEffectChangeMethodsConfigType<ComponentEffectChange>
>(
    ComponentEffectChangeDefinition,
    ComponentEffectChange,
);
