import * as UICategories from "@/ui_categories";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentCustomForm} from "../../../../../module_components/lists/componentCustomForm/ComponentCustomForm";
import {Definition as ComponentCustomFormDefinition} from "../../../../../module_components/lists/componentCustomForm/Definition";
import type {PropsType as ComponentCustomFormPropsType} from "../../../../../module_components/lists/componentCustomForm/Props";
import type {MethodsConfigType as ComponentCustomFormMethodsConfigType} from "../../../../../module_components/lists/componentCustomForm/Methods";
import {ComponentForm} from "../../../../../module_components/lists/componentForm/ComponentForm";
import {Definition as ComponentFormDefinition} from "../../../../../module_components/lists/componentForm/Definition";
import type {PropsType as ComponentFormPropsType} from "../../../../../module_components/lists/componentForm/Props";
import type {MethodsConfigType as ComponentFormMethodsConfigType} from "../../../../../module_components/lists/componentForm/Methods";
import {ComponentIframe} from "../../../../../module_components/lists/componentIframe/ComponentIframe";
import {Definition as ComponentIframeDefinition} from "../../../../../module_components/lists/componentIframe/Definition";
import type {PropsType as ComponentIframePropsType} from "../../../../../module_components/lists/componentIframe/Props";
import type {MethodsConfigType as ComponentIframeMethodsConfigType} from "../../../../../module_components/lists/componentIframe/Methods";
import {ComponentWidget} from "../../../../../module_components/lists/componentWidget/ComponentWidget";
import {Definition as ComponentWidgetDefinition} from "../../../../../module_components/lists/componentWidget/Definition";
import type {PropsType as ComponentWidgetPropsType} from "../../../../../module_components/lists/componentWidget/Props";
import type {MethodsConfigType as ComponentWidgetMethodsConfigType} from "../../../../../module_components/lists/componentWidget/Methods";
import {Keys} from "../../../../languages";
import {CreateCategoryComponent} from "../../../../basic/methods";

export const Form = CreateCategoryComponent<
    ComponentForm,
    ComponentStructurePropsType & ComponentFormPropsType,
    ComponentFormMethodsConfigType<ComponentForm>
>(ComponentFormDefinition, ComponentForm);

export const CustomForm = CreateCategoryComponent<
    ComponentCustomForm,
    ComponentStructurePropsType & ComponentCustomFormPropsType,
    ComponentCustomFormMethodsConfigType<ComponentCustomForm>
>(ComponentCustomFormDefinition, ComponentCustomForm);

export const Widget = CreateCategoryComponent<
    ComponentWidget,
    ComponentStructurePropsType & ComponentWidgetPropsType,
    ComponentWidgetMethodsConfigType<ComponentWidget>
>(ComponentWidgetDefinition, ComponentWidget);

export const Iframe = CreateCategoryComponent<
    ComponentIframe,
    ComponentStructurePropsType & ComponentIframePropsType,
    ComponentIframeMethodsConfigType<ComponentIframe>
>(ComponentIframeDefinition, ComponentIframe);

export const Definition: UICategories.TCategoryComponentDefinition = {
    id: "form",
    name: Keys.category.components.fetch.form.name,
    description: Keys.category.components.fetch.form.description,
    components: [Form as any, CustomForm as any, Widget as any, Iframe as any],
};
