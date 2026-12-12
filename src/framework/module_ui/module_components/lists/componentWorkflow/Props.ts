import {Props as MouseScrollerProps} from "../componentMouseScroller/Props";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";
import {Keys} from "../../../module_categories/languages/keys/components/workflow";
import type {WorkflowSettingValue} from "./WorkflowSchema";
import {DEFAULT_WORKFLOW_STEP_TYPES} from "./Program";
import type {WorkflowStepType, WorkflowStepGroup} from "./Program";

export type WorkflowPaletteShape = "start" | "linear" | "end";
export type WorkflowConfig = {id: string; title: string; values: Record<string, WorkflowSettingValue>};

export const Props = {
    ...MouseScrollerProps,
    /** Stable scenario identifier used to bind exported/imported schemas to this workflow scenario. */
    prop_key: {
        prop: "prop_key",
        default: "" as string,
        name: Keys.category.components.workflow.settings.workflowKey,
        description: Keys.category.components.workflow.settings.workflowKeyDescription,
    },
    prop_stepTypes: {
        prop: "prop_stepTypes",
        default: DEFAULT_WORKFLOW_STEP_TYPES as WorkflowStepType[],
        name: Keys.category.components.workflow.program.name,
        description: Keys.category.components.workflow.program.description,
    },
    prop_stepGroups: {
        prop: "prop_stepGroups",
        default: [] as WorkflowStepGroup[],
        name: Keys.category.components.workflow.groups.name,
        description: Keys.category.components.workflow.groups.description,
    },
    prop_workflowTitle: {
        prop: "prop_workflowTitle", default: "",
        name: Keys.category.components.workflow.settings.workflowTitle,
        description: Keys.category.components.workflow.settings.workflowTitle,
    },
    prop_workflowName: {
        prop: "prop_workflowName", default: "",
        name: Keys.category.components.workflow.settings.workflowName,
        description: Keys.category.components.workflow.settings.workflowName,
    },
    prop_workflowDescription: {
        prop: "prop_workflowDescription", default: "",
        name: Keys.category.components.workflow.settings.description,
        description: Keys.category.components.workflow.settings.description,
    },
    /** Runtime data; deliberately excluded from call_getSchema / call_setSchema. */
    prop_configs: {
        prop: "prop_configs",
        default: [] as WorkflowConfig[],
        name: Keys.category.components.workflow.configs.name,
        description: Keys.category.components.workflow.configs.description,
    },
    prop_content: {
        ...MouseScrollerProps.prop_content,
        default: null as SVGElement | null,
    },
    prop_borderBackgroundColor_light: {
        ...MouseScrollerProps.prop_borderBackgroundColor_light,
        default: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
    },
    prop_borderBackgroundColor_dark: {
        ...MouseScrollerProps.prop_borderBackgroundColor_dark,
        default: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
    },
    prop_sideBarHas: {...MouseScrollerProps.prop_sideBarHas, default: true},
    prop_sideBarWidth: {...MouseScrollerProps.prop_sideBarWidth, default: 240},
    prop_sideBarTopHas: {...MouseScrollerProps.prop_sideBarTopHas, default: true},
    prop_sideBarBottomHas: {...MouseScrollerProps.prop_sideBarBottomHas, default: true},
    prop_workflowSelectedShape: {
        prop: "prop_workflowSelectedShape",
        default: null as string | null,
        name: Keys.category.components.workflow.selectedShape,
        description: Keys.category.components.workflow.selectedShapeDescription,
    },
    prop_workflowSelectedNode: {
        prop: "prop_workflowSelectedNode",
        default: null as string | null,
        name: Keys.category.components.workflow.selectedNode,
        description: Keys.category.components.workflow.selectedNodeDescription,
    },
};

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
