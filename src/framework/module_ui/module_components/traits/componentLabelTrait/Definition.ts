import * as CoreComponents from "@/core_components";
import {Keys} from "../../../module_categories/languages/keys/components/input";
import {Props as LabelProps} from "../../lists/componentLabel/Props";

/** Label props and schema metadata, without importing the ComponentLabel runtime. */
export const ComponentLabelTraitDefinition = {
    props: LabelProps,
    schemas: {
        LABEL: {
            part: "part-input-label",
            props: Object.values(LabelProps),
            name: Keys.category.components.input.schemas.label.name,
            description: Keys.category.components.input.schemas.label.description,
        },
    } as CoreComponents.ComponentSchemas,
};
