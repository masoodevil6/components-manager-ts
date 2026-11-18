import {CreateCategoryComponent} from "../../../../basic/methods";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputAcl} from "../../../../../module_components/lists/componentInputAcl/ComponentInputAcl";
import {Definition as ComponentInputAclDefinition} from "../../../../../module_components/lists/componentInputAcl/Definition";
import type {PropsType as ComponentInputAclPropsType} from "../../../../../module_components/lists/componentInputAcl/Props";
import type {MethodsConfigType as ComponentInputAclMethodsConfigType} from "../../../../../module_components/lists/componentInputAcl/Methods";

export const InputAcl=CreateCategoryComponent<
    ComponentInputAcl,
    ComponentStructurePropsType & ComponentInputAclPropsType,
    ComponentInputAclMethodsConfigType<any>
>(ComponentInputAclDefinition,ComponentInputAcl);
