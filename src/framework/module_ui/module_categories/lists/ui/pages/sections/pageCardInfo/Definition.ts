import {CreateCategoryComponent} from "../../../../../basic/methods";
import {ComponentPageCardInfo} from "../../../../../../module_components/lists/componentPageCardInfo/ComponentPageCardInfo";
import {Definition} from "../../../../../../module_components/lists/componentPageCardInfo/Definition";
import type {PropsType as ComponentPageCardInfoProps} from "../../../../../../module_components/lists/componentPageCardInfo/Props";
import type {MethodsConfigType as ComponentPageCardInfoMethods} from "../../../../../../module_components/lists/componentPageCardInfo/Methods";
import type {PropsType as ComponentStructureProps} from "../../../../../../module_components/lists/componentStructure/Props";

export const PageCardInfo = CreateCategoryComponent<
    ComponentPageCardInfo,
    ComponentStructureProps & ComponentPageCardInfoProps,
    ComponentPageCardInfoMethods<ComponentPageCardInfo>
>(Definition, ComponentPageCardInfo);
