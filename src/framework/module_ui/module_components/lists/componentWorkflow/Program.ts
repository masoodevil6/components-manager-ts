import type * as CoreReactive from "@/core_reactive";
import type {WorkflowNode, WorkflowSettingValue} from "./WorkflowSchema";

export type WorkflowProgress = Record<string, WorkflowSettingValue>;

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
