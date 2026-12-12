import type {WorkflowSchema} from "../../../module_components/lists/componentWorkflow/WorkflowSchema";
import {WORKFLOW_ANYWAY_CONDITION} from "../../../module_components/lists/componentWorkflow/WorkflowSchema";
import type {WorkflowConfig} from "../../../module_components/lists/componentWorkflow/Props";
import {createOnboardingWorkflowData} from "./OnboardingScenario";
import {createUserLookupWorkflowData} from "./UserLookupScenario";

export type WorkflowPageData = {key: string; title: string; name: string; description?: string; guide?: string;
    schema: WorkflowSchema; configs: WorkflowConfig[]; program?: "order" | "onboarding" | "user_lookup"};

/** Return fresh data so editing a demo never changes the next loaded copy. */
export function createBasicWorkflowData(): WorkflowPageData {
    return {
        key: "workflow_demo_basic",
        title: "Request approval",
        name: "request_approval",
        schema: {
            nodes: [
                {
                    id: "basic-start", type: "start", title: "Submit request", x: 160, y: 200,
                    config: [
                        {id: "application", label: "Application name", name: "application_name", type: "text", component: "component_input",
                            settings: {required: true, defaultValue: "Request approval", placeholder: "Application name"}},
                        {id: "retries", label: "Maximum retries", name: "max_retries", type: "number", component: "component_input",
                            settings: {defaultValue: 3}},
                        {id: "notifications", label: "Enable notifications", name: "notifications_enabled", type: "boolean", component: "component_input_check_box",
                            settings: {defaultValue: true}},
                        {id: "metadata", label: "Metadata", name: "metadata", type: "json", component: "component_input_description",
                            settings: {defaultValue: {environment: "demo"}}},
                    ],
                    forms: [
                        {id: "full-name", label: "Full name", name: "full_name", type: "INPUT", component: "component_input",
                            settings: {required: true, defaultValue: "Alex Morgan", placeholder: "Enter your full name"}},
                        {id: "email", label: "Email", name: "email", type: "INPUT", component: "component_input_email",
                            settings: {required: true, defaultValue: "alex@example.com", placeholder: "name@example.com"}},
                        {id: "priority", label: "Priority", name: "priority", type: "SELECT", component: "component_input_list_selector",
                            settings: {defaultValue: ["normal"], componentProperties: {prop_columns: [
                                {id: "normal", title: "Normal"}, {id: "urgent", title: "Urgent"},
                            ]}}},
                        {id: "description", label: "Description", name: "description", type: "TEXTAREA", component: "component_input_description",
                            settings: {defaultValue: "Please review this sample request.", placeholder: "Describe your request"}},
                    ],
                },
                {id: "basic-review", type: "linear", title: "Review request", x: 420, y: 200},
                {id: "basic-end", type: "end", title: "Request completed", x: 680, y: 200},
            ],
            routes: [
                {id: "basic-submit-review", source: "basic-start", target: "basic-review", condition: {...WORKFLOW_ANYWAY_CONDITION}},
                {id: "basic-review-end", source: "basic-review", target: "basic-end", condition: {...WORKFLOW_ANYWAY_CONDITION}},
            ],
        },
        configs: [
            {id: "basic-development", title: "Development", values: {
                application_name: "Request approval · Development", max_retries: 3,
                notifications_enabled: false, metadata: {environment: "development"},
            }},
            {id: "basic-production", title: "Production", values: {
                application_name: "Request approval · Production", max_retries: 5,
                notifications_enabled: true, metadata: {environment: "production"},
            }},
        ],
    };
}

export function createOrderWorkflowData(): WorkflowPageData {
    const stages = [
        {id: "order-start", type: "start" as const, title: "ثبت سفارش", action: "receive_order", endpoint: "/orders", attempts: 1, enabled: false, message: "سفارش شما ثبت شد."},
        {id: "order-stock", type: "linear" as const, title: "بررسی موجودی", action: "reserve_stock", endpoint: "/inventory/reserve", attempts: 3, enabled: false, message: "موجودی سفارش رزرو شد."},
        {id: "order-payment", type: "linear" as const, title: "پرداخت آزمایشی", action: "simulate_payment", endpoint: "/payments/simulate", attempts: 2, enabled: true, message: "پرداخت سفارش شما با موفقیت ثبت شد."},
        {id: "order-notify", type: "linear" as const, title: "اطلاع‌رسانی سفارش", action: "notify_customer", endpoint: "/notifications/preview", attempts: 4, enabled: true, message: "سفارش شما آمادهٔ پردازش است. کد پیگیری: DEMO-1042"},
        {id: "order-end", type: "end" as const, title: "تکمیل سفارش", action: "complete_order", endpoint: "/orders/complete", attempts: 1, enabled: false, message: "پردازش سفارش تکمیل شد."},
    ];
    return {
        key: "workflow_demo_order_processing",
        title: "سناریوی آزمایشی پردازش سفارش",
        name: "demo_order_processing",
        program: "order",
        configs: [],
        schema: {
            nodes: stages.map((stage, index) => ({
                id: stage.id, type: stage.type, title: stage.title,
                // Keep the first stage clear of the workflow shape palette, which
                // overlays the board's left edge while it is expanded.
                x: 200 + index * 230, y: 200,
                progress: {
                    operation: {action: stage.action, endpoint: `https://demo.example.invalid${stage.endpoint}`, method: "POST", timeout: 15},
                    retry: {enabled: stage.attempts > 1, attempts: stage.attempts, delay: index === 2 ? 10 : 5},
                    notification: {enabled: stage.enabled, recipient: "customer@example.invalid", message: stage.message},
                },
            })),
            routes: stages.slice(1).map((stage, index) => ({id: `order-route-${index + 1}`, source: stages[index].id,
                target: stage.id, condition: {...WORKFLOW_ANYWAY_CONDITION}})),
        },
    };
}

export const WORKFLOW_PAGE_DATASETS = [
    {id: "user_lookup", name: "جست‌وجوی کاربر · شرط پاسخ و مسیر در هر حال", create: createUserLookupWorkflowData},
    {id: "onboarding", name: "فعال‌سازی حساب سازمانی · نوع‌های اختصاصی مراحل", create: createOnboardingWorkflowData},
    {id: "order", name: "پردازش سفارش · تب‌های سفارشی", create: createOrderWorkflowData},
    {id: "basic", name: "basic", create: createBasicWorkflowData},
] as const;
