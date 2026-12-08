import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import * as CoreConfig from "@/core_configs";
import * as CoreEvent from "@/core_event";
import * as Core from "@/core";
import * as CoreComponents from "@/core_components";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import {PartAttrDefault} from "@/core_components";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import {ComponentPageBase} from "./ComponentPageBase";
import {Props, type PropsConfigType} from "./Props";
import {Schemas} from "./Schemas";
import {MethodsConfigType} from "./Methods";
import {createPageStep} from "./Step";
import {SidebarDirection} from "../componentSidebar/Props";
import {
    Component as ComponentPageSettingClass,
    PAGE_SETTING_TRANSITION_MS,
    Props as PageSettingProps,
} from "../componentPageSetting/runtime";
import * as ComponentSidebar from "../componentSidebar/runtime";
import type {JsonValue} from "../componentJsonTree/Types";

type ComponentJsonTreeInstance = InstanceType<typeof import("../componentJsonTree/runtime").Component>;
type PageWorkflowRuntime = {
    JsonTree: typeof import("../componentJsonTree/runtime");
};

export class ComponentPage extends ComponentPageBase<ReturnType<typeof createPageStep>>{
    private readonly _INSTANCE_CLASS = `component-page-${this._COMPONENT_RANDOM_ID}`;
    private readonly _ASIDE_IS_OPEN = new CoreObservable.App(true);
    private readonly _PAGE_SETTING_IS_OPEN = new CoreObservable.App(false);
    private readonly _PAGE_SETTING_WIDTH = new CoreObservable.App<number | string>(PageSettingProps.prop_sidebarWidth.default);
    private _PAGE_SETTING: InstanceType<typeof ComponentPageSettingClass> | null = null;
    private _WORKFLOW_TREE: ComponentJsonTreeInstance | null = null;
    private _WORKFLOW_TREE_UNSUBSCRIBE: (() => void) | null = null;
    private _WORKFLOW_RUNTIME: PageWorkflowRuntime | null = null;
    private _WORKFLOW_RUNTIME_PROMISE: Promise<PageWorkflowRuntime> | null = null;
    private _WORKFLOW_REQUEST_DATA: JsonValue | null = null;
    private _WORKFLOW_REQUEST_ID = 0;
    private _DISPOSED = false;

    constructor(
        config?: Partial<StructurePropsType & PropsConfigType>,
        methods?: MethodsConfigType<ComponentPage>,
        identity?: {unique?: any; emit?: any; events?: Record<string, any> | null},
    ) {
        super(identity, createPageStep());
        const backgroundColor = config?.prop_contentBackgroundColor ??
            new CoreObservable.App(Props.prop_contentBackgroundColor.default);
        const structureStyles = CoreObservable.App.computed(
            (styles: Record<string, any>, backgroundColor: string) => ({
                ...(styles ?? {}),
                backgroundColor,
            }),
            [
                config?.prop_structureStyles ?? {},
                backgroundColor,
            ],
            this.getScope(),
        );
        this.renderComponent({...config, prop_contentBackgroundColor: backgroundColor, prop_structureStyles: structureStyles} as any, methods as any, identity?.events ?? null);
        this.registerSettingEndpoint();
        this.registerWorkflowEndpoint();
    }

    dispose(): void {
        this._DISPOSED = true;
        this._WORKFLOW_TREE_UNSUBSCRIBE?.();
        this._WORKFLOW_TREE_UNSUBSCRIBE = null;
        this._WORKFLOW_TREE?.dispose();
        this._WORKFLOW_TREE = null;
        this._PAGE_SETTING?.dispose();
        this._PAGE_SETTING = null;
        this._WORKFLOW_RUNTIME_PROMISE = null;
        this._WORKFLOW_REQUEST_DATA = null;
        this._WORKFLOW_REQUEST_ID++;
        this.getScope().dispose();
        this.disposeStep();
    }

    override getElement(): HTMLElement {
        return super.getElement() as HTMLElement;
    }

    /** Staggers a live aside-menu replacement while keeping the page column mounted. */
    transitionAsideContent(): void {
        if (!this._ASIDE_IS_OPEN.get()) return;

        // The current menu starts closing immediately; the incoming menu opens
        // after ComponentSidebar's configured 50ms delay.
        this._ASIDE_IS_OPEN.set(false);
        this._ASIDE_IS_OPEN.set(true);
    }

    override renderContentComponent(): CoreReactive.App {
        return this.executeSchemaPart(Schemas.ROOT.part, {});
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
            case Schemas.ROOT.part:
                return this.renderRoot(attrsDefault);
            case Schemas.SETTING.part:
                return this.renderSetting(attrsDefault, data?.prop_setting ?? this._COMPONENT_PROPS_BIND.prop_setting);
            case Schemas.CURRENT.part:
                return this.renderCurrentPage(attrsDefault);
            case Schemas.HEADER.part:
                return this.renderSlot(attrsDefault, data?.prop_header ?? this._COMPONENT_PROPS_BIND.prop_header, false, false, Core.Dictionary.WorkflowNodeNames.header);
            case Schemas.NAVIGATION.part:
                return this.renderSlot(attrsDefault, data?.prop_navigation ?? this._COMPONENT_PROPS_BIND.prop_navigation, false, true, Core.Dictionary.WorkflowNodeNames.navigation);
            case Schemas.BODY.part:
                return this.renderBody(attrsDefault);
            case Schemas.CONTENT.part:
                return this.renderSlot(attrsDefault, data?.prop_content ?? this._COMPONENT_PROPS_BIND.prop_content, true, true, Core.Dictionary.WorkflowNodeNames.layout);
            case Schemas.ASIDE.part:
                return this.renderAside(
                    attrsDefault,
                    data?.prop_aside ?? this._COMPONENT_PROPS_BIND.prop_aside,
                    Core.Dictionary.WorkflowNodeNames.aside,
                );
            case Schemas.FOOTER.part:
                return this.renderSlot(attrsDefault, data?.prop_footer ?? this._COMPONENT_PROPS_BIND.prop_footer, false, false, Core.Dictionary.WorkflowNodeNames.footer);
            default:
                return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }

    private renderRoot(attrs: PartAttrDefault): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const rootStyles = CoreObservable.App.computed((isFullHeight: boolean) => ({
            display: "flex",
            flexDirection: "row",
            width: "100%",
            minWidth: "0",
            height: "auto",
            minHeight: isFullHeight ? UtilStyle.Css_SizeUnit(100, UtilConst.Units.VH) : "0px",
            boxSizing: "border-box",
            overflowX: "visible",
        }), [bind.prop_isFullHeight], this.getScope());
        const responsiveStyles = `@media (max-width: 767.98px) {
            .${this._INSTANCE_CLASS} [data-part-name="${Schemas.BODY.part}"] {
                grid-template-columns: minmax(0, 1fr) !important;
            }
        }`;

        return CoreReactive.App.section({
            attrs: {...attrs},
            className: [this._INSTANCE_CLASS],
            stylesBind: rootStyles as any,
            children: [
                CoreReactive.App.style({children: [responsiveStyles]}),
                this.executeSchemaPart(Schemas.SETTING.part, {}),
                this.executeSchemaPart(Schemas.CURRENT.part, {}),
            ],
        });
    }

    private renderCurrentPage(attrs: PartAttrDefault): CoreReactive.App {
        const pageStyles = CoreObservable.App.computed(
            (size: any, isSettingOpen: boolean, settingWidth: number | string) => {
                const sidebarWidth = typeof settingWidth === "number"
                    ? `${settingWidth}px`
                    : String(settingWidth || "320px");
                return {
                    display: "flex",
                    flexDirection: "column",
                    rowGap: UtilStyle.Css_Margin(size),
                    flex: "0 0 auto",
                    minWidth: "0",
                    minHeight: "0",
                    width: isSettingOpen ? `calc(100% - ${sidebarWidth})` : "100%",
                    boxSizing: "border-box",
                    transition: `width ${PAGE_SETTING_TRANSITION_MS}ms ease-in-out`,
                };
            },
            [
                CoreConfig.Settings.SizeName.observable(),
                this._PAGE_SETTING_IS_OPEN,
                this._PAGE_SETTING_WIDTH,
            ],
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: {...attrs},
            stylesBind: pageStyles as any,
            children: [
                this.executeSchemaPart(Schemas.HEADER.part, {}),
                this.executeSchemaPart(Schemas.NAVIGATION.part, {}),
                this.executeSchemaPart(Schemas.BODY.part, {}),
                this.executeSchemaPart(Schemas.FOOTER.part, {}),
            ],
        });
    }

    private renderSetting(attrs: PartAttrDefault, content: CoreObservable.App<any>): CoreReactive.App {
        if (!this._PAGE_SETTING) {
            this._PAGE_SETTING = new ComponentPageSettingClass({
                prop_workflowChildName: Core.Dictionary.WorkflowNodeNames.setting,
                prop_content: content,
                prop_sidebarIsOpen: this._PAGE_SETTING_IS_OPEN,
                prop_sidebarWidth: this._PAGE_SETTING_WIDTH,
                prop_sidebarHasOpenIcon: false,
            } as any);
        }

        return CoreReactive.App.section({
            attrs: {...attrs},
            styles: {
                flex: "0 0 auto",
                position: "sticky",
                top: "0px",
                alignSelf: "flex-start",
                zIndex: String(UtilStyle.Css_ZIndex(UtilConst.ZIndex.page_setting)),
                height: UtilStyle.Css_SizeUnit(100, UtilConst.Units.VH),
                minWidth: "0",
                minHeight: "0",
                overflow: "visible",
            },
            children: [this.renderWorkflowSlot(this._PAGE_SETTING, Core.Dictionary.WorkflowNodeNames.setting)],
        });
    }

    private registerSettingEndpoint(): void {
        const settingStep = this._COMPONENT_STEP?.setting as CoreEvent.TStepRef | undefined;
        if (!settingStep) return;

        CoreEvent.App.registerEmit(settingStep, (request: CoreEvent.ClRequest) => {
            if (request.payload.close === true) {
                this._COMPONENT_PROPS_BIND.prop_setting.set(null);
                this._PAGE_SETTING_IS_OPEN.set(false);
                return {opened: false, closed: true};
            }
            if (!Object.prototype.hasOwnProperty.call(request.payload, "content")) {
                return {opened: false, closed: false};
            }

            this._COMPONENT_PROPS_BIND.prop_setting.set(request.payload.content);
            this._PAGE_SETTING_IS_OPEN.set(true);
            return {opened: true, closed: false};
        });
    }

    private registerWorkflowEndpoint(): void {
        const workflowStep = this._COMPONENT_STEP?.workflow as CoreEvent.TStepRef | undefined;
        if (!workflowStep) return;

        CoreEvent.App.registerEmit(workflowStep, () => {
            if (!this._COMPONENT_STEP) return {opened: false};

            this._WORKFLOW_REQUEST_DATA = this.serializeWorkflowComponent(this._COMPONENT_STEP) as JsonValue;
            this._WORKFLOW_REQUEST_ID++;
            this._COMPONENT_PROPS_BIND.prop_setting.set(this.createWorkflowLoadingElement());
            this._PAGE_SETTING_IS_OPEN.set(true);
            this.ensureWorkflowTreeRuntime();
            return {opened: true};
        });
    }

    private createWorkflowLoadingElement(): HTMLElement {
        const element = document.createElement("div");
        element.style.display = "flex";
        element.style.alignItems = "center";
        element.style.justifyContent = "center";
        element.style.width = "100%";
        element.style.height = "100%";
        element.textContent = "Loading workflow…";
        return element;
    }

    private ensureWorkflowTreeRuntime(): void {
        if (this._DISPOSED || this._WORKFLOW_REQUEST_DATA == null) return;
        const requestId = this._WORKFLOW_REQUEST_ID;
        if (this._WORKFLOW_RUNTIME) {
            this.mountWorkflowTree(this._WORKFLOW_RUNTIME, requestId);
            return;
        }
        if (!this._WORKFLOW_RUNTIME_PROMISE) {
            this._WORKFLOW_RUNTIME_PROMISE = import("../componentJsonTree/runtime").then((JsonTree) => {
                const runtime = {JsonTree};
                if (!this._DISPOSED) this._WORKFLOW_RUNTIME = runtime;
                return runtime;
            }).catch((error) => {
                this._WORKFLOW_RUNTIME_PROMISE = null;
                throw error;
            });
        }
        void this._WORKFLOW_RUNTIME_PROMISE.then((runtime) => {
            if (!this._DISPOSED && requestId === this._WORKFLOW_REQUEST_ID) this.mountWorkflowTree(runtime, requestId);
        }).catch((error) => {
            if (!this._DISPOSED) console.error("ComponentPage could not load its workflow tree runtime", error);
        });
    }

    private mountWorkflowTree(runtime: PageWorkflowRuntime, requestId: number): void {
        if (this._DISPOSED || requestId !== this._WORKFLOW_REQUEST_ID || this._WORKFLOW_REQUEST_DATA == null) return;
        this._WORKFLOW_TREE_UNSUBSCRIBE?.();
        this._WORKFLOW_TREE_UNSUBSCRIBE = null;
        this._WORKFLOW_TREE?.dispose();
        this._WORKFLOW_TREE = new runtime.JsonTree.Component({
            styles: {display: "flex", flexDirection: "column", width: "100%", height: "100vh", minHeight: "0", flex: "1 1 auto", boxSizing: "border-box"},
            prop_structureStyles: {display: "flex", flexDirection: "column", width: "100%", height: "100%", minHeight: "0", flex: "1 1 auto", boxSizing: "border-box"},
            prop_data: this._WORKFLOW_REQUEST_DATA,
            prop_initialExpandDepth: 4,
            prop_treeHorizontalScroll: true,
            prop_treeFillHeight: true,
            prop_componentBorderElementStyles: {display: "flex", flexDirection: "column", width: "100%", minWidth: "0", height: "100%", minHeight: "0", flex: "1 1 auto"},
            prop_componentBorderStructureStyles: {display: "flex", flexDirection: "column", width: "100%", height: "100%", minHeight: "0", flex: "1 1 auto"},
            prop_componentBorderStyles: {display: "flex", flexDirection: "column", height: "100%", minHeight: "0", flex: "1 1 auto"},
        } as any);
        this._WORKFLOW_TREE_UNSUBSCRIBE = CoreComponents.Tools.Workflow.Subscribe_ComponentWorkflow(
            this._COMPONENT_STEP!,
            () => {
                if (!this._WORKFLOW_TREE || !this._COMPONENT_STEP) return;
                this._WORKFLOW_TREE.set("prop_data", this.serializeWorkflowComponent(this._COMPONENT_STEP) as JsonValue);
            },
        );
        this._COMPONENT_PROPS_BIND.prop_setting.set(this._WORKFLOW_TREE.getElement());
    }

    private serializeWorkflowComponent(step: CoreEvent.TStepRef): JsonValue {
        const componentStep = step as CoreEvent.ClStep;
        const metadata = CoreComponents.Tools.Workflow.Get_ComponentWorkflowMetadata(step);
        const localSteps = Object.fromEntries(
            componentStep.getChildEntries()
                .filter(([key]) => key !== CoreComponents.Tools.Workflow.COMPONENT_WORKFLOW_CHILDREN_KEY)
                .map(([key, child]) => [key, this.serializeWorkflowStep(child, key)]),
        );
        const children = Object.fromEntries(
            CoreComponents.Tools.Workflow.Get_ComponentWorkflowChildren(step)
                .map(([key, child]) => [key, this.serializeWorkflowComponent(child)]),
        );
        return {
            component: metadata?.component ?? {name: componentStep.unique, id: componentStep.unique},
            workflow: {
                root: componentStep.unique,
                steps: localSteps,
                children,
            },
        };
    }

    private serializeWorkflowStep(step: CoreEvent.TStepRef, name: string): JsonValue {
        const stepInstance = step as CoreEvent.ClStep;
        const steps = Object.fromEntries(
            stepInstance.getChildEntries()
                .filter(([key]) => key !== CoreComponents.Tools.Workflow.COMPONENT_WORKFLOW_CHILDREN_KEY)
                .map(([key, child]) => [key, this.serializeWorkflowStep(child, key)]),
        );
        return {
            name,
            unique: stepInstance.unique,
            ...(Object.keys(steps).length > 0 ? {steps} : {}),
        };
    }

    private renderBody(attrs: PartAttrDefault): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const bodyStyles = CoreObservable.App.computed(
            (aside: any, asideWidth: string, size: any, isAsideOpen: boolean, directionRtl: boolean) => ({
                display: "grid",
                position: "relative",
                // Keep the sidebar on the requested physical side regardless of
                // the page's text direction. Grid follows the inline direction,
                // so reverse its flow and restore text direction on each slot.
                direction: directionRtl ? "ltr" : "rtl",
                gridTemplateColumns: this.hasSlot(aside) && isAsideOpen
                    ? `minmax(0, 1fr) minmax(0, ${asideWidth || UtilStyle.Css_SizeUnit(25, UtilConst.Units.PERCENT)})`
                    : "minmax(0, 1fr)",
                columnGap: this.hasSlot(aside) && isAsideOpen ? UtilStyle.Css_Margin(size) : "0px",
                flex: "1 1 auto",
                minWidth: "0",
                minHeight: "0",
                width: "100%",
            }),
            [bind.prop_aside, bind.prop_asideWidth, CoreConfig.Settings.SizeName.observable(), this._ASIDE_IS_OPEN, CoreConfig.Settings.DirectionRtl.observable()],
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: {...attrs},
            stylesBind: bodyStyles as any,
            children: [
                this.executeSchemaPart(Schemas.CONTENT.part, {}),
                this.executeSchemaPart(Schemas.ASIDE.part, {}),
            ],
        });
    }

    private renderSlot(
        attrs: PartAttrDefault,
        slot: any,
        alwaysRender = false,
        withSizePadding = false,
        workflowChildName?: string,
    ): CoreReactive.App {
        const slotStyles = withSizePadding
            ? CoreObservable.App.computed(
                (sizeName: any, directionRtl: boolean) => ({
                    minWidth: "0",
                    padding: UtilStyle.Css_Padding(sizeName),
                    direction: directionRtl ? "rtl" : "ltr",
                }),
                [CoreConfig.Settings.SizeName.observable(), CoreConfig.Settings.DirectionRtl.observable()],
                this.getScope(),
            )
            : {minWidth: "0"};

        return CoreObservable.App.conditionWhen(
            [slot],
            (value: any) => alwaysRender || this.hasSlot(value),
            () => CoreReactive.App.section({
                attrs: {...attrs},
                styles: {
                    flex: "0 0 auto",
                    position: "relative",
                    minWidth: "0",
                    minHeight: "0",
                    ...(attrs["data-part-name"] === Schemas.SETTING.part ? {height: "100%"} : {}),
                    overflow: "visible",
                },
                stylesBind: slotStyles as any,
                children: [this.renderWorkflowSlot(this.resolveSlot(slot), workflowChildName) ?? ""],
            }),
            () => {
                if (workflowChildName) this.clearWorkflowChildSlot(workflowChildName);
                return null;
            },
            this.getScope(),
        ) as any;
    }

    private renderAside(
        attrs: PartAttrDefault,
        content: any,
        workflowChildName: string,
    ): CoreReactive.App {
        return CoreObservable.App.conditionWhen(
            [content],
            (value: any) => this.hasSlot(value),
            () => {
                const direction = CoreObservable.App.computed(
                    (directionRtl: boolean) => directionRtl ? SidebarDirection.RTL : SidebarDirection.LTR,
                    [CoreConfig.Settings.DirectionRtl.observable()],
                    this.getScope(),
                );
                const asideStyles = CoreObservable.App.computed(
                    (isOpen: boolean, directionRtl: boolean, asideWidth: string) => ({
                        position: isOpen ? "sticky" : "absolute",
                        top: "0px",
                        direction: directionRtl ? "rtl" : "ltr",
                        left: !isOpen && !directionRtl ? "0px" : "auto",
                        right: !isOpen && directionRtl ? "0px" : "auto",
                        alignSelf: isOpen ? "start" : "auto",
                        width: isOpen ? "auto" : asideWidth || UtilStyle.Css_SizeUnit(25, UtilConst.Units.PERCENT),
                        minWidth: "0",
                        height: "100%",
                        maxHeight: isOpen ? "100vh" : "none",
                        minHeight: isOpen ? "0" : "240px",
                        overflow: isOpen ? "visible" : "hidden",
                    }),
                    [this._ASIDE_IS_OPEN, CoreConfig.Settings.DirectionRtl.observable(), this._COMPONENT_PROPS_BIND.prop_asideWidth],
                    this.getScope(),
                );
                const sidebar = new ComponentSidebar.Component({
                    prop_sidebarContent: this.renderWorkflowSlot(this.resolveSlot(content), workflowChildName),
                    prop_sidebarDirection: direction,
                    prop_sidebarWidth: UtilStyle.Css_SizeUnit(100, UtilConst.Units.PERCENT),
                    prop_sidebarIsOpen: this._ASIDE_IS_OPEN,
                    prop_sidebarDuration: 150,
                    prop_delayOpen: 50,
                    prop_delayClose: 0,
                    prop_sidebarBtnOpenHas: true,
                    prop_blurHas: false,
                    styles: {height: "100%"},
                    prop_structureStyles: {
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        minHeight: "240px",
                        overflow: "visible",
                    },
                } as any, {} as any);
                const sidebarElement = (sidebar as any).getReactiveElement?.() ?? sidebar.getElement();

                return CoreReactive.App.section({
                    attrs: {...attrs},
                    stylesBind: asideStyles as any,
                    children: [sidebarElement],
                });
            },
            () => {
                this.clearWorkflowChildSlot(workflowChildName);
                return null;
            },
            this.getScope(),
        ) as any;
    }

    private hasSlot(value: any): boolean {
        const resolved = this.resolveSlot(value);
        return resolved != null && (typeof resolved !== "string" || resolved.trim().length > 0);
    }

    private resolveSlot(value: any): any {
        return value instanceof CoreObservable.App ? value.get() : value;
    }
}
