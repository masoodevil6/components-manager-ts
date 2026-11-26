// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import "./setup";
import {Consumer} from "../../src/consumer";
import {Component as ComponentWidget} from "../../src/framework/module_ui/module_components/lists/componentWidget";

const mounted: Array<{dispose: () => void}> = [];
const apps: Array<{dispose: () => void}> = [];

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    apps.splice(0).forEach((app) => app.dispose());
    document.body.replaceChildren();
    vi.restoreAllMocks();
});

describe("ComponentWidget framework error feedback", () => {
    it("shows Inside Error and the catalog message together in the parent widget", async () => {
        const app = Consumer.create({id: "test.widget-error-feedback"});
        apps.push(app);
        const keys = app.language.defineKeys("widgetError", {
            family: "errors.family",
            title: "errors.widget.title",
            message: "errors.widget.message",
        });
        app.language.setLocale(app.language.Locale.EN_US);
        app.language.registerPack({
            id: "widget-error-feedback-en",
            locale: app.language.Locale.EN_US,
            entries: [
                [keys.family, "Widget errors"],
                [keys.title, "Widget failure"],
                [keys.message, "The widget controller could not finish."],
            ],
        });
        app.errors.register({
            namespace: "widget",
            families: [{id: "widget", prefix: "300", titleKey: keys.family}],
            entries: [{
                id: "WIDGET_CONTROLLER_FAILED",
                code: "300201",
                family: "widget",
                severity: "error",
                titleKey: keys.title,
                messageKey: keys.message,
            }],
        });
        app.errors.showConsole = false;
        app.errors.showPage = true;

        const widget = new ComponentWidget({
            prop_controller: () => {throw app.errors.create("WIDGET_CONTROLLER_FAILED");},
            prop_widgetMinHeight: "240px",
        } as any);
        mounted.push(widget);
        document.body.appendChild(widget.getElement());

        await vi.waitFor(() => {
            const errorCode = widget.getElement().querySelector("component-web-code svg");
            const message = widget.getElement().querySelector<HTMLElement>("[role='alert']");
            const loadingStructure = widget.getElement().querySelector("component-loading component-structure");
            const widgetBody = widget.getElement().querySelector<HTMLElement>("[data-part-name='part-widget-body']");
            expect(errorCode?.textContent).toContain("ERR");
            expect(message?.textContent).toContain("The widget controller could not finish.");
            expect(loadingStructure?.classList.contains("d-none")).toBe(true);
            expect(widgetBody?.style.minHeight).toBe("240px");
            expect(widgetBody?.style.height).toBe("");
        }, {timeout: 3000});
    });
});
