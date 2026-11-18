import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentTimerDown} from "../../../../../module_components/lists/componentTimerDown/ComponentTimerDown";
import {Definition as ComponentTimerDownDefinition} from "../../../../../module_components/lists/componentTimerDown/Definition";
import type {PropsType as ComponentTimerDownPropsType} from "../../../../../module_components/lists/componentTimerDown/Props";
import type {MethodsConfigType as ComponentTimerDownMethodsConfigType} from "../../../../../module_components/lists/componentTimerDown/Methods";

export const TimerDown = CreateCategoryComponent<
    ComponentTimerDown,
    ComponentStructurePropsType & ComponentTimerDownPropsType,
    ComponentTimerDownMethodsConfigType<any>
>(ComponentTimerDownDefinition, ComponentTimerDown);
