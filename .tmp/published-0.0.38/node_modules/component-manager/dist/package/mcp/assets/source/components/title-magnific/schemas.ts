import * as CoreComponents from "@/core_components";
import {Keys} from "../../../module_categories/languages/keys/components/titleMagnific";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Props} from "./Props";
import type {ExtractSchemasType} from "../../tools/type/TypeHelpers";

export const Schemas = {
    COMPONENT: ComponentStructureTrait.schemas.COMPONENT,
    STRUCTURE: ComponentStructureTrait.schemas.STRUCTURE,
    BANNER: {
        part: "part-title-magnific-banner",
        props: [Props.prop_title, Props.prop_description, Props.prop_direction, Props.prop_paddingHeight],
        name: Keys.category.components.titleMagnific.schemas.banner.name,
        description: Keys.category.components.titleMagnific.schemas.banner.description,
    },
    SVG: {
        part: "part-title-magnific-svg",
        props: [Props.prop_direction, Props.prop_svgAngle, Props.prop_logoBackgroundColor, Props.prop_titleBackgroundColor],
        name: Keys.category.components.titleMagnific.schemas.svg.name,
        description: Keys.category.components.titleMagnific.schemas.svg.description,
    },
    DESCRIPTION: {
        part: "part-title-magnific-description",
        props: [Props.prop_description, Props.prop_descriptionWidth, Props.prop_descriptionBackgroundColor, Props.prop_descriptionColor, Props.prop_svgAngle, Props.prop_direction],
        name: Keys.category.components.titleMagnific.schemas.description.name,
        description: Keys.category.components.titleMagnific.schemas.description.description,
    },
    LOGO: {
        part: "part-title-magnific-logo",
        props: [Props.prop_icon, Props.prop_iconColor, Props.prop_iconClass, Props.prop_iconStyles],
        name: Keys.category.components.titleMagnific.schemas.logo.name,
        description: Keys.category.components.titleMagnific.schemas.logo.description,
    },
    TITLE: {
        part: "part-title-magnific-title",
        props: [Props.prop_title, Props.prop_titleColor, Props.prop_titleClass, Props.prop_titleStyles],
        name: Keys.category.components.titleMagnific.schemas.title.name,
        description: Keys.category.components.titleMagnific.schemas.title.description,
    },
} satisfies CoreComponents.ComponentSchemas;

export type SchemasType = ExtractSchemasType<typeof Schemas>;
