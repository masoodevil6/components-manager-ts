import * as CoreComponents from "@/core_components";
import {Keys} from "../../../module_categories/languages/keys/components/qrCode";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import {Props} from "./Props";
import type {ExtractSchemasType} from "../../tools/type/TypeHelpers";

export const Schemas = {
    COMPONENT: ComponentStructureTrait.schemas.COMPONENT,
    STRUCTURE: ComponentStructureTrait.schemas.STRUCTURE,
    LABEL: ComponentLabelTraitDefinition.schemas.LABEL,
    CODE: {part: "part-qr-code-code", props: [Props.prop_value, Props.prop_size, Props.prop_version, Props.prop_formClass, Props.prop_formStyles], name: Keys.category.components.qrCode.schemas.code.name, description: Keys.category.components.qrCode.schemas.code.description},
} satisfies CoreComponents.ComponentSchemas;

export type SchemasType = ExtractSchemasType<typeof Schemas>;
