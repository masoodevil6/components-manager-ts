import type {ComponentSchemas} from "@/core_components";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Keys} from "../../../module_categories/languages/keys/components/inputIcon";
import type {ExtractSchemasType} from "../../tools/type/TypeHelpers";
const s = Keys.category.components.inputIcon.schemas;
export const Schemas = {
    COMPONENT: ComponentStructureTrait.schemas.COMPONENT,
    STRUCTURE: ComponentStructureTrait.schemas.STRUCTURE,
    MAIN: {part: "part-input-icon-main", props: [], ...s.main},
    TRIGGER: {part: "part-input-icon-trigger", props: [], ...s.trigger},
    MENU: {part: "part-input-icon-menu", props: [], ...s.menu},
} satisfies ComponentSchemas;
export type SchemasType = ExtractSchemasType<typeof Schemas>;
