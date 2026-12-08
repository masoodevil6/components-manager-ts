import * as CoreComponents from "@/core_components";
import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreEvent from "@/core_event";
import * as Core from "@/core";
import * as CoreConfig from "@/core_configs";
import * as CoreLanguage from "@/core_languages";
import {PartAttrDefault} from "@/core_components";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import * as ComponentStructure from "../componentStructure/runtime";
import {LayoutColumn} from "../componentLayout/Props";
import type * as ComponentBorder from "../componentBorder/runtime";
import type * as ComponentEffectChange from "../componentEffectChange/runtime";
import type * as ComponentMenuMore from "../componentMenuMore/runtime";
import type * as ComponentWindow from "../componentWindow/runtime";
import type * as ComponentWindowConfirm from "../componentWindowConfirm/runtime";
import type * as ComponentCollapse from "../componentCollapse/runtime";
import type * as ComponentButton from "../componentButton/runtime";
import type * as ComponentInputSelectOption from "../componentInputSelectOption/runtime";
import type * as ComponentTabs from "../componentTabs/runtime";
import type * as ComponentStyles from "../componentStyles/runtime";
import type * as ComponentPageSetting from "../componentPageSetting/runtime";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Keys} from "../../../module_categories/languages/keys/components/basic/elementCreator";
import {Keys as BasicCategoryKeys} from "../../../module_categories/languages/keys/components/basic/core";
import {Keys as ChartsCategoryKeys} from "../../../module_categories/languages/keys/components/charts";
import {Keys as ContentsCategoryKeys} from "../../../module_categories/languages/keys/components/contents";
import {Keys as FetchCategoryKeys} from "../../../module_categories/languages/keys/components/fetch";
import {Keys as PagesCategoryKeys} from "../../../module_categories/languages/keys/components/pages";
import {Keys as ToolsCategoryKeys} from "../../../module_categories/languages/keys/components/tools";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import {ElementCreatorMode, Props} from "./Props";
import type {PropsConfigType as ElementCreatorPropsConfigType, PropsType as ElementCreatorPropsType} from "./Props";
import {Schemas} from "./Schemas";
import type {SchemasType as ElementCreatorSchemasType} from "./Schemas";
import {Definition} from "./Definition";
import {createElementCreatorStep} from "./Step";
import type {ComponentRegistryCatalogEntry, ComponentRegistryCategoryEntry} from "./ComponentRegistryMetadata";
import {
    CSS_STYLE_PROPERTIES,
    CSS_STYLE_PROPERTY_SET,
    MARGIN_STYLE_PROPERTIES,
    PADDING_STYLE_PROPERTIES,
    createCssStyles,
    createMarginCssStyles,
} from "./CssStyleRuntime";
import type {ElementCreatorSettingsComponentsType} from "./SettingsComponents";
import type {ElementCreatorSettingsPropertyComponentsType} from "./SettingsPropertyComponents";
import {Methods, type MethodsConfigType, type MethodsType} from "./Methods";

type ElementCreatorInputRuntime = typeof import("../componentInput/runtime");
type PageSettingRuntime = typeof import("./PageSettingRuntime");
type CssSettingsRuntime = typeof import("./CssSettingsRuntime");
type DeleteConfirmRuntime = typeof import("./DeleteConfirmRuntime");
type SettingsWindowRuntime = typeof import("./SettingsWindowRuntime");
type SettingsPropertyComponentsRuntime = typeof import("./SettingsPropertyComponents");
type UiCategoryDefinitionModule = {
    Definition?: any;
    loadDefinition?: (categoryKey?: string) => Promise<any>;
    loadAllDefinition?: () => Promise<any>;
};
type SettingsRegisteredComponent = {
    key: string;
    categoryKey: string;
    categoryPath?: string;
    name: string;
    component: Function;
    componentId: string;
    loadComponent?: () => Promise<Function>;
};

const UI_CATEGORY_ROOTS: Array<{key: string; name: symbol}> = [
    {key: "basic", name: BasicCategoryKeys.category.components.basic.name},
    {key: "contents", name: ContentsCategoryKeys.category.components.contents.name},
    {key: "pages", name: PagesCategoryKeys.category.components.pages.name},
    {key: "tools", name: ToolsCategoryKeys.category.components.tools.name},
    {key: "fetch", name: FetchCategoryKeys.category.components.fetch.name},
    {key: "charts", name: ChartsCategoryKeys.category.components.charts.name},
];

const UI_CATEGORY_LOADERS: Record<string, () => Promise<UiCategoryDefinitionModule>> = {
    basic: () => import("@/ui_categories/lists/ui/basic/Definition"),
    charts: () => import("@/ui_categories/lists/ui/charts/RegistryLoader"),
    contents: () => import("@/ui_categories/lists/ui/contents/RegistryLoader"),
    fetch: () => import("@/ui_categories/lists/ui/fetch/RegistryLoader"),
    pages: () => import("@/ui_categories/lists/ui/pages/Definition"),
    tools: () => import("@/ui_categories/lists/ui/tools/RegistryLoader"),
};

export class ComponentElementCreator extends ComponentStructure.Component<
    StructurePropsType & ElementCreatorPropsType & Record<string, any>,
    ElementCreatorSchemasType,
    MethodsType,
    CoreComponents.ComponentIdentity,
    ReturnType<typeof createElementCreatorStep>
> {
    protected override _COMPONENT_DEFINITION = Definition;
    protected override _COMPONENT_PATTERN: any = CoreComponents.DefineProp<StructurePropsType & ElementCreatorPropsType & Record<string, any>>({
        ...ComponentStructureTrait.props,
        ...Props,
    } as any);
    protected override _COMPONENT_SCHEMA: any = CoreComponents.DefineSchema<ElementCreatorSchemasType, StructurePropsType & ElementCreatorPropsType & Record<string, any>>({
        ...ComponentStructureTrait.schemas,
        ...Schemas,
    } as any);
    protected override _COMPONENT_METHODS = CoreComponents.DefineMethod<MethodsType, StructurePropsType & ElementCreatorPropsType & Record<string, any>>({
        ...Methods,
    } as any);
    private readonly _STEP: ReturnType<typeof createElementCreatorStep>;
    private _SETTINGS_COMPONENTS: ElementCreatorSettingsComponentsType | null = null;
    private _SETTINGS_COMPONENTS_PROMISE: Promise<ElementCreatorSettingsComponentsType> | null = null;
    private _SETTINGS_PROPERTY_COMPONENTS: ElementCreatorSettingsPropertyComponentsType | null = null;
    private _SETTINGS_PROPERTY_COMPONENTS_PROMISE: Promise<SettingsPropertyComponentsRuntime> | null = null;
    private _PAGE_SETTING_RUNTIME: PageSettingRuntime | null = null;
    private _CSS_SETTINGS_RUNTIME: CssSettingsRuntime | null = null;
    private _DELETE_CONFIRM_RUNTIME: DeleteConfirmRuntime | null = null;
    private _SETTINGS_WINDOW_RUNTIME: SettingsWindowRuntime | null = null;
    private _SETTINGS_WINDOW_RUNTIME_PROMISE: Promise<SettingsWindowRuntime> | null = null;
    private _EDIT_RUNTIME: typeof import("./EditRuntime") | null = null;
    private _EDIT_RUNTIME_PROMISE: Promise<typeof import("./EditRuntime")> | null = null;
    private _EDIT_RENDER_GENERATION = 0;
    private readonly _USES_DEFAULT_COMPONENT: boolean;
    private _DEFAULT_COMPONENT_RUNTIME: ElementCreatorInputRuntime | null = null;
    private _DEFAULT_COMPONENT_RUNTIME_PROMISE: Promise<ElementCreatorInputRuntime> | null = null;
    private readonly _EDIT_CONTENT = new CoreObservable.App<any>(null);
    private _RENDERED_COMPONENT: {getElement: () => HTMLElement; getReactiveElement?: () => any; dispose?: () => void; getScope?: () => {dispose?: () => void}} | null = null;
    private _ROOT_BORDER: ComponentBorder.Component | null = null;
    private _OPTIONS_BORDER: ComponentBorder.Component | null = null;
    private _OPTIONS_MENU: ComponentMenuMore.Component | null = null;
    private _OPTIONS_EFFECT: ComponentEffectChange.Component | null = null;
    private _OPTIONS_BORDER_LOAD: Promise<void> | null = null;
    private _SETTINGS_WINDOW: ComponentWindow.Component | null = null;
    private _SETTINGS_WINDOW_ELEMENT: HTMLElement | null = null;
    private _SETTINGS_PAGE_SETTING: ComponentPageSetting.Component | null = null;
    private _SETTINGS_PAGE_SETTING_ELEMENT: HTMLElement | null = null;
    private _SETTINGS_WORKFLOW_SOURCE: CoreEvent.TStepRef | null = null;
    private _SETTINGS_PAGE_SETTING_ENDPOINT: CoreEvent.TStepRef | null = null;
    private _CSS_WORKFLOW_SOURCE: CoreEvent.TStepRef | null = null;
    private _CSS_PAGE_SETTING_ENDPOINT: CoreEvent.TStepRef | null = null;
    private readonly _SETTINGS_ACCEPT_DISABLED = new CoreObservable.App(true);
    private _SETTINGS_WINDOW_OPEN = false;
    private _SETTINGS_CLOSE_TIMER: number | null = null;
    private _SETTINGS_MODE: ElementCreatorMode.SETTING_CREATE | ElementCreatorMode.SETTING_EDIT | null = null;
    private _SETTINGS_COMPONENT_REFERENCE: Function | null = null;
    private _SETTINGS_SELECTED_COMPONENT: Function | null = null;
    private _SETTINGS_SELECTED_CATEGORY = "__all__";
    private _SETTINGS_SELECTED_COMPONENT_KEY: string | null = null;
    private _SETTINGS_PROPERTIES_SOURCE: Record<string, any> | null = null;
    private _SETTINGS_CHILDREN: Array<{dispose?: () => void; getScope?: () => {dispose?: () => void}}> = [];
    private _SETTINGS_COMPONENT_CHILDREN: Array<{dispose?: () => void; getScope?: () => {dispose?: () => void}}> = [];
    private _SETTINGS_PROP_CHILDREN: Array<{dispose?: () => void; getScope?: () => {dispose?: () => void}}> = [];
    private _SETTINGS_PROP_GENERATION = 0;
    private _SETTINGS_CATEGORIES: Array<{key: string; name: string}> = [];
    private _SETTINGS_REGISTERED_COMPONENTS: SettingsRegisteredComponent[] = [];
    private _SETTINGS_REGISTRY_GENERATION = 0;
    private _SETTINGS_COMPONENT_LOAD_GENERATION = 0;
    private _SETTINGS_REGISTRY_LOAD_STARTED = false;
    private _SETTINGS_REGISTRY_LOAD_PROMISE: Promise<void> | null = null;
    private _SETTINGS_REGISTRY_PRESERVE_CATEGORY = false;
    private _SETTINGS_COMPONENT_CATALOG_LOADED = false;
    private _SETTINGS_LOADED_CATEGORY_ROOTS = new Set<string>();
    private _SETTINGS_CATEGORY_LOADS = new Map<string, Promise<void>>();
    private _SETTINGS_ALLOW_LIST_UNSUBSCRIBE: (() => void) | null = null;
    private _SETTINGS_COMPONENT_TAB_BODY: CoreReactive.App | null = null;
    private _SETTINGS_PROPS_BODY: CoreObservable.App<CoreReactive.App | null> | null = null;
    private _SETTINGS_PROPS_BODY_CONTAINER: CoreReactive.App | null = null;
    private _SETTINGS_PROPS_BODY_TARGET: Function | null | undefined;
    private _SETTINGS_PROPS_BODY_COMPONENT: Function | null = null;
    private _SETTINGS_PROPS_BODY_PENDING: Function | null = null;
    private _SETTINGS_TABS: ComponentTabs.Component | null = null;
    private _SETTINGS_CATEGORY_SELECT: ComponentInputSelectOption.Component | null = null;
    private _SETTINGS_COMPONENT_SELECT: ComponentInputSelectOption.Component | null = null;
    private _SETTINGS_DRAFT: Record<string, any> = {};
    private _DELETE_CONFIRM: ComponentWindowConfirm.Component | null = null;
    private _DELETE_CONFIRM_ELEMENT: HTMLElement | null = null;
    private _CSS_PAGE_SETTING: ComponentPageSetting.Component | null = null;
    private _CSS_PAGE_SETTING_ELEMENT: HTMLElement | null = null;
    private _CSS_STYLES_COMPONENT: ComponentStyles.Component | null = null;
    private _CSS_STYLE_SOURCE: Record<string, any> | null = null;
    private _CSS_STYLE_COMPONENT_REFERENCE: Function | null = null;
    private _CSS_STYLE_VALUES_UNSUBSCRIBE: (() => void) | null = null;
    private readonly _CSS_STYLE_VALUES = new CoreObservable.App<Record<string, any>>({});
    private _OPTIONS_BORDER_CONTENT: {getElement: () => HTMLElement; dispose: () => void} | null = null;
    private _OPTIONS_MENU_ITEMS: CoreObservable.App<ComponentMenuMore.MenuMoreEntry[]> | null = null;
    private readonly _OPTIONS_CONTENT = new CoreObservable.App<any>(null);
    private readonly _ROOT_HOVER = new CoreObservable.App(false);
    private readonly _ROOT_FOCUS = new CoreObservable.App(false);
    private _DOCUMENT_POINTER_MOVE_HANDLER: ((event: PointerEvent | MouseEvent) => void) | null = null;
    private _DOCUMENT_FOCUS_IN_HANDLER: ((event: FocusEvent) => void) | null = null;
    private _DOCUMENT_FOCUS_OUT_HANDLER: ((event: FocusEvent) => void) | null = null;
    private _OPTIONS_HIDE_TIMEOUT: number | null = null;
    private _EDIT_MODE_ACTIVE = false;
    private _DISPOSED = false;

    constructor(
        config?: Partial<StructurePropsType & ElementCreatorPropsConfigType>,
        methods?: MethodsConfigType<ComponentElementCreator>,
        identity?: {unique?: any; emit?: any; events?: Record<string, any> | null},
    ) {
        const step = createElementCreatorStep();
        super("elementCreator", null, identity as any, step);
        this._USES_DEFAULT_COMPONENT = !config || !Object.prototype.hasOwnProperty.call(config, "prop_component");
        this._STEP = step;
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
        CoreEvent.App.registerEmit(this._STEP.styleChanged, (request: CoreEvent.ClRequest) => {
            const values = request.payload?.values;
            if (!values || typeof values !== "object" || Array.isArray(values)) {
                return {applied: false, values: null};
            }
            if (this.applyCssStylesToComponentProperties(values)) {
                this.executeMethod("STYLE_CHANGE", undefined, {
                    COMPONENT: this._COMPONENT_PROPS_BIND.prop_component.get(),
                    PROPERTIES: this._COMPONENT_PROPS_BIND.prop_componentProperties.get(),
                });
            }
            return {applied: true, values};
        });
    }

    private loadSettingsComponents(): Promise<ElementCreatorSettingsComponentsType> {
        if (!this._SETTINGS_COMPONENTS_PROMISE) {
            this._SETTINGS_COMPONENTS_PROMISE = import("./SettingsComponents")
                .then(({ElementCreatorSettingsComponents}) => {
                    this._SETTINGS_COMPONENTS = ElementCreatorSettingsComponents;
                    return ElementCreatorSettingsComponents;
                })
                .catch((error) => {
                    this._SETTINGS_COMPONENTS_PROMISE = null;
                    throw error;
                });
        }
        return this._SETTINGS_COMPONENTS_PROMISE;
    }

    private loadPageSettingRuntime(): Promise<PageSettingRuntime> {
        return import("./PageSettingRuntime").then((runtime) => {
            this._PAGE_SETTING_RUNTIME = runtime;
            return runtime;
        });
    }

    private loadCssSettingsRuntime(): Promise<CssSettingsRuntime> {
        return import("./CssSettingsRuntime").then((runtime) => {
            this._CSS_SETTINGS_RUNTIME = runtime;
            return runtime;
        });
    }

    private loadDeleteConfirmRuntime(): Promise<DeleteConfirmRuntime> {
        return import("./DeleteConfirmRuntime").then((runtime) => {
            this._DELETE_CONFIRM_RUNTIME = runtime;
            return runtime;
        });
    }

    private loadSettingsWindowRuntime(): Promise<SettingsWindowRuntime> {
        if (!this._SETTINGS_WINDOW_RUNTIME_PROMISE) {
            this._SETTINGS_WINDOW_RUNTIME_PROMISE = import("./SettingsWindowRuntime")
                .then((runtime) => {
                    this._SETTINGS_WINDOW_RUNTIME = runtime;
                    return runtime;
                })
                .catch((error) => {
                    this._SETTINGS_WINDOW_RUNTIME_PROMISE = null;
                    throw error;
                });
        }
        return this._SETTINGS_WINDOW_RUNTIME_PROMISE;
    }

    private loadSettingsPropertyComponents(): Promise<SettingsPropertyComponentsRuntime> {
        if (!this._SETTINGS_PROPERTY_COMPONENTS_PROMISE) {
            this._SETTINGS_PROPERTY_COMPONENTS_PROMISE = import("./SettingsPropertyComponents")
                .then((runtime) => {
                    this._SETTINGS_PROPERTY_COMPONENTS = runtime.ElementCreatorSettingsPropertyComponents;
                    return runtime;
                })
                .catch((error) => {
                    this._SETTINGS_PROPERTY_COMPONENTS_PROMISE = null;
                    throw error;
                });
        }
        return this._SETTINGS_PROPERTY_COMPONENTS_PROMISE;
    }

    private getSettingsComponents(): ElementCreatorSettingsComponentsType {
        if (!this._SETTINGS_COMPONENTS) {
            throw new Error("ElementCreator settings components have not been loaded.");
        }
        return this._SETTINGS_COMPONENTS;
    }

    private getSettingsPropertyComponents(): ElementCreatorSettingsPropertyComponentsType {
        if (!this._SETTINGS_PROPERTY_COMPONENTS) {
            throw new Error("ElementCreator property components have not been loaded.");
        }
        return this._SETTINGS_PROPERTY_COMPONENTS;
    }

    private getPageSettingRuntime(): PageSettingRuntime {
        if (!this._PAGE_SETTING_RUNTIME) throw new Error("ElementCreator page setting runtime has not been loaded.");
        return this._PAGE_SETTING_RUNTIME;
    }

    private getCssSettingsRuntime(): CssSettingsRuntime {
        if (!this._CSS_SETTINGS_RUNTIME) throw new Error("ElementCreator CSS settings runtime has not been loaded.");
        return this._CSS_SETTINGS_RUNTIME;
    }

    private getDeleteConfirmRuntime(): DeleteConfirmRuntime {
        if (!this._DELETE_CONFIRM_RUNTIME) throw new Error("ElementCreator delete confirmation runtime has not been loaded.");
        return this._DELETE_CONFIRM_RUNTIME;
    }

    private getSettingsWindowRuntime(): SettingsWindowRuntime {
        if (!this._SETTINGS_WINDOW_RUNTIME) throw new Error("ElementCreator settings window runtime has not been loaded.");
        return this._SETTINGS_WINDOW_RUNTIME;
    }

    private runAfterSettingsComponentsLoad(action: () => void): void {
        this.runAfterComponentLoads([
            () => this.loadSettingsComponents(),
            () => this.loadSettingsWindowRuntime(),
        ], action, "settings components");
    }

    private runAfterSettingsPageComponentsLoad(action: () => void): void {
        this.runAfterComponentLoads([
            () => this.loadSettingsComponents(),
            () => this.loadPageSettingRuntime(),
        ], action, "settings page components");
    }

    private runAfterCssSettingsComponentsLoad(action: () => void): void {
        this.runAfterComponentLoads([
            () => this.loadPageSettingRuntime(),
            () => this.loadCssSettingsRuntime(),
        ], action, "CSS settings components");
    }

    private runAfterDeleteConfirmComponentLoad(action: () => void): void {
        this.runAfterComponentLoads([() => this.loadDeleteConfirmRuntime()], action, "delete confirmation");
    }

    private runAfterComponentLoads(
        loaders: Array<() => Promise<unknown>>,
        action: () => void,
        label: string,
    ): void {
        void Promise.all(loaders.map((load) => load()))
            .then(() => {
                if (!this._DISPOSED) action();
            })
            .catch((error) => console.error(`ComponentElementCreator could not load ${label}`, error));
    }

    override getElement(): HTMLElement {
        return super.getElement() as HTMLElement;
    }

    dispose(): void {
        if (this._DISPOSED) return;
        this._DISPOSED = true;
        this.closeSettingsPageSetting();
        this.closeCssPageSetting();
        this.setEditModeActive(false);
        this.disposeRenderedComponent();
        this._OPTIONS_CONTENT.set(null);
        this.disposeSettingsWindow();
        this.disposeSettingsPageSetting();
        this._DELETE_CONFIRM_ELEMENT?.remove();
        this._DELETE_CONFIRM_ELEMENT = null;
        this._DELETE_CONFIRM?.getScope().dispose();
        this._DELETE_CONFIRM?.dispose();
        this._DELETE_CONFIRM = null;
        this.disposeCssPageSetting();
        this.disposeRootBorder();
        this.getScope().dispose();
        if (CoreEvent.isRegistered(this._STEP)) {
            CoreEvent.dispose(this._STEP);
        }
    }

    override renderContentComponent(
        _attrsDefault: PartAttrDefault,
        _data: Record<string, CoreObservable.App<any>>,
        _extra: any,
    ): CoreReactive.App {
        return this.executeSchemaPart(Schemas.RENDER.part, {});
    }

    override renderManagerComponent(
        partName: string,
        attrsDefault: PartAttrDefault,
        data: Record<string, CoreObservable.App<any>>,
        extra?: any,
    ): CoreReactive.App {
        switch (partName) {
            case ComponentStructureTrait.schemas.COMPONENT.part:
                return ComponentStructureTrait.renderComponentSchema(this, attrsDefault, data);
            case ComponentStructureTrait.schemas.STRUCTURE.part:
                return ComponentStructureTrait.renderStructureSchema(this, attrsDefault, data);
            case Schemas.RENDER.part:
                return this.renderElementCreator(attrsDefault, data);
            default:
                return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }

    private renderElementCreator(
        attrsDefault: PartAttrDefault,
        data: Record<string, CoreObservable.App<any>>,
    ): CoreReactive.App {
        const prop_mode = data?.["prop_mode"] ?? this._COMPONENT_PROPS_BIND.prop_mode;
        const prop_component = data?.["prop_component"] ?? this._COMPONENT_PROPS_BIND.prop_component;
        const prop_componentProperties = data?.["prop_componentProperties"] ?? this._COMPONENT_PROPS_BIND.prop_componentProperties;
        const renderedMode = CoreObservable.App.computed(
            (mode: ElementCreatorMode, componentReference: Function | null, properties: Record<string, any>) => {
                if (mode === ElementCreatorMode.SETTING_CREATE || mode === ElementCreatorMode.SETTING_EDIT) {
                    this.setEditModeActive(false);
                    this.disposeRenderedComponent();
                    this.disposeRootBorder();
                    return this.renderSettingMode();
                }
                if (this._USES_DEFAULT_COMPONENT && componentReference == null) {
                    this.loadDefaultComponent();
                }
                const renderedComponent = this.createRenderedComponent(componentReference, properties);
                if (mode === ElementCreatorMode.EDIT) return this.renderEditMode(renderedComponent);
                this.setEditModeActive(false);
                this.disposeRootBorder();
                return this.renderWithMargin(renderedComponent, "part-element-creator-render-content");
            },
            [prop_mode, prop_component, prop_componentProperties],
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: {...attrsDefault},
            styles: {width: "100%"},
            children: [renderedMode as any],
        });
    }

    private renderEditMode(renderedComponent: CoreReactive.App | HTMLElement | null): CoreReactive.App {
        const generation = ++this._EDIT_RENDER_GENERATION;
        const workflowComposition = CoreComponents.Tools.Workflow.Capture_ComponentWorkflowComposition();
        this._EDIT_CONTENT.set(null);
        void this.loadEditRuntime()
            .then((runtime) => {
                if (this._DISPOSED || generation !== this._EDIT_RENDER_GENERATION) return;
                if (this._COMPONENT_PROPS_BIND.prop_mode.get() !== ElementCreatorMode.EDIT) return;
                const renderEditRuntime = () => {
                    this._EDIT_RUNTIME = runtime;
                    this._EDIT_CONTENT.set(runtime.renderEditMode(this, renderedComponent));
                    runtime.updateOptionsVisibility(this);
                };
                if (workflowComposition) {
                    CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(workflowComposition, renderEditRuntime);
                } else {
                    renderEditRuntime();
                }
            })
            .catch((error) => {
                this._EDIT_RUNTIME_PROMISE = null;
                if (!this._DISPOSED && generation === this._EDIT_RENDER_GENERATION) {
                    console.error("ComponentElementCreator could not load edit controls", error);
                }
            });

        return CoreReactive.App.section({
            attrs: {"data-part-name": "part-element-creator-host"},
            styles: {width: "100%"},
            on: {
                mouseenter: () => {
                    this.clearOptionsHideTimeout();
                    this._ROOT_HOVER.set(true);
                    this.updateOptionsVisibility();
                },
                mouseleave: (event: MouseEvent) => {
                    if (this.containsOptionsMenuTarget(event.relatedTarget)) {
                        this.clearOptionsHideTimeout();
                        return;
                    }
                    if (this._EDIT_RUNTIME) this.scheduleOptionsHide();
                    else this._ROOT_HOVER.set(false);
                },
                focusin: () => {
                    this._ROOT_FOCUS.set(true);
                    this.updateOptionsVisibility();
                },
                focusout: (event: FocusEvent) => {
                    const host = event.currentTarget as HTMLElement;
                    if (event.relatedTarget instanceof Node && (
                        host.contains(event.relatedTarget) || this.containsOptionsMenuTarget(event.relatedTarget)
                    )) return;
                    this._ROOT_FOCUS.set(false);
                    this.updateOptionsVisibility();
                },
            },
            children: [this._EDIT_CONTENT as any],
        });
    }

    private loadEditRuntime(): Promise<typeof import("./EditRuntime")> {
        if (!this._EDIT_RUNTIME_PROMISE) {
            this._EDIT_RUNTIME_PROMISE = import("./EditRuntime")
                .then((runtime) => {
                    this._EDIT_RUNTIME = runtime;
                    return runtime;
                })
                .catch((error) => {
                    this._EDIT_RUNTIME_PROMISE = null;
                    throw error;
                });
        }
        return this._EDIT_RUNTIME_PROMISE;
    }

    private loadDefaultComponent(): void {
        if (!this._USES_DEFAULT_COMPONENT || this._DISPOSED || this._DEFAULT_COMPONENT_RUNTIME || this._DEFAULT_COMPONENT_RUNTIME_PROMISE) return;
        this._DEFAULT_COMPONENT_RUNTIME_PROMISE = import("../componentInput/runtime")
            .then((runtime) => {
                this._DEFAULT_COMPONENT_RUNTIME = runtime;
                if (!this._DISPOSED && this._COMPONENT_PROPS_BIND.prop_component.get() == null) {
                    this._COMPONENT_PROPS_BIND.prop_component.set(runtime.Component);
                }
                return runtime;
            })
            .catch((error) => {
                this._DEFAULT_COMPONENT_RUNTIME_PROMISE = null;
                console.error("ComponentElementCreator could not load its default component", error);
                throw error;
            });
        void this._DEFAULT_COMPONENT_RUNTIME_PROMISE.catch(() => undefined);
    }

    private disposeRootBorder(): void {
        this._EDIT_RENDER_GENERATION++;
        this._EDIT_CONTENT.set(null);
        this._EDIT_RUNTIME?.disposeRootBorder(this);
    }

    private renderSettingMode(): CoreReactive.App {
        return CoreReactive.App.section({
            attrs: {"data-part-name": "part-element-creator-setting"},
            styles: {display: "contents"},
        });
    }

    private ensureSettingsWindow(
        mode: ElementCreatorMode.SETTING_CREATE | ElementCreatorMode.SETTING_EDIT,
        componentReference: Function | null,
        properties: Record<string, any>,
    ): ComponentWindow.Component {
        if (this._SETTINGS_WINDOW) return this._SETTINGS_WINDOW;

        this._SETTINGS_MODE = mode;
        this._SETTINGS_COMPONENT_REFERENCE = componentReference;
        this._SETTINGS_PROPERTIES_SOURCE = properties;
        const body = this.createSettingsBody(mode, componentReference, properties);
        this._SETTINGS_WINDOW = new (this.getSettingsWindowRuntime().ComponentWindow.Component)({
            prop_title: "Component settings",
            prop_body: body,
            prop_windowWidth: 560,
            prop_windowHeight: 420,
            prop_showBtnResize: false,
            prop_showAccept: this._SETTINGS_SELECTED_COMPONENT != null,
            prop_showCancel: true,
            prop_isVisible: true,
        } as any, {
            ACCEPT: (event) => this.applySettingsDraft(event),
            CLOSE: () => {
                this._SETTINGS_WINDOW_OPEN = false;
                this._SETTINGS_CLOSE_TIMER = window.setTimeout(() => this.disposeSettingsWindow(), 240);
            },
        } as any);
        this._SETTINGS_WINDOW_ELEMENT = this._SETTINGS_WINDOW.getElement() as HTMLElement;
        return this._SETTINGS_WINDOW;
    }

    private createSettingsBody(
        mode: ElementCreatorMode.SETTING_CREATE | ElementCreatorMode.SETTING_EDIT,
        componentReference: Function | null,
        properties: Record<string, any>,
        pageSetting = false,
    ): CoreReactive.App {
        this.disposeSettingsChildren();
        this._SETTINGS_DRAFT = {...(properties ?? {})};
        this._SETTINGS_SELECTED_COMPONENT = mode === ElementCreatorMode.SETTING_CREATE ? null : componentReference;
        this._SETTINGS_ACCEPT_DISABLED.set(this._SETTINGS_SELECTED_COMPONENT == null);
        this._SETTINGS_CATEGORIES = this.getUiCategoryRootOptions();
        this._SETTINGS_REGISTERED_COMPONENTS = [];
        this._SETTINGS_COMPONENT_CATALOG_LOADED = false;
        this._SETTINGS_LOADED_CATEGORY_ROOTS = new Set();
        this._SETTINGS_CATEGORY_LOADS = new Map();
        this._SETTINGS_REGISTRY_LOAD_STARTED = false;
        this._SETTINGS_REGISTRY_LOAD_PROMISE = null;
        this._SETTINGS_SELECTED_COMPONENT_KEY = this._SETTINGS_SELECTED_COMPONENT ? "__current__" : null;
        this._SETTINGS_SELECTED_CATEGORY = "__all__";
        const hasComponentTab = mode !== ElementCreatorMode.SETTING_EDIT ||
            this._COMPONENT_PROPS_BIND.prop_hasTabComponent.get();
        this._SETTINGS_COMPONENT_TAB_BODY = hasComponentTab ? this.createSettingsComponentTab() : null;

        const hasPropsTab = mode !== ElementCreatorMode.SETTING_EDIT || this._COMPONENT_PROPS_BIND.prop_hasTabProps.get();
        const propertyBody = hasPropsTab ? this.createSettingsPropsBodyPlaceholder() : null;
        const tabs = this.createSettingsTabs(propertyBody);
        this._SETTINGS_TABS = new (this.getSettingsComponents().ComponentTabs.Component)({
            prop_tabSelected: tabs[0]?.id ?? null,
            prop_tabs: tabs,
            prop_bodyStyles: pageSetting
                ? {padding: 0, maxHeight: "none", overflow: "visible"}
                : {padding: 0, maxHeight: "65vh", overflow: "auto"},
            prop_bodyClass: ["w-100"],
            prop_structureStyles: {width: "100%"},
        } as any, {
            CLICK_TAB: (_event, _dataArgs, componentArgs) => {
                const selectedTab = componentArgs?.TAB_SELECTED ?? this._SETTINGS_TABS?.get("prop_tabSelected");
                if (selectedTab === "props") this.ensureSettingsPropsBodyLoaded();
            },
        } as any);
        this._SETTINGS_CHILDREN.push(this._SETTINGS_TABS as any);
        if (tabs[0]?.id === "props") this.ensureSettingsPropsBodyLoaded();
        if (hasComponentTab) {
            this.watchSettingsComponentAllowList();
            if (this.getConfiguredComponentAllowList() !== null) this.loadRegisteredComponents();
        }
        return this._SETTINGS_TABS.getReactiveElement() as CoreReactive.App;
    }

    private createSettingsPageContent(tabs: CoreReactive.App): CoreReactive.App {
        const acceptTitle = CoreLanguage.App.translate(Keys.category.components.basic.elementCreator.editor.addComponent).get();
        const cancelTitle = CoreLanguage.App.translate(Keys.category.components.basic.elementCreator.editor.cancel).get();
        const settingsComponents = this.getSettingsComponents();
        const cancelButton = new settingsComponents.ComponentButton.Component({
            prop_btnTitle: cancelTitle,
            prop_btnVariant: settingsComponents.ButtonVariants.SECONDARY,
            prop_btnSemantic: settingsComponents.ButtonSemantic.CANCEL,
            prop_btnWidth: "100%",
        } as any, {
            CLICK: (event: Event) => {
                this.closeSettingsPageSetting();
                this.executeMethod("SETTINGS_CLOSE", event, {});
            },
        } as any);
        const acceptButton = new settingsComponents.ComponentButton.Component({
            prop_btnTitle: acceptTitle,
            prop_btnVariant: settingsComponents.ButtonVariants.PRIMARY,
            prop_btnSemantic: settingsComponents.ButtonSemantic.SUBMIT,
            prop_btnWidth: "100%",
            prop_btnDisabled: this._SETTINGS_ACCEPT_DISABLED,
        } as any, {
            CLICK: (event: Event) => this.applySettingsDraft(event),
        } as any);
        this._SETTINGS_CHILDREN.push(cancelButton as any, acceptButton as any);

        return CoreReactive.App.section({
            styles: {
                display: "flex",
                flexDirection: "column",
                width: "100%",
                height: "100%",
                minHeight: "0",
                boxSizing: "border-box",
            },
            children: [
                CoreReactive.App.div({
                    styles: {flex: "1 1 auto", minHeight: "0", overflowY: "auto"},
                    children: [tabs],
                }),
                CoreReactive.App.div({
                    className: ["border-top", "p-3"],
                    styles: {
                        display: "grid",
                        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                        gap: "var(--marginMedium)",
                        flex: "0 0 auto",
                    },
                    children: [cancelButton.getReactiveElement(), acceptButton.getReactiveElement()],
                }),
            ],
        });
    }

    private createSettingsTabs(propertyBody: CoreReactive.App | null): Array<{id: string; title: string; body: CoreReactive.App}> {
        const isSettingEdit = this._SETTINGS_MODE === ElementCreatorMode.SETTING_EDIT;
        const hasComponentTab = !isSettingEdit || this._COMPONENT_PROPS_BIND.prop_hasTabComponent.get();
        const hasPropsTab = !!propertyBody && (!isSettingEdit || this._COMPONENT_PROPS_BIND.prop_hasTabProps.get());
        const tabs: Array<{id: string; title: string; body: CoreReactive.App}> = [];
        if (hasComponentTab && this._SETTINGS_COMPONENT_TAB_BODY) {
            tabs.push({id: "component", title: "Component", body: this._SETTINGS_COMPONENT_TAB_BODY});
        }
        if (hasPropsTab) tabs.push({id: "props", title: "Props", body: propertyBody!});
        return tabs;
    }

    private createSettingsComponentTab(): CoreReactive.App {
        const selectedCategory = this._SETTINGS_SELECTED_CATEGORY;
        const filteredEntries = this.getFilteredComponentEntries(selectedCategory);

        this._SETTINGS_CATEGORY_SELECT = new (this.getSettingsComponents().ComponentInputSelectOption.Component)({
            prop_name: "element-creator-component-category",
            prop_labelShow: true,
            prop_labelTitle: "Component category",
            prop_itemSelected: selectedCategory,
            prop_options: this.getSettingsCategoryOptions(),
            prop_structureStyles: {width: "100%"},
        } as any, {
            SELECT_CHANGE: (_event, _dataArgs, componentArgs) => this.handleSettingsCategoryChange(componentArgs?.VALUE),
        } as any);
        this._SETTINGS_COMPONENT_CHILDREN.push(this._SETTINGS_CATEGORY_SELECT as any);

        this._SETTINGS_COMPONENT_SELECT = new (this.getSettingsComponents().ComponentInputSelectOption.Component)({
            prop_name: "element-creator-component",
            prop_labelShow: true,
            prop_labelTitle: "Component",
            prop_itemSelected: this._SETTINGS_SELECTED_COMPONENT_KEY,
            prop_options: filteredEntries.map((entry) => ({id: entry.key, name: entry.name})),
            prop_placeholder: "Choose a component",
            prop_structureStyles: {width: "100%"},
        } as any, {
            SELECT_CHANGE: (_event, _dataArgs, componentArgs) => this.handleSettingsComponentChange(componentArgs?.VALUE),
        } as any);
        this._SETTINGS_COMPONENT_CHILDREN.push(this._SETTINGS_COMPONENT_SELECT as any);
        this.deferSettingsRegistryLoadUntilInteraction(this._SETTINGS_COMPONENT_SELECT);

        return CoreReactive.App.section({
            className: ["d-flex", "flex-column", "gap-3", "p-3"],
            styles: {width: "100%", boxSizing: "border-box"},
            children: [
                this._SETTINGS_CATEGORY_SELECT.getReactiveElement() as CoreReactive.App,
                this._SETTINGS_COMPONENT_SELECT.getReactiveElement() as CoreReactive.App,
            ],
        });
    }

    /** Embed the same property controls used by the component settings dialog. */
    async call_createPropertiesEditor(
        componentReference: Function,
        properties: Record<string, any>,
        onChange: (properties: Record<string, any>) => void,
        excludedProps: string[] = [],
    ): Promise<CoreReactive.App | null> {
        this.disposeSettingsPropChildren();
        const generation = this._SETTINGS_PROP_GENERATION;
        this._SETTINGS_DRAFT = {...properties};
        this._EMBEDDED_PROPERTIES_CHANGE = onChange;
        await Promise.all([this.loadSettingsComponents(), this.loadSettingsPropertyComponents()]);
        if (this._DISPOSED || generation !== this._SETTINGS_PROP_GENERATION) return null;
        return this.createSettingsPropsBody(componentReference, properties, excludedProps);
    }

    private _EMBEDDED_PROPERTIES_CHANGE: ((properties: Record<string, any>) => void) | null = null;

    private createSettingsPropsBody(componentReference: Function, properties: Record<string, any>, excludedProps: string[] = []): CoreReactive.App {
        let componentInstance: any = null;
        let propDefinitions: any[] = [];
        try {
            const reference = componentReference as any;
            const isClass = typeof reference?.prototype?.getElement === "function";
            componentInstance = isClass
                ? new reference(properties ?? {}, {} as any)
                : reference(properties ?? {}, {} as any);
            propDefinitions = Object.values(componentInstance?._COMPONENT_PATTERN ?? {});
        } catch (error) {
            console.error("ComponentElementCreator could not read component properties", error);
        } finally {
            if (componentInstance?.dispose) componentInstance.dispose();
            else componentInstance?.getScope?.()?.dispose?.();
        }

        const groups: Array<{descriptor: any; props: any[]}> = [];
        const groupMap = new Map<any, {descriptor: any; props: any[]}>();
        for (const propDefinition of propDefinitions) {
            const groupDescriptor = propDefinition?.OptionGroup;
            if (!propDefinition?.prop || !groupDescriptor) continue;
            let group = groupMap.get(groupDescriptor);
            if (!group) {
                group = {descriptor: groupDescriptor, props: []};
                groupMap.set(groupDescriptor, group);
                groups.push(group);
            }
            group.props.push(propDefinition);
        }

        const groupElements: any[] = [];
        for (const group of groups) {
            const visibleProps = group.props.filter((prop) => prop.OptionShow === true && !excludedProps.includes(prop.prop));
            const editors = visibleProps.map((prop) => this.createSettingsEditor(prop, properties));
            if (editors.length === 0) continue;

            const collapseBody = CoreReactive.App.section({
                styles: {
                    display: "grid",
                    gridTemplateColumns: "minmax(0, 1fr)",
                    gap: "var(--marginMedium)",
                    width: "100%",
                },
                children: editors,
            });
            const collapse = new (this.getSettingsPropertyComponents().ComponentCollapse.Component)({
                prop_collapseTitle: this.resolveSettingsText(group.descriptor?.name, "Properties"),
                prop_collapseBody: collapseBody,
                prop_collapseBodyIsOpen: true,
                prop_collapseBorderClass: ["w-100"],
            } as any);
            this._SETTINGS_PROP_CHILDREN.push(collapse as any);
            groupElements.push(collapse.getReactiveElement());
        }

        return CoreReactive.App.section({
            className: ["d-flex", "flex-column", "gap-3", "p-3"],
            styles: {width: "100%", boxSizing: "border-box"},
            children: groupElements.length > 0 ? groupElements : ["No configurable component properties."],
        });
    }

    private createSettingsPropsBodyPlaceholder(): CoreReactive.App {
        if (!this._SETTINGS_PROPS_BODY) {
            this._SETTINGS_PROPS_BODY = new CoreObservable.App<CoreReactive.App | null>(null);
            this._SETTINGS_PROPS_BODY_CONTAINER = CoreReactive.App.section({
                attrs: {"data-settings-props-deferred": "true"},
                children: [this._SETTINGS_PROPS_BODY],
            });
        }
        this._SETTINGS_PROPS_BODY_TARGET = this._SETTINGS_SELECTED_COMPONENT;
        this._SETTINGS_PROPS_BODY.set(this._SETTINGS_SELECTED_COMPONENT
            ? this.createSettingsPropsLoadingContent()
            : this.createSettingsPropsNoSelectionContent());
        return this._SETTINGS_PROPS_BODY_CONTAINER!;
    }

    private createSettingsPropsNoSelectionContent(): CoreReactive.App {
        return CoreReactive.App.section({
            attrs: {"data-settings-props-empty": "true"},
            className: ["p-3"],
            children: ["Select a component to edit its properties."],
        });
    }

    private createSettingsPropsLoadingContent(): CoreReactive.App {
        return CoreReactive.App.section({
            attrs: {"data-settings-props-loading": "true"},
            className: ["p-3"],
            children: ["Loading property controls..."],
        });
    }

    private ensureSettingsPropsBodyLoaded(): void {
        const componentReference = this._SETTINGS_SELECTED_COMPONENT;
        const content = this._SETTINGS_PROPS_BODY;
        if (!componentReference || !content) return;
        if (
            this._SETTINGS_PROPS_BODY_COMPONENT === componentReference ||
            this._SETTINGS_PROPS_BODY_PENDING === componentReference
        ) return;

        const generation = this._SETTINGS_PROP_GENERATION;
        const properties = this._SETTINGS_DRAFT;
        this._SETTINGS_PROPS_BODY_PENDING = componentReference;
        content.set(this.createSettingsPropsLoadingContent());
        void this.loadSettingsPropertyComponents()
            .then(() => {
                if (
                    this._DISPOSED ||
                    generation !== this._SETTINGS_PROP_GENERATION ||
                    this._SETTINGS_SELECTED_COMPONENT !== componentReference ||
                    this._SETTINGS_PROPS_BODY !== content
                ) return;
                this._SETTINGS_PROPS_BODY_PENDING = null;
                this._SETTINGS_PROPS_BODY_COMPONENT = componentReference;
                content.set(this.createSettingsPropsBody(componentReference, properties));
            })
            .catch((error) => {
                if (
                    !this._DISPOSED &&
                    generation === this._SETTINGS_PROP_GENERATION &&
                    this._SETTINGS_SELECTED_COMPONENT === componentReference &&
                    this._SETTINGS_PROPS_BODY === content
                ) {
                    this._SETTINGS_PROPS_BODY_PENDING = null;
                    console.error("ComponentElementCreator could not load property controls", error);
                }
            });
    }

    private loadRegisteredComponents(preserveSelectedCategory = false): void {
        const allowedComponents = this.getConfiguredComponentAllowList();
        if (allowedComponents !== null) {
            this._SETTINGS_REGISTRY_GENERATION++;
            this._SETTINGS_REGISTRY_LOAD_STARTED = false;
            this._SETTINGS_REGISTRY_LOAD_PROMISE = null;
            this._SETTINGS_REGISTRY_PRESERVE_CATEGORY = false;
            this._SETTINGS_COMPONENT_CATALOG_LOADED = false;
            this._SETTINGS_LOADED_CATEGORY_ROOTS = new Set();
            this._SETTINGS_CATEGORY_LOADS = new Map();
            this.readAllowedComponents(allowedComponents);
            const matchingEntry = this._SETTINGS_SELECTED_COMPONENT
                ? this.findRegisteredComponent(this._SETTINGS_SELECTED_COMPONENT)
                : null;
            this._SETTINGS_SELECTED_COMPONENT_KEY = this._SETTINGS_SELECTED_COMPONENT
                ? matchingEntry?.key ?? "__current__"
                : null;
            this.refreshSettingsComponentOptions();
            return;
        }

        if (this._SETTINGS_COMPONENT_CATALOG_LOADED) return;
        this._SETTINGS_REGISTRY_PRESERVE_CATEGORY ||= preserveSelectedCategory;
        if (this._SETTINGS_REGISTRY_LOAD_STARTED) return;
        const generation = ++this._SETTINGS_REGISTRY_GENERATION;
        this._SETTINGS_REGISTRY_LOAD_STARTED = true;
        this._SETTINGS_COMPONENT_SELECT?.set("prop_placeholder", "Loading components…");

        let pending: Promise<void>;
        pending = this.loadSettingsComponentCatalog().then((catalogEntries) => {
            if (this._DISPOSED || generation !== this._SETTINGS_REGISTRY_GENERATION || !this._SETTINGS_MODE) return;

            const loadedCategoryEntries = this._SETTINGS_REGISTERED_COMPONENTS.filter(({categoryKey}) => categoryKey !== "__all__");
            this._SETTINGS_REGISTERED_COMPONENTS = [...catalogEntries, ...loadedCategoryEntries];
            const categoriesByKey = new Map(this.getUiCategoryRootOptions().map((category) => [category.key, category]));
            for (const category of this._SETTINGS_CATEGORIES) categoriesByKey.set(category.key, category);
            this._SETTINGS_CATEGORIES = [...categoriesByKey.values()];
            this._SETTINGS_COMPONENT_CATALOG_LOADED = true;
            const matchingEntry = this._SETTINGS_SELECTED_COMPONENT
                ? this.findRegisteredComponent(this._SETTINGS_SELECTED_COMPONENT)
                : null;
            if (!this._SETTINGS_REGISTRY_PRESERVE_CATEGORY) {
                this._SETTINGS_SELECTED_CATEGORY = matchingEntry?.categoryKey ?? "__all__";
            }
            this._SETTINGS_SELECTED_COMPONENT_KEY = this._SETTINGS_SELECTED_COMPONENT
                ? matchingEntry?.key ?? "__current__"
                : null;
            this._SETTINGS_REGISTRY_PRESERVE_CATEGORY = false;
            this.refreshSettingsComponentOptions();
            this._SETTINGS_COMPONENT_SELECT?.set("prop_placeholder", "Choose a component");
            this._SETTINGS_REGISTRY_LOAD_STARTED = false;
        }).catch((error) => {
            if (generation === this._SETTINGS_REGISTRY_GENERATION) {
                this._SETTINGS_REGISTRY_LOAD_STARTED = false;
                this._SETTINGS_COMPONENT_SELECT?.set("prop_placeholder", "Choose a component");
                console.error("ComponentElementCreator could not load the component registry", error);
            }
        }).finally(() => {
            if (this._SETTINGS_REGISTRY_LOAD_PROMISE === pending) this._SETTINGS_REGISTRY_LOAD_PROMISE = null;
        });
        this._SETTINGS_REGISTRY_LOAD_PROMISE = pending;
    }

    private watchSettingsComponentAllowList(): void {
        this._SETTINGS_ALLOW_LIST_UNSUBSCRIBE?.();
        this._SETTINGS_ALLOW_LIST_UNSUBSCRIBE = null;
        const allowList = this._COMPONENT_PROPS_BIND.prop_components as any;
        if (typeof allowList?.subscribe !== "function") return;
        this._SETTINGS_ALLOW_LIST_UNSUBSCRIBE = allowList.subscribe(() => {
            if (this._DISPOSED || !this._SETTINGS_MODE) return;
            if (this.getConfiguredComponentAllowList() !== null) this.loadRegisteredComponents();
            else this.resetSettingsRegistryUntilInteraction();
        });
    }

    private deferSettingsRegistryLoadUntilInteraction(component: {getElement: () => HTMLElement} | null): void {
        if (!component) return;
        const element = component.getElement();
        const load = () => {
            if (this._SETTINGS_SELECTED_CATEGORY === "__all__") {
                this.loadRegisteredComponents();
                return;
            }
            const categoryKey = this._SETTINGS_SELECTED_CATEGORY;
            void this.loadRegisteredCategory(categoryKey).then(() => this.refreshSettingsComponentOptions()).catch((error) => {
                console.error("ComponentElementCreator could not load the selected category", error);
            });
        };
        element.addEventListener("focusin", load);
        element.addEventListener("pointerdown", load);
        this._SETTINGS_COMPONENT_CHILDREN.push({
            dispose: () => {
                element.removeEventListener("focusin", load);
                element.removeEventListener("pointerdown", load);
            },
        });
    }

    private resetSettingsRegistryUntilInteraction(): void {
        this._SETTINGS_REGISTRY_GENERATION++;
        this._SETTINGS_COMPONENT_LOAD_GENERATION++;
        this._SETTINGS_REGISTRY_LOAD_STARTED = false;
        this._SETTINGS_REGISTRY_LOAD_PROMISE = null;
        this._SETTINGS_REGISTRY_PRESERVE_CATEGORY = false;
        this._SETTINGS_COMPONENT_CATALOG_LOADED = false;
        this._SETTINGS_LOADED_CATEGORY_ROOTS = new Set();
        this._SETTINGS_CATEGORY_LOADS = new Map();
        this._SETTINGS_CATEGORIES = this.getUiCategoryRootOptions();
        this._SETTINGS_REGISTERED_COMPONENTS = [];
        this._SETTINGS_SELECTED_CATEGORY = "__all__";
        this._SETTINGS_SELECTED_COMPONENT_KEY = this._SETTINGS_SELECTED_COMPONENT ? "__current__" : null;
        this._SETTINGS_COMPONENT_SELECT?.set("prop_placeholder", "Choose a component");
        this.refreshSettingsComponentOptions();
    }

    private loadSettingsComponentCatalog(): Promise<SettingsRegisteredComponent[]> {
        return import("./ComponentRegistryMetadata").then(({COMPONENT_REGISTRY_CATALOG}) =>
            COMPONENT_REGISTRY_CATALOG.map((entry: ComponentRegistryCatalogEntry) => ({...entry})),
        );
    }

    private loadSettingsCategoryMetadata(rootKey: string): Promise<readonly ComponentRegistryCategoryEntry[] | null> {
        return import("./ComponentRegistryCategories").then(({loadComponentRegistryCategories}) =>
            loadComponentRegistryCategories(rootKey),
        );
    }

    private loadUiCategoryRoot(categoryKey: string): Promise<UiCategoryDefinitionModule> {
        const load = UI_CATEGORY_LOADERS[categoryKey];
        if (!load) return Promise.reject(new Error(`Unknown UI component category: ${categoryKey}`));
        return load();
    }

    private async loadUiCategory(categoryKey: string, requestedCategoryKey = categoryKey): Promise<UiCategoryDefinitionModule> {
        const load = UI_CATEGORY_LOADERS[categoryKey];
        if (!load) return Promise.reject(new Error(`Unknown UI component category: ${categoryKey}`));
        const module = await load();
        if (module.loadDefinition) {
            return {
                ...module,
                Definition: await module.loadDefinition(requestedCategoryKey),
            };
        }
        return module;
    }

    private getUiCategoryRootOptions(): Array<{key: string; name: string}> {
        return UI_CATEGORY_ROOTS.map(({key, name}) => ({
            key,
            name: this.resolveSettingsLabel(name, key),
        }));
    }

    private loadRegisteredCategory(categoryKey: string): Promise<void> {
        if (this.getConfiguredComponentAllowList() !== null) return Promise.resolve();
        if (this._SETTINGS_REGISTRY_LOAD_STARTED) {
            return (this._SETTINGS_REGISTRY_LOAD_PROMISE ?? Promise.resolve())
                .then(() => this.loadRegisteredCategory(categoryKey));
        }
        const rootKey = categoryKey.split("/", 1)[0];
        if (this._SETTINGS_LOADED_CATEGORY_ROOTS.has(categoryKey)) return Promise.resolve();
        const inFlight = this._SETTINGS_CATEGORY_LOADS.get(categoryKey);
        if (inFlight) return inFlight;

        const generation = this._SETTINGS_REGISTRY_GENERATION;
        const pending = this.loadSettingsCategoryMetadata(rootKey).then(async (categoryMetadata) => {
            if (this._DISPOSED || generation !== this._SETTINGS_REGISTRY_GENERATION || !this._SETTINGS_MODE) return;

            if (categoryMetadata) {
                const catalogEntries = await this.loadSettingsComponentCatalog();
                if (this._DISPOSED || generation !== this._SETTINGS_REGISTRY_GENERATION || !this._SETTINGS_MODE) return;
                this.appendSettingsCategoryMetadata(rootKey, categoryMetadata);
                this.appendSettingsCategoryCatalogEntries(rootKey, catalogEntries, true);
                return;
            }

            const module = await this.loadUiCategoryRoot(rootKey);
            if (this._DISPOSED || generation !== this._SETTINGS_REGISTRY_GENERATION || !this._SETTINGS_MODE) return;

            const rootDefinition = module.Definition;
            if (categoryKey === rootKey && module.loadDefinition && Array.isArray(rootDefinition?.components) && rootDefinition.components.length === 0) {
                this.readRegisteredCategory(rootDefinition);
                const catalogEntries = await this.loadSettingsComponentCatalog();
                if (this._DISPOSED || generation !== this._SETTINGS_REGISTRY_GENERATION || !this._SETTINGS_MODE) return;
                this.appendSettingsCategoryCatalogEntries(categoryKey, catalogEntries);
                return;
            }

            if (module.loadDefinition) {
                const catalogEntries = await this.loadSettingsComponentCatalog();
                if (this._DISPOSED || generation !== this._SETTINGS_REGISTRY_GENERATION || !this._SETTINGS_MODE) return;
                const categoryEntries = catalogEntries.filter((entry) => entry.categoryPath === categoryKey);
                const hasChildCategories = catalogEntries.some((entry) => entry.categoryPath?.startsWith(`${categoryKey}/`));
                const categoryIsKnown = this._SETTINGS_CATEGORIES.some((category) => category.key === categoryKey);
                if (categoryEntries.length > 0 && !hasChildCategories && categoryIsKnown) {
                    this.appendSettingsCategoryCatalogEntries(categoryKey, catalogEntries);
                    return;
                }
            }

            const {Definition} = await this.loadUiCategory(rootKey, categoryKey);
            if (this._DISPOSED || generation !== this._SETTINGS_REGISTRY_GENERATION || !this._SETTINGS_MODE) return;
            this.readRegisteredCategory(Definition);
        }).then(() => {
            if (this._DISPOSED || generation !== this._SETTINGS_REGISTRY_GENERATION || !this._SETTINGS_MODE) return;
            this._SETTINGS_LOADED_CATEGORY_ROOTS.add(categoryKey);
        }).catch((error) => {
            if (generation === this._SETTINGS_REGISTRY_GENERATION) this._SETTINGS_CATEGORY_LOADS.delete(categoryKey);
            throw error;
        });
        this._SETTINGS_CATEGORY_LOADS.set(categoryKey, pending);
        return pending;
    }

    private appendSettingsCategoryMetadata(rootKey: string, categoryMetadata: readonly ComponentRegistryCategoryEntry[]): void {
        const seen = new Set(this._SETTINGS_CATEGORIES.map((category) => category.key));
        for (const category of categoryMetadata) {
            if (category.key !== rootKey && !category.key.startsWith(`${rootKey}/`)) continue;
            this._SETTINGS_LOADED_CATEGORY_ROOTS.add(category.key);
            if (category.key === rootKey || seen.has(category.key)) continue;
            const fallback = category.key.split("/").at(-1) ?? category.key;
            this._SETTINGS_CATEGORIES.push({key: category.key, name: this.resolveSettingsLabel(category.name, fallback)});
            seen.add(category.key);
        }
        this._SETTINGS_LOADED_CATEGORY_ROOTS.add(rootKey);
    }

    private appendSettingsCategoryCatalogEntries(
        categoryKey: string,
        catalogEntries: readonly ComponentRegistryCatalogEntry[],
        includeDescendants = false,
    ): void {
        const seen = new Set(this._SETTINGS_REGISTERED_COMPONENTS.map((entry) => entry.key));
        for (const entry of catalogEntries) {
            const entryCategoryKey = entry.categoryPath;
            if (entryCategoryKey !== categoryKey && !(includeDescendants && entryCategoryKey.startsWith(`${categoryKey}/`))) continue;
            const key = `${entryCategoryKey}::${entry.componentId}`;
            if (seen.has(key)) continue;
            seen.add(key);
            this._SETTINGS_REGISTERED_COMPONENTS.push({...entry, key, categoryKey: entryCategoryKey});
        }
    }

    private readAllowedComponents(components: Function[]): void {
        this._SETTINGS_CATEGORIES = [];
        this._SETTINGS_REGISTERED_COMPONENTS = [];
        this._SETTINGS_COMPONENT_CATALOG_LOADED = false;
        this._SETTINGS_LOADED_CATEGORY_ROOTS = new Set();
        this._SETTINGS_CATEGORY_LOADS = new Map();
        this._SETTINGS_SELECTED_CATEGORY = "__all__";
        const seenComponentIds = new Set<string>();
        for (const component of components) {
            const componentId = this.getComponentReferenceId(component);
            if (!componentId || seenComponentIds.has(componentId)) continue;
            seenComponentIds.add(componentId);
            const definition = (component as any)?.info ?? (component as any)?._COMPONENT_DEFINITION;
            this._SETTINGS_REGISTERED_COMPONENTS.push({
                key: `__allowed__::${componentId}`,
                categoryKey: "__all__",
                name: this.resolveSettingsLabel(definition?.name, componentId),
                component,
                componentId,
            });
        }
    }

    private readRegisteredComponents(uiCategories: Record<string, any> | UiCategoryDefinitionModule[]): void {
        this._SETTINGS_CATEGORIES = this.getUiCategoryRootOptions();
        this._SETTINGS_REGISTERED_COMPONENTS = [];
        const categoryModules = Array.isArray(uiCategories) ? uiCategories : Object.values(uiCategories);
        for (const categoryModule of categoryModules) {
            this.readRegisteredCategory((categoryModule as any)?.Definition);
        }
    }

    private readRegisteredCategory(definition: any): void {
        const seenComponentKeys = new Set<string>();
        for (const entry of this._SETTINGS_REGISTERED_COMPONENTS) seenComponentKeys.add(entry.key);
        const seenCategoryKeys = new Set(this._SETTINGS_CATEGORIES.map(({key}) => key));
        const visit = (definition: any, parentPath: string[] = []): void => {
            if (!definition || typeof definition !== "object" || !definition.id) return;
            const categoryKey = [...parentPath, String(definition.id)].join("/");
            const categoryName = this.resolveSettingsLabel(definition.name, String(definition.id));
            if (!seenCategoryKeys.has(categoryKey)) {
                seenCategoryKeys.add(categoryKey);
                this._SETTINGS_CATEGORIES.push({key: categoryKey, name: categoryName});
            }

            for (const component of definition.components ?? []) {
                const info = (component as any)?.info;
                if (typeof component !== "function" || !info?.id) continue;
                const key = `${categoryKey}::${String(info.id)}`;
                if (seenComponentKeys.has(key)) continue;
                seenComponentKeys.add(key);
                this._SETTINGS_REGISTERED_COMPONENTS.push({
                    key,
                    categoryKey,
                    name: this.resolveSettingsLabel(info.name, String(info.id)),
                    component,
                    componentId: String(info.id),
                    ...(typeof (component as any).loadComponent === "function"
                        ? {loadComponent: (component as any).loadComponent as () => Promise<Function>}
                        : {}),
                });
            }
            for (const child of definition.children ?? []) visit(child, [...parentPath, String(definition.id)]);
        };

        visit(definition);
    }

    private refreshSettingsComponentOptions(): void {
        const filteredEntries = this.getFilteredComponentEntries(this._SETTINGS_SELECTED_CATEGORY);
        this._SETTINGS_CATEGORY_SELECT?.set("prop_options", this.getSettingsCategoryOptions());
        this._SETTINGS_CATEGORY_SELECT?.set("prop_itemSelected", this._SETTINGS_SELECTED_CATEGORY);
        this._SETTINGS_COMPONENT_SELECT?.set("prop_options", filteredEntries.map((entry) => ({id: entry.key, name: entry.name})));
        this._SETTINGS_COMPONENT_SELECT?.set("prop_itemSelected", this._SETTINGS_SELECTED_COMPONENT_KEY);
    }

    private getSettingsCategoryOptions(): Array<{id: string; name: string}> {
        return [
            {id: "__all__", name: "All"},
            ...this._SETTINGS_CATEGORIES.map((category) => ({id: category.key, name: category.name})),
        ];
    }

    private findRegisteredComponent(componentReference: Function | null): any | null {
        if (!componentReference) return null;
        const direct = this._SETTINGS_REGISTERED_COMPONENTS.find((entry) => entry.component === componentReference);
        if (direct) return direct;
        const componentId = this.readComponentId(componentReference);
        return componentId
            ? this._SETTINGS_REGISTERED_COMPONENTS.find((entry) => entry.componentId === componentId) ?? null
            : null;
    }

    private readComponentId(componentReference: Function): string | null {
        const directId = (componentReference as any)?.info?.id;
        if (directId) return String(directId);
        let instance: any = null;
        try {
            const reference = componentReference as any;
            instance = typeof reference?.prototype?.getElement === "function"
                ? new reference({}, {} as any)
                : reference({}, {} as any);
            return instance?._COMPONENT_DEFINITION?.id ?? null;
        } catch {
            return null;
        } finally {
            if (instance?.dispose) instance.dispose();
            else instance?.getScope?.()?.dispose?.();
        }
    }

    private getFilteredComponentEntries(categoryKey: string): any[] {
        const allowedComponents = this.getConfiguredComponentAllowList();
        const allowedReferences = allowedComponents === null ? null : new Set(allowedComponents);
        const allowedIds = allowedComponents === null
            ? null
            : new Set(allowedComponents
                .map((component) => this.getComponentReferenceId(component))
                .filter((id): id is string => id !== null));
        const entries = allowedReferences === null
            ? [...this._SETTINGS_REGISTERED_COMPONENTS]
            : this._SETTINGS_REGISTERED_COMPONENTS.filter((entry) =>
                allowedReferences.has(entry.component) || allowedIds!.has(entry.componentId),
            );

        // Keep the currently rendered component available while editing even if
        // it is no longer in the allow-list. It remains editable, while changing
        // to another component is still checked against the allow-list.
        const selectedComponent = this._SETTINGS_SELECTED_COMPONENT;
        if (this._SETTINGS_MODE === ElementCreatorMode.SETTING_EDIT && selectedComponent &&
            !entries.some((entry) => this.isEntryForComponent(entry, selectedComponent))) {
            const currentEntry = this.findRegisteredComponent(selectedComponent) ?? this.getCurrentUnlistedEntry();
            if (currentEntry) entries.push(currentEntry);
        }

        if (categoryKey === "__all__") {
            return this._SETTINGS_COMPONENT_CATALOG_LOADED && allowedComponents === null
                ? entries.filter((entry) => entry.categoryKey === "__all__")
                : entries;
        }
        return entries.filter((entry) => entry.categoryKey === categoryKey);
    }

    private getConfiguredComponentAllowList(): Function[] | null {
        let configuredComponents: any = this._COMPONENT_PROPS_BIND.prop_components?.get?.();
        const seenObservables = new Set<any>();
        while (CoreObservable.App.isObservable(configuredComponents) && !seenObservables.has(configuredComponents)) {
            seenObservables.add(configuredComponents);
            configuredComponents = configuredComponents.get();
        }
        if (configuredComponents == null) return null;
        if (!Array.isArray(configuredComponents)) return [];
        return configuredComponents.filter((component): component is Function => typeof component === "function");
    }

    private isEntryForComponent(entry: any, componentReference: Function): boolean {
        if (entry?.component === componentReference) return true;
        const componentId = this.getComponentReferenceId(componentReference);
        return componentId !== null && entry?.componentId === componentId;
    }

    private isComponentAllowedForSettings(componentReference: Function | null): boolean {
        if (!componentReference) return false;
        const allowedComponents = this.getConfiguredComponentAllowList();
        if (allowedComponents === null) return true;
        const componentId = this.getComponentReferenceId(componentReference);
        const isListed = allowedComponents.some((component) =>
            component === componentReference ||
            (componentId !== null && this.getComponentReferenceId(component) === componentId),
        );
        if (isListed) return true;
        return this._SETTINGS_MODE === ElementCreatorMode.SETTING_EDIT &&
            componentReference === this._SETTINGS_COMPONENT_REFERENCE;
    }

    private getComponentReferenceId(componentReference: Function): string | null {
        const directId = (componentReference as any)?.info?.id ?? (componentReference as any)?._COMPONENT_DEFINITION?.id;
        if (directId) return String(directId);
        return this.readComponentId(componentReference);
    }

    private getCurrentUnlistedEntry(): any | null {
        if (!this._SETTINGS_SELECTED_COMPONENT || this.findRegisteredComponent(this._SETTINGS_SELECTED_COMPONENT)) return null;
        return {
            key: "__current__",
            categoryKey: "__all__",
            name: this.resolveSettingsLabel(
                (this._SETTINGS_SELECTED_COMPONENT as any)?.info?.name ?? this.readComponentId(this._SETTINGS_SELECTED_COMPONENT),
                "Current component",
            ),
            component: this._SETTINGS_SELECTED_COMPONENT,
            componentId: this.readComponentId(this._SETTINGS_SELECTED_COMPONENT) ?? "__current__",
        };
    }

    private handleSettingsCategoryChange(value: any): void {
        this._SETTINGS_COMPONENT_LOAD_GENERATION++;
        const categoryKey = value == null ? "__all__" : String(value);
        this._SETTINGS_SELECTED_CATEGORY = categoryKey;
        if (categoryKey === "__all__" && this.getConfiguredComponentAllowList() === null && !this._SETTINGS_COMPONENT_CATALOG_LOADED) {
            this._SETTINGS_COMPONENT_SELECT?.set("prop_options", []);
            this._SETTINGS_COMPONENT_SELECT?.set("prop_placeholder", "Loading components…");
            this.loadRegisteredComponents(true);
            return;
        }
        if (categoryKey !== "__all__" && this.getConfiguredComponentAllowList() === null) {
            if (this._SETTINGS_REGISTRY_LOAD_STARTED) this._SETTINGS_REGISTRY_PRESERVE_CATEGORY = true;
            if (!this._SETTINGS_LOADED_CATEGORY_ROOTS.has(categoryKey)) {
                this._SETTINGS_COMPONENT_SELECT?.set("prop_options", []);
                this._SETTINGS_COMPONENT_SELECT?.set("prop_placeholder", "Loading components…");
                void this.loadRegisteredCategory(categoryKey).then(() => {
                    if (this._SETTINGS_SELECTED_CATEGORY !== categoryKey) return;
                    this._SETTINGS_COMPONENT_SELECT?.set("prop_placeholder", "Choose a component");
                    this.applySettingsCategorySelection(categoryKey);
                }).catch((error) => {
                    this._SETTINGS_COMPONENT_SELECT?.set("prop_placeholder", "Choose a component");
                    console.error("ComponentElementCreator could not load the selected category", error);
                });
                return;
            }
        }
        this.applySettingsCategorySelection(categoryKey);
    }

    private applySettingsCategorySelection(categoryKey: string): void {
        const options = this.getFilteredComponentEntries(categoryKey);
        const selectedEntry = options.find((entry) => this.isEntryForComponent(entry, this._SETTINGS_SELECTED_COMPONENT!));
        if (selectedEntry) {
            this._SETTINGS_SELECTED_COMPONENT_KEY = selectedEntry.key;
        } else {
            this._SETTINGS_SELECTED_COMPONENT = null;
            this._SETTINGS_SELECTED_COMPONENT_KEY = null;
            this._SETTINGS_DRAFT = {};
        }
        this._SETTINGS_CATEGORY_SELECT?.set("prop_options", this.getSettingsCategoryOptions());
        this._SETTINGS_CATEGORY_SELECT?.set("prop_itemSelected", categoryKey);
        this._SETTINGS_COMPONENT_SELECT?.set("prop_options", options.map((entry) => ({id: entry.key, name: entry.name})));
        this._SETTINGS_COMPONENT_SELECT?.set("prop_placeholder", "Choose a component");
        this._SETTINGS_COMPONENT_SELECT?.set("prop_itemSelected", this._SETTINGS_SELECTED_COMPONENT_KEY);
        this.refreshSettingsTabs();
    }

    private handleSettingsComponentChange(value: any): void {
        const key = value == null ? null : String(value);
        const entry = key == null
            ? null
            : this.getFilteredComponentEntries(this._SETTINGS_SELECTED_CATEGORY)
                .find((candidate) => candidate?.key === key) ?? null;
        const currentComponent = this._SETTINGS_SELECTED_COMPONENT;
        if (entry?.loadComponent && currentComponent && this.getComponentReferenceId(currentComponent) === entry.componentId) {
            entry.component = currentComponent;
            entry.loadComponent = undefined;
        }
        if (entry?.loadComponent) {
            const generation = ++this._SETTINGS_COMPONENT_LOAD_GENERATION;
            const previousComponent = this._SETTINGS_SELECTED_COMPONENT;
            const previousKey = previousComponent ? this._SETTINGS_SELECTED_COMPONENT_KEY : null;
            const previousDraft = {...this._SETTINGS_DRAFT};
            const loadComponent = entry.loadComponent;
            this._SETTINGS_SELECTED_COMPONENT = null;
            this._SETTINGS_SELECTED_COMPONENT_KEY = entry.key;
            this._SETTINGS_DRAFT = {};
            this._SETTINGS_COMPONENT_SELECT?.set("prop_itemSelected", entry.key);
            this._SETTINGS_COMPONENT_SELECT?.set("prop_placeholder", "Loading components…");
            this.refreshSettingsTabs();
            void loadComponent().then((component) => {
                if (
                    this._DISPOSED ||
                    generation !== this._SETTINGS_COMPONENT_LOAD_GENERATION ||
                    this._SETTINGS_SELECTED_COMPONENT_KEY !== entry.key
                ) return;
                entry.component = component;
                entry.loadComponent = undefined;
                this.applySettingsComponentEntry(entry);
                this._SETTINGS_COMPONENT_SELECT?.set("prop_placeholder", "Choose a component");
            }).catch((error) => {
                if (
                    this._DISPOSED ||
                    generation !== this._SETTINGS_COMPONENT_LOAD_GENERATION ||
                    this._SETTINGS_SELECTED_COMPONENT_KEY !== entry.key
                ) return;
                this._SETTINGS_SELECTED_COMPONENT = previousComponent;
                this._SETTINGS_SELECTED_COMPONENT_KEY = previousKey;
                this._SETTINGS_DRAFT = previousDraft;
                this._SETTINGS_COMPONENT_SELECT?.set("prop_itemSelected", previousKey);
                this._SETTINGS_COMPONENT_SELECT?.set("prop_placeholder", "Choose a component");
                this.refreshSettingsTabs();
                console.error("ComponentElementCreator could not load the selected component", error);
            });
            return;
        }

        this.applySettingsComponentEntry(entry);
    }

    private applySettingsComponentEntry(entry: SettingsRegisteredComponent | null): void {
        const nextComponent = entry?.component ?? null;
        if (nextComponent !== this._SETTINGS_SELECTED_COMPONENT) {
            this._SETTINGS_SELECTED_COMPONENT = nextComponent;
            if (nextComponent && nextComponent === this._SETTINGS_COMPONENT_REFERENCE && this._SETTINGS_MODE === ElementCreatorMode.SETTING_EDIT) {
                this._SETTINGS_DRAFT = {...(this._COMPONENT_PROPS_BIND.prop_componentProperties.get() ?? {})};
            } else {
                this._SETTINGS_DRAFT = nextComponent ? this.getComponentDefaultProperties(nextComponent) : {};
            }
        }
        this._SETTINGS_SELECTED_COMPONENT_KEY = entry?.key ?? null;
        this._SETTINGS_COMPONENT_SELECT?.set("prop_itemSelected", this._SETTINGS_SELECTED_COMPONENT_KEY);
        this.refreshSettingsTabs();
    }

    private refreshSettingsTabs(): void {
        // Enable the page action before updating the tabs. Rendering the new
        // props tab can synchronously rebuild a workflow subtree and throw,
        // which must not leave the Add component button disabled.
        this._SETTINGS_ACCEPT_DISABLED.set(!this.isComponentAllowedForSettings(this._SETTINGS_SELECTED_COMPONENT));
        if (!this._SETTINGS_TABS) return;
        const hasPropsTab = this._SETTINGS_MODE !== ElementCreatorMode.SETTING_EDIT ||
            this._COMPONENT_PROPS_BIND.prop_hasTabProps.get();
        let propertiesBody: CoreReactive.App | null = null;
        if (hasPropsTab) {
            if (this._SETTINGS_PROPS_BODY_TARGET !== this._SETTINGS_SELECTED_COMPONENT) {
                this.disposeSettingsPropChildren();
                propertiesBody = this.createSettingsPropsBodyPlaceholder();
            } else {
                propertiesBody = this._SETTINGS_PROPS_BODY_CONTAINER;
            }
        } else if (this._SETTINGS_PROPS_BODY_TARGET !== undefined) {
            this.disposeSettingsPropChildren();
            this._SETTINGS_PROPS_BODY = null;
            this._SETTINGS_PROPS_BODY_CONTAINER = null;
            this._SETTINGS_PROPS_BODY_TARGET = undefined;
        }
        const tabs = this.createSettingsTabs(propertiesBody);
        const currentTabs = this._SETTINGS_TABS.get("prop_tabs") as typeof tabs | undefined;
        const tabsChanged = !Array.isArray(currentTabs) || currentTabs.length !== tabs.length ||
            tabs.some((tab, index) => {
                const currentTab = currentTabs[index];
                return currentTab?.id !== tab.id || currentTab?.title !== tab.title || currentTab?.body !== tab.body;
            });
        const selectedTab = this._SETTINGS_TABS.get("prop_tabSelected");
        if (tabsChanged) this._SETTINGS_TABS.set("prop_tabs", tabs);
        const nextSelectedTab = tabs.some((tab) => tab.id === selectedTab) ? selectedTab : (tabs[0]?.id ?? null);
        if (nextSelectedTab !== selectedTab) this._SETTINGS_TABS.set("prop_tabSelected", nextSelectedTab);
        if (nextSelectedTab === "props") this.ensureSettingsPropsBodyLoaded();
        this._SETTINGS_WINDOW?.set("prop_showAccept", this.isComponentAllowedForSettings(this._SETTINGS_SELECTED_COMPONENT));
    }

    private getComponentDefaultProperties(componentReference: Function): Record<string, any> {
        let instance: any = null;
        try {
            const reference = componentReference as any;
            instance = typeof reference?.prototype?.getElement === "function"
                ? new reference({}, {} as any)
                : reference({}, {} as any);
            const definitions = Object.values(instance?._COMPONENT_PATTERN ?? {}) as any[];
            return Object.fromEntries(definitions
                .filter((definition) => typeof definition?.prop === "string")
                .map((definition) => [definition.prop, definition.default]));
        } catch {
            return {};
        } finally {
            if (instance?.dispose) instance.dispose();
            else instance?.getScope?.()?.dispose?.();
        }
    }

    private createSettingsEditor(propDefinition: any, properties: Record<string, any>): CoreReactive.App {
        const lazyEditor = propDefinition?.OptionComponentLazy;
        if (typeof lazyEditor === "function") {
            return this.createLazySettingsEditor(propDefinition, properties, lazyEditor);
        }
        const settingsComponents = this.getSettingsComponents();
        const propName = propDefinition.prop as string;
        const hasValue = Object.prototype.hasOwnProperty.call(properties ?? {}, propName);
        const initialValue = hasValue ? properties[propName] : propDefinition.default;
        const configuredEditor = propDefinition.OptionComponentSelector;
        if (!configuredEditor && typeof initialValue === "boolean") {
            return this.createLazySettingsEditor(
                propDefinition,
                properties,
                () => import("../componentInputCheckBox/runtime").then((runtime) => runtime.Component as any),
            );
        }
        const propertyComponents = this.getSettingsPropertyComponents();
        const EditorComponent = configuredEditor ?? propertyComponents.ComponentInput.Component;
        const editorOptionsConfig = propDefinition.OptionComponentOption ?? {};
        const isJsonEditor = editorOptionsConfig.prop_language === "json";
        const isColorEditor = Object.prototype.hasOwnProperty.call(editorOptionsConfig, "prop_colorSelector");
        const label = this.resolveSettingsText(propDefinition.name, propName);
        const description = this.resolveSettingsText(propDefinition.description, "");
        const editorValue = isJsonEditor
            ? JSON.stringify(initialValue ?? null, null, 2) ?? "null"
            : isColorEditor
                ? this.resolveColorEditorValue(initialValue)
                : initialValue;
        const editorOptions: Record<string, any> = {
            ...(propDefinition.OptionComponentOption ?? {}),
            prop_name: propName,
            prop_value: editorValue,
            prop_labelTitle: label,
            prop_labelTooltipDescription: description,
            prop_structureStyles: {width: "100%", ...(propDefinition.OptionComponentOption?.prop_structureStyles ?? {})},
        };

        if (typeof initialValue === "boolean") editorOptions.prop_title = label;
        if (isJsonEditor) editorOptions.prop_title ??= label;
        if (EditorComponent === settingsComponents.ComponentInputSelectOption.Component) editorOptions.prop_itemSelected = initialValue;

        let editorInstance: any = null;
        const onChange = (_event: Event, dataArgs: any, componentArgs: any) => {
            const saveValue = (value: any) => {
                if (isJsonEditor && typeof value === "string") {
                    try {
                        this._SETTINGS_DRAFT[propName] = JSON.parse(value);
                        this._EMBEDDED_PROPERTIES_CHANGE?.({...this._SETTINGS_DRAFT});
                    } catch {
                        // Keep the last valid draft while the JSON editor has incomplete text.
                    }
                    return;
                }
                this._SETTINGS_DRAFT[propName] = this.coerceSettingsValue(value, initialValue);
                this._EMBEDDED_PROPERTIES_CHANGE?.({...this._SETTINGS_DRAFT});
            };

            const values = [componentArgs, dataArgs];
            for (const args of values) {
                if (!args || typeof args !== "object") continue;
                for (const key of ["VALUE", "value", "CHECKED", "checked", "COLOR", "color"]) {
                    if (Object.prototype.hasOwnProperty.call(args, key)) {
                        saveValue(args[key]);
                        return;
                    }
                }
            }
            if (editorInstance?.get) {
                saveValue(editorInstance.get("prop_value"));
            }
        };
        const editorMethods: Record<string, any> = {
            INPUT_CHANGE: onChange,
            INPUT_BLUR: onChange,
            CHANGE: onChange,
            SELECT_CHANGE: onChange,
            CLICK: onChange,
            VALUE_CHANGE: onChange,
        };

        const isClass = typeof (EditorComponent as any)?.prototype?.getElement === "function";
        editorInstance = isClass
            ? new (EditorComponent as any)(editorOptions, editorMethods)
            : (EditorComponent as any)(editorOptions, editorMethods);
        this._SETTINGS_PROP_CHILDREN.push(editorInstance);
        return (editorInstance?.getReactiveElement?.() ?? editorInstance?.getElement?.()) as CoreReactive.App;
    }

    private createLazySettingsEditor(
        propDefinition: any,
        properties: Record<string, any>,
        lazyEditor: () => Promise<Function>,
    ): CoreReactive.App {
        const generation = this._SETTINGS_PROP_GENERATION;
        const content = new CoreObservable.App<CoreReactive.App | null>(null);
        void Promise.resolve()
            .then(() => lazyEditor())
            .then((EditorComponent) => {
                if (
                    this._DISPOSED ||
                    generation !== this._SETTINGS_PROP_GENERATION ||
                    typeof EditorComponent !== "function"
                ) return;
                const resolvedDefinition = {
                    ...propDefinition,
                    OptionComponentSelector: EditorComponent,
                    OptionComponentLazy: undefined,
                };
                content.set(this.createSettingsEditor(resolvedDefinition, properties));
            })
            .catch((error) => {
                if (!this._DISPOSED && generation === this._SETTINGS_PROP_GENERATION) {
                    console.error("ComponentElementCreator could not load a property editor", error);
                }
            });
        return CoreReactive.App.section({
            attrs: {"data-settings-editor-loading": "true"},
            children: [content],
        });
    }

    private resolveSettingsText(value: any, fallback: string): any {
        if (typeof value === "symbol") return CoreLanguage.App.translate(value as any) as any;
        if (value == null || value === "") return fallback;
        return value;
    }

    private resolveSettingsLabel(value: any, fallback: string): string {
        if (typeof value === "symbol") {
            const translated = CoreLanguage.App.translate(value as any) as any;
            const translatedText = translated?.get?.();
            return translatedText == null || translatedText === "" ? fallback : String(translatedText);
        }
        return value == null || value === "" ? fallback : String(value);
    }

    private coerceSettingsValue(value: any, templateValue: any): any {
        if (typeof templateValue === "boolean") {
            if (typeof value === "string") return value === "true" || value === "1";
            return !!value;
        }
        if (typeof templateValue === "number" && value !== "" && value != null) {
            const numericValue = Number(value);
            return Number.isFinite(numericValue) ? numericValue : value;
        }
        if (templateValue != null && typeof templateValue === "object" && typeof value === "string") {
            try {
                return JSON.parse(value);
            } catch {
                return value;
            }
        }
        return value;
    }

    private resolveColorEditorValue(value: any): any {
        if (typeof value !== "string" || typeof document === "undefined" || !document.body) return value;
        const probe = document.createElement("span");
        probe.style.color = value;
        if (!probe.style.color) return value;
        document.body.appendChild(probe);
        const resolved = window.getComputedStyle(probe).color;
        probe.remove();
        const channels = resolved.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
        if (!channels) return value;
        return `#${channels.slice(1, 4).map((channel) => Number(channel).toString(16).padStart(2, "0")).join("")}`;
    }

    private applySettingsDraft(event: Event): void {
        const componentReference = this._SETTINGS_SELECTED_COMPONENT;
        if (!this.isComponentAllowedForSettings(componentReference)) return;
        const componentBinding = this._COMPONENT_PROPS_BIND.prop_component;
        const propertiesBinding = this._COMPONENT_PROPS_BIND.prop_componentProperties;
        const currentProperties = propertiesBinding?.get?.() ?? {};
        const baseProperties = this._SETTINGS_MODE === ElementCreatorMode.SETTING_EDIT &&
            componentReference === this._SETTINGS_COMPONENT_REFERENCE
                ? currentProperties
                : {};
        const properties = {...baseProperties, ...this._SETTINGS_DRAFT};
        componentBinding?.set?.(componentReference);
        propertiesBinding?.set?.(properties);
        this.executeMethod("SETTINGS_APPLY", event, {COMPONENT: componentReference, PROPERTIES: properties});
        this.closeSettingsPageSetting();
        this.executeMethod("SETTINGS_CLOSE", event, {});
    }

    private disposeSettingsPropChildren(): void {
        this._SETTINGS_PROP_GENERATION++;
        this._EMBEDDED_PROPERTIES_CHANGE = null;
        this._SETTINGS_PROPS_BODY_COMPONENT = null;
        this._SETTINGS_PROPS_BODY_PENDING = null;
        const children = this._SETTINGS_PROP_CHILDREN.splice(0).reverse();
        for (const child of children) {
            child.getScope?.()?.dispose?.();
            child.dispose?.();
        }
    }

    private disposeSettingsChildren(): void {
        this._SETTINGS_REGISTRY_GENERATION++;
        this._SETTINGS_COMPONENT_LOAD_GENERATION++;
        this._SETTINGS_REGISTRY_LOAD_STARTED = false;
        this._SETTINGS_REGISTRY_LOAD_PROMISE = null;
        this._SETTINGS_COMPONENT_CATALOG_LOADED = false;
        this._SETTINGS_ALLOW_LIST_UNSUBSCRIBE?.();
        this._SETTINGS_ALLOW_LIST_UNSUBSCRIBE = null;
        this.disposeSettingsPropChildren();
        const children = this._SETTINGS_CHILDREN.splice(0).reverse();
        for (const child of children) {
            child.getScope?.()?.dispose?.();
            child.dispose?.();
        }
        const componentChildren = this._SETTINGS_COMPONENT_CHILDREN.splice(0).reverse();
        for (const child of componentChildren) {
            child.getScope?.()?.dispose?.();
            child.dispose?.();
        }
        this._SETTINGS_TABS = null;
        this._SETTINGS_PROPS_BODY = null;
        this._SETTINGS_PROPS_BODY_CONTAINER = null;
        this._SETTINGS_PROPS_BODY_TARGET = undefined;
        this._SETTINGS_CATEGORY_SELECT = null;
        this._SETTINGS_COMPONENT_SELECT = null;
        this._SETTINGS_COMPONENT_TAB_BODY = null;
    }

    private disposeSettingsWindow(): void {
        if (this._SETTINGS_CLOSE_TIMER !== null) {
            window.clearTimeout(this._SETTINGS_CLOSE_TIMER);
            this._SETTINGS_CLOSE_TIMER = null;
        }
        this._SETTINGS_WINDOW_OPEN = false;
        this._SETTINGS_WINDOW_ELEMENT?.remove();
        this._SETTINGS_WINDOW_ELEMENT = null;
        const settingsWindow = this._SETTINGS_WINDOW as any;
        this._SETTINGS_WINDOW = null;
        settingsWindow?.getScope?.()?.dispose?.();
        settingsWindow?.dispose?.();
        this._SETTINGS_MODE = null;
        this._SETTINGS_COMPONENT_REFERENCE = null;
        this._SETTINGS_SELECTED_COMPONENT = null;
        this._SETTINGS_SELECTED_COMPONENT_KEY = null;
        this._SETTINGS_SELECTED_CATEGORY = "__all__";
        this._SETTINGS_PROPERTIES_SOURCE = null;
        this.disposeSettingsChildren();
    }

    private disposeSettingsPageSetting(): void {
        const pageSetting = this._SETTINGS_PAGE_SETTING;
        this._SETTINGS_PAGE_SETTING = null;
        this._SETTINGS_PAGE_SETTING_ELEMENT?.remove();
        this._SETTINGS_PAGE_SETTING_ELEMENT = null;
        pageSetting?.dispose();
    }

    private closeSettingsPageSetting(): void {
        this._SETTINGS_REGISTRY_GENERATION++;
        const source = this._SETTINGS_WORKFLOW_SOURCE;
        const endpoint = this._SETTINGS_PAGE_SETTING_ENDPOINT;
        this._SETTINGS_WORKFLOW_SOURCE = null;
        this._SETTINGS_PAGE_SETTING_ENDPOINT = null;
        if (source && endpoint && CoreEvent.App.hasEmit(endpoint)) {
            CoreEvent.App.request(CoreEvent.requestMap([[endpoint, {close: true}]]), source);
        }
        this._SETTINGS_WINDOW_OPEN = false;
        this._SETTINGS_PAGE_SETTING?.set("prop_sidebarIsOpen", false);
    }

    private findPageSettingEndpoint(source: CoreEvent.TStepRef): CoreEvent.TStepRef | null {
        const candidates = CoreEvent.findWorkflowNodes(source, Core.Dictionary.WorkflowNodeNames.setting);
        const match = candidates
            .find(({node}) =>
                CoreComponents.Tools.Workflow.Get_ComponentWorkflowMetadata(node)?.kind !== "component"
                && CoreEvent.App.hasEmit(node),
            );
        return match?.node ?? null;
    }

    private closeCssPageSetting(): void {
        const source = this._CSS_WORKFLOW_SOURCE;
        const endpoint = this._CSS_PAGE_SETTING_ENDPOINT;
        this._CSS_WORKFLOW_SOURCE = null;
        this._CSS_PAGE_SETTING_ENDPOINT = null;
        if (source && endpoint && CoreEvent.App.hasEmit(endpoint)) {
            CoreEvent.App.request(CoreEvent.requestMap([[endpoint, {close: true}]]), source);
            this._CSS_STYLE_VALUES_UNSUBSCRIBE?.();
            this._CSS_STYLE_VALUES_UNSUBSCRIBE = null;
            // The page setting slot owns and disposes the rendered styles component
            // when it clears its content. Create a fresh editor the next time it opens.
            this._CSS_STYLES_COMPONENT = null;
        }
        this._CSS_PAGE_SETTING?.set("prop_sidebarIsOpen", false);
    }

    private prepareSettingsPageSetting(): {content: CoreReactive.App; mode: ElementCreatorMode.SETTING_CREATE | ElementCreatorMode.SETTING_EDIT} {
        this.closeCssPageSetting();
        const configuredMode = this._COMPONENT_PROPS_BIND.prop_mode.get() as ElementCreatorMode;
        const mode = configuredMode === ElementCreatorMode.SETTING_CREATE
            ? ElementCreatorMode.SETTING_CREATE
            : ElementCreatorMode.SETTING_EDIT;
        const configuredComponent = this._COMPONENT_PROPS_BIND.prop_component.get() as Function | null;
        const componentReference = mode === ElementCreatorMode.SETTING_CREATE ? null : configuredComponent;
        const properties = (this._COMPONENT_PROPS_BIND.prop_componentProperties.get() ?? {}) as Record<string, any>;

        if (this._SETTINGS_CLOSE_TIMER !== null) {
            window.clearTimeout(this._SETTINGS_CLOSE_TIMER);
            this._SETTINGS_CLOSE_TIMER = null;
        }
        if (this._SETTINGS_WINDOW) this.disposeSettingsWindow();

        this._SETTINGS_MODE = mode;
        this._SETTINGS_COMPONENT_REFERENCE = componentReference;
        this._SETTINGS_PROPERTIES_SOURCE = properties;
        const tabs = this.createSettingsBody(mode, componentReference, properties, true);
        const content = this.createSettingsPageContent(tabs);

        return {content, mode};
    }

    private showSettingsPageSetting(content: CoreReactive.App, mountHost?: HTMLElement): void {

        if (!this._SETTINGS_PAGE_SETTING) {
            this._SETTINGS_PAGE_SETTING = new (this.getPageSettingRuntime().ComponentPageSetting.Component)({
                prop_content: content,
                prop_contentScrollY: true,
                prop_sidebarWidth: 480,
                prop_sidebarIsOpen: true,
                prop_sidebarHasOpenIcon: false,
            } as any);
            this._SETTINGS_PAGE_SETTING_ELEMENT = this._SETTINGS_PAGE_SETTING.getElement() as HTMLElement;
        } else {
            this._SETTINGS_PAGE_SETTING.set("prop_content", content);
            this._SETTINGS_PAGE_SETTING.set("prop_sidebarIsOpen", true);
        }

        const pageSettingElement = this._SETTINGS_PAGE_SETTING_ELEMENT;
        const settingsHost = mountHost ?? this.getElement();
        if (pageSettingElement && settingsHost && pageSettingElement.parentElement !== settingsHost) {
            settingsHost.appendChild(pageSettingElement);
        }
        this._SETTINGS_WINDOW_OPEN = true;
    }

    private openSettingsPageSetting(mountHost?: HTMLElement, workflowSource?: CoreEvent.TStepRef): void {
        this.closeSettingsPageSetting();
        const {content, mode} = this.prepareSettingsPageSetting();
        const source = workflowSource ?? this.getComponentWorkflow() as CoreEvent.TStepRef;
        const endpoint = source ? this.findPageSettingEndpoint(source) : null;
        if (endpoint && source) {
            const response = CoreEvent.App.request(
                CoreEvent.requestMap([[endpoint, {content}]]),
                source,
            ).get(endpoint);
            if (response?.status === "success" && response.value?.opened === true) {
                this._SETTINGS_WORKFLOW_SOURCE = source;
                this._SETTINGS_PAGE_SETTING_ENDPOINT = endpoint;
                this._SETTINGS_WINDOW_OPEN = true;
                this.executeMethod("SETTINGS_OPEN", undefined, {CONTENT: content, MODE: mode});
                return;
            }
        }
        this.showSettingsPageSetting(content, mountHost);
        this.executeMethod("SETTINGS_OPEN", undefined, {CONTENT: content, MODE: mode});
    }

    call_showSettingsPageSetting(content: CoreReactive.App, mountHost?: HTMLElement): void {
        this.runAfterComponentLoads([() => this.loadPageSettingRuntime()], () => this.showSettingsPageSetting(content, mountHost), "page setting");
    }

    private openCssPageSetting(workflowSource?: CoreEvent.TStepRef): void {
        this.closeSettingsPageSetting();
        if (this._SETTINGS_WINDOW) this.disposeSettingsWindow();
        this.closeCssPageSetting();

        const properties = (this._COMPONENT_PROPS_BIND.prop_componentProperties.get() ?? {}) as Record<string, any>;
        this.syncCssStyleValues(
            properties,
            this._COMPONENT_PROPS_BIND.prop_component.get() as Function | null,
        );
        if (!this._CSS_STYLE_VALUES_UNSUBSCRIBE) {
            this._CSS_STYLE_VALUES_UNSUBSCRIBE = this._CSS_STYLE_VALUES.subscribe((values) => {
                this.dispatchCssStyleChange(values ?? {});
            }, this.getScope());
        }
        const source = workflowSource ?? this.getComponentWorkflow() as CoreEvent.TStepRef;
        const endpoint = source ? this.findPageSettingEndpoint(source) : null;
        const content = this.createCssStylesContent();
        if (source && endpoint) {
            const response = CoreEvent.App.request(
                CoreEvent.requestMap([[endpoint, {content, view: "styles"}]]),
                source,
            ).get(endpoint);
            if (response?.status === "success" && response.value?.opened === true) {
                this._CSS_WORKFLOW_SOURCE = source;
                this._CSS_PAGE_SETTING_ENDPOINT = endpoint;
                return;
            }
        }
        if (!this._CSS_PAGE_SETTING) {
            this._CSS_PAGE_SETTING = new (this.getPageSettingRuntime().ComponentPageSetting.Component)({
                prop_content: content,
                prop_contentScrollY: false,
                prop_sidebarWidth: 480,
                prop_sidebarIsOpen: true,
                prop_sidebarHasOpenIcon: false,
            } as any);
            this._CSS_PAGE_SETTING_ELEMENT = this._CSS_PAGE_SETTING.getElement();
            this._CSS_PAGE_SETTING_ELEMENT.style.display = "none";
            this.getElement().appendChild(this._CSS_PAGE_SETTING_ELEMENT);
        } else {
            this._CSS_PAGE_SETTING.set("prop_content", content);
            this._CSS_PAGE_SETTING.set("prop_sidebarIsOpen", true);
        }
    }

    private createCssStylesContent(): CoreReactive.App {
        if (!this._CSS_STYLES_COMPONENT) {
            this._CSS_STYLES_COMPONENT = new (this.getCssSettingsRuntime().ComponentStyles.Component)({
                prop_workflowChildName: Core.Dictionary.WorkflowNodeNames.elementCreatorStyles,
                prop_styleGroups: CSS_STYLE_PROPERTIES,
                prop_value: this._CSS_STYLE_VALUES,
                prop_structureStyles: {width: "100%", height: "100%", minHeight: "0"},
                styles: {width: "100%", height: "100%", minHeight: "0"},
            } as any);
        }
        return CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
            () => {},
            () => this._CSS_STYLES_COMPONENT!.getReactiveElement(),
        );
    }

    private disposeCssPageSetting(): void {
        const pageSetting = this._CSS_PAGE_SETTING;
        const stylesComponent = this._CSS_STYLES_COMPONENT;
        this._CSS_STYLE_VALUES_UNSUBSCRIBE?.();
        this._CSS_STYLE_VALUES_UNSUBSCRIBE = null;
        this._CSS_PAGE_SETTING_ELEMENT?.remove();
        this._CSS_PAGE_SETTING_ELEMENT = null;
        pageSetting?.dispose();
        this._CSS_PAGE_SETTING = null;
        if (!pageSetting) stylesComponent?.dispose();
        this._CSS_STYLES_COMPONENT = null;
        this._CSS_STYLE_SOURCE = null;
        this._CSS_STYLE_COMPONENT_REFERENCE = null;
        this._CSS_STYLE_VALUES.set({});
    }

    private applyCssStylesToComponentProperties(values: Record<string, any>): boolean {
        const currentProperties = this._COMPONENT_PROPS_BIND.prop_componentProperties.get();
        if (!currentProperties || typeof currentProperties !== "object") return false;

        const configuredStyles = currentProperties.prop_structureStyles;
        const resolvedStyles = CoreObservable.App.isObservable(configuredStyles)
            ? configuredStyles.get()
            : configuredStyles;
        const currentStyles = resolvedStyles && typeof resolvedStyles === "object" && !Array.isArray(resolvedStyles)
            ? resolvedStyles as Record<string, any>
            : {};
        const managedProperties = new Set<string>(CSS_STYLE_PROPERTIES);
        const preservedStyles = Object.fromEntries(
            Object.entries(currentStyles).filter(([styleName]) => {
                const property = styleName.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
                return !managedProperties.has(property);
            }),
        );
        const nextStyles = {
            ...preservedStyles,
            ...createCssStyles(values),
        };
        const styleNames = new Set([...Object.keys(currentStyles), ...Object.keys(nextStyles)]);
        const hasChanged = [...styleNames].some((styleName) => !Object.is(currentStyles[styleName], nextStyles[styleName]));
        if (!hasChanged) return false;

        this._COMPONENT_PROPS_BIND.prop_componentProperties.set({
            ...currentProperties,
            prop_structureStyles: nextStyles,
        });
        return true;
    }

    private createRenderedComponent(componentReference: Function | null, properties: Record<string, any>): CoreReactive.App | HTMLElement | null {
        this.disposeRenderedComponent();
        if (typeof componentReference !== "function") return null;

        const componentProperties = {...(properties ?? {})};
        this.syncCssStyleValues(properties ?? {}, componentReference);
        const configuredStyles = componentProperties.prop_structureStyles;
        const structureStyles = CoreObservable.App.isObservable(configuredStyles)
            ? configuredStyles
            : new CoreObservable.App(configuredStyles ?? {});
        componentProperties.prop_structureStyles = CoreObservable.App.computed(
            (baseStyles: Record<string, any>, values: Record<string, any>) => {
                const componentStyles = this.withoutMarginStyles(baseStyles);
                return {
                    ...componentStyles,
                    ...createCssStyles(this.withoutMarginStyles(values)),
                    boxSizing: componentStyles.boxSizing ?? "border-box",
                };
            },
            [structureStyles, this._CSS_STYLE_VALUES],
            this.getScope(),
        );

        const reference = componentReference as any;
        const isClass = typeof reference.prototype?.getElement === "function";
        const instance = (isClass
            ? new reference(componentProperties, {} as any)
            : reference(componentProperties, {} as any)) as NonNullable<typeof this._RENDERED_COMPONENT>;
        this._RENDERED_COMPONENT = instance;
        return (instance?.getReactiveElement?.() ?? instance?.getElement?.() ?? null) as CoreReactive.App | HTMLElement | null;
    }

    private syncCssStyleValues(properties: Record<string, any>, componentReference: Function | null): void {
        if (this._CSS_STYLE_SOURCE === properties) return;
        const keepCurrentValues = this._CSS_STYLE_COMPONENT_REFERENCE === componentReference;
        this._CSS_STYLE_SOURCE = properties;
        this._CSS_STYLE_COMPONENT_REFERENCE = componentReference;
        const configuredStyles = properties?.prop_structureStyles;
        const styles = CoreObservable.App.isObservable(configuredStyles)
            ? configuredStyles.get()
            : configuredStyles;
        const values: Record<string, any> = {};
        const defaultSpacingValue = CoreConfig.Settings.SizeName.get();
        for (const direction of MARGIN_STYLE_PROPERTIES) {
            values[direction] = defaultSpacingValue;
        }
        for (const direction of PADDING_STYLE_PROPERTIES) {
            values[direction] = defaultSpacingValue;
        }
        if (styles && typeof styles === "object" && !Array.isArray(styles)) {
            for (const [styleName, value] of Object.entries(styles)) {
                const property = styleName.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
                if (CSS_STYLE_PROPERTY_SET.has(property)) values[property] = value;
            }
        }
        this._CSS_STYLE_VALUES.set(keepCurrentValues
            ? {...values, ...this._CSS_STYLE_VALUES.get()}
            : values);
    }

    private dispatchCssStyleChange(values: Record<string, any>): void {
        const componentWorkflow = this._CSS_STYLES_COMPONENT?.getComponentWorkflow?.() as CoreEvent.TStepRef | undefined;
        const source = componentWorkflow ?? this.getComponentWorkflow() as CoreEvent.TStepRef;
        const endpointName = Core.Dictionary.WorkflowNodeNames.elementCreatorStyleChanged;
        const endpoint = source
            ? CoreEvent.findWorkflowNodes(source, endpointName).find(({node}) => CoreEvent.App.hasEmit(node))?.node
            : null;
        const target = endpoint ?? this._STEP.styleChanged as CoreEvent.TStepRef;
        CoreEvent.App.request(
            CoreEvent.requestMap([[target, {values: {...values}}]]),
            source ?? this._STEP as CoreEvent.TStepRef,
        );
    }

    private withoutMarginStyles(styles: Record<string, any> | null | undefined): Record<string, any> {
        return Object.fromEntries(
            Object.entries(styles ?? {}).filter(([styleName]) => {
                const property = styleName.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
                return !MARGIN_STYLE_PROPERTIES.has(property);
            }),
        );
    }

    private createMarginCssStyles(values: Record<string, any> | null | undefined): Record<string, string> {
        const marginValues = Object.fromEntries(
            Object.entries(values ?? {}).filter(([property]) => MARGIN_STYLE_PROPERTIES.has(property)),
        );
        const styles = createMarginCssStyles(marginValues);
        for (const property of MARGIN_STYLE_PROPERTIES) {
            const styleName = property.replace(/-([a-z])/g, (_match, letter: string) => letter.toUpperCase());
            if (!Object.prototype.hasOwnProperty.call(styles, styleName)) styles[styleName] = "";
        }
        return styles;
    }

    private renderWithMargin(
        content: CoreReactive.App | HTMLElement | null,
        partName: string,
    ): CoreReactive.App {
        return CoreReactive.App.section({
            attrs: {"data-part-name": partName},
            stylesBind: CoreObservable.App.computed(
                (values: Record<string, any>) => ({
                    width: "auto",
                    ...this.createMarginCssStyles(values),
                }),
                [this._CSS_STYLE_VALUES],
                this.getScope(),
            ),
            children: [content as any],
        });
    }

    private disposeRenderedComponent(): void {
        const component = this._RENDERED_COMPONENT;
        this._RENDERED_COMPONENT = null;
        if (!component) return;
        if (component.dispose) component.dispose();
        else component.getScope?.()?.dispose?.();
    }

    private updateOptionsVisibility(): void {
        this._EDIT_RUNTIME?.updateOptionsVisibility(this);
    }

    private containsOptionsMenuTarget(target: EventTarget | null): boolean {
        return this._EDIT_RUNTIME?.containsMenuTarget(this, target) ?? false;
    }

    private setEditModeActive(isActive: boolean): void {
        this._EDIT_MODE_ACTIVE = isActive;
        if (this._EDIT_RUNTIME) {
            this._EDIT_RUNTIME.setEditModeActive(this, isActive);
            return;
        }
        if (isActive) return;
        this._ROOT_HOVER.set(false);
        this._ROOT_FOCUS.set(false);
        if (this._OPTIONS_CONTENT.get() !== null) this._OPTIONS_CONTENT.set(null);
    }

    private scheduleOptionsHide(): void {
        if (this._EDIT_RUNTIME) this._EDIT_RUNTIME.scheduleOptionsHide(this);
        else this._ROOT_HOVER.set(false);
    }

    private clearOptionsHideTimeout(): void {
        this._EDIT_RUNTIME?.clearOptionsHideTimeout(this);
    }

    private handleOptionSelection(event: Event, action?: string): void {
        if (action === "CLICK_SETTINGS") {
            const workflowSource = this.getComponentWorkflow() as CoreEvent.TStepRef;
            const pageSettingExists = !!this.findPageSettingEndpoint(workflowSource);
            if (this._COMPONENT_PROPS_BIND.prop_settingsUsePageSetting.get() || pageSettingExists) {
                this.call_openSettingsPage(event, undefined, workflowSource);
            } else {
                this.call_openSettings(event);
            }
        } else if (action === "CLICK_DELETE") {
            this.runAfterDeleteConfirmComponentLoad(() => this.openDeleteConfirm());
        } else if (action === "CLICK_CSS") {
            this.runAfterCssSettingsComponentsLoad(() => this.openCssPageSetting(this.getComponentWorkflow() as CoreEvent.TStepRef));
        } else if (action === "SET_COLUMN_NULL") {
            this.executeMethod("COLUMN_CHANGE", event, {COLUMN: null});
        } else if (action === "SET_CHILDREN_DISPLAY_EDITOR") {
            this.executeMethod("CHILDREN_DISPLAY_CHANGE", event, {MODE: ElementCreatorMode.EDIT});
        } else if (action === "SET_CHILDREN_DISPLAY_RENDERED") {
            this.executeMethod("CHILDREN_DISPLAY_CHANGE", event, {MODE: ElementCreatorMode.RENDER});
        } else if (Object.values(LayoutColumn).includes(action as LayoutColumn)) {
            this.executeMethod("COLUMN_CHANGE", event, {COLUMN: action as LayoutColumn});
        }
    }

    private openSettingsWindow(): void {
        this.closeSettingsPageSetting();
        this.closeCssPageSetting();
        if (this._SETTINGS_PAGE_SETTING) this.disposeSettingsPageSetting();
        const configuredMode = this._COMPONENT_PROPS_BIND.prop_mode.get() as ElementCreatorMode;
        const mode = configuredMode === ElementCreatorMode.SETTING_CREATE
            ? ElementCreatorMode.SETTING_CREATE
            : ElementCreatorMode.SETTING_EDIT;
        const configuredComponent = this._COMPONENT_PROPS_BIND.prop_component.get() as Function | null;
        const componentReference = mode === ElementCreatorMode.SETTING_CREATE ? null : configuredComponent;
        const properties = (this._COMPONENT_PROPS_BIND.prop_componentProperties.get() ?? {}) as Record<string, any>;

        if (this._SETTINGS_CLOSE_TIMER !== null) {
            window.clearTimeout(this._SETTINGS_CLOSE_TIMER);
            this._SETTINGS_CLOSE_TIMER = null;
        }
        if (this._SETTINGS_WINDOW && (
            !this._SETTINGS_WINDOW_OPEN ||
            this._SETTINGS_MODE !== mode ||
            this._SETTINGS_COMPONENT_REFERENCE !== componentReference ||
            this._SETTINGS_PROPERTIES_SOURCE !== properties
        )) {
            this.disposeSettingsWindow();
        }

        const settingsWindow = this.ensureSettingsWindow(mode, componentReference, properties);
        const settingsElement = settingsWindow.getElement() as HTMLElement;
        if (!settingsElement.isConnected) document.body.appendChild(settingsElement);
        this._SETTINGS_WINDOW_OPEN = true;
        settingsWindow.call_open();
    }

    call_openSettings(event?: Event): void {
        this.runAfterSettingsComponentsLoad(() => {
            this.openSettingsWindow();
            this.executeMethod("CLICK_SETTINGS", event);
        });
    }

    call_openSettingsPage(event?: Event, mountHost?: HTMLElement, workflowSource?: CoreEvent.TStepRef): void {
        this.runAfterSettingsPageComponentsLoad(() => {
            this.openSettingsPageSetting(mountHost, workflowSource);
            this.executeMethod("CLICK_SETTINGS", event);
        });
    }

    private openDeleteConfirm(): void {
        if (!this._DELETE_CONFIRM) {
            this._DELETE_CONFIRM = new (this.getDeleteConfirmRuntime().ComponentWindowConfirm.Component)({
                prop_title: "Confirm deletion",
                prop_message: "Are you sure you want to delete this component?",
                prop_acceptText: "Delete",
                prop_cancelText: "Cancel",
            } as any, {
                CONFIRM: (confirmEvent) => this.executeMethod("CLICK_DELETE", confirmEvent),
            } as any);
            this._DELETE_CONFIRM_ELEMENT = this._DELETE_CONFIRM.getElement() as HTMLElement;
            document.body.appendChild(this._DELETE_CONFIRM_ELEMENT);
        }

        this._DELETE_CONFIRM.call_open();
    }
}
