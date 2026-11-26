import {afterEach, describe, expect, it, vi} from "vitest";
import {Consumer} from "../../src/consumer";
import {handleFrameworkError} from "../../src/framework/module_core/module_errors";

const createConfiguredApp = (id: string) => {
    const app = Consumer.create({id});
    const keys = app.language.defineKeys("errors", {
        family: "errors.family",
        title: "errors.moduleSidebar.title",
        message: "errors.moduleSidebar.message",
        description: "errors.moduleSidebar.description",
    });
    app.language.setLocale(app.language.Locale.EN_US);
    app.language.registerPack({
        id: "errors-en",
        locale: app.language.Locale.EN_US,
        entries: [
            [keys.family, "Sites panel"],
            [keys.title, "Controller is not registered"],
            [keys.message, "The module sidebar controller is not active."],
            [keys.description, "Register the controller before mounting the page."],
        ],
    });
    app.errors.register({
        namespace: "sitesPanel",
        families: [{id: "sitesPanel", prefix: "300", titleKey: keys.family}],
        entries: [{
            id: "MODULE_SIDEBAR_NOT_REGISTERED",
            code: "300101",
            family: "sitesPanel",
            severity: "error",
            titleKey: keys.title,
            messageKey: keys.message,
            descriptionKey: keys.description,
            referenceMd: "docs/consumers/errors/README.md",
        }],
    });
    return app;
};

afterEach(() => vi.restoreAllMocks());

describe("consumer errors", () => {
    it("registers a consumer family and creates a localized, catalog-aware error", () => {
        const app = createConfiguredApp("test.consumer-errors-known");
        try {
            const error = app.errors.create("MODULE_SIDEBAR_NOT_REGISTERED", {
                controllerId: "module-sidebar",
                accessToken: "must-not-be-logged",
            });
            expect(error.message).toBe("Controller is not registered\n300101 - Register the controller before mounting the page. - docs/consumers/errors/README.md");
            const handled = handleFrameworkError(error, {kind: "controller", phase: "execute"});
            expect(handled?.message).toBe("Controller is not registered\n300101 - Register the controller before mounting the page. - docs/consumers/errors/README.md");
            expect(handled?.showPage).toBe(false);
            expect(handled?.record).toMatchObject({
                schemaVersion: 1,
                type: "component-manager.error",
                error: {
                    registered: true,
                    namespace: "test.consumer-errors-known.sitesPanel",
                    family: "sitesPanel",
                    id: "MODULE_SIDEBAR_NOT_REGISTERED",
                    code: "300101",
                    referenceMd: "docs/consumers/errors/README.md",
                    severity: "error",
                },
                message: {
                    locale: "En",
                    title: "Controller is not registered",
                    text: "The module sidebar controller is not active.",
                },
                source: {kind: "controller", phase: "execute"},
                context: {controllerId: "module-sidebar", accessToken: "[REDACTED]"},
            });
            expect(JSON.stringify(handled?.record)).not.toContain("Symbol(");
        } finally {
            app.dispose();
        }
    });

    it("uses showConsole and showPage as live runtime switches", () => {
        const app = createConfiguredApp("test.consumer-errors-switches");
        const logger = vi.spyOn(console, "error").mockImplementation(() => undefined);
        try {
            const error = app.errors.create("MODULE_SIDEBAR_NOT_REGISTERED");
            app.errors.showConsole = false;
            app.errors.showPage = true;
            const handled = handleFrameworkError(error);
            expect(handled?.showPage).toBe(true);
            expect(logger).not.toHaveBeenCalled();

            app.errors.showConsole = true;
            handleFrameworkError(app.errors.create("MODULE_SIDEBAR_NOT_REGISTERED"));
            expect(logger).toHaveBeenCalledOnce();
            expect(logger.mock.calls[0][1]).toMatchObject({type: "component-manager.error", error: {code: "300101"}});
        } finally {
            app.dispose();
        }
    });

    it("creates an unregistered custom error that uses the same page and logging pipeline", () => {
        const app = Consumer.create({id: "test.consumer-errors-custom"});
        app.errors.showConsole = false;
        app.errors.showPage = true;
        try {
            const error = app.errors.createCustom({
                title: "Sidebar could not load",
                message: "The sites sidebar is unavailable.",
                referenceMd: "docs/errors/sidebar-load.md",
                context: {moduleId: "sites"},
                cause: new Error("sidebar factory failed"),
            });
            const handled = handleFrameworkError(error, {kind: "componentWidget", phase: "controller"});

            expect(error.message).toBe("Sidebar could not load\nThe sites sidebar is unavailable. - docs/errors/sidebar-load.md");
            expect(handled?.showPage).toBe(true);
            expect(handled?.message).toBe("Sidebar could not load\nThe sites sidebar is unavailable. - docs/errors/sidebar-load.md");
            expect(handled?.record).toMatchObject({
                error: {
                    registered: false,
                    namespace: null,
                    family: null,
                    id: null,
                    code: null,
                    referenceMd: "docs/errors/sidebar-load.md",
                },
                message: {
                    title: "Sidebar could not load",
                    text: "The sites sidebar is unavailable.",
                },
                source: {kind: "componentWidget", phase: "controller"},
                context: {moduleId: "sites"},
                exception: {message: "sidebar factory failed"},
            });
        } finally {
            app.dispose();
        }
    });

    it("accepts prefixes 100 and 200 and still validates family codes", () => {
        const app = Consumer.create({id: "test.consumer-errors-validation"});
        const keys = app.language.defineKeys("errors", {family: "errors.family", title: "errors.title", message: "errors.message"});
        try {
            expect(() => app.errors.createCustom({title: " ", message: "message"})).toThrow(/title must be a non-empty string/);

            for (const prefix of ["100", "200"]) {
                expect(() => app.errors.register({
                    namespace: `prefix-${prefix}`,
                    families: [{id: "family", prefix, titleKey: keys.family}],
                    entries: [{id: `sampleError${prefix}`, code: `${prefix}101`, family: "family", severity: "error", titleKey: keys.title, messageKey: keys.message}],
                })).not.toThrow();
            }

            expect(() => app.errors.register({
                namespace: "mismatch",
                families: [{id: "consumer", prefix: "300", titleKey: keys.family}],
                entries: [{id: "badCode", code: "301101", family: "consumer", severity: "error", titleKey: keys.title, messageKey: keys.message}],
            })).toThrow(/begin with family prefix/);

            expect(() => app.errors.register({
                namespace: "bad-reference",
                families: [{id: "consumer", prefix: "302", titleKey: keys.family}],
                entries: [{
                    id: "badReference",
                    code: "302101",
                    family: "consumer",
                    severity: "error",
                    titleKey: keys.title,
                    messageKey: keys.message,
                    referenceMd: "docs/errors/troubleshooting.txt",
                }],
            })).toThrow(/Markdown \(\.md\) path or URL/);
        } finally {
            app.dispose();
        }
    });

    it("normalizes an unknown controller exception for logging and page fallback", async () => {
        const app = Consumer.create({id: "test.consumer-errors-unknown"});
        const keys = app.language.defineKeys("controllers", {category: "controllers.category", title: "controllers.title"});
        const category = app.controllers.registerCategories({
            namespace: "tests",
            categories: [{id: "controllers", titleKey: keys.category}],
        }).get("controllers")!;
        app.controllers.register({
            id: "throws",
            titleKey: keys.title,
            category,
            factory: () => {throw new Error("raw controller failure");},
        });

        try {
            let captured: unknown;
            try {
                await app.controllers.create("throws");
            } catch (error) {
                captured = error;
            }
            const handled = handleFrameworkError(captured, {kind: "componentWidget", phase: "controller"});
            expect(handled?.record.error).toMatchObject({registered: false, code: null, id: null});
            expect(handled?.message).toBe("Unexpected error\nAn error occurred while processing the request. Keep the report ID for support.");
            expect(handled?.record.exception.message).toBe("raw controller failure");
            expect(handled?.record.message.text).toContain("An error occurred");
            expect(handled?.record.error.referenceMd).toBeNull();
            expect(handled?.record.occurrenceId).toMatch(/^err-/);
        } finally {
            app.dispose();
        }
    });
});
