import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentCameraQrCodeReader} from "../../../../../module_components/lists/componentCameraQrCodeReader/ComponentCameraQrCodeReader";
import {Definition as ComponentDefinition} from "../../../../../module_components/lists/componentCameraQrCodeReader/Definition";
import type {PropsType as ComponentPropsType} from "../../../../../module_components/lists/componentCameraQrCodeReader/Props";
import type {MethodsConfigType} from "../../../../../module_components/lists/componentCameraQrCodeReader/Methods";

export const CameraQrCodeReader = CreateCategoryComponent<ComponentCameraQrCodeReader, ComponentStructurePropsType & ComponentPropsType, MethodsConfigType<any>>(ComponentDefinition, ComponentCameraQrCodeReader);
