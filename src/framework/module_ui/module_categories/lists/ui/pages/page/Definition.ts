import {CreateCategoryComponent} from "../../../../basic/methods";
import {ComponentPage} from "../../../../../module_components/lists/componentPage/ComponentPage";
import {Definition} from "../../../../../module_components/lists/componentPage/Definition";
import type {PropsType as ComponentPageProps} from "../../../../../module_components/lists/componentPage/Props";
import type {MethodsConfigType as ComponentPageMethods} from "../../../../../module_components/lists/componentPage/Methods";
import type {PropsType as ComponentStructureProps} from "../../../../../module_components/lists/componentStructure/Props";

export const Page = CreateCategoryComponent<
    ComponentPage,
    ComponentStructureProps & ComponentPageProps,
    ComponentPageMethods<ComponentPage>
>(Definition, ComponentPage);
