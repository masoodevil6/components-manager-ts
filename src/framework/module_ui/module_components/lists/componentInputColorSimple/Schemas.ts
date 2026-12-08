import type {ComponentSchemas} from "@/core_components";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import {Keys} from "../../../module_categories/languages/keys/components/inputColorSimple";
import type {ExtractSchemasType} from "../../tools/type/TypeHelpers";
import {Props} from "./Props";

const s = Keys.category.components.inputColorSimple.schemas;
export const Schemas = {
    COMPONENT: ComponentStructureTrait.schemas.COMPONENT,
    STRUCTURE: ComponentStructureTrait.schemas.STRUCTURE,
    MAIN: {part: "part-input-color-simple-main", props: [], ...s.main},
    LABEL: ComponentLabelTraitDefinition.schemas.LABEL,
    TRIGGER: {part: "part-input-color-simple-trigger", props: [Props.prop_value, Props.prop_isDisable], ...s.trigger},
    PALETTE: {part: "part-input-color-simple-palette", props: [], ...s.palette},
    COLOR: {part: "part-input-color-simple-color", props: [Props.prop_value], ...s.color},
    VALIDATION: {part: "part-input-color-simple-validation", props: [Props.prop_hasRules, Props.prop_listRules], ...s.validation},
} satisfies ComponentSchemas;
export type SchemasType = ExtractSchemasType<typeof Schemas>;
