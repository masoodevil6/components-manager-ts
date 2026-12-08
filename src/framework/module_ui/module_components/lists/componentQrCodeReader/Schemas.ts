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
    TABS: {part: "part-qr-code-reader-tabs", props: [Props.prop_titleTabCamera, Props.prop_titleTabFile, Props.prop_titleTabInput], name: Keys.category.components.qrCode.schemas.tabs.name, description: Keys.category.components.qrCode.schemas.tabs.description},
    READER: {part: "part-qr-code-reader", props: [Props.prop_fps, Props.prop_qrbox, Props.prop_formMinHeight], name: Keys.category.components.qrCode.schemas.reader.name, description: Keys.category.components.qrCode.schemas.reader.description},
    RESULT: {part: "part-qr-code-reader-result", props: [Props.prop_name, Props.prop_value, Props.prop_placeholder], name: Keys.category.components.qrCode.schemas.result.name, description: Keys.category.components.qrCode.schemas.result.description},
} satisfies CoreComponents.ComponentSchemas;

export type SchemasType = ExtractSchemasType<typeof Schemas>;
