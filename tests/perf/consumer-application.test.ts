import {JSDOM} from "jsdom";
import {describe, expect, it, vi} from "vitest";
import * as FrameworkLang from "../../src/framework/Lang";
import {Consumer} from "../../src/consumer";
import * as LegacyConsumer from "../../src/framework/Consumer";
import {RequestManager} from "../../src/framework/module_ui/module_controller/module_requests/class/RequestManager";
import {RequestMethod} from "../../src/framework/module_ui/module_controller/module_requests/types/RequestMethod";

describe("consumer application facade", () => {
    it("keeps the Framework.Consumer compatibility export pointed at the consumer entry", () => {
        expect(LegacyConsumer.create).toBe(Consumer.create);
    });

    it("registers scoped language, controllers, layouts and route slot overrides, then disposes them", async () => {
        const app = Consumer.create({id: "test.consumer-app-facade"});
        const keys = app.language.defineKeys("ui", {
            category: "categories.pages",
            title: "pages.title",
            controller: "controllers.part",
            layout: "workflow.layout",
            header: "workflow.header",
            footer: "workflow.footer",
            content: "workflow.content",
        });
        app.language.registerLocale(app.language.Locale.EN_US);
        app.language.registerPack({
            id: "ui.en",
            locale: app.language.Locale.EN_US,
            entries: [[keys.title, "Page title"]],
        });
        const categoryTree = app.controllers.registerCategories({
            namespace: "page-parts",
            categories: [{id: "parts", titleKey: keys.category}],
        });
        const category = categoryTree.get("parts")!;
        const contentByName = (name: string) => ({
            status: true,
            messages: [],
            data: {content: {name}},
            reference: {source: `test.consumer-app-facade.controllers.${name}`},
        });
        const entries = app.controllers.registerMany([
            {id: "header", titleKey: keys.controller, category, factory: () => new RequestManager(contentByName("header")).get()},
            {id: "header-alt", titleKey: keys.controller, category, factory: () => new RequestManager(contentByName("header-alt")).get()},
            {id: "footer", titleKey: keys.controller, category, factory: () => new RequestManager(contentByName("footer")).get()},
            {id: "alpha", titleKey: keys.controller, category, factory: () => new RequestManager(contentByName("alpha")).get()},
            {id: "beta", titleKey: keys.controller, category, factory: () => new RequestManager(contentByName("beta")).get()},
        ]);
        const rendered: Array<{path: string; slots: Record<string, unknown>}> = [];
        app.pages.registerLayout({
            id: "shell",
            slots: {header: "header", footer: "footer"},
            requiredSlots: ["header", "footer", "content"],
            reuse: true,
            render: (context, slots) => {
                const component = {layout: "shell"};
                const snapshot = (path: string, currentSlots: Record<string, unknown>) => {
                    rendered.push({path, slots: {...currentSlots}});
                };
                snapshot(context.path, slots);
                return {
                    component,
                    update: (nextContext, nextSlots) => snapshot(nextContext.path, nextSlots),
                };
            },
        });
        const pages = app.pages.registerMany([
            {id: "alpha", path: "/alpha", titleKey: keys.title, layout: "shell", slots: {content: "alpha"}},
            {id: "beta", path: "/beta", titleKey: keys.title, layout: "shell", slots: {header: "header-alt", content: "beta"}},
        ]);

        const routes = app.pages.createRoutes();
        const alphaResponse = await (routes["/alpha"] as any).controller();
        const betaResponse = await (routes["/beta"] as any).controller();

        expect(entries).toHaveLength(5);
        expect(pages.map(({id}) => id)).toEqual([
            "test.consumer-app-facade.pages.alpha",
            "test.consumer-app-facade.pages.beta",
        ]);
        expect(alphaResponse.data.slots).toMatchObject({
            header: {name: "header"},
            footer: {name: "footer"},
            content: {name: "alpha"},
        });
        expect(betaResponse.data.slots).toMatchObject({
            header: {name: "header-alt"},
            footer: {name: "footer"},
            content: {name: "beta"},
        });
        expect(rendered.map(({path}) => path)).toEqual(["/alpha", "/beta"]);
        expect(app.language.t(keys.title)).toBe("Page title");

        app.dispose();
        expect(app.controllers.has("header")).toBe(false);
        expect(app.pages.has("alpha")).toBe(false);
        expect(FrameworkLang.getKeyMetadata(keys.title)).toBeNull();
        expect(() => app.language.defineKeys("after-dispose", {key: "key"})).toThrow(/has been disposed/);
    });

    it("rejects ids from another consumer section and categories owned by another app", () => {
        const app = Consumer.create({id: "test.consumer-scope-owner"});
        const other = Consumer.create({id: "test.consumer-scope-other"});
        const keys = app.language.defineKeys("scope", {category: "category", controller: "controller"});
        const otherKeys = other.language.defineKeys("scope", {category: "category", controller: "controller"});
        const ownCategory = app.controllers.registerCategories({
            namespace: "scope",
            categories: [{id: "own", titleKey: keys.category}],
        }).get("own")!;
        const otherCategory = other.controllers.registerCategories({
            namespace: "scope",
            categories: [{id: "other", titleKey: otherKeys.category}],
        }).get("other")!;
        const response = (name: string) => new RequestManager({
            status: true,
            messages: [],
            data: {content: {name}},
            source: null,
            sourceAddress: null,
            reference: {source: name, method: RequestMethod.INTERNAL},
        }).get();

        try {
            const owned = app.controllers.register({
                id: `${app.id}.controllers.owned`,
                titleKey: keys.controller,
                category: ownCategory,
                factory: () => response("owned"),
            });
            other.controllers.register({
                id: "foreign",
                titleKey: otherKeys.controller,
                category: otherCategory,
                factory: () => response("foreign"),
            });
            app.pages.register({id: "owned-page", path: "/consumer-scope-path", slots: {content: "owned"}});

            expect(owned.id).toBe(`${app.id}.controllers.owned`);
            expect(app.controllers.listByCategory(ownCategory)).toHaveLength(1);
            expect(() => app.controllers.listByCategory(otherCategory)).toThrow(/does not belong to this consumer/);
            expect(() => app.controllers.register({id: `${app.id}.pages.wrong-section`} as any)).toThrow(/Fully-qualified controllers ids/);
            expect(() => app.pages.register({id: `${app.id}.controllers.wrong-section`, path: "/wrong"} as any)).toThrow(/Fully-qualified pages ids/);
            expect(() => app.pages.registerLayout({id: `${app.id}.pages.wrong-layout-section`} as any)).toThrow(/Fully-qualified layouts ids/);
            expect(() => other.pages.register({id: "same-path", path: "/consumer-scope-path", slots: {content: "foreign"}})).toThrow(/already registered/);
            expect(other.controllers.has("foreign")).toBe(true);
        } finally {
            app.dispose();
            other.dispose();
        }
    });

    it("rejects overlapping application namespaces so disposing one app cannot remove another app's registrations", () => {
        const parent = Consumer.create({id: "test.consumer-overlap"});
        expect(() => Consumer.create({id: "test.consumer-overlap.child"})).toThrow(/overlaps the active application scope/);
        parent.dispose();

        const child = Consumer.create({id: "test.consumer-overlap.child"});
        expect(() => Consumer.create({id: "test.consumer-overlap"})).toThrow(/overlaps the active application scope/);
        child.dispose();

        expect(() => Consumer.create({id: "test.consumer-overlap"}).dispose()).not.toThrow();
    });

    it("shares the application namespace guard across separately loaded consumer entry modules", async () => {
        const app = Consumer.create({id: "test.consumer-copy-scope"});
        try {
            vi.resetModules();
            const separatelyLoadedConsumer = await import("../../src/consumer");
            expect(() => separatelyLoadedConsumer.Consumer.create({id: "test.consumer-copy-scope.child"})).toThrow(/overlaps the active application scope/);
        } finally {
            app.dispose();
        }
    });

    it("merges base routes and keeps the mounted router when a replacement route map is invalid", () => {
        const dom = new JSDOM("<div id='app'></div>", {url: "http://localhost/"});
        vi.stubGlobal("window", dom.window);
        vi.stubGlobal("document", dom.window.document);
        vi.stubGlobal("history", dom.window.history);
        vi.stubGlobal("location", dom.window.location);
        vi.stubGlobal("HTMLElement", dom.window.HTMLElement);
        const app = Consumer.create({id: "test.consumer-mount-lifecycle"});
        const root = dom.window.document.querySelector<HTMLElement>("#app")!;
        let afterEachCount = 0;
        const externalRoute = {controller: {}, renderMode: "none"} as any;
        const controllerRenderer = () => dom.window.document.createElement("main");

        try {
            const router = app.mount({
                root,
                routes: {"/": externalRoute},
                controllerRenderer,
                routerOptions: {afterEach: () => afterEachCount++},
            });
            expect(Object.keys(router.routes)).toContain("/");
            expect(root.firstElementChild?.tagName).toBe("MAIN");

            app.pages.registerLayout({
                id: "lifecycle-shell",
                requiredSlots: [],
                render: () => ({component: {}}),
            });
            app.pages.register({id: "collision", path: "/collision", layout: "lifecycle-shell"});
            expect(() => app.mount({
                root,
                routes: app.pages.createRoutes(),
                controllerRenderer,
            })).toThrow(/route already exists/);
            expect(() => app.mount({root: "#missing", controllerRenderer})).toThrow(/was not found/);

            app.navigate("/");
            expect(afterEachCount).toBe(2);
        } finally {
            app.dispose();
            dom.window.close();
            vi.unstubAllGlobals();
        }
    });
});
