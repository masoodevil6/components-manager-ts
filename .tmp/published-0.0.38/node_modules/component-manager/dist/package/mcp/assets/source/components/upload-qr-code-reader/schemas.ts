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
    UPLOAD: {part: "part-upload-qr-code-reader", props: [Props.prop_formHeight, Props.prop_titleUpload, Props.prop_titleErrorScan], name: Keys.category.components.qrCode.schemas.upload.name, description: Keys.category.components.qrCode.schemas.upload.description},
    RESULT: {part: "part-upload-qr-code-result", props: [Props.prop_name, Props.prop_value, Props.prop_placeholder, Props.prop_showInput], name: Keys.category.components.qrCode.schemas.result.name, description: Keys.category.components.qrCode.schemas.result.description},
} satisfies CoreComponents.ComponentSchemas;

export type SchemasType = ExtractSchemasType<typeof Schemas>;
