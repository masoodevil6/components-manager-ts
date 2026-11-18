import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputOtp} from "../../../../../module_components/lists/componentInputOtp/ComponentInputOtp";
import {Definition as ComponentInputOtpDefinition} from "../../../../../module_components/lists/componentInputOtp/Definition";
import type {PropsType as ComponentInputOtpPropsType} from "../../../../../module_components/lists/componentInputOtp/Props";
import type {MethodsConfigType as ComponentInputOtpMethodsConfigType} from "../../../../../module_components/lists/componentInputOtp/Methods";

export const InputOtp = CreateCategoryComponent<
    ComponentInputOtp,
    ComponentStructurePropsType & ComponentInputOtpPropsType,
    ComponentInputOtpMethodsConfigType<any>
>(ComponentInputOtpDefinition, ComponentInputOtp);
