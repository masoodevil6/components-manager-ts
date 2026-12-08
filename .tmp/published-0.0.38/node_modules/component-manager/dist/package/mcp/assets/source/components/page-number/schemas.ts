import type {ComponentSchemas} from "@/core_components";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Keys} from "../../../module_categories/languages/keys/components/pageNumber";
import {Props} from "./Props";
import type {ExtractSchemasType} from "../../tools/type/TypeHelpers";

const k = Keys.category.components.pageNumber.schemas;

export const Schemas = {
    COMPONENT: ComponentStructureTrait.schemas.COMPONENT,
    STRUCTURE: ComponentStructureTrait.schemas.STRUCTURE,
    ROOT: {
        part: "part-page-number", props: Object.values(Props),
        name: k.root.name, description: k.root.description,
    },
    FORM: {
        part: "part-page-number-form",
        props: [Props.prop_size, Props.prop_backgroundColorForm],
        name: k.form.name, description: k.form.description,
    },
    PREV: {
        part: "part-page-number-prev",
        props: [Props.prop_size, Props.prop_pageSelected, Props.prop_pageTotal, Props.prop_colorIcon,
            Props.prop_backgroundColorIcon, Props.prop_backgroundColorIcon2],
        name: k.prev.name, description: k.prev.description,
    },
    NUMBERS: {
        part: "part-page-number-numbers",
        props: [Props.prop_size, Props.prop_pageSelected, Props.prop_pageTotal, Props.prop_pageGap,
            Props.prop_backgroundColorUnSelected, Props.prop_backgroundColorUnSelected2,
            Props.prop_backgroundColorSelected, Props.prop_backgroundColorSelected2,
            Props.prop_colorUnSelected, Props.prop_colorSelected],
        name: k.numbers.name, description: k.numbers.description,
    },
    NEXT: {
        part: "part-page-number-next",
        props: [Props.prop_size, Props.prop_pageSelected, Props.prop_pageTotal, Props.prop_colorIcon,
            Props.prop_backgroundColorIcon, Props.prop_backgroundColorIcon2],
        name: k.next.name, description: k.next.description,
    },
} satisfies ComponentSchemas;

export type SchemasType = ExtractSchemasType<typeof Schemas>;
