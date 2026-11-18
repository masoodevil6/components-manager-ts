import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputPrice} from "../../../../../module_components/lists/componentInputPrice/ComponentInputPrice";
import {Definition as ComponentInputPriceDefinition} from "../../../../../module_components/lists/componentInputPrice/Definition";
import type {PropsType as ComponentInputPricePropsType} from "../../../../../module_components/lists/componentInputPrice/Props";
import type {MethodsConfigType as ComponentInputPriceMethodsConfigType} from "../../../../../module_components/lists/componentInputPrice/Methods";

export const InputPrice = CreateCategoryComponent<
    ComponentInputPrice,
    ComponentStructurePropsType & ComponentInputPricePropsType,
    ComponentInputPriceMethodsConfigType<any>
>(ComponentInputPriceDefinition, ComponentInputPrice);
