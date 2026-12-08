import * as CoreReactive from "@/core_reactive";
import * as UiCategory from "@/ui_categories";
import {WORKFLOW_PAGE_DATASETS} from "./FakeData";
import {createOrderProgram} from "./OrderProgram";

export function createWorkflowPageContent(): CoreReactive.App {
    const initialDataset = WORKFLOW_PAGE_DATASETS[0];
    const initialData = initialDataset.create();
    const workflow = UiCategory.UI.Contents.Workflow({
        prop_program: initialData.program === "order" ? createOrderProgram() : null,
        prop_configs: initialData.configs,
        prop_workflowTitle: initialData.title,
        prop_workflowName: initialData.name,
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
            workflow.set("prop_program", data.program === "order" ? createOrderProgram() : null);
            workflow.call_setSchema(data.schema);
            workflow.set("prop_configs", data.configs);
            workflow.set("prop_workflowTitle", data.title);
            workflow.set("prop_workflowName", data.name);
        },
    });
    selector.getElement().setAttribute("data-workflow-dataset-selector", "");
    return CoreReactive.App.section({
        className: ["row", "p-0", "m-0", "w-100"],
        children: [CoreReactive.App.section({
            className: ["col-12", "p-2", "m-2", "d-flex", "flex-column", "gap-3"],
            children: [selector.getElement(), CoreReactive.App.create("p", {
                attrs: {dir: "rtl"},
                children: ["نمونهٔ پردازش سفارش: یک مرحله را انتخاب کنید و تنظیمات آن را باز کنید. تب‌های عملیات، تلاش مجدد و اطلاع‌رسانی برای هر مرحله مستقل ذخیره می‌شوند. این مثال فقط برای ویرایش تنظیمات است و عملیات واقعی اجرا نمی‌کند."],
            }), workflow.getElement()],
        })],
    });
}
