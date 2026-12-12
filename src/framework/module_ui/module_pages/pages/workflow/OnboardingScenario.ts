import type {WorkflowPageData} from "./FakeData";
import type {WorkflowStepType} from "../../../module_components/lists/componentWorkflow/Program";
import {createOrderProgram, renderSettings} from "./OrderProgram";

export function createOnboardingStepTypes(): WorkflowStepType[] {
    const [operation, retry, notification] = createOrderProgram();
    return [
        {id: "start", name: "دریافت درخواست"},
        {id: "http_request", name: "درخواست HTTP", icon: "fileApplication", programs: [
            {...operation, title: "درخواست HTTP"}, retry,
        ]},
        {id: "approval", name: "تأیید مسئول", icon: "statusChecked", programs: [
            {name: "approval", title: "قواعد تأیید", initialValue: {assignee: "operations@example.invalid", rule: "بررسی مدارک سازمان", deadline: 24},
                render: (context) => renderSettings(context, [{
                    title: "بررسی دستی درخواست", description: "مسئول بررسی و مهلت پاسخ این مرحله را مشخص کنید.",
                    fields: [
                        {name: "assignee", title: "مسئول تأیید", required: true},
                        {name: "rule", title: "شرط تأیید", required: true},
                        {name: "deadline", title: "مهلت بررسی (ساعت)", type: "number", min: 1},
                    ],
                }])},
        ]},
        {id: "notification", name: "ارسال پیام", icon: "userEmail1", programs: [
            {...notification, initialValue: {enabled: true, recipient: "admin@example.invalid", message: "حساب سازمان شما فعال شد."}}, retry,
        ]},
        {id: "end", name: "حساب فعال", programs: []},
    ];
}

export function createOnboardingWorkflowData(): WorkflowPageData {
    return {
        key: "workflow_demo_organization_onboarding",
        title: "فعال‌سازی حساب سازمانی",
        name: "organization_onboarding",
        description: "بررسی اطلاعات سازمان، تأیید مسئول، ساخت حساب و ارسال پیام خوش‌آمدگویی؛ هر نوع مرحله تنظیمات مخصوص خودش را دارد.",
        guide: "نمونهٔ نوع‌های مراحل: «بررسی سازمان» و «ساخت حساب» هر دو از نوع درخواست HTTP با تنظیمات مستقل هستند. «تأیید مسئول» تب قواعد تأیید و «پیام خوش‌آمدگویی» تب اطلاع‌رسانی دارد. از پالت هم می‌توانید مرحله‌ای از هر نوع اضافه کنید. این نمونه فقط تنظیمات را ویرایش می‌کند و درخواست یا پیامی ارسال نمی‌کند.",
        program: "onboarding",
        configs: [{id: "onboarding-sandbox", title: "محیط آزمایشی", values: {environment: "sandbox"}}],
        schema: {
            nodes: [
                {id: "onboarding-start", type: "start", stepType: "start", title: "دریافت درخواست", x: 200, y: 180,
                    description: "اطلاعات اولیهٔ سازمان و ایمیل مدیر را از فرم دریافت می‌کند.",
                    config: [{id: "environment", name: "environment", label: "محیط", type: "text", settings: {defaultValue: "sandbox", required: true}}],
                    forms: [
                        {id: "organization", name: "organization", label: "نام سازمان", type: "INPUT", settings: {required: true, defaultValue: "سازمان نمونه"}},
                        {id: "email", name: "email", label: "ایمیل مدیر", type: "INPUT", component: "component_input_email", settings: {required: true, defaultValue: "admin@example.invalid"}},
                    ]},
                {id: "onboarding-verify", type: "linear", stepType: "http_request", title: "بررسی سازمان", x: 400, y: 180,
                    description: "اطلاعات سازمان را از سرویس اعتبارسنجی دریافت می‌کند.",
                    progress: {operation: {action: "verify_organization", endpoint: "https://demo.example.invalid/organizations/verify", method: "POST", timeout: 10},
                        retry: {enabled: true, attempts: 3, delay: 5}}},
                {id: "onboarding-approval", type: "linear", stepType: "approval", title: "تأیید مسئول", x: 600, y: 180,
                    description: "مسئول عملیات پس از بررسی مدارک، درخواست را تأیید می‌کند.",
                    progress: {approval: {assignee: "operations@example.invalid", rule: "مدارک سازمان کامل و اطلاعات تماس تأیید شده باشد.", deadline: 24}}},
                {id: "onboarding-provision", type: "linear", stepType: "http_request", title: "ساخت حساب", x: 800, y: 180,
                    description: "پس از تأیید مسئول، حساب سازمان و دسترسی مدیر ایجاد می‌شود.",
                    progress: {operation: {action: "create_organization_account", endpoint: "https://demo.example.invalid/accounts", method: "POST", timeout: 30},
                        retry: {enabled: true, attempts: 2, delay: 15}}},
                {id: "onboarding-notify", type: "linear", stepType: "notification", title: "پیام خوش‌آمدگویی", x: 1000, y: 180,
                    description: "فعال‌شدن حساب را با یک پیام به مدیر سازمان اعلام می‌کند.",
                    progress: {notification: {enabled: true, recipient: "admin@example.invalid", message: "حساب سازمان نمونه فعال شد. برای تکمیل اطلاعات وارد پنل شوید."},
                        retry: {enabled: true, attempts: 3, delay: 10}}},
                {id: "onboarding-end", type: "end", stepType: "end", title: "حساب فعال", x: 1200, y: 180,
                    description: "فرایند فعال‌سازی حساب سازمان تکمیل شده است."},
            ],
            routes: [
                {id: "onboarding-route-1", source: "onboarding-start", target: "onboarding-verify", condition: {code: 0, title: "anyway"}},
                {id: "onboarding-route-2", source: "onboarding-verify", target: "onboarding-approval", condition: {code: 0, title: "anyway"}},
                {id: "onboarding-route-3", source: "onboarding-approval", target: "onboarding-provision", condition: {code: 0, title: "anyway"}},
                {id: "onboarding-route-4", source: "onboarding-provision", target: "onboarding-notify", condition: {code: 0, title: "anyway"}},
                {id: "onboarding-route-5", source: "onboarding-notify", target: "onboarding-end", condition: {code: 0, title: "anyway"}},
            ],
        },
    };
}
