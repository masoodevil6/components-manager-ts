import type {WorkflowPageData} from "./FakeData";
import type {WorkflowStepType} from "../../../module_components/lists/componentWorkflow/Program";
import {createOrderProgram} from "./OrderProgram";

export function createUserLookupStepTypes(): WorkflowStepType[] {
    const [operation] = createOrderProgram();
    return [
        {id: "start", name: "دریافت ایمیل کاربر"},
        {id: "find_user", name: "جست‌وجوی کاربر", icon: "fileApplication", programs: [
            {...operation, title: "درخواست جست‌وجو"},
        ], conditions: [
            {code: 10001, title: "کاربر پیدا شد", data: {
                userId: "integer", username: "string", userfamily: "string", userEmail: "string",
            }},
            {code: 10002, title: "کاربر پیدا نشد", data: {searchedEmail: "string"}},
            {code: 10003, title: "سرویس در دسترس نیست", data: {retryAfter: "integer", reason: "string"}},
        ]},
        {id: "show_user", name: "نمایش اطلاعات کاربر", programs: []},
        {id: "register_user", name: "ثبت کاربر جدید", programs: []},
        {id: "retry_lookup", name: "تلاش مجدد", programs: []},
        {id: "audit_result", name: "ثبت گزارش پاسخ", programs: []},
        {id: "end", name: "پایان بررسی", programs: []},
    ];
}

/** Fresh graph and contracts for exploring result-based route selection. */
export function createUserLookupWorkflowData(): WorkflowPageData {
    return {
        key: "workflow_demo_user_lookup_conditions",
        title: "جست‌وجوی کاربر · مسیرهای شرطی",
        name: "user_lookup_conditions",
        description: "سه نتیجهٔ مستقل سرویس جست‌وجو و یک مسیر گزارش‌گیری که با هر پاسخی ادامه پیدا می‌کند.",
        guide: "مسیرهای جست‌وجوی کاربر: کد 10001 به نمایش اطلاعات، کد 10002 به ثبت کاربر و کد 10003 به تلاش مجدد می‌رود. مسیر [0] در هر حال، گزارش پاسخ را مستقل از نتیجه ثبت می‌کند. برای آزمایش منو، روی دایرهٔ خروجی «جست‌وجوی کاربر» کلیک کنید، یک شرط را انتخاب و سپس دایرهٔ ورودی مقصد را بزنید. می‌توانید یک مرحلهٔ تازه از پالت اضافه و به آن وصل کنید. این سناریو برای طراحی مسیرهاست و سرویس واقعی اجرا نمی‌کند.",
        program: "user_lookup",
        configs: [],
        schema: {
            nodes: [
                {id: "lookup-start", type: "start", stepType: "start", title: "دریافت ایمیل", x: 200, y: 300,
                    forms: [{id: "lookup-email", label: "ایمیل کاربر", name: "userEmail", type: "INPUT",
                        component: "component_input_email", settings: {required: true, defaultValue: "alex@example.invalid"}}]},
                {id: "lookup-service", type: "linear", stepType: "find_user", title: "جست‌وجوی کاربر", x: 420, y: 300,
                    description: "هر نتیجه مدل دادهٔ خودش را دارد؛ گزارش پاسخ در هر حال ادامه پیدا می‌کند.",
                    progress: {operation: {action: "find_user", endpoint: "https://demo.example.invalid/users/find", method: "POST", timeout: 15}}},
                {id: "lookup-found", type: "linear", stepType: "show_user", title: "نمایش اطلاعات کاربر", x: 760, y: 100,
                    description: "خروجی 10001: userId، username، userfamily و userEmail."},
                {id: "lookup-missing", type: "linear", stepType: "register_user", title: "ثبت کاربر جدید", x: 760, y: 260,
                    description: "خروجی 10002: ایمیلی که کاربری برای آن پیدا نشد."},
                {id: "lookup-retry", type: "linear", stepType: "retry_lookup", title: "تلاش مجدد", x: 760, y: 420,
                    description: "خروجی 10003: زمان انتظار retryAfter و دلیل خطا reason."},
                {id: "lookup-audit", type: "linear", stepType: "audit_result", title: "ثبت گزارش پاسخ", x: 760, y: 580,
                    description: "مسیر صفر با هر پاسخ ادامه دارد؛ جایگزین شرط‌های دیگر نیست."},
                {id: "lookup-end", type: "end", stepType: "end", title: "پایان بررسی", x: 1080, y: 300},
            ],
            routes: [
                {id: "lookup-enter", source: "lookup-start", target: "lookup-service", condition: {code: 0, title: "anyway"}},
                {id: "lookup-on-found", source: "lookup-service", target: "lookup-found", condition: {code: 10001, title: "کاربر پیدا شد"}},
                {id: "lookup-on-missing", source: "lookup-service", target: "lookup-missing", condition: {code: 10002, title: "کاربر پیدا نشد"}},
                {id: "lookup-on-unavailable", source: "lookup-service", target: "lookup-retry", condition: {code: 10003, title: "سرویس در دسترس نیست"}},
                {id: "lookup-always-audit", source: "lookup-service", target: "lookup-audit", condition: {code: 0, title: "anyway"}},
                ...["found", "missing", "retry", "audit"].map((branch) => ({id: `lookup-finish-${branch}`,
                    source: `lookup-${branch}`, target: "lookup-end", condition: {code: 0, title: "anyway"}})),
            ],
        },
    };
}
