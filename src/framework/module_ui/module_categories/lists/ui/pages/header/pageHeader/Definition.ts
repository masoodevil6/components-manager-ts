import {CreateCategoryComponent} from "../../../../../basic/methods";
import {ComponentPageHeader} from "../../../../../../module_components/lists/componentPageHeader/ComponentPageHeader";
import {Definition} from "../../../../../../module_components/lists/componentPageHeader/Definition";
import type {PropsType as ComponentPageHeaderProps} from "../../../../../../module_components/lists/componentPageHeader/Props";
import type {MethodsConfigType as ComponentPageHeaderMethods} from "../../../../../../module_components/lists/componentPageHeader/Methods";
import type {PropsType as ComponentStructureProps} from "../../../../../../module_components/lists/componentStructure/Props";

export const PageHeader = CreateCategoryComponent<
    ComponentPageHeader,
    ComponentStructureProps & ComponentPageHeaderProps,
    ComponentPageHeaderMethods<ComponentPageHeader>
>(Definition, ComponentPageHeader);
