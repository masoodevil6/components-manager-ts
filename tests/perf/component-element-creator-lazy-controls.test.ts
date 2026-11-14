import {describe, expect, it, vi} from "vitest";
import "./setup";
import * as ComponentElementCreator from "@/ui_components/lists/componentElementCreator/runtime";
import {ElementCreatorMode} from "@/ui_components/lists/componentElementCreator/Props";
import {Props as LayoutProps} from "@/ui_components/lists/componentLayout/Props";
import {Props as LabelProps} from "@/ui_components/lists/componentLabel/Props";

describe("ComponentElementCreator edit controls", () => {
    it("loads secondary settings controls only for their respective actions", async () => {
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.RENDER,
            prop_component: null,
        } as any);

        try {
            const base = await (creator as any).loadSettingsComponents();
            expect(base.ComponentWindow).toBeUndefined();
            expect(base.ComponentTabs).toBeDefined();
            expect(base.ComponentCollapse).toBeUndefined();
            expect(base.ComponentInputCheckBox).toBeUndefined();
            expect(base.ComponentInputColor).toBeUndefined();
            expect(base.ComponentCodeMirror).toBeUndefined();
            expect(base.ComponentInput).toBeUndefined();
            expect(base.ComponentPageSetting).toBeUndefined();
            expect(base.ComponentStyles).toBeUndefined();
            expect(base.ComponentWindowConfirm).toBeUndefined();
            expect((creator as any)._PAGE_SETTING_RUNTIME).toBeNull();
            expect((creator as any)._CSS_SETTINGS_RUNTIME).toBeNull();
            expect((creator as any)._DELETE_CONFIRM_RUNTIME).toBeNull();
            expect((creator as any)._SETTINGS_WINDOW_RUNTIME).toBeNull();
            expect((creator as any)._SETTINGS_PROPERTY_COMPONENTS).toBeNull();

            const propertyComponents = await (creator as any).loadSettingsPropertyComponents();
            expect(propertyComponents.ElementCreatorSettingsPropertyComponents.ComponentCollapse).toBeDefined();
            expect(propertyComponents.ElementCreatorSettingsPropertyComponents.ComponentInput).toBeDefined();
            expect(propertyComponents.ElementCreatorSettingsPropertyComponents.ComponentInputCheckBox).toBeUndefined();
            expect(propertyComponents.ElementCreatorSettingsPropertyComponents.ComponentInputColor).toBeUndefined();
            expect(propertyComponents.ElementCreatorSettingsPropertyComponents.ComponentCodeMirror).toBeUndefined();

            const pageSetting = await (creator as any).loadPageSettingRuntime();
            expect(pageSetting.ComponentPageSetting).toBeDefined();
            expect((creator as any)._CSS_SETTINGS_RUNTIME).toBeNull();
            expect((creator as any)._DELETE_CONFIRM_RUNTIME).toBeNull();

            const css = await (creator as any).loadCssSettingsRuntime();
            expect(css.ComponentStyles).toBeDefined();
            expect((creator as any)._DELETE_CONFIRM_RUNTIME).toBeNull();

            const deletion = await (creator as any).loadDeleteConfirmRuntime();
            expect(deletion.ComponentWindowConfirm).toBeDefined();

            const settingsWindow = await (creator as any).loadSettingsWindowRuntime();
            expect(settingsWindow.ComponentWindow).toBeDefined();
        } finally {
            creator.dispose();
        }
    });

    it("loads only the main settings and page-setting runtime for the settings-page action", async () => {
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.RENDER,
            prop_component: null,
        } as any);
        const openSettingsPage = vi.spyOn(creator as any, "openSettingsPageSetting").mockImplementation(() => {});
        const loadPageSetting = vi.spyOn(creator as any, "loadPageSettingRuntime");

        try {
            creator.call_openSettingsPage();
            await Promise.all([
                (creator as any)._SETTINGS_COMPONENTS_PROMISE,
                loadPageSetting.mock.results[0]?.value,
            ]);
            await Promise.resolve();

            expect(openSettingsPage).toHaveBeenCalledOnce();
            expect((creator as any)._CSS_SETTINGS_RUNTIME).toBeNull();
            expect((creator as any)._DELETE_CONFIRM_RUNTIME).toBeNull();
            expect((creator as any)._SETTINGS_WINDOW_RUNTIME).toBeNull();
            expect((creator as any)._SETTINGS_PROPERTY_COMPONENTS).toBeNull();
        } finally {
            creator.dispose();
        }
    });

    it("loads property controls only after the Props tab is selected", async () => {
        const CurrentComponent = Object.assign(() => null, {
            info: {id: "current-component", name: "Current component"},
        });
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.SETTING_EDIT,
            prop_component: CurrentComponent,
        } as any);

        try {
            await (creator as any).loadSettingsComponents();
            (creator as any).prepareSettingsPageSetting();

            expect((creator as any)._SETTINGS_TABS.get("prop_tabSelected")).toBe("component");
            expect((creator as any)._SETTINGS_PROPERTY_COMPONENTS_PROMISE).toBeNull();

            const tabs = (creator as any)._SETTINGS_TABS;
            tabs.set("prop_tabSelected", "props");
            tabs.executeMethod("CLICK_TAB", new Event("click"), {});

            const propertyComponentsPromise = (creator as any)._SETTINGS_PROPERTY_COMPONENTS_PROMISE as Promise<unknown>;
            expect(propertyComponentsPromise).toBeInstanceOf(Promise);
            await propertyComponentsPromise;
            await Promise.resolve();

            expect((creator as any)._SETTINGS_PROPERTY_COMPONENTS).not.toBeNull();
            expect((creator as any)._SETTINGS_PROPS_BODY_COMPONENT).toBe(CurrentComponent);
        } finally {
            creator.dispose();
        }
    });

    it("loads the popup window runtime only for the popup settings action", async () => {
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.RENDER,
            prop_component: null,
        } as any);
        const openSettings = vi.spyOn(creator as any, "openSettingsWindow").mockImplementation(() => {});
        const loadWindow = vi.spyOn(creator as any, "loadSettingsWindowRuntime");

        try {
            creator.call_openSettings();
            await Promise.all([
                (creator as any)._SETTINGS_COMPONENTS_PROMISE,
                loadWindow.mock.results[0]?.value,
            ]);
            await Promise.resolve();

            expect(openSettings).toHaveBeenCalledOnce();
            expect((creator as any)._SETTINGS_WINDOW_RUNTIME).not.toBeNull();
        } finally {
            creator.dispose();
        }
    });

    it("loads CSS and delete runtimes only when those menu actions are requested", async () => {
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.RENDER,
            prop_component: null,
        } as any);
        const openCss = vi.spyOn(creator as any, "openCssPageSetting").mockImplementation(() => {});
        const openDelete = vi.spyOn(creator as any, "openDeleteConfirm").mockImplementation(() => {});
        const loadPageSetting = vi.spyOn(creator as any, "loadPageSettingRuntime");
        const loadCssSettings = vi.spyOn(creator as any, "loadCssSettingsRuntime");
        const loadDeleteConfirm = vi.spyOn(creator as any, "loadDeleteConfirmRuntime");

        try {
            (creator as any).handleOptionSelection(new Event("click"), "CLICK_CSS");
            await Promise.all([
                loadPageSetting.mock.results[0]?.value,
                loadCssSettings.mock.results[0]?.value,
            ]);
            await Promise.resolve();

            expect(openCss).toHaveBeenCalledOnce();
            expect((creator as any)._SETTINGS_COMPONENTS_PROMISE).toBeNull();
            expect((creator as any)._DELETE_CONFIRM_RUNTIME).toBeNull();

            (creator as any).handleOptionSelection(new Event("click"), "CLICK_DELETE");
            await loadDeleteConfirm.mock.results[0]?.value;
            await Promise.resolve();

            expect(openDelete).toHaveBeenCalledOnce();
            expect((creator as any)._SETTINGS_COMPONENTS_PROMISE).toBeNull();
        } finally {
            creator.dispose();
        }
    });

    it("loads the default input component only when no component is configured", async () => {
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.RENDER,
        } as any);

        try {
            document.body.appendChild(creator.getElement());
            expect((creator as any)._DEFAULT_COMPONENT_RUNTIME).toBeNull();
            const runtimePromise = (creator as any)._DEFAULT_COMPONENT_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;
            await Promise.resolve();

            expect((creator as any)._DEFAULT_COMPONENT_RUNTIME).not.toBeNull();
            expect((creator as any)._COMPONENT_PROPS_BIND.prop_component.get()).not.toBeNull();
            expect(creator.getElement().querySelector("input")).not.toBeNull();
        } finally {
            creator.dispose();
        }
    });

    it("loads edit controls only in edit mode and creates the menu on hover", async () => {
        const previousCancelAnimationFrame = (globalThis as any).cancelAnimationFrame;
        (globalThis as any).cancelAnimationFrame = (handle: number) => clearTimeout(handle);
        const renderCreator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.RENDER,
            prop_component: null,
        } as any);
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.EDIT,
            prop_component: null,
        } as any);

        try {
            document.body.appendChild(renderCreator.getElement());
            expect((renderCreator as any)._EDIT_RUNTIME_PROMISE).toBeNull();
            expect((renderCreator as any)._EDIT_RUNTIME).toBeNull();
            document.body.appendChild(creator.getElement());
            const editRuntimePromise = (creator as any)._EDIT_RUNTIME_PROMISE as Promise<unknown>;
            expect(editRuntimePromise).toBeInstanceOf(Promise);
            await editRuntimePromise;
            expect((creator as any)._EDIT_RUNTIME).not.toBeNull();

            expect((creator as any)._OPTIONS_BORDER_LOAD).toBeNull();
            expect((creator as any)._OPTIONS_MENU).toBeNull();
            expect((creator as any)._OPTIONS_BORDER).toBeNull();

            const host = creator.getElement().querySelector('[data-part-name="part-element-creator-host"]') as HTMLElement;
            host.dispatchEvent(new MouseEvent("mouseenter"));

            const optionsLoad = (creator as any)._OPTIONS_BORDER_LOAD as Promise<void>;
            expect(optionsLoad).toBeInstanceOf(Promise);
            await optionsLoad;

            expect((creator as any)._OPTIONS_MENU).not.toBeNull();
            expect((creator as any)._OPTIONS_BORDER).not.toBeNull();
        } finally {
            renderCreator.dispose();
            creator.dispose();
            if (previousCancelAnimationFrame === undefined) delete (globalThis as any).cancelAnimationFrame;
            else (globalThis as any).cancelAnimationFrame = previousCancelAnimationFrame;
        }
    });

    it("keeps the ComponentLayout column editor lazy until it is needed", async () => {
        const columnProp = (LayoutProps as any).prop_col;

        expect(columnProp.OptionComponentSelector).toBeNull();
        expect(typeof columnProp.OptionComponentLazy).toBe("function");

        const EditorComponent = await columnProp.OptionComponentLazy();

        expect(typeof EditorComponent).toBe("function");
    });

    it("declares label color editors through a lazy runtime loader", async () => {
        for (const prop of [
            LabelProps.prop_labelBackground,
            LabelProps.prop_labelColor,
            LabelProps.prop_labelTooltipBackground,
            LabelProps.prop_labelTooltipColor,
        ]) {
            expect(typeof (prop as any).OptionComponentLazy).toBe("function");
        }

        const ColorEditor = await (LabelProps.prop_labelColor as any).OptionComponentLazy();
        expect(typeof ColorEditor).toBe("function");
    });

    it("loads checkbox settings editors only for boolean properties", async () => {
        const creator = new ComponentElementCreator.Component({
            prop_mode: ElementCreatorMode.RENDER,
        } as any);

        try {
            await (creator as any).loadSettingsComponents();
            await (creator as any).loadSettingsPropertyComponents();
            expect((creator as any)._SETTINGS_PROP_CHILDREN).toHaveLength(0);

            const editor = (creator as any).createSettingsEditor(
                {prop: "prop_enabled", default: true},
                {prop_enabled: true},
            );

            expect(editor.getElement?.()?.getAttribute?.("data-settings-editor-loading")).toBe("true");
            await vi.waitFor(() => expect((creator as any)._SETTINGS_PROP_CHILDREN).toHaveLength(1));
            expect((creator as any)._SETTINGS_PROPERTY_COMPONENTS.ComponentInputCheckBox).toBeUndefined();
        } finally {
            creator.dispose();
        }
    });
});
