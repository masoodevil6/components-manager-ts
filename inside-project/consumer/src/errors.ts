import {Consumer} from "component-manager/consumer";
import {Framework} from "component-manager";
import "component-manager/bootstrap.css";
import "component-manager/styles.css";

const app = Consumer.create({id: "internal.consumer.errors"});
const labels = app.language.defineKeys("errorsDemo", {
    category: "controllers.errors.category",
    controller: "controllers.errors.test",
    family: "errors.family",
    knownTitle: "errors.sidebar.title",
    knownMessage: "errors.sidebar.message",
    knownDescription: "errors.sidebar.description",
});

app.language.setLocale(app.language.Locale.FA_IR);
app.language.setLocale(app.language.Locale.EN_US);
app.language.registerPacks([
    {
        id: "errors-demo.en",
        locale: app.language.Locale.EN_US,
        entries: [
            [labels.category, "Error test"],
            [labels.controller, "Error test controller"],
            [labels.family, "Sites panel"],
            [labels.knownTitle, "Sidebar controller is not registered"],
            [labels.knownMessage, "The module sidebar controller is not active."],
            [labels.knownDescription, "Register the controller before mounting the page."],
        ],
    },
    {
        id: "errors-demo.fa",
        locale: app.language.Locale.FA_IR,
        entries: [
            [labels.category, "آزمایش خطا"],
            [labels.controller, "کنترلر آزمایش خطا"],
            [labels.family, "پنل سایت‌ها"],
            [labels.knownTitle, "کنترلر سایدبار ثبت نشده است"],
            [labels.knownMessage, "کنترلر سایدبار ماژول فعال نیست."],
            [labels.knownDescription, "پیش از mount صفحه، کنترلر را ثبت کنید."],
        ],
    },
]);

const category = app.controllers.registerCategories({
    namespace: "errorsDemo",
    categories: [{id: "errors", titleKey: labels.category}],
}).get("errors");
if (!category) throw new Error("The error test controller category was not registered.");

app.errors.register({
    namespace: "sitesPanel",
    families: [{id: "sitesPanel", prefix: "300", titleKey: labels.family}],
    entries: [{
        id: "MODULE_SIDEBAR_NOT_REGISTERED",
        code: "300101",
        family: "sitesPanel",
        severity: "error",
        titleKey: labels.knownTitle,
        messageKey: labels.knownMessage,
        descriptionKey: labels.knownDescription,
        referenceMd: "docs/consumers/errors/README.md",
    }],
});

app.controllers.register({
    id: "registered-error",
    titleKey: labels.controller,
    category,
    factory: () => {
        throw app.errors.create("MODULE_SIDEBAR_NOT_REGISTERED", {
            controllerId: "registered-error",
            scenario: "known-catalog-entry",
            accessToken: "this-value-must-be-redacted",
        });
    },
});

app.controllers.register({
    id: "unknown-error",
    titleKey: labels.controller,
    category,
    factory: () => {
        throw new Error("Synthetic unregistered controller error");
    },
});

const showConsole = document.querySelector<HTMLInputElement>("#show-console")!;
const showPage = document.querySelector<HTMLInputElement>("#show-page")!;
const localeSelect = document.querySelector<HTMLSelectElement>("#locale")!;
const widgetHost = document.querySelector<HTMLElement>("#widget")!;
const logRecord = document.querySelector<HTMLElement>("#log-record")!;

app.errors.showConsole = showConsole.checked;
app.errors.showPage = showPage.checked;

const originalConsoleError = console.error.bind(console);
const captureErrorLog = (...args: unknown[]) => {
    if (args[0] === "[ComponentManager] Error" && args[1] && typeof args[1] === "object") {
        logRecord.textContent = JSON.stringify(args[1], null, 2);
    }
    originalConsoleError(...args);
};
console.error = captureErrorLog;

const trigger = (controllerId: string) => {
    app.errors.showConsole = showConsole.checked;
    app.errors.showPage = showPage.checked;
    widgetHost.replaceChildren();
    logRecord.textContent = "در انتظار رخداد خطا...";
    const widget = Framework.UI.Category.UI.Fetch.Widget({
        prop_controller: () => app.controllers.create(controllerId),
        prop_widgetClass: ["w-100"],
        prop_widgetHeight: "240px",
    });
    widgetHost.append(widget.getElement());
};

showConsole.addEventListener("change", () => { app.errors.showConsole = showConsole.checked; });
showPage.addEventListener("change", () => { app.errors.showPage = showPage.checked; });
localeSelect.addEventListener("change", () => {
    app.language.setLocale(localeSelect.value === "fa" ? app.language.Locale.FA_IR : app.language.Locale.EN_US);
});
document.querySelector("#known-error")!.addEventListener("click", () => trigger("registered-error"));
document.querySelector("#unknown-error")!.addEventListener("click", () => trigger("unknown-error"));

// Show the registered-error scenario immediately so the parent Widget feedback
// is visible as soon as this consumer test page opens.
trigger("registered-error");

if (import.meta.hot) {
    import.meta.hot.dispose(() => {
        console.error = originalConsoleError;
        app.dispose();
    });
}

document.querySelector('meta[name="internal-project-ready"]')!.setAttribute("content", "ready");
