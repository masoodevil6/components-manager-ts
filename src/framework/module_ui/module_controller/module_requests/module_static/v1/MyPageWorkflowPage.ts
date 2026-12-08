import {createWorkflowPageContent} from "../../../../module_pages/pages/workflow/Content";
import {RequestManager} from "../../class/RequestManager";
import {HttpStatusCode} from "@/util_consts";
import {RequestMethod} from "../../types/RequestMethod";

export const MY_PAGE_WORKFLOW_PAGE_SOURCE = "framework.ui.controller.requests.static.v1.myPage.workflow.workflowPage";

export type WorkflowPageControllerParams = Record<string, unknown> & {
    widget?: Record<string, unknown> | null;
};

/** Supplies the existing /workflow content to the shared v2 page shell. */
export const workflowPage = (params: WorkflowPageControllerParams = {}) => {
    const content = createWorkflowPageContent();

    return new RequestManager({
        state: HttpStatusCode.OK,
        status: true,
        messages: ["Workflow page content is ready."],
        widget: params.widget ?? null,
        data: {
            content,
            sidebar: null,
            pageTitle: "Workflow",
            pageNav: [{name: "home", title: "Home"}],
        },
        reference: {
            source: MY_PAGE_WORKFLOW_PAGE_SOURCE,
            method: RequestMethod.INTERNAL,
            respondedAt: new Date(),
        },
    }).get();
};
