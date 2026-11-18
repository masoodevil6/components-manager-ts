import { CreateCategoryComponent } from "../../../../basic/methods"
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentLoading} from "../../../../../module_components/lists/componentLoading/ComponentLoading";
import {Definition as ComponentLoadingDefinition} from "../../../../../module_components/lists/componentLoading/Definition";
import type {PropsType as ComponentLoadingPropsType} from "../../../../../module_components/lists/componentLoading/Props";
import type {MethodsConfigType as ComponentLoadingMethodsConfigType} from "../../../../../module_components/lists/componentLoading/Methods";
// --------------------------------


/**
 * Loading Totality — callable + .info
 *
 * استفاده:
 *   const loading = UiCategory.UI.Contents.Loading(config, methods, identity);
 *   loading.set("prop_show", false);
 *   loading.getElement();
 *   UiCategory.UI.Contents.Loading.info  // → ComponentDefinition
 */
export const Loading = CreateCategoryComponent<
    ComponentLoading,
    ComponentStructurePropsType &
    ComponentLoadingPropsType,
    ComponentLoadingMethodsConfigType<any>
>(
    ComponentLoadingDefinition,
    ComponentLoading,
);
