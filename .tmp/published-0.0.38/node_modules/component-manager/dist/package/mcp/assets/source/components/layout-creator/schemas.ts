import * as CoreComponents from "@/core_components";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Keys} from "../../../module_categories/languages/keys/components/basic/layoutCreator";
import {Props} from "./Props";
import type {ExtractSchemasType} from "../../tools/type/TypeHelpers";

const translation = Keys.category.components.basic.layoutCreator;

export const Schemas = {
    COMPONENT: ComponentStructureTrait.schemas.COMPONENT,
    STRUCTURE: ComponentStructureTrait.schemas.STRUCTURE,
    RENDER: {
        part: "part-layout-creator",
        props: [Props.prop_mode, Props.prop_components, Props.prop_defaultColumn, Props.prop_initialLayoutContent],
        name: translation.schemas.render.name,
        description: translation.schemas.render.description,
    },
} satisfies CoreComponents.ComponentSchemas;

export type SchemasType = ExtractSchemasType<typeof Schemas>;
