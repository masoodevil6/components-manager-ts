import {ComponentStyles} from "../../../../../module_components/lists/componentStyles/ComponentStyles";
import {Definition as ComponentStylesDefinition} from "../../../../../module_components/lists/componentStyles/Definition";
import type {PropsType as ComponentStylesPropsType} from "../../../../../module_components/lists/componentStyles/Props";
import {CreateCategoryComponent} from "../../../../basic/methods";

export const Styles = CreateCategoryComponent<
    ComponentStyles,
    ComponentStylesPropsType,
    Record<string, any>
>(
    ComponentStylesDefinition,
    ComponentStyles,
);
