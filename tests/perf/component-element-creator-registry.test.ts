import {describe, expect, it, vi} from "vitest";
import "./setup";
import * as ComponentElementCreator from "@/ui_components/lists/componentElementCreator/runtime";
import {ElementCreatorMode} from "@/ui_components/lists/componentElementCreator/Props";

describe("ComponentElementCreator registry loading", () => {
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
        const loadUiCategories = vi.spyOn(creator as any, "loadUiCategories");

        try {
            await (creator as any).loadSettingsComponents();
            (creator as any).prepareSettingsPageSetting();

            expect(loadUiCategories).not.toHaveBeenCalled();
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

            expect(loadUiCategories).not.toHaveBeenCalled();
            expect((creator as any)._SETTINGS_COMPONENT_SELECT.get("prop_options")).toEqual([
                {id: "__allowed__::allowed_two", name: "Allowed two"},
            ]);
        } finally {
            creator.dispose();
        }
    });

    it("loads the global component registry only after the first selector interaction", async () => {
        const CurrentComponent = Object.assign(() => null, {
            info: {id: "current-component", name: "Current component"},
        });
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.SETTING_EDIT,
            prop_component: CurrentComponent,
        } as any);
        const loadUiCategories = vi.spyOn(creator as any, "loadUiCategories");
        const previousCancelAnimationFrame = (globalThis as any).cancelAnimationFrame;
        (globalThis as any).cancelAnimationFrame = (handle: number) => clearTimeout(handle);

        try {
            await (creator as any).loadSettingsComponents();
            (creator as any).prepareSettingsPageSetting();

            expect((creator as any)._SETTINGS_REGISTERED_COMPONENTS).toHaveLength(0);
            expect(loadUiCategories).not.toHaveBeenCalled();
            expect((creator as any)._SETTINGS_COMPONENT_SELECT.get("prop_options")).toEqual([
                {id: "__current__", name: "Current component"},
            ]);

            const categoryElement = (creator as any)._SETTINGS_CATEGORY_SELECT.getElement();
            categoryElement.dispatchEvent(new Event("focusin", {bubbles: true}));
            expect(loadUiCategories).not.toHaveBeenCalled();
            (creator as any)._SETTINGS_COMPONENT_SELECT.getElement()
                .dispatchEvent(new Event("pointerdown", {bubbles: true}));

            expect(loadUiCategories).toHaveBeenCalledTimes(1);

            const deadline = Date.now() + 15_000;
            while ((creator as any)._SETTINGS_REGISTERED_COMPONENTS.length === 0 && Date.now() < deadline) {
                await new Promise((resolve) => setTimeout(resolve, 10));
            }

            expect((creator as any)._SETTINGS_REGISTERED_COMPONENTS.length).toBeGreaterThan(0);
            expect((creator as any)._SETTINGS_COMPONENT_SELECT.get("prop_options").length).toBeGreaterThan(0);
            const selectedLoaderEntries = (creator as any)._SETTINGS_REGISTERED_COMPONENTS
                .map(({key, name, componentId}: {key: string; name: string; componentId: string}) => ({key, name, componentId}));
            const fullUiCategories = await import("@/ui_categories");
            (creator as any).readRegisteredComponents((fullUiCategories as any).UI);
            expect((creator as any)._SETTINGS_REGISTERED_COMPONENTS
                .map(({key, name, componentId}: {key: string; name: string; componentId: string}) => ({key, name, componentId})))
                .toEqual(selectedLoaderEntries);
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
        const loadUiCategories = vi.spyOn(creator as any, "loadUiCategories").mockResolvedValue([{
            Definition: {id: "charts", name: "Charts", components: [ChartComponent]},
        }] as any);
        const loadUiCategory = vi.spyOn(creator as any, "loadUiCategory").mockResolvedValue({
            Definition: {id: "charts", name: "Charts", components: [ChartComponent]},
        });

        try {
            await (creator as any).loadSettingsComponents();
            (creator as any).prepareSettingsPageSetting();

            expect((creator as any)._SETTINGS_CATEGORY_SELECT.get("prop_options").map(({id}: {id: string}) => id))
                .toContain("charts");
            expect(loadUiCategories).not.toHaveBeenCalled();
            expect(loadUiCategory).not.toHaveBeenCalled();

            (creator as any).handleSettingsCategoryChange("charts");
            const categoryDeadline = Date.now() + 15_000;
            while ((creator as any)._SETTINGS_COMPONENT_SELECT.get("prop_options").length === 0 && Date.now() < categoryDeadline) {
                await new Promise((resolve) => setTimeout(resolve, 10));
            }

            expect(loadUiCategories).not.toHaveBeenCalled();
            expect(loadUiCategory).toHaveBeenCalledOnce();
            expect((creator as any)._SETTINGS_REGISTERED_COMPONENTS.map(({componentId}: {componentId: string}) => componentId))
                .toEqual(["registered_chart"]);
            expect((creator as any)._SETTINGS_COMPONENT_SELECT.get("prop_options")).toEqual([
                {id: "charts::registered_chart", name: "Registered chart"},
            ]);

            (creator as any).handleSettingsCategoryChange("__all__");
            const deadline = Date.now() + 15_000;
            while (!(creator as any)._SETTINGS_ALL_CATEGORIES_LOADED && Date.now() < deadline) {
                await new Promise((resolve) => setTimeout(resolve, 10));
            }

            expect(loadUiCategories).toHaveBeenCalledOnce();
            expect((creator as any)._SETTINGS_ALL_CATEGORIES_LOADED).toBe(true);
        } finally {
            creator.dispose();
        }
    });

    it("loads a selected nested category after its parent metadata", async () => {
        const DirectComponent = Object.assign(() => null, {info: {id: "contents_direct", name: "Contents direct"}});
        const NestedComponent = Object.assign(() => null, {info: {id: "contents_nested", name: "Contents nested"}});
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.SETTING_CREATE,
        } as any);
        const loadUiCategories = vi.spyOn(creator as any, "loadUiCategories").mockResolvedValue([{
            Definition: {id: "contents", name: "Contents", components: [], children: [{id: "cards", name: "Cards", components: []}]},
        }] as any);
        const loadUiCategory = vi.spyOn(creator as any, "loadUiCategory").mockImplementation(async (_rootKey: string, categoryKey: string) => ({
            Definition: categoryKey === "contents"
                ? {id: "contents", name: "Contents", components: [DirectComponent], children: [{id: "cards", name: "Cards", components: []}]}
                : {id: "contents", name: "Contents", components: [], children: [{id: "cards", name: "Cards", components: [NestedComponent]}]},
        } as any));

        try {
            await (creator as any).loadSettingsComponents();
            (creator as any).prepareSettingsPageSetting();

            (creator as any).handleSettingsCategoryChange("contents");
            await vi.waitFor(() => expect(loadUiCategory).toHaveBeenCalledWith("contents", "contents"));
            await vi.waitFor(() => expect((creator as any)._SETTINGS_REGISTERED_COMPONENTS.map(({componentId}: any) => componentId))
                .toEqual(["contents_direct"]));

            (creator as any).handleSettingsCategoryChange("contents/cards");
            await vi.waitFor(() => expect(loadUiCategory).toHaveBeenCalledWith("contents", "contents/cards"));
            await vi.waitFor(() => expect((creator as any)._SETTINGS_REGISTERED_COMPONENTS.map(({componentId}: any) => componentId))
                .toEqual(["contents_direct", "contents_nested"]));

            expect(loadUiCategories).not.toHaveBeenCalled();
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
                key: `fetch/inputs/v1::${componentId}`,
                categoryKey: "fetch/inputs/v1",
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
        (creator as any)._SETTINGS_SELECTED_CATEGORY = "fetch/inputs/v1";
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
});
