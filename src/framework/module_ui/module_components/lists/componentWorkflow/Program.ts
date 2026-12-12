import type * as CoreReactive from "@/core_reactive";
import type {WorkflowNode, WorkflowSettingValue} from "./WorkflowSchema";
import type {WorkflowCondition} from "./Conditions";

export type WorkflowProgress = Record<string, WorkflowSettingValue>;

export interface WorkflowStepGroup {
    /** Stable palette group ID. system and other are reserved. */
    id: string;
    title: string;
}

export interface WorkflowStepType {
    /** start/end have fixed structural behavior; other IDs describe linear stages. */
    id: string;
    /** Omit for the translated built-in start/process/end labels. */
    name?: string;
    /** Palette group. Missing or unknown IDs appear under Other stages. Ignored for start/end. */
    groupId?: string;
    /** Icon catalog ID. "rectangle" keeps the built-in process shape. */
    icon?: string;
    /** Omit to keep built-in Start editors. [] shows only Public. */
    programs?: WorkflowProgram[];
    /** Possible server results, each with its own expected data model. */
    conditions?: WorkflowCondition[];
}

export const DEFAULT_WORKFLOW_STEP_TYPES: WorkflowStepType[] = [{id: "process", icon: "rectangle"}];

export interface WorkflowProgramContext {
    /** Independent snapshot of the node when its settings are opened. */
    node: WorkflowNode;
    name: string;
    value: WorkflowSettingValue;
    /** Updates only this program's draft. Ignored after the editor closes. */
    setValue(value: WorkflowSettingValue): void;
}

export interface WorkflowProgramEditor {
    content: HTMLElement | CoreReactive.App;
    validate?(): {status: boolean; errors: string[]};
    dispose?(): void;
}

export interface WorkflowProgram {
    /** Stable, unique storage key. "public" is reserved for the node title tab. */
    name: string;
    title: string;
    /** Used only when progress has no entry for name. Defaults to {}. */
    initialValue?: WorkflowSettingValue;
    render(context: WorkflowProgramContext): WorkflowProgramEditor;
}
