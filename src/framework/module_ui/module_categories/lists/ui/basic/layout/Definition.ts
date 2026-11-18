import * as UICategories from "@/ui_categories";
import type {PropsType as ComponentStructurePropsType} from "../../../../../module_components/lists/componentStructure/Props";
import {ComponentLayout} from "../../../../../module_components/lists/componentLayout/ComponentLayout";
import {Definition as ComponentLayoutDefinition} from "../../../../../module_components/lists/componentLayout/Definition";
import type {PropsConfigType as ComponentLayoutPropsConfigType} from "../../../../../module_components/lists/componentLayout/Props";
import type {MethodsConfigType as ComponentLayoutMethodsConfigType} from "../../../../../module_components/lists/componentLayout/Methods";
import * as CoreReactive from "@/core_reactive";
import {CreateCategoryComponent} from "../../../../basic/methods";

type LayoutConfig = ComponentStructurePropsType &
    ComponentLayoutPropsConfigType & {
        content?: () => CoreReactive.App;
    };

export const Layout = CreateCategoryComponent<
    ComponentLayout,
    LayoutConfig,
    ComponentLayoutMethodsConfigType<ComponentLayout>
>(
    ComponentLayoutDefinition,
    ComponentLayout,
);
