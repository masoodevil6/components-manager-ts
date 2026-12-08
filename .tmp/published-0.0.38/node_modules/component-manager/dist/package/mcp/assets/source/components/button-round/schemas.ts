import * as CoreComponents from "@/core_components";
import {Keys} from "../../../module_categories/languages/keys/components/buttonRound";
import {Props} from "./Props";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import type {ExtractSchemasType} from "../../tools/type/TypeHelpers";

export const Schemas = {
    COMPONENT: ComponentStructureTrait.schemas.COMPONENT,
    STRUCTURE: ComponentStructureTrait.schemas.STRUCTURE,
    BUTTON: {
        part: "part-button-round",
        props: [
            Props.prop_btnTitle,
            Props.prop_btnAriaLabel,
            Props.prop_btnDisabled,
            Props.prop_btnClass,
            Props.prop_btnStyles,
        ],
        name: Keys.category.components.buttonRound.schemas.button.name,
        description: Keys.category.components.buttonRound.schemas.button.description,
    },
    BUTTON_ICON: {
        part: "part-button-round-icon",
        props: [
            Props.prop_btnIcon,
            Props.prop_buttonPadding,
            Props.prop_btnIconBackgroundColor,
            Props.prop_btnIconBackgroundColor_hover,
            Props.prop_btnIconBorderColor,
            Props.prop_btnIconBorderColor_hover,
            Props.prop_btnIconColor,
            Props.prop_btnIconContainerClass,
            Props.prop_btnIconContainerStyles,
            Props.prop_btnIconClass,
            Props.prop_btnIconStyles,
        ],
        name: Keys.category.components.buttonRound.schemas.icon.name,
        description: Keys.category.components.buttonRound.schemas.icon.description,
    },
    BUTTON_TITLE: {
        part: "part-button-round-title",
        props: [Props.prop_btnTitle, Props.prop_btnTitleColor, Props.prop_btnTitleColor_hover, Props.prop_btnTitleClass, Props.prop_btnTitleStyles],
        name: Keys.category.components.buttonRound.schemas.title.name,
        description: Keys.category.components.buttonRound.schemas.title.description,
    },
} satisfies CoreComponents.ComponentSchemas;

export type SchemasType = ExtractSchemasType<typeof Schemas>;
