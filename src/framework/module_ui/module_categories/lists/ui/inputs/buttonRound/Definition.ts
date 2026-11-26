import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentButtonRound} from "../../../../../module_components/lists/componentButtonRound/ComponentButtonRound";
import {Definition as ComponentButtonRoundDefinition} from "../../../../../module_components/lists/componentButtonRound/Definition";
import type {PropsType as ComponentButtonRoundPropsType} from "../../../../../module_components/lists/componentButtonRound/Props";
import type {MethodsConfigType as ComponentButtonRoundMethodsConfigType} from "../../../../../module_components/lists/componentButtonRound/Methods";

export const ButtonRound = CreateCategoryComponent<
    ComponentButtonRound,
    ComponentStructurePropsType & ComponentButtonRoundPropsType,
    ComponentButtonRoundMethodsConfigType<any>
>(ComponentButtonRoundDefinition, ComponentButtonRound);
