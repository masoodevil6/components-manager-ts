import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentPageSetting} from "../../../../../module_components/lists/componentPageSetting/ComponentPageSetting";
import {Definition as ComponentPageSettingDefinition} from "../../../../../module_components/lists/componentPageSetting/Definition";
import type {PropsConfigType as ComponentPageSettingPropsConfigType} from "../../../../../module_components/lists/componentPageSetting/Props";
import {CreateCategoryComponent} from "../../../../basic/methods";

type PageSettingConfig = ComponentStructurePropsType &
    ComponentPageSettingPropsConfigType;

export const PageSetting = CreateCategoryComponent<
    ComponentPageSetting,
    PageSettingConfig,
    Record<string, any>
>(
    ComponentPageSettingDefinition,
    ComponentPageSetting,
);
