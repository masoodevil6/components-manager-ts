import {CreateCategoryComponent} from "../../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../../module_components/lists/componentStructure/Props";
import {ComponentCodeMirror} from "../../../../../../module_components/lists/componentCodeMirror/ComponentCodeMirror";
import {Definition as ComponentCodeMirrorDefinition} from "../../../../../../module_components/lists/componentCodeMirror/Definition";
import type {PropsType as ComponentCodeMirrorPropsType} from "../../../../../../module_components/lists/componentCodeMirror/Props";
import type {MethodsConfigType as ComponentCodeMirrorMethodsConfigType} from "../../../../../../module_components/lists/componentCodeMirror/Methods";

export const CodeMirror = CreateCategoryComponent<
    ComponentCodeMirror,
    ComponentStructurePropsType & ComponentCodeMirrorPropsType,
    ComponentCodeMirrorMethodsConfigType<ComponentCodeMirror>
>(
    ComponentCodeMirrorDefinition,
    ComponentCodeMirror,
);
