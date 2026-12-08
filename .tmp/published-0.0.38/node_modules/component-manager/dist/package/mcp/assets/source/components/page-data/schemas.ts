import type {ComponentSchemas} from "@/core_components";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Keys} from "../../../module_categories/languages/keys/components/pageData";
import {Props} from "./Props";
import type {ExtractSchemasType} from "../../tools/type/TypeHelpers";

const k = Keys.category.components.pageData.schemas;

export const Schemas = {
    COMPONENT: ComponentStructureTrait.schemas.COMPONENT,
    STRUCTURE: ComponentStructureTrait.schemas.STRUCTURE,
    ROOT: {
        part: "part-page-data", props: Object.values(Props),
        name: k.root.name, description: k.root.description,
    },
    RANGE: {
        part: "part-page-data-range",
        props: [Props.prop_size, Props.prop_fromData, Props.prop_toData, Props.prop_colorDescription,
            Props.prop_colorData, Props.prop_langSelected, Props.prop_langs],
        name: k.range.name, description: k.range.description,
    },
    TOTAL: {
        part: "part-page-data-total",
        props: [Props.prop_size, Props.prop_totalData, Props.prop_colorDescription,
            Props.prop_colorData, Props.prop_langSelected, Props.prop_langs],
        name: k.total.name, description: k.total.description,
    },
} satisfies ComponentSchemas;

export type SchemasType = ExtractSchemasType<typeof Schemas>;
