import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentUploadQrCodeReader} from "../../../../../module_components/lists/componentUploadQrCodeReader/ComponentUploadQrCodeReader";
import {Definition as ComponentDefinition} from "../../../../../module_components/lists/componentUploadQrCodeReader/Definition";
import type {PropsType as ComponentPropsType} from "../../../../../module_components/lists/componentUploadQrCodeReader/Props";
import type {MethodsConfigType} from "../../../../../module_components/lists/componentUploadQrCodeReader/Methods";

export const UploadQrCodeReader = CreateCategoryComponent<ComponentUploadQrCodeReader, ComponentStructurePropsType & ComponentPropsType, MethodsConfigType<any>>(ComponentDefinition, ComponentUploadQrCodeReader);
