import {ComponentElementCreator} from "../../../../../module_components/lists/componentElementCreator/ComponentElementCreator";
import {Definition as ComponentElementCreatorDefinition} from "../../../../../module_components/lists/componentElementCreator/Definition";
import type {PropsType as ComponentElementCreatorPropsType} from "../../../../../module_components/lists/componentElementCreator/Props";
import type {MethodsConfigType as ComponentElementCreatorMethodsConfigType} from "../../../../../module_components/lists/componentElementCreator/Methods";
import {CreateCategoryComponent} from "../../../../basic/methods";

export const ElementCreator = CreateCategoryComponent<
    ComponentElementCreator,
    ComponentElementCreatorPropsType,
    ComponentElementCreatorMethodsConfigType<ComponentElementCreator>
>(
    ComponentElementCreatorDefinition,
    ComponentElementCreator,
);
