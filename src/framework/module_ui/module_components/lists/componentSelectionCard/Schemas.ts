import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Keys} from "../../../module_categories/languages/keys/components/selectionCard";
import {Props} from "./Props";
import type {ExtractSchemasType} from "../../tools/type/TypeHelpers";

export const Schemas = {
    ...ComponentStructureTrait.schemas,
    CARD: {part: "part-selection-card", titleKey: Keys.name, descriptionKey: Keys.description, props: Object.values(Props)},
} as const;
export type SchemasType = ExtractSchemasType<typeof Schemas>;
