import {CreateCategoryComponent} from "../../../../basic/methods";
import {ComponentWorkflow} from "../../../../../module_components/lists/componentWorkflow/ComponentWorkflow";
import {Definition} from "../../../../../module_components/lists/componentWorkflow/Definition";
import type {PropsType as ComponentWorkflowProps} from "../../../../../module_components/lists/componentWorkflow/Props";
import type {PropsType as ComponentStructureProps} from "../../../../../module_components/lists/componentStructure/Props";

export const Workflow = CreateCategoryComponent<
    ComponentWorkflow,
    ComponentStructureProps & ComponentWorkflowProps,
    Record<string, never>
>(
    Definition,
    ComponentWorkflow,
);
