import {CreateCategoryComponent} from "../../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../../module_components/lists/componentStructure/Props";
import {ComponentConsole} from "../../../../../../module_components/lists/componentConsole/ComponentConsole";
import {Definition as ComponentConsoleDefinition} from "../../../../../../module_components/lists/componentConsole/Definition";
import type {PropsType as ComponentConsolePropsType} from "../../../../../../module_components/lists/componentConsole/Props";
import type {MethodsConfigType as ComponentConsoleMethodsConfigType} from "../../../../../../module_components/lists/componentConsole/Methods";

export const Console = CreateCategoryComponent<
    ComponentConsole,
    ComponentStructurePropsType & ComponentConsolePropsType,
    ComponentConsoleMethodsConfigType<ComponentConsole>
>(
    ComponentConsoleDefinition,
    ComponentConsole,
);
