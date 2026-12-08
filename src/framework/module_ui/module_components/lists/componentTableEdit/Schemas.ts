import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import type {ExtractSchemasType} from "../../tools/type/TypeHelpers";
import {Props} from "./Props";
import {Keys} from "../../../module_categories/languages/keys/components/tableEdit";

export const Schemas = {
    ...ComponentStructureTrait.schemas,
    CONTENT: {part: "part-table-edit-content", name: Keys.name, description: Keys.description, props: Object.values(Props)},
} as const;
export type SchemasType = ExtractSchemasType<typeof Schemas>;
