import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentQrCode} from "../../../../../module_components/lists/componentQrCode/ComponentQrCode";
import {Definition as ComponentQrCodeDefinition} from "../../../../../module_components/lists/componentQrCode/Definition";
import type {PropsType as ComponentQrCodePropsType} from "../../../../../module_components/lists/componentQrCode/Props";
import type {MethodsConfigType as ComponentQrCodeMethodsConfigType} from "../../../../../module_components/lists/componentQrCode/Methods";

export const QrCode = CreateCategoryComponent<ComponentQrCode, ComponentStructurePropsType & ComponentQrCodePropsType, ComponentQrCodeMethodsConfigType<any>>(ComponentQrCodeDefinition, ComponentQrCode);
