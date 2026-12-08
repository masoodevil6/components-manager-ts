import * as CoreComponents from "@/core_components";
import {Keys} from "../../../module_categories/languages/keys/components/inputDate";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Props} from "./Props";
import type {ExtractSchemasType} from "../../tools/type/TypeHelpers";

export const Schemas = {
    COMPONENT: ComponentStructureTrait.schemas.COMPONENT,
    STRUCTURE: ComponentStructureTrait.schemas.STRUCTURE,

    MAIN: {
        part: "part-input-date-main",
        props: [Props.prop_labelTitle],
        name: Keys.category.components.inputDate.schemas.main.name,
        description: Keys.category.components.inputDate.schemas.main.description,
    },
    HEADER: {
        part: "part-input-date-header",
        props: [],
        name: Keys.category.components.inputDate.schemas.header.name,
        description: Keys.category.components.inputDate.schemas.header.description,
    },
    HEADER_CONTROLS: {
        part: "part-input-date-header-controls",
        props: [],
        name: Keys.category.components.inputDate.schemas.headerControls.name,
        description: Keys.category.components.inputDate.schemas.headerControls.description,
    },
    MENU_PLACEHOLDER: {
        part: "part-input-date-menu-placeholder",
        props: [],
        name: Keys.category.components.inputDate.schemas.menuPlaceholder.name,
        description: Keys.category.components.inputDate.schemas.menuPlaceholder.description,
    },
} satisfies CoreComponents.ComponentSchemas;

export type SchemasType = ExtractSchemasType<typeof Schemas>;
