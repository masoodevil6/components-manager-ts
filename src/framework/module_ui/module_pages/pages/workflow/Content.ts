import * as CoreReactive from "@/core_reactive";
import * as UiCategory from "@/ui_categories";
import * as CoreObservable from "@/core_observable";
import {WORKFLOW_PAGE_DATASETS} from "./FakeData";
import {createOrderProgram} from "./OrderProgram";
import type {WorkflowStepType} from "../../../module_components/lists/componentWorkflow/Program";
import {createOnboardingStepTypes} from "./OnboardingScenario";
import {createUserLookupStepTypes} from "./UserLookupScenario";

function createStepTypes(program: string | undefined): WorkflowStepType[] {
    const types = program === "user_lookup" ? createUserLookupStepTypes()
        : program === "onboarding" ? createOnboardingStepTypes()
        : ["start", "process", "end"].map((id) => ({id,
        ...(program === "order" ? {programs: createOrderProgram()} : {}),
    }));
    return types.map((type) => ({...type,
        ...(type.id === "start" || type.id === "end" ? {} : {
            groupId: ["notification"].includes(type.id) ? "communication"
                : ["process", "approval", "retry_lookup"].includes(type.id) ? "flow" : "data",
        }),
    }));
}

export function createWorkflowPageContent(): CoreReactive.App {
    const initialDataset = WORKFLOW_PAGE_DATASETS[0];
    const initialData = initialDataset.create();
    const defaultGuide = "نمونهٔ پردازش سفارش: یک مرحله را انتخاب کنید و تنظیمات آن را باز کنید. تب‌های عملیات، تلاش مجدد و اطلاع‌رسانی برای هر مرحله مستقل ذخیره می‌شوند. این مثال فقط برای ویرایش تنظیمات است و عملیات واقعی اجرا نمی‌کند.";
    const guide = new CoreObservable.App(initialData.guide ?? defaultGuide);
    const workflow = UiCategory.UI.Contents.Workflow({
        prop_key: initialData.key,
        prop_stepTypes: createStepTypes(initialData.program),
        prop_stepGroups: [
            {id: "data", title: "عملیات داده"},
            {id: "communication", title: "ارتباطات"},
            {id: "flow", title: "کنترل جریان"},
        ],
        prop_configs: initialData.configs,
        prop_workflowTitle: initialData.title,
        prop_workflowName: initialData.name,
        prop_workflowDescription: initialData.description ?? "",
    });
    workflow.call_setSchema(initialData.schema);
    const selector = UiCategory.UI.Inputs.InputAcl({
        prop_type: "static",
        prop_multiSelect: false,
        prop_title: "Sample data",
        prop_labelTitle: "Sample data",
        prop_list: WORKFLOW_PAGE_DATASETS.map(({id, name}) => ({id, name})),
        prop_value: [{id: initialDataset.id, name: initialDataset.name}],
    }, {
        CHANGE: (_event, _data, args) => {
            const dataset = WORKFLOW_PAGE_DATASETS.find(({id}) => id === args?.VALUE?.[0]?.id);
            if (!dataset) return;
            const data = dataset.create();
            // Set scenario key first so schema import/export is validated for the selected scenario.
            workflow.set("prop_key", data.key);
            workflow.set("prop_stepTypes", createStepTypes(data.program));
            workflow.call_setSchema(data.schema);
            workflow.set("prop_configs", data.configs);
            workflow.set("prop_workflowTitle", data.title);
            workflow.set("prop_workflowName", data.name);
            workflow.set("prop_workflowDescription", data.description ?? "");
            guide.set(data.guide ?? defaultGuide);
        },
    });
    selector.getElement().setAttribute("data-workflow-dataset-selector", "");
    return CoreReactive.App.section({
        className: ["row", "p-0", "m-0", "w-100"],
        children: [CoreReactive.App.section({
            className: ["col-12", "p-2", "m-2", "d-flex", "flex-column", "gap-3"],
            children: [selector.getElement(), CoreReactive.App.create("p", {
                attrs: {dir: "rtl"},
                propsBind: {textContent: guide},
            }), workflow.getElement()],
        })],
    });
}
