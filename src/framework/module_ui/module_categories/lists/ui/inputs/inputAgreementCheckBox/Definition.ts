import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentInputAgreementCheckBox} from "../../../../../module_components/lists/componentInputAgreementCheckBox/ComponentInputAgreementCheckBox";
import {Definition as ComponentInputAgreementCheckBoxDefinition} from "../../../../../module_components/lists/componentInputAgreementCheckBox/Definition";
import type {PropsType as ComponentInputAgreementCheckBoxPropsType} from "../../../../../module_components/lists/componentInputAgreementCheckBox/Props";
import type {MethodsConfigType as ComponentInputAgreementCheckBoxMethodsConfigType} from "../../../../../module_components/lists/componentInputAgreementCheckBox/Methods";
// --------------------------------


export const InputAgreementCheckBox = CreateCategoryComponent<
    ComponentInputAgreementCheckBox,
    ComponentStructurePropsType &
    ComponentInputAgreementCheckBoxPropsType,
    ComponentInputAgreementCheckBoxMethodsConfigType<any>
>(
    ComponentInputAgreementCheckBoxDefinition,
    ComponentInputAgreementCheckBox,
);
