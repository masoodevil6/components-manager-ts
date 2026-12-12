import {describe, expect, it, vi} from "vitest";
import "./setup";
import * as CoreLanguage from "@/core_languages";
import * as ComponentElementCreator from "@/ui_components/lists/componentElementCreator/runtime";
import {ElementCreatorMode} from "@/ui_components/lists/componentElementCreator/Props";

describe("ComponentElementCreator registry loading", () => {
    it("generates category paths from the registry group definitions", async () => {
        const {COMPONENT_REGISTRY_CATALOG} = await import("@/ui_components/lists/componentElementCreator/ComponentRegistryMetadata");
        const {loadComponentRegistryCategories} = await import("@/ui_components/lists/componentElementCreator/ComponentRegistryCategories");
        const cards = COMPONENT_REGISTRY_CATALOG.filter(({categoryPath}) => categoryPath === "contents/cards");
        const contentsCategories = await loadComponentRegistryCategories("contents");

        expect(cards.map(({componentId}) => componentId).sort()).toEqual([
            "component_card_row_info",
            "component_card_view_clicable",
            "component_card_view_info",
        ]);
        expect(contentsCategories?.map(({key}) => key)).toEqual([
            "contents",
            "contents/cards",
            "contents/selectionCards",
            "contents/collapse",
            "contents/windows",
            "contents/table",
            "contents/messages",
            "contents/breadcrumb",
            "contents/titles",
            "contents/pageInit",
            "contents/qrCode",
        ]);
        expect(COMPONENT_REGISTRY_CATALOG.find(({componentId}) => componentId === "component_progress_linear")?.categoryPath)
            .toBe("charts/progress");
        expect(COMPONENT_REGISTRY_CATALOG.find(({componentId}) => componentId === "component_selection_card")?.categoryPath)
            .toBe("contents/selectionCards");
        expect(COMPONENT_REGISTRY_CATALOG.find(({componentId}) => componentId === "component_input_icon")?.categoryPath)
            .toBe("inputs");
    });

    it("retries generated category metadata after an import failure", async () => {
        const component = Object.assign(() => null, {info: {id: "retry_category_component", name: "Retry category"}});
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.SETTING_CREATE,
        } as any);
        const loadSettingsCategoryMetadata = vi.spyOn(creator as any, "loadSettingsCategoryMetadata")
            .mockRejectedValueOnce(new Error("transient category chunk failure"))
            .mockResolvedValueOnce([{key: "contents", name: "Contents"}, {key: "contents/cards", name: "Cards"}]);
        vi.spyOn(creator as any, "loadSettingsComponentCatalog").mockResolvedValue([{
            key: "__all__::contents/cards::retry_category_component",
            categoryKey: "__all__",
            categoryPath: "contents/cards",
            name: "Retry category",
            component,
            componentId: "retry_category_component",
        }]);

        try {
            (creator as any)._SETTINGS_MODE = ElementCreatorMode.SETTING_CREATE;
            await expect((creator as any).loadRegisteredCategory("contents")).rejects.toThrow("transient category chunk failure");
            expect((creator as any)._SETTINGS_CATEGORY_LOADS.has("contents")).toBe(false);

            await expect((creator as any).loadRegisteredCategory("contents")).resolves.toBeUndefined();

            expect(loadSettingsCategoryMetadata).toHaveBeenCalledTimes(2);
            expect((creator as any)._SETTINGS_LOADED_CATEGORY_ROOTS.has("contents/cards")).toBe(true);
            expect((creator as any)._SETTINGS_REGISTERED_COMPONENTS.map(({componentId}: any) => componentId))
                .toEqual(["retry_category_component"]);
        } finally {
            creator.dispose();
        }
    });

    it("shows the category id when its translated label is empty", () => {
        const creator = new ComponentElementCreator.Component({prop_mode: ElementCreatorMode.SETTING_CREATE} as any);
        const translate = vi.spyOn(CoreLanguage.App, "translate").mockReturnValue({get: () => ""} as any);

        try {
            expect((creator as any).resolveSettingsLabel(Symbol("charts"), "charts")).toBe("charts");
        } finally {
            translate.mockRestore();
            creator.dispose();
        }
    });

    it("does not build the component tab or load its registry when hidden in edit mode", async () => {
        const ComponentFixture = () => ({_COMPONENT_PATTERN: {}});
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.SETTING_EDIT,
            prop_component: ComponentFixture,
            prop_hasTabComponent: false,
        } as any);
        const loadRegistry = vi.spyOn(creator as any, "loadRegisteredComponents").mockImplementation(() => {});

        try {
            await (creator as any).loadSettingsComponents();
            const prepared = (creator as any).prepareSettingsPageSetting();
            await (creator as any)._SETTINGS_PROPERTY_COMPONENTS_PROMISE;

            expect(prepared.content).toBeDefined();
            expect(loadRegistry).not.toHaveBeenCalled();
            expect((creator as any)._SETTINGS_COMPONENT_TAB_BODY).toBeNull();
            expect((creator as any)._SETTINGS_COMPONENT_CHILDREN).toHaveLength(0);
            expect((creator as any)._SETTINGS_REGISTERED_COMPONENTS).toHaveLength(0);
            expect((creator as any)._SETTINGS_TABS.get("prop_tabs").map(({id}: {id: string}) => id)).toEqual(["props"]);
            expect((creator as any)._SETTINGS_PROPERTY_COMPONENTS).not.toBeNull();
        } finally {
            creator.dispose();
        }
    });

    it("uses an explicit component allow-list without importing the global category registry", async () => {
        const AllowedOne = Object.assign(() => null, {info: {id: "allowed_one", name: "Allowed one"}});
        const AllowedTwo = Object.assign(() => null, {info: {id: "allowed_two", name: "Allowed two"}});
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.SETTING_CREATE,
            prop_components: [AllowedOne, AllowedTwo],
        } as any);
        const loadSettingsComponentCatalog = vi.spyOn(creator as any, "loadSettingsComponentCatalog");

        try {
            await (creator as any).loadSettingsComponents();
            (creator as any).prepareSettingsPageSetting();

            expect(loadSettingsComponentCatalog).not.toHaveBeenCalled();
            expect((creator as any)._SETTINGS_REGISTERED_COMPONENTS.map(({componentId}: {componentId: string}) => componentId))
                .toEqual(["allowed_one", "allowed_two"]);
            expect((creator as any)._SETTINGS_CATEGORY_SELECT.get("prop_options")).toEqual([
                {id: "__all__", name: "All"},
            ]);
            expect((creator as any)._SETTINGS_COMPONENT_SELECT.get("prop_options"))
                .toEqual([
                    {id: "__allowed__::allowed_one", name: "Allowed one"},
                    {id: "__allowed__::allowed_two", name: "Allowed two"},
                ]);

            (creator as any)._COMPONENT_PROPS_BIND.prop_components.set([AllowedTwo]);

            expect(loadSettingsComponentCatalog).not.toHaveBeenCalled();
            expect((creator as any)._SETTINGS_COMPONENT_SELECT.get("prop_options")).toEqual([
                {id: "__allowed__::allowed_two", name: "Allowed two"},
            ]);
        } finally {
            creator.dispose();
        }
    });

    it("loads metadata for the global component catalog only after the first selector interaction", async () => {
        const CurrentComponent = Object.assign(() => null, {
            info: {id: "current-component", name: "Current component"},
        });
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.SETTING_EDIT,
            prop_component: CurrentComponent,
        } as any);
        const loadSettingsComponentCatalog = vi.spyOn(creator as any, "loadSettingsComponentCatalog");
        const previousCancelAnimationFrame = (globalThis as any).cancelAnimationFrame;
        (globalThis as any).cancelAnimationFrame = (handle: number) => clearTimeout(handle);

        try {
            await (creator as any).loadSettingsComponents();
            (creator as any).prepareSettingsPageSetting();

            expect((creator as any)._SETTINGS_REGISTERED_COMPONENTS).toHaveLength(0);
            expect(loadSettingsComponentCatalog).not.toHaveBeenCalled();
            expect((creator as any)._SETTINGS_COMPONENT_SELECT.get("prop_options")).toEqual([
                {id: "__current__", name: "Current component"},
            ]);

            const categoryElement = (creator as any)._SETTINGS_CATEGORY_SELECT.getElement();
            categoryElement.dispatchEvent(new Event("focusin", {bubbles: true}));
            expect(loadSettingsComponentCatalog).not.toHaveBeenCalled();
            (creator as any)._SETTINGS_COMPONENT_SELECT.getElement()
                .dispatchEvent(new Event("pointerdown", {bubbles: true}));

            expect(loadSettingsComponentCatalog).toHaveBeenCalledTimes(1);

            const deadline = Date.now() + 15_000;
            while (!(creator as any)._SETTINGS_COMPONENT_CATALOG_LOADED && Date.now() < deadline) {
                await new Promise((resolve) => setTimeout(resolve, 10));
            }

            expect((creator as any)._SETTINGS_COMPONENT_CATALOG_LOADED).toBe(true);
            expect((creator as any)._SETTINGS_REGISTERED_COMPONENTS.length).toBeGreaterThan(0);
            expect((creator as any)._SETTINGS_COMPONENT_SELECT.get("prop_options").length).toBeGreaterThan(0);
            const sortEntries = (entries: Array<{name: string; componentId: string}>) => entries
                .map(({name, componentId}) => `${componentId}\u0000${name}`)
                .sort();
            const selectedLoaderEntries = sortEntries((creator as any)._SETTINGS_REGISTERED_COMPONENTS);
            const fullUiCategories = await import("@/ui_categories");
            (creator as any).readRegisteredComponents((fullUiCategories as any).UI);
            expect(sortEntries((creator as any)._SETTINGS_REGISTERED_COMPONENTS)).toEqual(selectedLoaderEntries);
        } finally {
            creator.dispose();
            if (previousCancelAnimationFrame === undefined) delete (globalThis as any).cancelAnimationFrame;
            else (globalThis as any).cancelAnimationFrame = previousCancelAnimationFrame;
        }
    });

    it("loads only the selected root category until All is requested", async () => {
        const ChartComponent = Object.assign(() => null, {
            info: {id: "registered_chart", name: "Registered chart"},
        });
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.SETTING_CREATE,
        } as any);
        const catalogEntries = [{
            key: "__all__::UI/Charts/RegisteredChart::registered_chart",
            categoryKey: "__all__",
            categoryPath: "charts",
            name: "Registered chart",
            component: ChartComponent,
            componentId: "registered_chart",
        }];
        const loadSettingsComponentCatalog = vi.spyOn(creator as any, "loadSettingsComponentCatalog").mockResolvedValue(catalogEntries);
        const loadUiCategoryRoot = vi.spyOn(creator as any, "loadUiCategoryRoot").mockResolvedValue({
            Definition: {id: "charts", name: "Charts", components: [], children: []},
            loadDefinition: vi.fn(),
        });
        const loadUiCategory = vi.spyOn(creator as any, "loadUiCategory");
        const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

        try {
            await (creator as any).loadSettingsComponents();
            (creator as any).prepareSettingsPageSetting();

            expect((creator as any)._SETTINGS_CATEGORY_SELECT.get("prop_options").map(({id}: {id: string}) => id))
                .toContain("charts");
            expect(loadSettingsComponentCatalog).not.toHaveBeenCalled();
            expect(loadUiCategoryRoot).not.toHaveBeenCalled();
            expect(loadUiCategory).not.toHaveBeenCalled();

            (creator as any).handleSettingsCategoryChange("charts");
            const categoryDeadline = Date.now() + 15_000;
            while ((creator as any)._SETTINGS_COMPONENT_SELECT.get("prop_options").length === 0 && Date.now() < categoryDeadline) {
                await new Promise((resolve) => setTimeout(resolve, 10));
            }

            expect(loadSettingsComponentCatalog).toHaveBeenCalledOnce();
            expect(loadUiCategoryRoot).not.toHaveBeenCalled();
            expect(loadUiCategory).not.toHaveBeenCalled();
            expect((creator as any)._SETTINGS_REGISTERED_COMPONENTS.map(({componentId}: {componentId: string}) => componentId))
                .toEqual(["registered_chart"]);
            expect((creator as any)._SETTINGS_COMPONENT_SELECT.get("prop_options")).toEqual([
                {id: "charts::registered_chart", name: "Registered chart"},
            ]);
            await new Promise((resolve) => setTimeout(resolve, 0));
            expect(consoleErrorSpy.mock.calls.filter(([message, error]) =>
                String(message).includes("could not load the selected category") ||
                String((error as Error | undefined)?.message).includes("This workflow is already attached to another parent.")
            )).toEqual([]);

            (creator as any).handleSettingsCategoryChange("__all__");
            const deadline = Date.now() + 15_000;
            while (!(creator as any)._SETTINGS_COMPONENT_CATALOG_LOADED && Date.now() < deadline) {
                await new Promise((resolve) => setTimeout(resolve, 10));
            }

            expect(loadSettingsComponentCatalog).toHaveBeenCalledTimes(2);
            expect((creator as any)._SETTINGS_COMPONENT_CATALOG_LOADED).toBe(true);
            await new Promise((resolve) => setTimeout(resolve, 0));
            expect(consoleErrorSpy.mock.calls.filter(([message, error]) =>
                String(message).includes("could not load the selected category") ||
                String((error as Error | undefined)?.message).includes("This workflow is already attached to another parent.")
            )).toEqual([]);
        } finally {
            consoleErrorSpy.mockRestore();
            creator.dispose();
        }
    });

    it("uses category metadata for registry branches and waits to load a component until it is chosen", async () => {
        const component = Object.assign(() => null, {
            info: {id: "component_card_view_info", name: "componentCardViewInfo"},
        });
        const loadComponent = vi.fn().mockResolvedValue(component);
        const catalogEntries = [{
            key: "__all__::UI/Contents/CardViewInfo::component_card_view_info",
            categoryKey: "__all__",
            categoryPath: "contents/cards",
            name: "componentCardViewInfo",
            componentId: "component_card_view_info",
            component: Object.assign(() => null, {info: component.info, loadComponent}),
            loadComponent,
        }];
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.SETTING_CREATE,
        } as any);
        const loadSettingsComponentCatalog = vi.spyOn(creator as any, "loadSettingsComponentCatalog")
            .mockResolvedValue(catalogEntries);
        const loadUiCategoryRoot = vi.spyOn(creator as any, "loadUiCategoryRoot").mockResolvedValue({
            Definition: {
                id: "contents",
                name: "Contents",
                components: [],
                children: [{id: "cards", name: "Cards", components: []}],
            },
            loadDefinition: vi.fn(),
        });
        const loadUiCategory = vi.spyOn(creator as any, "loadUiCategory");

        try {
            await (creator as any).loadSettingsComponents();
            (creator as any).prepareSettingsPageSetting();

            (creator as any).handleSettingsCategoryChange("contents");
            await vi.waitFor(() => expect((creator as any)._SETTINGS_LOADED_CATEGORY_ROOTS.has("contents")).toBe(true));
            expect((creator as any)._SETTINGS_CATEGORY_SELECT.get("prop_options").map(({id}: {id: string}) => id))
                .toContain("contents/cards");

            (creator as any).handleSettingsCategoryChange("contents/cards");
            await vi.waitFor(() => expect((creator as any)._SETTINGS_LOADED_CATEGORY_ROOTS.has("contents/cards")).toBe(true));

            expect(loadSettingsComponentCatalog).toHaveBeenCalled();
            expect(loadUiCategory).not.toHaveBeenCalled();
            expect((creator as any)._SETTINGS_COMPONENT_SELECT.get("prop_options")).toEqual([
                {id: "contents/cards::component_card_view_info", name: "componentCardViewInfo"},
            ]);
            expect(loadComponent).not.toHaveBeenCalled();

            (creator as any).handleSettingsComponentChange("contents/cards::component_card_view_info");
            expect(loadComponent).toHaveBeenCalledOnce();
            expect(loadUiCategoryRoot).not.toHaveBeenCalled();
        } finally {
            creator.dispose();
        }
    });

    it("waits for the lightweight catalog before applying a category filter", async () => {
        const ChartComponent = Object.assign(() => null, {
            info: {id: "registered_chart", name: "Registered chart"},
        });
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.SETTING_CREATE,
        } as any);
        let resolveCatalog!: (value: any) => void;
        const catalogPromise = new Promise<any>((resolve) => { resolveCatalog = resolve; });
        const loadSettingsComponentCatalog = vi.spyOn(creator as any, "loadSettingsComponentCatalog").mockReturnValue(catalogPromise);
        vi.spyOn(creator as any, "loadUiCategoryRoot").mockResolvedValue({
            Definition: {id: "charts", name: "Charts", components: [ChartComponent]},
            loadDefinition: vi.fn(),
        });
        const loadUiCategory = vi.spyOn(creator as any, "loadUiCategory").mockResolvedValue({
            Definition: {id: "charts", name: "Charts", components: [ChartComponent]},
        } as any);

        try {
            await (creator as any).loadSettingsComponents();
            (creator as any).prepareSettingsPageSetting();

            (creator as any).loadRegisteredComponents();
            expect((creator as any)._SETTINGS_REGISTRY_LOAD_STARTED).toBe(true);
            (creator as any).handleSettingsCategoryChange("charts");

            expect((creator as any)._SETTINGS_SELECTED_CATEGORY).toBe("charts");
            expect((creator as any)._SETTINGS_COMPONENT_SELECT.get("prop_placeholder")).toContain("Loading");
            expect((creator as any)._SETTINGS_COMPONENT_SELECT.get("prop_options")).toEqual([]);

            resolveCatalog([{
                key: "__all__::UI/Charts/RegisteredChart::registered_chart",
                categoryKey: "__all__",
                categoryPath: "charts",
                name: "Registered chart",
                component: ChartComponent,
                componentId: "registered_chart",
            }]);

            await vi.waitFor(() => {
                expect((creator as any)._SETTINGS_COMPONENT_SELECT.get("prop_options")).toEqual([
                    {id: "charts::registered_chart", name: "Registered chart"},
                ]);
            });

            expect(loadSettingsComponentCatalog).toHaveBeenCalledTimes(2);
            expect(loadUiCategory).not.toHaveBeenCalled();
            expect((creator as any)._SETTINGS_SELECTED_CATEGORY).toBe("charts");
            expect((creator as any)._SETTINGS_CATEGORY_SELECT.get("prop_itemSelected")).toBe("charts");
        } finally {
            creator.dispose();
        }
    });

    it("keeps edit tabs and their workflow attached when the selected component is filtered out", async () => {
        const CurrentComponent = Object.assign(() => null, {
            info: {id: "current_component", name: "Current component"},
        });
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.SETTING_EDIT,
            prop_component: CurrentComponent,
        } as any);
        vi.spyOn(creator as any, "loadUiCategory").mockResolvedValue({
            Definition: {id: "charts", name: "Charts", components: []},
        } as any);
        const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

        try {
            await (creator as any).loadSettingsComponents();
            (creator as any).prepareSettingsPageSetting();
            const tabsBefore = (creator as any)._SETTINGS_TABS.get("prop_tabs");
            const componentBodyBefore = tabsBefore.find(({id}: {id: string}) => id === "component")?.body;
            const propsBodyBefore = tabsBefore.find(({id}: {id: string}) => id === "props")?.body;

            (creator as any).handleSettingsCategoryChange("charts");
            await vi.waitFor(() => expect((creator as any)._SETTINGS_SELECTED_COMPONENT).toBeNull());

            const currentTabs = (creator as any)._SETTINGS_TABS.get("prop_tabs");
            expect(currentTabs.map(({id}: {id: string}) => id)).toEqual(["component", "props"]);
            expect(currentTabs.find(({id}: {id: string}) => id === "component")?.body).toBe(componentBodyBefore);
            expect(currentTabs.find(({id}: {id: string}) => id === "props")?.body).toBe(propsBodyBefore);
            expect(consoleErrorSpy.mock.calls.filter(([message, error]) =>
                String(message).includes("could not load") ||
                String((error as Error | undefined)?.message).includes("This workflow is already attached to another parent."),
            )).toEqual([]);
        } finally {
            consoleErrorSpy.mockRestore();
            creator.dispose();
        }
    });

    it("loads a nested category through the fallback loader when no generated registry metadata exists", async () => {
        const DirectComponent = Object.assign(() => null, {info: {id: "basic_direct", name: "Basic direct"}});
        const NestedComponent = Object.assign(() => null, {info: {id: "basic_nested", name: "Basic nested"}});
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.SETTING_CREATE,
        } as any);
        const loadSettingsComponentCatalog = vi.spyOn(creator as any, "loadSettingsComponentCatalog");
        const loadUiCategory = vi.spyOn(creator as any, "loadUiCategory").mockImplementation(async (_rootKey: string, categoryKey: string) => ({
            Definition: categoryKey === "basic"
                ? {id: "basic", name: "Basic", components: [DirectComponent], children: [{id: "builder", name: "Builder", components: []}]}
                : {id: "basic", name: "Basic", components: [], children: [{id: "builder", name: "Builder", components: [NestedComponent]}]},
        } as any));
        vi.spyOn(creator as any, "loadUiCategoryRoot").mockResolvedValue({
            Definition: {id: "basic", name: "Basic", components: [DirectComponent], children: []},
        });

        try {
            await (creator as any).loadSettingsComponents();
            (creator as any).prepareSettingsPageSetting();

            (creator as any).handleSettingsCategoryChange("basic");
            await vi.waitFor(() => expect(loadUiCategory).toHaveBeenCalledWith("basic", "basic"));
            await vi.waitFor(() => expect((creator as any)._SETTINGS_REGISTERED_COMPONENTS.map(({componentId}: any) => componentId))
                .toEqual(["basic_direct"]));
            expect((creator as any)._SETTINGS_CATEGORIES.map(({key}: {key: string}) => key))
                .toContain("basic/builder");
            await vi.waitFor(() => expect((creator as any)._SETTINGS_CATEGORY_SELECT.get("prop_options")
                .map(({id}: {id: string}) => id)).toContain("basic/builder"));

            (creator as any).handleSettingsCategoryChange("basic/builder");
            await vi.waitFor(() => expect(loadUiCategory).toHaveBeenCalledWith("basic", "basic/builder"));
            await vi.waitFor(() => expect((creator as any)._SETTINGS_REGISTERED_COMPONENTS.map(({componentId}: any) => componentId))
                .toEqual(["basic_direct", "basic_nested"]));

            expect(loadSettingsComponentCatalog).not.toHaveBeenCalled();
        } finally {
            creator.dispose();
        }
    });

    it("loads a lazy component on selection and ignores an older pending selection", async () => {
        const pendingLoads = new Map<string, (component: Function) => void>();
        const createEntry = (componentId: string) => {
            const implementation = Object.assign(() => null, {info: {id: componentId, name: componentId}});
            const loadComponent = vi.fn(() => new Promise<Function>((resolve) => pendingLoads.set(componentId, resolve)));
            return {
                key: `__all__::UI/Fetch/Inputs/V1/${componentId}::${componentId}`,
                categoryKey: "__all__",
                name: componentId,
                component: Object.assign(() => null, {info: implementation.info, loadComponent}),
                componentId,
                loadComponent,
                implementation,
            };
        };
        const first = createEntry("component_input_first");
        const second = createEntry("component_input_second");
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.SETTING_CREATE,
        } as any);
        (creator as any)._SETTINGS_REGISTERED_COMPONENTS = [first, second];
        (creator as any)._SETTINGS_SELECTED_CATEGORY = "__all__";
        (creator as any)._SETTINGS_COMPONENT_CATALOG_LOADED = true;
        (creator as any)._SETTINGS_COMPONENT_SELECT = {set: vi.fn()};
        vi.spyOn(creator as any, "refreshSettingsTabs").mockImplementation(() => {});

        try {
            (creator as any).handleSettingsComponentChange(first.key);
            (creator as any).handleSettingsComponentChange(second.key);

            expect(first.loadComponent).toHaveBeenCalledOnce();
            expect(second.loadComponent).toHaveBeenCalledOnce();
            pendingLoads.get(first.componentId)!(first.implementation);
            await Promise.resolve();
            expect((creator as any)._SETTINGS_SELECTED_COMPONENT).toBeNull();

            pendingLoads.get(second.componentId)!(second.implementation);
            await vi.waitFor(() => expect((creator as any)._SETTINGS_SELECTED_COMPONENT).toBe(second.implementation));
            expect((creator as any)._SETTINGS_SELECTED_COMPONENT_KEY).toBe(second.key);
        } finally {
            creator.dispose();
        }
    });

    it("retries a lazy component after a failed load", async () => {
        const implementation = Object.assign(() => null, {info: {id: "component_retry", name: "Component retry"}});
        const loadComponent = vi.fn()
            .mockRejectedValueOnce(new Error("transient component chunk failure"))
            .mockResolvedValueOnce(implementation);
        const entry = {
            key: "__all__::UI/Fetch/Inputs/V1/component_retry::component_retry",
            categoryKey: "__all__",
            name: "Component retry",
            component: Object.assign(() => null, {info: implementation.info, loadComponent}),
            componentId: "component_retry",
            loadComponent,
        };
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.SETTING_CREATE,
        } as any);
        (creator as any)._SETTINGS_REGISTERED_COMPONENTS = [entry];
        (creator as any)._SETTINGS_SELECTED_CATEGORY = "__all__";
        (creator as any)._SETTINGS_COMPONENT_CATALOG_LOADED = true;
        (creator as any)._SETTINGS_COMPONENT_SELECT = {set: vi.fn()};
        vi.spyOn(creator as any, "refreshSettingsTabs").mockImplementation(() => {});
        const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

        try {
            (creator as any).handleSettingsComponentChange(entry.key);
            await vi.waitFor(() => expect(consoleErrorSpy).toHaveBeenCalledOnce());
            expect((creator as any)._SETTINGS_SELECTED_COMPONENT).toBeNull();
            expect(entry.loadComponent).toBe(loadComponent);

            (creator as any).handleSettingsComponentChange(entry.key);
            await vi.waitFor(() => expect((creator as any)._SETTINGS_SELECTED_COMPONENT).toBe(implementation));

            expect(loadComponent).toHaveBeenCalledTimes(2);
            expect(entry.loadComponent).toBeUndefined();
        } finally {
            consoleErrorSpy.mockRestore();
            creator.dispose();
        }
    });
});
