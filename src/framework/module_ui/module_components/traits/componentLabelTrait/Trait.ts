import {ComponentLabel} from "../../lists/componentLabel/ComponentLabel";
import {ComponentLabelTraitDefinition} from "./Definition";

/** Shared ComponentLabel capability for components that expose a label. */
export const ComponentLabelTrait = {
    ...ComponentLabelTraitDefinition,

    createLabel(config: Record<string, any>, methods?: any, identity?: {unique?: any; emit?: any; events?: Record<string, any> | null}): ComponentLabel {
        return new ComponentLabel(config as any, methods, identity);
    },
};

export type ComponentLabelPropsType = import("../../lists/componentLabel/Props").PropsType;
