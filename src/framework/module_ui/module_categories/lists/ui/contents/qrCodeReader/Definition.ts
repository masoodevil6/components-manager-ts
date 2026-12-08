import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentQrCodeReader} from "../../../../../module_components/lists/componentQrCodeReader/ComponentQrCodeReader";
import {Definition as ComponentDefinition} from "../../../../../module_components/lists/componentQrCodeReader/Definition";
import type {PropsType as ComponentPropsType} from "../../../../../module_components/lists/componentQrCodeReader/Props";
import type {MethodsConfigType} from "../../../../../module_components/lists/componentQrCodeReader/Methods";

export const QrCodeReader = CreateCategoryComponent<ComponentQrCodeReader, ComponentStructurePropsType & ComponentPropsType, MethodsConfigType<any>>(ComponentDefinition, ComponentQrCodeReader);
