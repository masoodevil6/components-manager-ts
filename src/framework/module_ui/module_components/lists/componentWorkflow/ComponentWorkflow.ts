import * as CoreComponents from "@/core_components";
import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreLanguage from "@/core_languages";
import * as CoreConfig from "@/core_configs";
import * as CoreEvent from "@/core_event";
import {Keys as WorkflowKeys} from "../../../module_categories/languages/keys/components/workflow";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import * as UiIcons from "@/ui_icons";
import {ComponentMenuMore} from "../componentMenuMore/ComponentMenuMore";
import {MenuMoreOrientation} from "../componentMenuMore/Props";
import {ComponentButton} from "../componentButton/ComponentButton";
import {ComponentWindow} from "../componentWindow/ComponentWindow";
import {ComponentWindowConfirm} from "../componentWindowConfirm/ComponentWindowConfirm";
import {ComponentMessagePosition} from "../componentMessagePosition/ComponentMessagePosition";
import {ComponentTabs} from "../componentTabs/ComponentTabs";
import {ComponentCollapse} from "../componentCollapse/ComponentCollapse";
import {ComponentInput} from "../componentInput/ComponentInput";
import {ComponentInputDescription} from "../componentInputDescription/ComponentInputDescription";
import {ComponentInputAcl} from "../componentInputAcl/ComponentInputAcl";
import {ComponentInputIcon} from "../componentInputIcon/ComponentInputIcon";
import {ComponentInputSelectOption} from "../componentInputSelectOption/ComponentInputSelectOption";
import type {InputIconValue} from "../componentInputIcon/Props";
import {loadInputIcon} from "../componentInputIcon/Catalog";
import {CreateIcon} from "../../../module_icons/basic/methods";
import {Definition as ChooseIcon} from "../../../module_icons/src/fileApplication/Definition";
import {AclSourceType} from "../componentInputAcl/Props";
import {ComponentTableEdit} from "../componentTableEdit/ComponentTableEdit";
import type {TableEditColumn, TableEditRow, TableEditValue} from "../componentTableEdit/Types";
import ComponentMessages from "../componentMessages/ComponentMessages";
import {MessageTypes} from "../componentMessages/Props";
import {COMPONENT_REGISTRY_CATALOG} from "../componentElementCreator/ComponentRegistryMetadata";
import type {TStepRef, TEmitHandler} from "@/core_event";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {ComponentMouseScroller} from "../componentMouseScroller/ComponentMouseScroller";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import {Definition} from "./Definition";
import {Props, PropsType, PropsConfigType} from "./Props";
import type {WorkflowConfig} from "./Props";
import {Methods, type MethodsType, type MethodsConfigType} from "./Methods";
import type {WorkflowConfigEditor} from "./ConfigEditor";
import {Schemas, SchemasType} from "./Schemas";
import type {WorkflowField, WorkflowSchema} from "./WorkflowSchema";
import {WORKFLOW_ANYWAY_CONDITION, type WorkflowRouteCondition} from "./WorkflowSchema";
import {DEFAULT_WORKFLOW_STEP_TYPES} from "./Program";
import type {WorkflowStepType, WorkflowStepGroup, WorkflowProgram, WorkflowProgramEditor, WorkflowProgress} from "./Program";
import {validateWorkflowConditions} from "./Conditions";
import type {TabType} from "../componentTabs/Props";
import {validateWorkflowProgress} from "./WorkflowSchema";
import {WORKFLOW_KEY_SECTIONS, validateWorkflowKeys, type WorkflowKeys as WorkflowMessageKeys, type WorkflowKeySection} from "./WorkflowSchema";
import {createWorkflowSchemaEnvelope, isWorkflowSettingValue, parseWorkflowSchemaInput, WORKFLOW_SCHEMA_MAX_BYTES, WorkflowSchemaValidationError, type WorkflowSchemaImportOptions} from "./WorkflowSchema";
import {Definition as MenuDownloadIcon} from "../../../module_icons/src/menuDownload/Definition";
import {Definition as MenuUploadIcon} from "../../../module_icons/src/menuUpload/Definition";
import {Definition as ShapePlayIcon} from "../../../module_icons/src/shapePlay/Definition";
import {Definition as FileSettingIcon} from "../../../module_icons/src/fileSetting/Definition";
import {toStartFormField} from "./StartForm";
import {CustomFormMode, CustomFormFieldType} from "../componentCustomForm/Props";
import type {ComponentCustomForm} from "../componentCustomForm/ComponentCustomForm";
import "./Palette.css";

export class ComponentWorkflow extends CoreComponents.App<PropsType & Record<string, any>, SchemasType, any, MethodsType, CoreComponents.ComponentWorkflow> {
    protected _COMPONENT_DEFINITION = Definition;
    protected _COMPONENT_PATTERN = CoreComponents.DefineProp<PropsType & Record<string, any>>({
        ...ComponentStructureTrait.props,
        ...Props,
    });
    protected _COMPONENT_SCHEMA = CoreComponents.DefineSchema<SchemasType, PropsType & Record<string, any>>(Schemas);
    protected _COMPONENT_METHODS = CoreComponents.DefineMethod<MethodsType, PropsType & Record<string, any>>(Methods as any);
    private _MOUSE_SCROLLER: ComponentMouseScroller | null = null;
    private _STEP_TYPES: WorkflowStepType[] = DEFAULT_WORKFLOW_STEP_TYPES;
    private _STEP_GROUPS: WorkflowStepGroup[] = [];
    private _PALETTE: CoreReactive.App | null = null;
    private _PALETTE_GROUP_HOST: CoreReactive.App | null = null;
    private _PALETTE_GROUPS: Array<{id: string; collapse: ComponentCollapse; menu: ComponentMenuMore}> = [];
    private _PALETTE_OPEN = new Map<string, boolean>();
    private _PALETTE_QUERY = "";
    private _PALETTE_FILTERED = false;
    private _SHAPE_BUTTONS = new Map<NonNullable<PropsType["prop_workflowSelectedShape"]>, HTMLButtonElement>();
    private _SELECTED_SHAPE = new CoreObservable.App<PropsType["prop_workflowSelectedShape"]>(null);
    private _BOARD: CoreReactive.App | null = null;
    private _BOARD_CONTENT: SVGGElement | null = null;
    private _BOARD_SHAPES: SVGGElement | null = null;
    private _BOARD_POINTER_START: {x: number; y: number} | null = null;
    private _BOARD_DRAGGED = false;
    private _BOARD_NODE_ID = 0;
    private _BOARD_ROUTE_ID = 0;
    private _SCHEMA_UPLOAD_GENERATION = 0;
    private _SCHEMA_DISPOSED = false;
    private _SCHEMA_ERROR = new CoreObservable.App("");
    private _SCHEMA_ERROR_MESSAGE: ComponentMessagePosition | null = null;
    private _SCHEMA_MENU: ComponentMenuMore | null = null;
    private _TOOLBAR_TITLE = new CoreObservable.App("");
    private _SETTINGS_WINDOW: ComponentWindow | null = null;
    private _SETTINGS_TABS: ComponentTabs | null = null;
    private _PUBLIC_FORM: ComponentCustomForm | null = null;
    private _SETTINGS_MESSAGES: ComponentMessages | null = null;
    private _CONFIG_EDITOR: WorkflowConfigEditor | null = null;
    private _CONFIG_EDITOR_GENERATION = 0;
    private _RENDER_BUTTON: ComponentButton | null = null;
    private _RENDER_WINDOW: ComponentWindow | null = null;
    private _RENDER_FORM: ComponentCustomForm | null = null;
    private _RENDER_CONFIG_SELECTOR: ComponentInputAcl | null = null;
    private _RENDER_CONFIG_ID: string | null = null;
    private _RENDER_BODY: CoreReactive.App | null = null;
    private _RENDER_GENERATION = 0;
    private _BOARD_WIDTH = 2400;
    private _BOARD_HEIGHT = 1600;
    private _HAS_START_NODE = false;
    private _SELECTED_NODE: SVGSVGElement | null = null;
    private _NODE_MENU: ComponentMenuMore | null = null;
    private _NODE_ICON_INPUT: ComponentInputIcon | null = null;
    private _NODE_MENU_HOST: HTMLElement | null = null;
    private _MENU_TARGET_TYPE: string | null = null;
    private _NODE_WINDOW: ComponentWindow | ComponentWindowConfirm | null = null;
    private _NODE_SETTINGS_TABS: ComponentTabs | null = null;
    private _NODE_TITLE_INPUT: ComponentInput | null = null;
    private _NODE_DESCRIPTION_INPUT: ComponentInputDescription | null = null;
    private _NODE_FIELD_TABLES: Partial<Record<"config" | "forms" | "response", ComponentTableEdit>> = {};
    private _NODE_KEY_TABLES: Partial<Record<WorkflowKeySection, ComponentTableEdit>> = {};
    private _NODE_KEY_COLLAPSES: ComponentCollapse[] = [];
    private _NODE_SETTINGS_MESSAGES: ComponentMessages | null = null;
    private _NODE_SETTINGS_SCOPE: CoreObservable.Scope | null = null;
    private _NODE_PROGRAM_EDITORS: Array<{program: WorkflowProgram; editor: WorkflowProgramEditor}> = [];
    private _NODE_PROGRESS_DRAFT: WorkflowProgress | null = null;
    private _FIELD_SETTINGS_WINDOWS = new Set<ComponentWindow>();
    private _FIELD_SETTINGS_CLEANUP = new Map<ComponentWindow, () => void>();
    private _NODE_DRAG: {node: SVGSVGElement; pointerId: number; x: number; y: number; offsetX: number; offsetY: number} | null = null;
    private _BOARD_PREVIEW: SVGSVGElement | null = null;
    private _BOARD_POINTER: {x: number; y: number} | null = null;
    private _ROUTE_SOURCE: SVGSVGElement | null = null;
    private _ROUTE_CONDITION: WorkflowRouteCondition | null = null;
    private _ROUTE_CONDITION_INPUT: ComponentInputSelectOption | null = null;
    private _ROUTE_CONDITION_HOST: HTMLDivElement | null = null;
    private _ROUTE_CONDITION_SOURCE: SVGSVGElement | null = null;
    private _ROUTE_PREVIEW: SVGPathElement | null = null;
    private _ROUTES: Array<{id: string; source: SVGSVGElement; target: SVGSVGElement; path: SVGPathElement; hit: SVGPathElement;
        label: SVGTextElement; condition: WorkflowRouteCondition}> = [];
    private _SELECTED_ROUTE: SVGPathElement | null = null;
    private _ROUTE_SELECTION_BORDER: SVGRectElement | null = null;
    private _ROUTE_LAYER: SVGGElement | null = null;

    constructor(
        config?: Partial<StructurePropsType & PropsConfigType>,
        methods?: MethodsConfigType<ComponentWorkflow>,
        identity?: {unique?: TStepRef; emit?: TEmitHandler; events?: Record<string, any> | null},
    ) {
        super("workflow", null);
        const stepTypes = CoreObservable.App.isObservable(config?.prop_stepTypes)
            ? config.prop_stepTypes.get() : config?.prop_stepTypes ?? DEFAULT_WORKFLOW_STEP_TYPES;
        this.validateStepTypes(stepTypes);
        this._STEP_TYPES = stepTypes;
        const groups = CoreObservable.App.isObservable(config?.prop_stepGroups)
            ? config.prop_stepGroups.get() : config?.prop_stepGroups ?? [];
        this.validateStepGroups(groups);
        this._STEP_GROUPS = groups;
        const initialContent = CoreObservable.App.isObservable(config?.prop_content)
            ? config.prop_content.get()
            : config?.prop_content;
        this.validateBoardContent(initialContent);
        const initialSelectedShape = CoreObservable.App.isObservable(config?.prop_workflowSelectedShape)
            ? config?.prop_workflowSelectedShape.get()
            : config?.prop_workflowSelectedShape ?? null;
        this._SELECTED_SHAPE.set(initialSelectedShape as PropsType["prop_workflowSelectedShape"]);
        const sideBarContent = config?.prop_sideBarContent !== undefined
            ? config.prop_sideBarContent
            : this.renderShapePalette();

        this.renderComponent({
            ...config,
            prop_sideBarContent: sideBarContent,
            prop_sideBarTopContent: config?.prop_sideBarTopContent !== undefined
                ? config.prop_sideBarTopContent
                : this.renderSchemaToolbar(),
            prop_sideBarBottomContent: config?.prop_sideBarBottomContent !== undefined
                ? config.prop_sideBarBottomContent
                : this.renderBottomToolbar(),
            styles: {width: "calc(100vw - 100px)", height: "calc(100dvh - 100px)", margin: "auto", ...config?.styles},
            prop_structureStyles: {height: "100%", ...config?.prop_structureStyles},
        } as any, methods as any, identity?.events ?? null, identity?.unique, identity?.emit);

        this._COMPONENT_PROPS_BIND.prop_workflowSelectedShape.subscribe((shape) => {
            if (shape && !this.getPaletteTypes().some((entry) => entry.id === shape)) {
                this.set("prop_workflowSelectedShape", null);
                return;
            }
            if (shape === "start" && this._HAS_START_NODE) {
                this.set("prop_workflowSelectedShape", null);
                return;
            }
            this._SELECTED_SHAPE.set(shape);
            if (shape) this.cancelRoute();
        }, this.getScope());
        this._SELECTED_SHAPE.subscribe((shape) => this.updateSelectedShapeStyles(shape), this.getScope());
        this.updateSelectedShapeStyles(initialSelectedShape as PropsType["prop_workflowSelectedShape"]);
        this.updateBoardContent(initialContent);
        this._COMPONENT_PROPS_BIND.prop_content.subscribe((content) => this.updateBoardContent(content), this.getScope());
        this._TOOLBAR_TITLE.set(this.get("prop_workflowTitle"));
        this._COMPONENT_PROPS_BIND.prop_workflowTitle.subscribe((title) => this._TOOLBAR_TITLE.set(title), this.getScope());
        this._COMPONENT_PROPS_BIND.prop_configs.subscribe((configs) => {
            this._CONFIG_EDITOR?.setConfigs(configs);
            if (this._RENDER_CONFIG_SELECTOR) {
                this.updateRenderConfigs();
                this.renderStartForm();
            }
        }, this.getScope());
        this._COMPONENT_PROPS_BIND.prop_stepTypes.subscribe((types) => {
            this.validateStepTypes(types);
            this.cancelRoute();
            this.closeNodeWindow();
            this._STEP_TYPES = types;
            this.set("prop_workflowSelectedShape", null);
            this.refreshStepTypes();
        }, this.getScope());
        this._COMPONENT_PROPS_BIND.prop_stepGroups.subscribe((groups) => {
            this.validateStepGroups(groups);
            this._STEP_GROUPS = groups;
            this.refreshPalette();
        }, this.getScope());
        CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.groups.system).subscribe(() => {
            const keys = WorkflowKeys.category.components.workflow.groups;
            for (const {id, collapse} of this._PALETTE_GROUPS) {
                if (id === "system" || id === "other") collapse.set("prop_collapseTitle", CoreLanguage.App.translate(keys[id]).get());
            }
            if (this._PALETTE_QUERY) this.refreshPalette();
        }, this.getScope());
        CoreConfig.Settings.DirectionRtl.observable().subscribe(() => {
            for (const node of this._BOARD_SHAPES?.querySelectorAll<SVGSVGElement>("[data-workflow-node]") ?? []) {
                this.updateNodeTypeIconPosition(node);
            }
        }, this.getScope());
        const viewport = this._MOUSE_SCROLLER?.getElement().querySelector<HTMLElement>(".ms-scroller-hidden");
        if (viewport) {
            const expandBoard = () => {
                this.expandBoardToViewport(viewport);
                this.updateNodeMenuPosition();
            };
            viewport.addEventListener("scroll", expandBoard);
            this.getScope().track(() => viewport.removeEventListener("scroll", expandBoard));
            this._COMPONENT_PROPS_BIND.prop_zoom.subscribe(expandBoard, this.getScope());
            if (typeof ResizeObserver !== "undefined") {
                const observer = new ResizeObserver(expandBoard);
                observer.observe(viewport);
                this.getScope().track(() => observer.disconnect());
            }
            expandBoard();
        }
        const updateMenuPosition = () => {
            this.updateNodeMenuPosition();
            this.positionRouteConditionMenu();
        };
        window.addEventListener("resize", updateMenuPosition);
        window.addEventListener("scroll", updateMenuPosition, true);
        this.getScope().track(() => {
            window.removeEventListener("resize", updateMenuPosition);
            window.removeEventListener("scroll", updateMenuPosition, true);
        });
        this._COMPONENT_PROPS_BIND.prop_workflowSelectedNode.subscribe((id) => {
            const node = Array.from(this._BOARD_SHAPES?.querySelectorAll<SVGSVGElement>("[data-workflow-node]") ?? [])
                .find((node) => node.getAttribute("data-workflow-node") === id) ?? null;
            this.selectBoardNode(node);
        }, this.getScope());
        const cancelSelection = (event: KeyboardEvent) => {
            if (event.key === "Escape" && this._ROUTE_CONDITION_INPUT) {
                event.preventDefault();
                this.cancelRoute();
                return;
            }
            if (this._NODE_ICON_INPUT?.getElement().querySelector('[aria-haspopup="dialog"][aria-expanded="true"]')) return;
            if (event.key === "Delete") {
                const target = event.target instanceof Element ? event.target : null;
                if (event.defaultPrevented || event.repeat || event.ctrlKey || event.altKey || event.metaKey
                    || this._NODE_WINDOW || target?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]')) return;
                if (this._SELECTED_ROUTE) {
                    event.preventDefault();
                    this.openRouteDeleteWindow(this._SELECTED_ROUTE);
                } else if (this._SELECTED_NODE) {
                    event.preventDefault();
                    this.openNodeWindow(this._SELECTED_NODE, true);
                }
                return;
            }
            if (event.key === "Escape" && this._SELECTED_ROUTE) {
                event.preventDefault();
                this.selectRoute(null);
                return;
            }
            if (event.key === "Escape" && this._ROUTE_SOURCE) {
                event.preventDefault();
                this.cancelRoute();
                return;
            }
            if (event.key === "Escape" && (this._SELECTED_SHAPE.get() || this._SELECTED_NODE)) {
                event.preventDefault();
                this.set("prop_workflowSelectedShape", null);
                this.selectBoardNode(null);
            }
        };
        document.addEventListener("keydown", cancelSelection);
        this.getScope().track(() => document.removeEventListener("keydown", cancelSelection));
        const dismissConditionMenu = (event: MouseEvent) => {
            if (!this._ROUTE_CONDITION_HOST || !(event.target instanceof Element)) return;
            if (this._ROUTE_CONDITION_HOST.contains(event.target)
                || this._ROUTE_CONDITION_SOURCE?.querySelector('[data-workflow-port="sender"]')?.contains(event.target)
                || event.target.closest("[data-float-menu-scroll-content]")) return;
            this.cancelRoute();
        };
        document.addEventListener("click", dismissConditionMenu);
        this.getScope().track(() => document.removeEventListener("click", dismissConditionMenu));
        const labels = WorkflowKeys.category.components.workflow;
        CoreLanguage.App.translate(labels.route.anyway).subscribe(() => {
            this.updateRoutes();
            this.updateRouteConditionOptions();
        }, this.getScope());
        for (const key of [labels.actions.settings, labels.actions.icon, labels.actions.deleteNode, labels.actions.deleteRoute]) {
            CoreLanguage.App.translate(key).subscribe(() => {
                this._MENU_TARGET_TYPE = null;
                this.updateNodeMenuPosition();
            }, this.getScope());
        }
        CoreLanguage.App.translate(labels.transfer.invalid).subscribe((message) => {
            if (this._SCHEMA_ERROR.get()) this._SCHEMA_ERROR.set(message);
        }, this.getScope());
        for (const shape of ["start", "linear", "end"] as const) {
            CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.stages[shape]).subscribe((label) => {
                const stepType = shape === "linear" ? "process" : shape;
                if (this._STEP_TYPES.find((entry) => entry.id === stepType)?.name) return;
                const button = this._SHAPE_BUTTONS.get(stepType);
                button?.setAttribute("aria-label", label);
                button?.setAttribute("title", label);
                const caption = button?.querySelector("span");
                if (caption) caption.textContent = label;
                button?.querySelector("svg")?.setAttribute("aria-label", label);
                const nodes = this._BOARD_SHAPES?.querySelectorAll(`[data-workflow-node-shape="${shape}"]`) ?? [];
                for (const node of nodes) {
                    const id = node.getAttribute("data-workflow-step-type") ?? stepType;
                    if (id !== stepType) continue;
                    if (!node.hasAttribute("data-workflow-custom-title")) this.updateNodeTitle(node, label);
                }
                if (this._BOARD_PREVIEW?.getAttribute("data-workflow-preview") === shape) this.updateNodeTitle(this._BOARD_PREVIEW, label);
            }, this.getScope());
        }
    }

    dispose(): void {
        this._SCHEMA_DISPOSED = true;
        this._SCHEMA_ERROR_MESSAGE?.dispose();
        this._SCHEMA_ERROR_MESSAGE = null;
        this._CONFIG_EDITOR_GENERATION++;
        this._CONFIG_EDITOR?.dispose();
        this._CONFIG_EDITOR = null;
        this._PUBLIC_FORM?.dispose();
        this._PUBLIC_FORM?.getScope().dispose();
        this._PUBLIC_FORM = null;
        this._SETTINGS_MESSAGES?.dispose();
        this._SETTINGS_MESSAGES?.getScope().dispose();
        this._SETTINGS_MESSAGES = null;
        this._SETTINGS_TABS?.dispose();
        this._SETTINGS_TABS?.getScope().dispose();
        this._SETTINGS_TABS = null;
        this._RENDER_GENERATION++;
        this._RENDER_FORM?.dispose();
        this._RENDER_FORM = null;
        this._RENDER_CONFIG_SELECTOR?.dispose();
        this._RENDER_CONFIG_SELECTOR?.getScope().dispose();
        this._RENDER_CONFIG_SELECTOR = null;
        this._SCHEMA_UPLOAD_GENERATION++;
        this._SETTINGS_WINDOW?.getElement().remove();
        this._SETTINGS_WINDOW?.dispose();
        this._SETTINGS_WINDOW?.getScope().dispose();
        this._SETTINGS_WINDOW = null;
        this._RENDER_WINDOW?.getElement().remove();
        this._RENDER_WINDOW?.dispose();
        this._RENDER_WINDOW?.getScope().dispose();
        this._RENDER_WINDOW = null;
        this._RENDER_BODY = null;
        this._RENDER_BUTTON?.dispose();
        this._RENDER_BUTTON?.getScope().dispose();
        this._RENDER_BUTTON = null;
        this._SCHEMA_MENU?.dispose();
        this._SCHEMA_MENU?.getScope().dispose();
        this._SCHEMA_MENU = null;
        this.selectRoute(null);
        this.cancelRoute();
        this._ROUTES = [];
        this.finishNodeDrag();
        this.closeNodeWindow();
        this.disposeNodeIconInput();
        this._NODE_MENU?.dispose();
        this._NODE_MENU?.getScope().dispose();
        this._NODE_MENU = null;
        this._NODE_MENU_HOST?.remove();
        this._NODE_MENU_HOST = null;
        this._BOARD_PREVIEW?.remove();
        this._BOARD_PREVIEW = null;
        this.disposeMouseScroller();
        this.disposePaletteGroups();
        this._SHAPE_BUTTONS.clear();
        this._BOARD_POINTER_START = null;
        this.getScope().dispose();
    }

    private renderBottomToolbar(): CoreReactive.App {
        this._RENDER_BUTTON = new ComponentButton({
            prop_btnTitle: "render",
            prop_btnIcon: ShapePlayIcon,
            prop_btnStyles: CoreConfig.Settings.SizeName.observable().map(
                (size) => ({marginTop: UtilStyle.Css_Margin(size)}),
                this.getScope(),
            ),
        }, {
            CLICK: (event: Event) => {
                if (this._SCHEMA_DISPOSED) return;
                if (!this._RENDER_WINDOW) {
                    this._RENDER_CONFIG_SELECTOR = new ComponentInputAcl({
                        prop_type: AclSourceType.STATIC,
                        prop_multiSelect: false,
                        prop_title: CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.configs.select).get(),
                        prop_labelTitle: CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.configs.select).get(),
                    }, {
                        CHANGE: (_event, _data, args) => {
                            const id = args?.VALUE?.[0]?.id;
                            this._RENDER_CONFIG_ID = typeof id === "string" ? id : null;
                            this.renderStartForm();
                        },
                    });
                    this._RENDER_CONFIG_SELECTOR.getElement().setAttribute("data-workflow-render-config-selector", "");
                    this._RENDER_BODY = CoreReactive.App.section({
                        attrs: {"data-workflow-render-form": ""},
                    });
                    this._RENDER_WINDOW = new ComponentWindow({
                        prop_title: "render",
                        prop_isVisible: true,
                        prop_body: CoreReactive.App.section({
                            className: ["p-3", "d-flex", "flex-column", "gap-3"],
                            children: [this._RENDER_CONFIG_SELECTOR.getElement(), this._RENDER_BODY],
                        }),
                    });
                    this._RENDER_WINDOW.getElement().setAttribute("data-workflow-render-window", "");
                    document.body.appendChild(this._RENDER_WINDOW.getElement());
                }
                this.updateRenderConfigs();
                this.renderStartForm();
                this._RENDER_WINDOW.call_open(event);
            },
        });
        return CoreReactive.App.section({
            attrs: {"data-workflow-bottom-toolbar": ""},
            className: ["d-flex", "align-items-center", "justify-content-end", "gap-2", "h-100", "px-2"],
            children: [this._RENDER_BUTTON.getReactiveElement() as CoreReactive.App],
        });
    }

    private updateRenderConfigs(): void {
        const configs = this.get("prop_configs");
        const selected = configs.find((config) => config.id === this._RENDER_CONFIG_ID);
        this._RENDER_CONFIG_ID = selected?.id ?? null;
        this._RENDER_CONFIG_SELECTOR?.set("prop_list", configs.map((config) => ({id: config.id, name: config.title})));
        this._RENDER_CONFIG_SELECTOR?.set("prop_value", selected ? [{id: selected.id, name: selected.title}] : []);
    }

    private renderStartForm(): void {
        const generation = ++this._RENDER_GENERATION;
        this._RENDER_FORM?.dispose();
        this._RENDER_FORM = null;
        const start = this.call_getSchema().nodes.find((node) => node.type === "start");
        const config = this.get("prop_configs").find((config) => config.id === this._RENDER_CONFIG_ID);
        const renderConfig: WorkflowConfig | null = config ? JSON.parse(JSON.stringify(config)) : null;
        const labels = WorkflowKeys.category.components.workflow.render;
        const body = this._RENDER_BODY!;
        body.getElement().replaceChildren();
        body.getElement().removeAttribute("role");
        if (!start || !start.forms?.length) {
            body.getElement().textContent = CoreLanguage.App.translate(start ? labels.noFields : labels.noStart).get();
            return;
        }
        const dispatcher = CoreEvent.getDispatcherFor(this.getComponentWorkflow());
        void import("../componentCustomForm/ComponentCustomForm").then(({ComponentCustomForm}) => {
            if (this._SCHEMA_DISPOSED || generation !== this._RENDER_GENERATION) return;
            CoreEvent.withDispatcher(dispatcher, () => {
                const form = new ComponentCustomForm({
                    prop_customFormMode: CustomFormMode.RUN,
                    prop_customFormGroups: [{
                        id: start.id,
                        title: start.title,
                        bodyIsOpen: true,
                        columns: 1,
                        fields: start.forms!.map(toStartFormField),
                    }],
                    prop_customFormFormOptions: {prop_runFetch: false, prop_data: {CONFIG: renderConfig}},
                });
                this._RENDER_FORM = form;
                body.getElement().replaceChildren(form.getElement());
            });
        }).catch((error) => {
            if (this._SCHEMA_DISPOSED || generation !== this._RENDER_GENERATION) return;
            body.getElement().setAttribute("role", "alert");
            body.getElement().textContent = CoreLanguage.App.translate(labels.failed).get();
            console.error("[ComponentWorkflow] Could not render the Start form.", error);
        });
    }

    override getElement(): HTMLElement {
        return super.getElement() as HTMLElement;
    }

    private disposeMouseScroller(): void {
        this._MOUSE_SCROLLER?.dispose();
        this._MOUSE_SCROLLER?.getScope().dispose();
        this._MOUSE_SCROLLER = null;
    }

    private renderShapePalette(): CoreReactive.App {
        const keys = WorkflowKeys.category.components.workflow.groups;
        this._PALETTE_GROUP_HOST = CoreReactive.App.div({styles: {display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "8px"}});
        this._PALETTE = CoreReactive.App.div({
            attrs: {role: "group", "data-workflow-palette": ""},
            attrsBind: {"aria-label": CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.palette)},
            styles: {
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                maxHeight: "100%",
                overflowY: "auto",
                padding: "8px",
            },
            children: [CoreReactive.App.input({
                attrs: {type: "search", "data-workflow-stage-search": ""},
                attrsBind: {"aria-label": CoreLanguage.App.translate(keys.search), placeholder: CoreLanguage.App.translate(keys.search)},
                className: ["form-control"],
                styles: {width: "100%", minWidth: "0", boxSizing: "border-box"},
                on: {input: (event: Event) => {
                    this._PALETTE_QUERY = (event.target as HTMLInputElement).value.trim().toLocaleLowerCase();
                    this.refreshPalette();
                }},
            }), this._PALETTE_GROUP_HOST],
        });
        this.refreshPalette();
        return this._PALETTE;
    }

    private disposePaletteGroups(): void {
        for (const {menu, collapse} of this._PALETTE_GROUPS) {
            menu.dispose();
            menu.getScope().dispose();
            collapse.dispose();
            collapse.getScope().dispose();
        }
        this._PALETTE_GROUPS = [];
        this._SHAPE_BUTTONS.clear();
    }

    private refreshPalette(): void {
        if (!this._PALETTE_GROUP_HOST) return;
        if (!this._PALETTE_FILTERED) {
            for (const {id, collapse} of this._PALETTE_GROUPS) this._PALETTE_OPEN.set(id, collapse.get("prop_collapseBodyIsOpen"));
        }
        this.disposePaletteGroups();
        this._PALETTE_FILTERED = Boolean(this._PALETTE_QUERY);
        const keys = WorkflowKeys.category.components.workflow.groups;
        const definitions = [
            {id: "system", title: CoreLanguage.App.translate(keys.system).get()},
            ...this._STEP_GROUPS,
            {id: "other", title: CoreLanguage.App.translate(keys.other).get()},
        ];
        const groupIds = new Set(this._STEP_GROUPS.map((group) => group.id));
        const children: HTMLElement[] = [];
        for (const group of definitions) {
            const types = this.getPaletteTypes().filter((type) => {
                if (type.id === "start" && this._HAS_START_NODE) return false;
                const groupId = type.id === "start" || type.id === "end" ? "system"
                    : type.groupId && groupIds.has(type.groupId) ? type.groupId : "other";
                return groupId === group.id && (!this._PALETTE_QUERY ||
                    `${type.id} ${this.getStageTitle(type.id)}`.toLocaleLowerCase().includes(this._PALETTE_QUERY));
            });
            if (!types.length) continue;
            const menu = new ComponentMenuMore({
                prop_orientation: MenuMoreOrientation.VERTICAL,
                prop_items: types.map((type) => ({
                    id: type.id, title: this.getStageTitle(type.id),
                    renderSelector: (root: HTMLElement) => {
                        const button = root.querySelector<HTMLButtonElement>("button")!;
                        const label = this.getStageTitle(type.id);
                        button.setAttribute("data-workflow-shape", type.id);
                        button.setAttribute("aria-label", label);
                        button.setAttribute("title", label);
                        button.setAttribute("aria-pressed", String(this._SELECTED_SHAPE.get() === type.id));
                        const icon = this.renderShapeIcon(type.id, label, this._SELECTED_SHAPE.get() === type.id).getElement();
                        icon.style.width = "32px";
                        icon.style.height = "26px";
                        icon.style.flexShrink = "0";
                        button.replaceChildren(icon, CoreReactive.App.span({children: [label], styles: {minWidth: "0", overflow: "hidden", textOverflow: "ellipsis"}}).getElement());
                        this._SHAPE_BUTTONS.set(type.id, button);
                        return CoreReactive.App.div({attrs: {"data-workflow-shape-item": type.id}, styles: {width: "100%", minWidth: "0"}, children: [root]});
                    },
                })),
            }, {SELECT_ITEM: (_event, {ITEM}) => {
                if (ITEM.id === "start" && this._HAS_START_NODE) return;
                this.set("prop_workflowSelectedShape", ITEM.id);
            }});
            const collapse = new ComponentCollapse({
                prop_collapseTitle: group.title,
                prop_collapseTitleWidth: "auto",
                prop_collapseTitleStyles: {minWidth: "0", flex: "1", overflow: "hidden", textOverflow: "ellipsis"},
                prop_collapseBody: menu.getReactiveElement(),
                prop_collapseBodyIsOpen: this._PALETTE_QUERY ? true : this._PALETTE_OPEN.get(group.id) ?? true,
                prop_collapseBodyStyles: {padding: "0", overflowX: "hidden"},
            });
            collapse.getElement().setAttribute("data-workflow-stage-group", group.id);
            this._PALETTE_GROUPS.push({id: group.id, menu, collapse});
            children.push(collapse.getElement() as HTMLElement);
        }
        if (!children.length) children.push(CoreReactive.App.div({
            attrs: {role: "status", "data-workflow-stage-empty": ""},
            propsBind: {textContent: CoreLanguage.App.translate(keys.noResults)},
        }).getElement());
        this._PALETTE_GROUP_HOST.getElement().replaceChildren(...children);
    }

    private getPaletteTypes(): WorkflowStepType[] {
        return [this._STEP_TYPES.find((entry) => entry.id === "start") ?? {id: "start"},
            ...this._STEP_TYPES.filter((entry) => entry.id !== "start" && entry.id !== "end"),
            this._STEP_TYPES.find((entry) => entry.id === "end") ?? {id: "end"}];
    }

    private refreshStepTypes(): void {
        this.refreshPalette();
        for (const node of this._BOARD_SHAPES?.querySelectorAll<SVGSVGElement>("[data-workflow-node]") ?? []) {
            this.markUnknownStepType(node);
            const id = node.getAttribute("data-workflow-step-type") ??
                (node.getAttribute("data-workflow-node-shape") === "linear" ? "process" : node.getAttribute("data-workflow-node-shape")!);
            const body = this.renderShapeIcon(id, this.getStageTitle(id), true, true).getElement()
                .querySelector<SVGElement>("[data-workflow-node-shape-body]");
            if (body) {
                node.querySelector("[data-workflow-node-shape-body]")?.replaceWith(body);
                this.updateNodeTypeIconPosition(node);
            }
            if (!node.hasAttribute("data-workflow-custom-title")) this.updateNodeTitle(node, this.getStageTitle(id));
        }
    }

    private markUnknownStepType(node: SVGSVGElement): void {
        const id = node.getAttribute("data-workflow-step-type") ??
            (node.getAttribute("data-workflow-node-shape") === "linear" ? "process" : node.getAttribute("data-workflow-node-shape")!);
        const unknown = !this.getPaletteTypes().some((entry) => entry.id === id);
        node.toggleAttribute("data-workflow-unknown-step-type", unknown);
        if (unknown) node.setAttribute("title", CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.settings.unknownStepType, {id}).get());
        else node.removeAttribute("title");
    }

    private getShapeColor(selected: boolean): string {
        return UtilStyle.Css_Color(
            selected ? UtilConst.ColorMain.PRIMARY : UtilConst.ColorMain.SHAN,
            UtilConst.ColorGrad.GRADE_1,
        );
    }

    private updateSelectedShapeStyles(selectedShape: PropsType["prop_workflowSelectedShape"]): void {
        if (selectedShape) this.selectRoute(null);
        if (selectedShape) this.cancelRoute();
        if (selectedShape) this.selectBoardNode(null);
        this.updateBoardMode();
        const sidebar = this._MOUSE_SCROLLER?.getElement().querySelector<HTMLElement>('[data-part-name="part-border-content-sidebar"]');
        if (sidebar) {
            sidebar.style.visibility = selectedShape ? "hidden" : "";
            sidebar.style.pointerEvents = selectedShape ? "none" : "";
            sidebar.inert = Boolean(selectedShape);
            sidebar.setAttribute("aria-hidden", String(Boolean(selectedShape)));
        }
        this._BOARD_PREVIEW?.remove();
        this._BOARD_PREVIEW = null;
        this.updateBoardPreview();
        this._SHAPE_BUTTONS.forEach((button, shape) => {
            const selected = selectedShape === shape;
            button.setAttribute("aria-pressed", String(selected));
            button.style.color = this.getShapeColor(selected);
            button.querySelector<SVGElement>("svg > circle, svg > rect")
                ?.setAttribute("stroke", this.getShapeColor(selected));
        });
    }

    private getBoardPoint(clientX: number, clientY: number): {x: number; y: number} | null {
        const board = this._BOARD?.getElement() as unknown as SVGSVGElement | undefined;
        const matrix = board?.getScreenCTM?.();
        if (!board || !matrix) return null;
        const point = board.createSVGPoint();
        point.x = clientX;
        point.y = clientY;
        const local = point.matrixTransform(matrix.inverse());
        return Number.isFinite(local.x) && Number.isFinite(local.y) ? local : null;
    }

    private expandBoardToViewport(viewport: HTMLElement): void {
        const rect = viewport.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const point = this.getBoardPoint(rect.right, rect.bottom);
        if (point) this.ensureBoardSize(point.x + 400, point.y + 400);
    }

    private ensureBoardSize(width: number, height: number): void {
        if (!this._BOARD || !Number.isFinite(width) || !Number.isFinite(height)) return;
        const nextWidth = Math.max(this._BOARD_WIDTH, Math.ceil(width / 800) * 800);
        const nextHeight = Math.max(this._BOARD_HEIGHT, Math.ceil(height / 800) * 800);
        if (nextWidth === this._BOARD_WIDTH && nextHeight === this._BOARD_HEIGHT) return;
        this._BOARD_WIDTH = nextWidth;
        this._BOARD_HEIGHT = nextHeight;
        const board = this._BOARD.getElement();
        board.setAttribute("width", String(nextWidth));
        board.setAttribute("height", String(nextHeight));
        board.setAttribute("viewBox", `0 0 ${nextWidth} ${nextHeight}`);
    }

    private positionBoardShape(node: SVGSVGElement, point: {x: number; y: number}): void {
        const x = Math.max(0, point.x - 48);
        const y = Math.max(0, point.y - 36);
        this.ensureBoardSize(x + 96 + 400, y + 72 + 400);
        node.setAttribute("x", String(x));
        node.setAttribute("y", String(y));
        node.setAttribute("width", "96");
        node.setAttribute("height", "72");
        node.style.width = "96px";
        node.style.height = "72px";
        if (node === this._SELECTED_NODE) this.updateNodeMenuPosition();
        this.updateRoutes();
    }

    private updateBoardPreview(): void {
        const shape = this._SELECTED_SHAPE.get();
        if (!shape || !this._BOARD_POINTER || !this._BOARD) {
            this._BOARD_PREVIEW?.remove();
            this._BOARD_PREVIEW = null;
            return;
        }
        const local = this.getBoardPoint(this._BOARD_POINTER.x, this._BOARD_POINTER.y);
        if (!local) return;
        if (!this._BOARD_PREVIEW) {
            const preview = this.renderShapeIcon(shape, "", true, true).getElement() as unknown as SVGSVGElement;
            preview.setAttribute("data-workflow-preview", shape);
            preview.setAttribute("aria-hidden", "true");
            preview.removeAttribute("role");
            preview.style.opacity = "0.4";
            preview.style.pointerEvents = "none";
            preview.querySelectorAll<SVGElement>("[data-workflow-port]").forEach((port) => port.style.pointerEvents = "none");
            this._BOARD_PREVIEW = preview;
            this._BOARD.getElement().appendChild(preview);
        }
        this.positionBoardShape(this._BOARD_PREVIEW, local);
    }

    private validateBoardContent(content: unknown): asserts content is SVGElement | null | undefined {
        if (content == null) return;
        if (!(content instanceof SVGElement)) {
            throw new TypeError("Workflow board content must be an SVG element or null.");
        }
        const elements = [content, ...Array.from(content.querySelectorAll("*"))];
        if (elements.some((element) => element.namespaceURI !== "http://www.w3.org/2000/svg"
            || ["foreignobject", "image", "script"].includes(element.localName.toLowerCase()))) {
            throw new TypeError("Workflow board accepts SVG content only; HTML, canvas and embedded images are not supported.");
        }
    }

    private updateBoardContent(content: unknown): void {
        this.validateBoardContent(content);
        // Clone supplied SVG so callers retain ownership of their original element.
        this._BOARD_CONTENT?.replaceChildren(...(content ? [content.cloneNode(true)] : []));
    }

    private getBoard(): CoreReactive.App {
        if (this._BOARD) return this._BOARD;
        const content = CoreReactive.App.svgG({attrs: {"data-workflow-board-content": ""}});
        const shapes = CoreReactive.App.svgG({attrs: {"data-workflow-board-shapes": ""}});
        const routes = CoreReactive.App.svgG({attrs: {"data-workflow-routes": ""}, styles: {pointerEvents: "none"}});
        this._ROUTE_LAYER = routes.getElement() as unknown as SVGGElement;
        this._BOARD_CONTENT = content.getElement() as unknown as SVGGElement;
        this._BOARD_SHAPES = shapes.getElement() as unknown as SVGGElement;
        this._BOARD = CoreReactive.App.svg({
            attrs: {
                xmlns: "http://www.w3.org/2000/svg",
                "data-workflow-board": "",
                width: "2400",
                height: "1600",
                viewBox: "0 0 2400 1600",
            },
            attrsBind: {"aria-label": CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.board)},
            styles: {display: "block", cursor: this._SELECTED_SHAPE.get() ? "crosshair" : "all-scroll"},
            children: [content, routes, shapes],
            on: {
                pointerdown: (event: PointerEvent) => {
                    if (event.button !== 0 || event.isPrimary === false) return;
                    if (this._ROUTE_SOURCE || (event.target instanceof Element && event.target.closest("[data-workflow-port], [data-workflow-route], [data-workflow-route-hit], [data-workflow-route-label]"))) {
                        event.stopPropagation();
                        return;
                    }
                    this._BOARD_POINTER_START = {x: event.clientX, y: event.clientY};
                    this._BOARD_DRAGGED = false;
                    const target = event.target instanceof Element ? event.target.closest("[data-workflow-node]") : null;
                    if (!target) return;
                    // A node owns the initial pointer sequence. This prevents the
                    // mouse scroller from turning a node click into a pan. Capture
                    // the pointer only after movement crosses the drag threshold,
                    // so a normal click still produces the board click event.
                    event.stopPropagation();
                    if (target !== this._SELECTED_NODE || !this._SELECTED_NODE) return;
                    const point = this.getBoardPoint(event.clientX, event.clientY);
                    if (!point) return;
                    this._NODE_DRAG = {
                        node: this._SELECTED_NODE, pointerId: event.pointerId,
                        x: event.clientX, y: event.clientY,
                        offsetX: point.x - Number(this._SELECTED_NODE.getAttribute("x")),
                        offsetY: point.y - Number(this._SELECTED_NODE.getAttribute("y")),
                    };
                 },
                pointermove: (event: PointerEvent) => {
                    if (this._ROUTE_SOURCE) {
                        const point = this.getBoardPoint(event.clientX, event.clientY);
                        if (point && this._ROUTE_PREVIEW) this._ROUTE_PREVIEW.setAttribute("d", this.routePath(this.portPoint(this._ROUTE_SOURCE, true), point));
                        return;
                    }
                    const drag = this._NODE_DRAG;
                    if (drag && event.pointerId === drag.pointerId) {
                        event.preventDefault();
                        event.stopPropagation();
                        if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 5) this._BOARD_DRAGGED = true;
                        if (this._BOARD_DRAGGED) {
                            const board = this._BOARD!.getElement();
                            board.style.cursor = "grabbing";
                            if (board.setPointerCapture && event.pointerId != null && !board.hasPointerCapture?.(event.pointerId)) {
                                board.setPointerCapture(event.pointerId);
                            }
                            const point = this.getBoardPoint(event.clientX, event.clientY);
                            if (point) this.positionBoardShape(drag.node, {x: point.x - drag.offsetX + 48, y: point.y - drag.offsetY + 36});
                        }
                        return;
                    }
                    this._BOARD_POINTER = {x: event.clientX, y: event.clientY};
                    this.updateBoardPreview();
                    const start = this._BOARD_POINTER_START;
                    if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5) {
                        this._BOARD_DRAGGED = true;
                    }
                },
                pointerenter: (event: PointerEvent) => {
                    this._BOARD_POINTER = {x: event.clientX, y: event.clientY};
                    this.updateBoardPreview();
                },
                pointerleave: () => {
                    this._BOARD_POINTER = null;
                    this.updateBoardPreview();
                },
                pointercancel: () => {
                    this.cancelRoute();
                    this.finishNodeDrag();
                    this._BOARD_DRAGGED = true;
                    this._BOARD_POINTER_START = null;
                    this._BOARD_POINTER = null;
                    this.updateBoardPreview();
                },
                pointerup: (event: PointerEvent) => {
                    if (!this._NODE_DRAG || event.pointerId !== this._NODE_DRAG.pointerId) return;
                    event.stopPropagation();
                    this.finishNodeDrag();
                },
                lostpointercapture: () => this.finishNodeDrag(),
                click: (event: MouseEvent) => this.addBoardShape(event),
            },
        });
        return this._BOARD;
    }

    /** Returns an independent, JSON-serializable snapshot in board coordinates. */
    call_getSchema(): WorkflowSchema {
        const nodes: WorkflowSchema["nodes"] = Array.from(this._BOARD_SHAPES?.querySelectorAll<SVGSVGElement>("[data-workflow-node]") ?? [])
            .map((node) => {
                const fields = (section: "config" | "forms" | "response"): WorkflowField[] | undefined => {
                    const value = node.getAttribute(`data-workflow-${section}`);
                    if (!value) return undefined;
                    try {
                        const parsed: unknown = JSON.parse(value);
                        return Array.isArray(parsed) ? parsed as WorkflowField[] : undefined;
                    } catch {return undefined;}
                };
                const config = fields("config");
                const forms = fields("forms");
                const response = fields("response");
                const icon = node.getAttribute("data-workflow-icon");
                const keys = node.getAttribute("data-workflow-keys");
                const progress = node.getAttribute("data-workflow-progress");
                const description = node.getAttribute("data-workflow-description");
                const stepType = node.getAttribute("data-workflow-step-type");
                return {
                    id: node.getAttribute("data-workflow-node")!,
                    type: node.getAttribute("data-workflow-node-shape") as WorkflowSchema["nodes"][number]["type"],
                    title: node.querySelector("[data-workflow-node-title]")?.textContent ?? "",
                    ...(description !== null ? {description} : {}),
                    ...(stepType !== null ? {stepType} : {}),
                    x: Number(node.getAttribute("x")),
                    y: Number(node.getAttribute("y")),
                    ...(config?.length ? {config} : {}),
                    ...(forms?.length ? {forms} : {}),
                    ...(response?.length ? {response} : {}),
                    ...(keys ? {keys: JSON.parse(keys) as WorkflowMessageKeys} : {}),
                    ...(icon ? {icon: JSON.parse(icon) as InputIconValue} : {}),
                    ...(progress ? {progress: JSON.parse(progress) as WorkflowProgress} : {}),
                };
            });
        const ids = new Set(nodes.map((node) => node.id));
        const routes = this._ROUTES.map((route) => ({
            id: route.id,
            source: route.source.getAttribute("data-workflow-node")!,
            target: route.target.getAttribute("data-workflow-node")!,
            condition: {...route.condition},
        })).filter((route) => ids.has(route.source) && ids.has(route.target));
        return {nodes, routes};
    }

    /** Export payload. Keyed scenarios export a versioned envelope bound to prop_key. */
    call_exportSchema(): WorkflowSchema | ReturnType<typeof createWorkflowSchemaEnvelope> {
        const schema = this.call_getSchema();
        const workflowKey = String(this.get("prop_key") ?? "").trim();
        if (!workflowKey) return schema;
        return createWorkflowSchemaEnvelope(schema, workflowKey);
    }

    call_setSchema(input: unknown, options: WorkflowSchemaImportOptions = {}): void {
        const expectedWorkflowKey = String(this.get("prop_key") ?? "").trim() || null;
        const schema = parseWorkflowSchemaInput(input, {expectedWorkflowKey, ...options});
        this._SCHEMA_UPLOAD_GENERATION++;
        this.closeNodeWindow();
        this.disposeNodeIconInput();
        this._MENU_TARGET_TYPE = null;
        this.finishNodeDrag();
        this.cancelRoute();
        this.selectRoute(null);
        this.selectBoardNode(null);
        this.set("prop_workflowSelectedShape", null);
        this._BOARD_POINTER_START = null;
        this._BOARD_DRAGGED = false;
        this._ROUTES.forEach((route) => {route.path.remove(); route.hit.remove(); route.label.remove();});
        this._ROUTES = [];
        this._BOARD_SHAPES?.replaceChildren();
        this._HAS_START_NODE = false;
        this.refreshPalette();
        const nodes = new Map<string, SVGSVGElement>();
        for (const entry of schema.nodes) {
            const node = this.createBoardNode(entry.stepType ?? (entry.type === "linear" ? "process" : entry.type), entry.title, entry.id);
            if (entry.stepType === undefined) node.removeAttribute("data-workflow-step-type");
            node.setAttribute("data-workflow-custom-title", entry.title);
            if (entry.description !== undefined) node.setAttribute("data-workflow-description", entry.description);
            node.setAttribute("x", String(entry.x));
            node.setAttribute("y", String(entry.y));
            if (entry.config?.length) node.setAttribute("data-workflow-config", JSON.stringify(entry.config));
            if (entry.forms?.length) node.setAttribute("data-workflow-forms", JSON.stringify(entry.forms));
            if (entry.response?.length) node.setAttribute("data-workflow-response", JSON.stringify(entry.response));
            if (entry.keys) node.setAttribute("data-workflow-keys", JSON.stringify(entry.keys));
            if (entry.progress !== undefined) node.setAttribute("data-workflow-progress", JSON.stringify(entry.progress));
            if (entry.icon) this.updateNodeIcon(node, entry.icon);
            this.ensureBoardSize(entry.x + 496, entry.y + 472);
            this._BOARD_NODE_ID = Math.max(this._BOARD_NODE_ID, Number(/^node-(\d+)$/.exec(entry.id)?.[1] ?? 0));
            nodes.set(entry.id, node);
        }
        for (const entry of schema.routes) {
            this.createBoardRoute(nodes.get(entry.source)!, nodes.get(entry.target)!, entry.id, entry.condition);
            this._BOARD_ROUTE_ID = Math.max(this._BOARD_ROUTE_ID, Number(/^route-(\d+)$/.exec(entry.id)?.[1] ?? 0));
        }
        this._BOARD?.getElement().setAttribute("width", String(this._BOARD_WIDTH));
        this._BOARD?.getElement().setAttribute("height", String(this._BOARD_HEIGHT));
        this.updateRoutes();
        this.updateBoardMode();
        this._SCHEMA_ERROR.set("");
    }

    private getSchemaErrorMessage(error: unknown): string {
        const labels = WorkflowKeys.category.components.workflow.transfer;
        if (error instanceof WorkflowSchemaValidationError) {
            if (error.code === "key_mismatch") return CoreLanguage.App.translate(labels.keyMismatch).get();
            return CoreLanguage.App.translate(labels.invalid).get();
        }
        if (error instanceof Error && error.message === "Invalid workflow schema") {
            return CoreLanguage.App.translate(labels.invalid).get();
        }
        return CoreLanguage.App.translate(labels.invalid).get();
    }

    private renderSchemaToolbar(): CoreReactive.App {
        const labels = WorkflowKeys.category.components.workflow.transfer;
        const input = CoreReactive.App.input({
            attrs: {type: "file", accept: ".json,application/json", hidden: "", "data-workflow-schema-file": ""},
            on: {change: (event: Event) => {
                const element = event.target as HTMLInputElement;
                const file = element.files?.[0];
                element.value = "";
                if (!file) return;
                const generation = ++this._SCHEMA_UPLOAD_GENERATION;
                if (file.size > WORKFLOW_SCHEMA_MAX_BYTES || !/\.json$/i.test(file.name)) {this.showSchemaError(); return;}
                const dispatcher = CoreEvent.getDispatcherFor(this.getComponentWorkflow());
                const reader = new FileReader();
                reader.onload = () => {
                    if (this._SCHEMA_DISPOSED || generation !== this._SCHEMA_UPLOAD_GENERATION) return;
                    try {
                        const schema = JSON.parse(String(reader.result).replace(/^\uFEFF/, ""));
                        CoreEvent.withDispatcher(dispatcher, () => this.call_setSchema(schema));
                        this._SCHEMA_ERROR.set("");
                    } catch (error) {this.showSchemaError(this.getSchemaErrorMessage(error));}
                };
                reader.onerror = () => {
                    if (!this._SCHEMA_DISPOSED && generation === this._SCHEMA_UPLOAD_GENERATION) this.showSchemaError();
                };
                reader.readAsText(file);
            }},
        });
        const downloadLabel = CoreLanguage.App.translate(labels.download);
        const uploadLabel = CoreLanguage.App.translate(labels.upload);
        const updateItems = () => this._SCHEMA_MENU?.set("prop_items", [
            {id: "download", ariaLabel: downloadLabel.get(), icon: MenuDownloadIcon},
            {id: "upload", ariaLabel: uploadLabel.get(), icon: MenuUploadIcon},
            {id: "setting", ariaLabel: "setting", icon: FileSettingIcon},
        ]);
        this._SCHEMA_MENU = new ComponentMenuMore({
            prop_isFullWidth: false,
            styles: CoreConfig.Settings.DirectionRtl.observable().map((rtl) => ({
                width: "fit-content",
                flexShrink: "0",
                marginLeft: rtl ? "0" : "auto",
                marginRight: rtl ? "auto" : "0",
            }), this.getScope()),
            prop_structureStyles: {width: "fit-content"},
        }, {
            SELECT_ITEM: (event, data) => {
                if (this._SCHEMA_DISPOSED) return;
                if (data?.ITEM?.id === "download") this.downloadSchema();
                if (data?.ITEM?.id === "upload") (input.getElement() as HTMLInputElement).click();
                if (data?.ITEM?.id === "setting") this.openSettingsWindow(event);
            },
        });
        updateItems();
        downloadLabel.subscribe(updateItems, this.getScope());
        uploadLabel.subscribe(updateItems, this.getScope());
        return CoreReactive.App.section({
            attrs: {"data-workflow-schema-toolbar": ""},
            styles: {display: "flex", alignItems: "center", gap: "8px", height: "100%", width: "100%"},
            children: [CoreReactive.App.create("b", {
                attrs: {"data-workflow-title": ""},
                propsBind: {textContent: this._TOOLBAR_TITLE},
                styles: {minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    color: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1)},
                stylesBind: CoreConfig.Settings.SizeName.observable().map((size) => ({
                    marginTop: UtilStyle.Css_Margin(size),
                    marginLeft: UtilStyle.Css_Margin(size),
                    marginBottom: UtilStyle.Css_Margin(size),
                }), this.getScope()),
            }), this._SCHEMA_MENU.getElement(), input,
                CoreReactive.App.span({attrs: {role: "alert"}, propsBind: {textContent: this._SCHEMA_ERROR}})],
        });
    }

    private openSettingsWindow(event: Event): void {
        if (!this._SETTINGS_WINDOW) {
            this._SETTINGS_MESSAGES = new ComponentMessages({
                prop_type: MessageTypes.ERROR,
                prop_messages: [],
            });
            this._SETTINGS_MESSAGES.getElement().setAttribute("data-workflow-public-errors", "");
            this._SETTINGS_MESSAGES.getElement().setAttribute("role", "alert");
            this._SETTINGS_TABS = new ComponentTabs({
                prop_tabsView: "float",
                styles: {paddingTop: "16px"},
                prop_tabSelected: "public",
                prop_tabs: [{
                    id: "public",
                    title: CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.settings.public) as any,
                    body: CoreReactive.App.section({
                        attrs: {"data-workflow-public-settings": ""},
                        className: ["p-3"],
                    }),
                }, {
                    id: "config",
                    title: CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.settings.config) as any,
                    icon: FileSettingIcon,
                    body: CoreReactive.App.section({
                        attrs: {"data-workflow-settings-body": ""},
                        className: ["p-3"],
                    }),
                }],
            });
            this._SETTINGS_WINDOW = new ComponentWindow({
                prop_title: "setting",
                prop_isVisible: true,
                prop_body: CoreReactive.App.section({
                    className: ["d-flex", "flex-column", "gap-2"],
                    children: [this._SETTINGS_MESSAGES.getElement(), this._SETTINGS_TABS.getReactiveElement()],
                }),
                prop_showAccept: true,
                prop_closeOnAccept: false,
                prop_acceptText: CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.settings.confirm),
                prop_showCancel: true,
                prop_cancelText: CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.settings.cancel),
            }, {
                ACCEPT: (submitEvent) => {
                    void this.confirmPublicSettings(submitEvent);
                },
                CANCEL: (closeEvent) => {
                    this._CONFIG_EDITOR?.closeConfirmation();
                    this._SETTINGS_WINDOW?.call_close(closeEvent);
                },
                CLOSE: () => this._CONFIG_EDITOR?.closeConfirmation(),
            });
            this._SETTINGS_WINDOW.getElement().setAttribute("data-workflow-settings-window", "");
            document.body.appendChild(this._SETTINGS_WINDOW.getElement());
        }
        this.loadConfigEditor();
        this.loadPublicForm();
        this._SETTINGS_MESSAGES?.set("prop_messages", []);
        this._SETTINGS_TABS?.set("prop_tabSelected", "public");
        this._SETTINGS_WINDOW.call_open(event);
    }

    private async confirmPublicSettings(event: Event): Promise<void> {
        const form = this._PUBLIC_FORM;
        if (!form || this._SCHEMA_DISPOSED) return;
        const result = await form.fn_checkValidation();
        if (this._SCHEMA_DISPOSED || form !== this._PUBLIC_FORM) return;
        this._SETTINGS_MESSAGES?.set("prop_messages", result.errors);
        if (!result.status) {
            this._SETTINGS_TABS?.set("prop_tabSelected", "public");
            return;
        }
        await form.fn_submit(event);
    }

    private loadPublicForm(): void {
        const generation = this._CONFIG_EDITOR_GENERATION;
        this._PUBLIC_FORM?.dispose();
        this._PUBLIC_FORM?.getScope().dispose();
        this._PUBLIC_FORM = null;
        const body = this._SETTINGS_WINDOW!.getElement().querySelector<HTMLElement>("[data-workflow-public-settings]")!;
        body.replaceChildren();
        body.removeAttribute("role");
        const labels = WorkflowKeys.category.components.workflow.settings;
        const dispatcher = CoreEvent.getDispatcherFor(this.getComponentWorkflow());
        void import("../componentCustomForm/ComponentCustomForm").then(({ComponentCustomForm}) => {
            if (this._SCHEMA_DISPOSED || generation !== this._CONFIG_EDITOR_GENERATION) return;
            CoreEvent.withDispatcher(dispatcher, () => {
                const draft = {title: this.get("prop_workflowTitle"), name: this.get("prop_workflowName"),
                    description: this.get("prop_workflowDescription")};
                this._PUBLIC_FORM = new ComponentCustomForm({
                    prop_customFormMode: CustomFormMode.RUN,
                    prop_showBtnSubmit: false,
                    prop_customFormGroups: [{
                        id: "workflow-public", title: CoreLanguage.App.translate(labels.public).get(),
                        showHeader: false, columns: 1,
                        fields: [
                            {id: "workflow-title", name: "title", label: CoreLanguage.App.translate(labels.workflowTitle).get(),
                                type: CustomFormFieldType.INPUT, value: draft.title, required: true},
                            {id: "workflow-name", name: "name", label: CoreLanguage.App.translate(labels.workflowName).get(),
                                type: CustomFormFieldType.INPUT, value: draft.name, required: true,
                                validation: {rules: [{type: "lowercaseIdentifier"}]}},
                            {id: "workflow-description", name: "description", label: CoreLanguage.App.translate(labels.description).get(),
                                type: CustomFormFieldType.TEXTAREA, value: draft.description},
                        ],
                    }],
                    prop_customFormFormOptions: {prop_runFetch: false},
                }, {
                    VALUE_CHANGE: (_event, data) => {
                        if (data.NAME === "title" || data.NAME === "name" || data.NAME === "description") draft[data.NAME] = String(data.VALUE ?? "");
                    },
                    SUBMIT: (submitEvent) => {
                        this.set("prop_workflowTitle", draft.title);
                        this.set("prop_workflowName", draft.name);
                        this.set("prop_workflowDescription", draft.description);
                        this._CONFIG_EDITOR?.closeConfirmation();
                        this._SETTINGS_WINDOW?.call_close(submitEvent);
                    },
                });
                body.appendChild(this._PUBLIC_FORM.getElement());
            });
        }).catch((error) => {
            if (this._SCHEMA_DISPOSED || generation !== this._CONFIG_EDITOR_GENERATION) return;
            body.setAttribute("role", "alert");
            body.textContent = CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.render.failed).get();
            console.error("[ComponentWorkflow] Could not load public settings.", error);
        });
    }

    private loadConfigEditor(): void {
        const generation = ++this._CONFIG_EDITOR_GENERATION;
        this._CONFIG_EDITOR?.dispose();
        this._CONFIG_EDITOR = null;
        const body = this._SETTINGS_WINDOW!.getElement().querySelector<HTMLElement>("[data-workflow-settings-body]")!;
        body.replaceChildren();
        body.removeAttribute("role");
        const fields = this.call_getSchema().nodes.find((node) => node.type === "start")?.config ?? [];
        const dispatcher = CoreEvent.getDispatcherFor(this.getComponentWorkflow());
        void import("./ConfigEditor").then(({WorkflowConfigEditor}) => {
            if (this._SCHEMA_DISPOSED || generation !== this._CONFIG_EDITOR_GENERATION) return;
            CoreEvent.withDispatcher(dispatcher, () => {
                this._CONFIG_EDITOR = new WorkflowConfigEditor(fields, this.get("prop_configs"),
                    (config, event) => this.confirmConfig(config, event),
                    (config, event) => this.deleteConfig(config, event));
                body.appendChild(this._CONFIG_EDITOR.body.getElement());
            });
        }).catch((error) => {
            if (this._SCHEMA_DISPOSED || generation !== this._CONFIG_EDITOR_GENERATION) return;
            body.setAttribute("role", "alert");
            body.textContent = CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.render.failed).get();
            console.error("[ComponentWorkflow] Could not load config editor.", error);
        });
    }

    private confirmConfig(config: WorkflowConfig, event: Event): void {
        const configs: WorkflowConfig[] = JSON.parse(JSON.stringify(this.get("prop_configs")));
        const index = configs.findIndex((item) => item.id === config.id);
        if (index < 0) configs.push(config);
        else configs[index] = config;
        this.set("prop_configs", JSON.parse(JSON.stringify(configs)));
        this.executeMethod("CONFIG_CONFIRM", event, JSON.parse(JSON.stringify({CONFIG: config, CONFIGS: configs})));
    }

    private deleteConfig(config: WorkflowConfig, event: Event): void {
        const configs: WorkflowConfig[] = this.get("prop_configs").filter((item) => item.id !== config.id);
        this.set("prop_configs", JSON.parse(JSON.stringify(configs)));
        this.executeMethod("CONFIG_DELETE", event, JSON.parse(JSON.stringify({CONFIG: config, CONFIGS: configs})));
    }

    private showSchemaError(message?: string): void {
        const text = message ?? CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.transfer.invalid).get();
        this._SCHEMA_ERROR.set("");
        if (this._SCHEMA_DISPOSED) return;
        this._SCHEMA_ERROR_MESSAGE?.dispose();
        const messagePosition = new ComponentMessagePosition({
            prop_type: MessageTypes.ERROR,
            prop_message: text,
            prop_duration: 5000,
            prop_width: "500px",
        });
        this._SCHEMA_ERROR_MESSAGE = messagePosition;
        messagePosition.getElement().setAttribute("data-workflow-schema-error-message", "");
        document.body.appendChild(messagePosition.getElement());
    }

    private downloadSchema(): void {
        try {
            const url = URL.createObjectURL(new Blob([JSON.stringify(this.call_exportSchema(), null, 2)], {type: "application/json"}));
            const link = document.createElement("a");
            link.href = url;
            link.download = "workflow-schema.json";
            document.body.appendChild(link);
            try {link.click();} finally {link.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 0);}
            this._SCHEMA_ERROR.set("");
        } catch {this.showSchemaError();}
    }

    private updateBoardMode(): void {
        const mode = this._ROUTE_SOURCE ? "selectionRoute" : this._SELECTED_SHAPE.get() ? "placement" : this._SELECTED_NODE || this._SELECTED_ROUTE ? "selection" : "idle";
        this._BOARD?.getElement().setAttribute("data-workflow-mode", mode);
        if (this._BOARD) this._BOARD.getElement().style.cursor = mode === "placement" || mode === "selectionRoute" ? "crosshair" : mode === "selection" ? "default" : "all-scroll";
        this._BOARD_SHAPES?.querySelectorAll<SVGElement>("[data-workflow-port]").forEach((port) => {
            const receiver = port.getAttribute("data-workflow-port") === "receiver";
            port.style.display = receiver === Boolean(this._ROUTE_SOURCE) ? "" : "none";
        });
    }

    private portPoint(node: SVGSVGElement, sender: boolean): {x: number; y: number} {
        const scale = 72 / 52;
        return {
            x: Number(node.getAttribute("x")) + (96 - 64 * scale) / 2 + (sender ? 59 : 5) * scale,
            y: Number(node.getAttribute("y")) + 21 * scale,
        };
    }

    private routePath(from: {x: number; y: number}, to: {x: number; y: number}, arrow = false): string {
        const bend = Math.max(60, Math.abs(to.x - from.x) * 0.5);
        return `M ${from.x} ${from.y} C ${from.x + bend} ${from.y}, ${to.x - bend} ${to.y}, ${to.x} ${to.y}`
            + (arrow ? ` M ${to.x - 8} ${to.y - 5} L ${to.x} ${to.y} L ${to.x - 8} ${to.y + 5}` : "");
    }

    private createRoutePath(): SVGPathElement {
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("fill", "none");
        path.setAttribute("stroke", UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1));
        path.setAttribute("stroke-width", "2");
        path.setAttribute("stroke-linecap", "round");
        path.setAttribute("stroke-linejoin", "round");
        this._ROUTE_LAYER?.appendChild(path);
        return path;
    }

    private cancelRoute(): void {
        this.closeRouteConditionMenu();
        this._ROUTE_PREVIEW?.remove();
        this._ROUTE_PREVIEW = null;
        this._ROUTE_SOURCE = null;
        this._ROUTE_CONDITION = null;
        this.updateBoardMode();
    }

    private selectRoute(path: SVGPathElement | null): void {
        this._SELECTED_ROUTE?.removeAttribute("data-workflow-route-selected");
        this._ROUTE_SELECTION_BORDER?.remove();
        this._ROUTE_SELECTION_BORDER = null;
        this._SELECTED_ROUTE = path;
        if (path) {
            this.set("prop_workflowSelectedShape", null);
            this.selectBoardNode(null);
            const border = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            border.setAttribute("data-workflow-route-selection-border", "");
            border.setAttribute("fill", "none");
            border.setAttribute("stroke", UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1));
            border.setAttribute("stroke-width", "1.5");
            border.setAttribute("stroke-dasharray", "5 5");
            border.style.pointerEvents = "none";
            path.before(border);
            path.setAttribute("data-workflow-route-selected", "true");
            this._ROUTE_SELECTION_BORDER = border;
            this.updateRouteSelectionBorder();
        }
        this.updateBoardMode();
        this.updateNodeMenuPosition();
    }

    private updateRouteSelectionBorder(): void {
        const border = this._ROUTE_SELECTION_BORDER;
        const route = this._ROUTES.find((route) => route.path === this._SELECTED_ROUTE);
        if (!border || !route) return;
        const from = this.portPoint(route.source, true);
        const to = this.portPoint(route.target, false);
        const bend = Math.max(60, Math.abs(to.x - from.x) * 0.5);
        const xs = [from.x, to.x, to.x - 8];
        // Include the curve's horizontal extrema, even for backward routes.
        const a = 6 * bend - 2 * (to.x - from.x);
        const discriminant = 1 - 4 * bend / a;
        if (a !== 0 && discriminant >= 0) {
            for (const t of [(1 - Math.sqrt(discriminant)) / 2, (1 + Math.sqrt(discriminant)) / 2]) {
                if (t <= 0 || t >= 1) continue;
                const u = 1 - t;
                xs.push(u ** 3 * from.x + 3 * u ** 2 * t * (from.x + bend)
                    + 3 * u * t ** 2 * (to.x - bend) + t ** 3 * to.x);
            }
        }
        const padding = 6;
        const x = Math.min(...xs) - padding;
        const y = Math.min(from.y, to.y - 5) - padding;
        border.setAttribute("x", String(x));
        border.setAttribute("y", String(y));
        border.setAttribute("width", String(Math.max(...xs) + padding - x));
        border.setAttribute("height", String(Math.max(from.y, to.y + 5) + padding - y));
    }

    private updateRoutes(): void {
        const labelRows = new Map<string, number>();
        this._ROUTES = this._ROUTES.filter((route) => {
            if (!this._BOARD_SHAPES?.contains(route.source) || !this._BOARD_SHAPES.contains(route.target)) {
                route.path.remove();
                route.hit.remove();
                route.label.remove();
                if (this._SELECTED_ROUTE === route.path) this.selectRoute(null);
                return false;
            }
            route.path.setAttribute("d", this.routePath(this.portPoint(route.source, true), this.portPoint(route.target, false), true));
            route.hit.setAttribute("d", route.path.getAttribute("d")!);
            const from = this.portPoint(route.source, true);
            const to = this.portPoint(route.target, false);
            const pair = JSON.stringify([route.source.getAttribute("data-workflow-node"), route.target.getAttribute("data-workflow-node")]);
            const row = labelRows.get(pair) ?? 0;
            labelRows.set(pair, row + 1);
            route.label.setAttribute("x", String((from.x + to.x) / 2));
            route.label.setAttribute("y", String((from.y + to.y) / 2 - 10 - row * 18));
            route.label.textContent = this.routeConditionTitle(route.condition);
            if (this._SELECTED_ROUTE === route.path) this.updateRouteSelectionBorder();
            return true;
        });
    }

    private handlePortClick(port: Element, node: SVGSVGElement): void {
        if (port.getAttribute("data-workflow-port") === "sender") {
            if (this._ROUTE_SOURCE) return;
            this.selectRoute(null);
            this.set("prop_workflowSelectedShape", null);
            this.selectBoardNode(null);
            this.openRouteConditionMenu(node);
        } else if (this._ROUTE_SOURCE && this._ROUTE_CONDITION && node !== this._ROUTE_SOURCE) {
            const source = this._ROUTE_SOURCE;
            if (!this._ROUTES.some((route) => route.source === source && route.target === node
                && route.condition.code === this._ROUTE_CONDITION!.code)) {
                this.createBoardRoute(source, node, `route-${++this._BOARD_ROUTE_ID}`, this._ROUTE_CONDITION);
                this.updateRoutes();
            }
            this.cancelRoute();
        }
    }

    private createBoardRoute(source: SVGSVGElement, node: SVGSVGElement, id: string, condition: WorkflowRouteCondition): void {
        const path = this.createRoutePath();
        path.setAttribute("data-workflow-route", "");
        path.setAttribute("data-workflow-route-id", id);
        path.setAttribute("data-workflow-route-source", source.getAttribute("data-workflow-node")!);
        path.setAttribute("data-workflow-route-target", node.getAttribute("data-workflow-node")!);
        path.setAttribute("data-workflow-route-condition", String(condition.code));
        path.style.pointerEvents = "stroke";
        path.style.cursor = "pointer";
        const hit = this.createRoutePath();
        hit.setAttribute("data-workflow-route-hit", "");
        hit.setAttribute("stroke", "transparent");
        hit.setAttribute("stroke-width", "14");
        hit.style.pointerEvents = "stroke";
        hit.style.cursor = "pointer";
        const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
        label.setAttribute("data-workflow-route-label", id);
        label.setAttribute("text-anchor", "middle");
        label.setAttribute("font-size", "12");
        label.setAttribute("fill", UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1));
        label.setAttribute("stroke", UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1));
        label.setAttribute("stroke-width", "4");
        label.setAttribute("paint-order", "stroke");
        label.style.pointerEvents = "auto";
        label.style.cursor = "pointer";
        this._ROUTE_LAYER?.appendChild(label);
        this._ROUTES.push({id, source, target: node, path, hit, label, condition: {...condition}});
    }

    private routeConditionTitle(condition: WorkflowRouteCondition): string {
        const title = condition.code === 0
            ? CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.route.anyway).get() : condition.title;
        return `[${condition.code}] - ${title}`;
    }

    private getRouteConditions(node: SVGSVGElement): WorkflowRouteCondition[] {
        const type = node.getAttribute("data-workflow-step-type")
            ?? (node.getAttribute("data-workflow-node-shape") === "linear" ? "process" : node.getAttribute("data-workflow-node-shape"));
        return [{...WORKFLOW_ANYWAY_CONDITION}, ...(this._STEP_TYPES.find((entry) => entry.id === type)?.conditions ?? [])
            .map(({code, title}) => ({code, title}))];
    }

    private updateRouteConditionOptions(): void {
        if (!this._ROUTE_CONDITION_SOURCE || !this._ROUTE_CONDITION_INPUT) return;
        this._ROUTE_CONDITION_INPUT.set("prop_options", this.getRouteConditions(this._ROUTE_CONDITION_SOURCE)
            .map((condition) => ({id: condition.code, name: this.routeConditionTitle(condition)})));
    }

    private openRouteConditionMenu(node: SVGSVGElement): void {
        this.closeRouteConditionMenu();
        this._ROUTE_CONDITION_SOURCE = node;
        const host = document.createElement("div");
        host.setAttribute("data-workflow-route-condition-menu", "");
        Object.assign(host.style, {position: "fixed", width: "280px", maxWidth: "calc(100vw - 16px)", zIndex: "1000"});
        const input = new ComponentInputSelectOption({
            prop_itemSelected: null,
            prop_placeholder: CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.route.condition),
            prop_labelShow: false,
        }, {
            SELECT_CHANGE: (_event, _data, {VALUE}) => {
                if (this._ROUTE_CONDITION_INPUT !== input || !this._BOARD_SHAPES?.contains(node)) return;
                const condition = this.getRouteConditions(node).find((entry) => entry.code === VALUE);
                if (!condition) return;
                this.closeRouteConditionMenu();
                this._ROUTE_CONDITION = {...condition};
                this._ROUTE_SOURCE = node;
                this._ROUTE_PREVIEW = this.createRoutePath();
                this._ROUTE_PREVIEW.setAttribute("data-workflow-route-preview", "");
                const point = this.portPoint(node, true);
                this._ROUTE_PREVIEW.setAttribute("d", this.routePath(point, point));
                this.updateBoardMode();
            },
        });
        this._ROUTE_CONDITION_INPUT = input;
        this._ROUTE_CONDITION_HOST = host;
        this.updateRouteConditionOptions();
        host.appendChild(input.getElement());
        this.getElement().appendChild(host);
        this.positionRouteConditionMenu();
        const trigger = host.querySelector<HTMLElement>('[role="combobox"]');
        trigger?.focus();
        trigger?.click();
    }

    private positionRouteConditionMenu(): void {
        if (!this._ROUTE_CONDITION_HOST || !this._ROUTE_CONDITION_SOURCE) return;
        const rect = this._ROUTE_CONDITION_SOURCE.querySelector('[data-workflow-port="sender"]')?.getBoundingClientRect();
        if (!rect) return;
        this._ROUTE_CONDITION_HOST.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - 288))}px`;
        this._ROUTE_CONDITION_HOST.style.top = `${Math.max(8, Math.min(rect.bottom + 8, window.innerHeight - 100))}px`;
    }

    private closeRouteConditionMenu(): void {
        this._ROUTE_CONDITION_INPUT?.dispose();
        this._ROUTE_CONDITION_INPUT = null;
        this._ROUTE_CONDITION_HOST?.remove();
        this._ROUTE_CONDITION_HOST = null;
        this._ROUTE_CONDITION_SOURCE = null;
    }

    private finishNodeDrag(): void {
        const drag = this._NODE_DRAG;
        this._NODE_DRAG = null;
        const board = this._BOARD?.getElement();
        if (drag && board?.hasPointerCapture?.(drag.pointerId)) board.releasePointerCapture(drag.pointerId);
        this.updateBoardMode();
    }

    private selectBoardNode(node: SVGSVGElement | null): void {
        if (node !== this._SELECTED_NODE) {
            this.disposeNodeIconInput();
            this._MENU_TARGET_TYPE = null;
        }
        if (node) this.selectRoute(null);
        if (this._NODE_DRAG && node !== this._SELECTED_NODE) this.finishNodeDrag();
        this._SELECTED_NODE?.querySelector("[data-workflow-selection-border]")?.remove();
        this._SELECTED_NODE?.removeAttribute("data-workflow-node-selected");
        this._SELECTED_NODE = node;
        if (node) {
            if (this._SELECTED_SHAPE.get()) this.set("prop_workflowSelectedShape", null);
            const border = CoreReactive.App.svgRect({
                attrs: {
                    "data-workflow-selection-border": "",
                    x: "2", y: "2", width: "60", height: "48",
                    fill: "none",
                    stroke: UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1),
                    "stroke-width": "1.5",
                    "stroke-dasharray": "4 3",
                    "pointer-events": "none",
                },
            });
            node.appendChild(border.getElement());
            node.setAttribute("data-workflow-node-selected", "true");
        }
        const id = node?.getAttribute("data-workflow-node") ?? null;
        if (this.get("prop_workflowSelectedNode") !== id) this.set("prop_workflowSelectedNode", id);
        this.updateBoardMode();
        this.updateNodeMenuPosition();
    }

    private updateNodeMenuPosition(): void {
        const target = this._SELECTED_ROUTE ?? this._SELECTED_NODE;
        if (!target) {
            if (this._NODE_MENU_HOST) this._NODE_MENU_HOST.style.display = "none";
            return;
        }
        if (!this._NODE_MENU) {
            this._NODE_MENU = new ComponentMenuMore({
                prop_isFullWidth: false,
                prop_menuIconColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
            }, {
                SELECT_ITEM: (event, data) => {
                    if (this._SELECTED_ROUTE) {
                        this.openRouteDeleteWindow(this._SELECTED_ROUTE);
                        return;
                    }
                    const node = this._SELECTED_NODE;
                    if (!node) return;
                    if (data?.ITEM?.id === "icon") this._NODE_ICON_INPUT?.call_openMenu(event);
                    else this.openNodeWindow(node, data?.ITEM?.id === "delete");
                },
            });
            const host = document.createElement("div");
            host.setAttribute("data-workflow-node-menu", "");
            Object.assign(host.style, {
                position: "fixed",
                zIndex: String(UtilStyle.Css_ZIndex(UtilConst.ZIndex.tools)),
                transform: "translate(-50%, -100%)",
            });
            host.addEventListener("pointerdown", (event) => event.stopPropagation());
            host.addEventListener("click", (event) => event.stopPropagation());
            host.appendChild(this._NODE_MENU.getElement());
            this.getElement().appendChild(host);
            this._NODE_MENU_HOST = host;
        }
        const targetType = this._SELECTED_ROUTE ? "route" : "node";
        const hasIconOption = targetType === "node" && this._SELECTED_NODE?.getAttribute("data-workflow-node-shape") === "linear";
        const menuTargetType = targetType === "node"
            ? `node:${this._SELECTED_NODE?.getAttribute("data-workflow-node-shape") ?? ""}`
            : targetType;
        if (this._MENU_TARGET_TYPE !== menuTargetType) {
            this.disposeNodeIconInput();
            const actions = WorkflowKeys.category.components.workflow.actions;
            this._NODE_MENU.set("prop_items", targetType === "route" ? [
                {id: "delete", ariaLabel: CoreLanguage.App.translate(actions.deleteRoute).get(), icon: UiIcons.Src.FilesDelete.Definition},
            ] : [
                {id: "settings", ariaLabel: CoreLanguage.App.translate(actions.settings).get(), icon: UiIcons.Src.FileSetting.Definition},
                ...(hasIconOption ? [{id: "icon", ariaLabel: CoreLanguage.App.translate(actions.icon).get(), icon: {
                    ...ChooseIcon,
                    render: (context) => ChooseIcon.render({...context,
                        primaryColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                        secondaryColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                    }),
                }, renderSelector: (selector: HTMLElement) => {
                    this.disposeNodeIconInput();
                    const value = this._SELECTED_NODE?.getAttribute("data-workflow-icon");
                    this._NODE_ICON_INPUT = new ComponentInputIcon({
                        prop_menuSelector: selector,
                        prop_labelShow: false,
                        prop_value: value ? JSON.parse(value) : null,
                    }, {
                        CHANGE: (_event, _data, args) => {
                            if (this._SELECTED_NODE) this.updateNodeIcon(this._SELECTED_NODE, args.VALUE);
                        },
                    });
                    return this._NODE_ICON_INPUT.getReactiveElement();
                }}] : []),
                {id: "delete", ariaLabel: CoreLanguage.App.translate(actions.deleteNode).get(), icon: UiIcons.Src.FilesDelete.Definition},
            ]);
            this._MENU_TARGET_TYPE = menuTargetType;
        }
        if (this._NODE_ICON_INPUT && this._SELECTED_NODE) {
            const value = this._SELECTED_NODE.getAttribute("data-workflow-icon");
            if (JSON.stringify(this._NODE_ICON_INPUT.get("prop_value")) !== (value ?? "null")) {
                this._NODE_ICON_INPUT.set("prop_value", value ? JSON.parse(value) : null);
            }
        }
        this._NODE_MENU_HOST!.toggleAttribute("data-workflow-route-menu", targetType === "route");
        const rect = (this._SELECTED_ROUTE ? this._ROUTE_SELECTION_BORDER ?? target : target).getBoundingClientRect();
        const viewport = this._MOUSE_SCROLLER?.getElement().querySelector(".ms-scroller-hidden")?.getBoundingClientRect();
        const visible = !viewport || !viewport.width || (rect.right > viewport.left && rect.left < viewport.right && rect.bottom > viewport.top && rect.top < viewport.bottom);
        Object.assign(this._NODE_MENU_HOST!.style, {
            display: visible ? "block" : "none",
            left: `${rect.left + rect.width / 2}px`,
            top: `${Math.max(rect.top - 8, (viewport?.top ?? 0) + 16 + this._NODE_MENU_HOST!.offsetHeight)}px`,
        });
    }

    private closeNodeWindow(): void {
        const popup = this._NODE_WINDOW;
        this._NODE_WINDOW = null;
        this._NODE_PROGRESS_DRAFT = null;
        for (const {editor} of this._NODE_PROGRAM_EDITORS.splice(0)) {
            try {editor.dispose?.();} catch (error) {console.error("[ComponentWorkflow] Could not dispose program editor.", error);}
        }
        for (const fieldWindow of [...this._FIELD_SETTINGS_WINDOWS]) this.closeFieldSettingsWindow(fieldWindow);
        for (const table of Object.values(this._NODE_FIELD_TABLES)) {
            table?.dispose();
            table?.getScope().dispose();
        }
        this._NODE_FIELD_TABLES = {};
        for (const table of Object.values(this._NODE_KEY_TABLES)) {
            table?.dispose();
            table?.getScope().dispose();
        }
        this._NODE_KEY_TABLES = {};
        for (const collapse of this._NODE_KEY_COLLAPSES.splice(0)) {
            collapse.dispose();
            collapse.getScope().dispose();
        }
        this._NODE_SETTINGS_MESSAGES?.dispose();
        this._NODE_SETTINGS_MESSAGES?.getScope().dispose();
        this._NODE_SETTINGS_MESSAGES = null;
        this._NODE_SETTINGS_SCOPE?.dispose();
        this._NODE_SETTINGS_SCOPE = null;
        this._NODE_SETTINGS_TABS?.dispose();
        this._NODE_SETTINGS_TABS?.getScope().dispose();
        this._NODE_SETTINGS_TABS = null;
        this._NODE_TITLE_INPUT?.dispose();
        this._NODE_TITLE_INPUT?.getScope().dispose();
        this._NODE_TITLE_INPUT = null;
        this._NODE_DESCRIPTION_INPUT?.dispose();
        this._NODE_DESCRIPTION_INPUT?.getScope().dispose();
        this._NODE_DESCRIPTION_INPUT = null;
        if (!popup) return;
        popup.call_close();
        popup.dispose();
        popup.getScope().dispose();
        popup.getElement().remove();
    }

    private disposeNodeIconInput(): void {
        this._NODE_ICON_INPUT?.dispose();
        this._NODE_ICON_INPUT?.getElement().remove();
        this._NODE_ICON_INPUT = null;
    }

    private updateNodeIcon(node: SVGSVGElement, value: InputIconValue | null): void {
        node.querySelector("[data-workflow-node-icon]")?.remove();
        this.updateNodeTypeIconPosition(node);
        if (!value) {
            node.removeAttribute("data-workflow-icon");
            return;
        }
        const serialized = JSON.stringify(value);
        node.setAttribute("data-workflow-icon", serialized);
        void loadInputIcon(value.icon).then((definition) => {
            if (!definition || this._SCHEMA_DISPOSED || !this._BOARD_SHAPES?.contains(node)
                || node.getAttribute("data-workflow-icon") !== serialized) return;
            const icon = CreateIcon(definition, {
                size: value.size,
                primaryColor: (value.primaryColor !== undefined ? value.primaryColor : value.color) || this.getShapeColor(true),
                secondaryColor: value.secondaryColor || "var(--secondaryColor1)",
            }).getElement();
            // Fit the chosen size into the visual area without moving ports or the title.
            const size = Math.min(36, value.size * 2 / 3);
            icon.setAttribute("data-workflow-node-icon", "");
            icon.setAttribute("x", String(32 - size / 2));
            icon.setAttribute("y", String(21 - size / 2));
            icon.setAttribute("width", String(size));
            icon.setAttribute("height", String(size));
            (icon as HTMLElement).style.pointerEvents = "none";
            node.querySelector("[data-workflow-node-icon]")?.remove();
            node.insertBefore(icon, node.firstChild);
            this.updateNodeTypeIconPosition(node);
        }).catch(() => { /* Keep the stage shape visible if an icon cannot be loaded. */ });
    }

    private updateNodeTypeIconPosition(node: SVGSVGElement): void {
        const shape = node.querySelector<SVGElement>("[data-workflow-node-shape-body]");
        if (!shape) return;
        const customIcon = node.querySelector("[data-workflow-node-icon]");
        shape.style.display = "";
        shape.style.pointerEvents = "none";
        if (customIcon) {
            const rtl = CoreConfig.Settings.DirectionRtl.get();
            shape.setAttribute("data-workflow-node-type-icon", rtl ? "bottomLeft" : "bottomRight");
            // Scale the original 64×42 artwork into a corner above the title.
            shape.setAttribute("transform", `translate(${rtl ? 0.8 : 40.8} 27) scale(0.35) translate(0 -3)`);
        } else {
            shape.removeAttribute("data-workflow-node-type-icon");
            shape.setAttribute("transform", "translate(0 -3)");
        }
    }

    private createKeysBody(node: SVGSVGElement): CoreReactive.App {
        const settings = WorkflowKeys.category.components.workflow.settings;
        const saved = node.getAttribute("data-workflow-keys");
        const keys: WorkflowMessageKeys = saved ? JSON.parse(saved) : {warning: [], error: [], success: []};
        // The shared min rule also rejects nonnumeric and nonfinite values; keep the full finite range.
        const columns = CoreObservable.App.computed((code: string, message: string, numberMessage: string): TableEditColumn[] => [
            {id: "code", title: code, type: "number", width: 30, required: true,
                validation: {rules: [{type: "min", params: {min: -Number.MAX_VALUE}, message: numberMessage}]}},
            {id: "message", title: message, type: "text", width: 70, required: true, validation: {rules: []}},
        ], [settings.keyCode, settings.keyMessage, settings.keyNumber].map((key) => CoreLanguage.App.translate(key)), this._NODE_SETTINGS_SCOPE!);
        const children = WORKFLOW_KEY_SECTIONS.map((section) => {
            const table = new ComponentTableEdit({prop_columns: columns, prop_data: keys[section].map((entry) => ({...entry})), prop_allowAdd: true, prop_allowDelete: true});
            this._NODE_KEY_TABLES[section] = table;
            const title = CoreLanguage.App.translate(settings[section]);
            const collapse = new ComponentCollapse({
                prop_collapseTitle: title.get(),
                prop_collapseBody: table.getReactiveElement(),
            });
            title.subscribe((value) => collapse.set("prop_collapseTitle", value), this._NODE_SETTINGS_SCOPE!);
            collapse.getElement().setAttribute("data-workflow-key-section", section);
            this._NODE_KEY_COLLAPSES.push(collapse);
            return collapse.getReactiveElement();
        });
        return CoreReactive.App.section({attrs: {"data-workflow-keys": ""}, styles: {padding: "16px", display: "grid", gap: "16px"}, children});
    }

    private createFieldTable(section: "config" | "forms" | "response", node: SVGSVGElement): ComponentTableEdit {
        const settings = WorkflowKeys.category.components.workflow.settings;
        const formTypes = ["INPUT", "FILE", "TEXTAREA", "CHECKBOX", "RADIO", "SELECT", "ACL", "DATE"] as const;
        const configTypes = ["text", "number", "boolean", "json", "select"] as const;
        const fieldTypes = WorkflowKeys.category.components.workflow.fieldTypes;
        const componentOptions = COMPONENT_REGISTRY_CATALOG
            .filter((entry) => entry.componentId.startsWith("component_input") || entry.componentId === "component_select_custom_simple")
            .map((entry) => ({id: entry.componentId, name: entry.name}));
        const typeIds = section === "forms" ? formTypes : section === "response" ? configTypes.filter((id) => id !== "select") : configTypes;
        const columns = CoreObservable.App.computed((label: string, name: string, type: string, component: string, ...typeNames: string[]): TableEditColumn[] => {
            const typeOptions = typeIds.map((id, index) => ({id, name: typeNames[index]}));
            return [
                {id: "label", title: label, type: "text", width: section === "response" ? 35 : 25, required: true},
                {id: "name", title: name, type: "text", width: section === "response" ? 40 : 25, required: true,
                    validation: {rules: [{type: "lowercaseIdentifier"}]}},
                {id: "type", title: type, type: "select", required: true,
                    width: section === "response" ? 25 : 20, defaultValue: typeOptions[0].id, options: typeOptions},
                ...(section === "response" ? [] : [{id: "component", title: component, type: "select" as const, width: 30,
                    defaultValue: "component_input", options: componentOptions}]),
            ];
        }, [settings.fieldLabel, settings.fieldName, settings.fieldType, settings.fieldComponent, ...typeIds.map((id) => fieldTypes[id])]
            .map((key) => CoreLanguage.App.translate(key)), this._NODE_SETTINGS_SCOPE!);
        const fields = this.readNodeFields(node, section);
        let table!: ComponentTableEdit;
        table = new ComponentTableEdit({
            prop_columns: columns,
            prop_data: fields.map((field) => ({
                id: field.id,
                label: field.label,
                name: field.name,
                type: field.type,
                ...(section === "response" ? {} : {
                    component: field.component ?? "component_input",
                    settings: JSON.stringify(field.settings ?? {}),
                }),
            })),
            prop_rowOptions: section === "response" ? [] : CoreObservable.App.computed((title: string) => [{
                id: "field-settings",
                title,
                action: "workflow-field-settings",
                valueKey: "id",
                icon: UiIcons.Src.FileSetting.Definition,
                iconOnly: true,
            }], [CoreLanguage.App.translate(settings.fieldSettings)], this._NODE_SETTINGS_SCOPE!),
            prop_allowAdd: true,
            prop_allowDelete: true,
        }, {
            CLICK_ROW_OPTION: (event, args) => {
                if (section === "response" || args.option.action !== "workflow-field-settings") return;
                const rowId = String(args.value);
                const row = table.call_getData().find((entry) => entry.id === rowId);
                if (!row) return;
                this.openFieldSettingsWindow(section, rowId, row.settings, (value) => {
                    table.call_setData(table.call_getData().map((entry) => entry.id === rowId
                        ? {...entry, settings: value}
                        : entry));
                }, row);
            },
        });
        this._NODE_FIELD_TABLES[section] = table;
        return table;
    }

    private readNodeFields(node: SVGSVGElement, section: "config" | "forms" | "response"): WorkflowField[] {
        const value = node.getAttribute(`data-workflow-${section}`);
        if (!value) return [];
        try {
            const parsed: unknown = JSON.parse(value);
            return Array.isArray(parsed) ? parsed as WorkflowField[] : [];
        } catch {return [];}
    }

    private openFieldSettingsWindow(
        section: "config" | "forms",
        rowId: string,
        serialized: TableEditValue,
        onSave: (value: string) => void,
        row: TableEditRow,
    ): void {
        let values: Record<string, unknown> = {};
        if (typeof serialized === "string") {
            try {
                const parsed: unknown = JSON.parse(serialized);
                if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) values = parsed as Record<string, unknown>;
            } catch { /* Use empty defaults for malformed field settings. */ }
        }
        const settings = WorkflowKeys.category.components.workflow.settings;
        let defaultValue = values.defaultValue;
        let control: any = null;
        let componentProperties: Record<string, any> = values.componentProperties && typeof values.componentProperties === "object"
            ? {...values.componentProperties as Record<string, unknown>} : {};
        const preview = CoreReactive.App.div({attrs: {"data-workflow-field-setting": "defaultValue"}});
        const options = CoreReactive.App.div({attrs: {"data-workflow-field-setting": "options"}});
        const fieldInput = (key: string, labelKey: typeof settings.fieldPlaceholder | typeof settings.fieldDefault) => CoreReactive.App.label({
            className: ["d-flex", "flex-column", "gap-1"],
            children: [
                CoreReactive.App.span({propsBind: {textContent: CoreLanguage.App.translate(labelKey)}}),
                CoreReactive.App.input({
                    attrs: {type: "text", "data-workflow-field-setting": key},
                    props: {value: typeof values[key] === "string" ? values[key] as string : ""},
                    className: ["form-control"],
                    on: {input: (event: Event) => {
                        values[key] = (event.target as HTMLInputElement).value;
                        if (key === "placeholder") control?.set("prop_placeholder", values[key]);
                    }},
                }),
            ],
        });
        const requiredLabel = CoreLanguage.App.translate(settings.fieldRequired);
        const body = CoreReactive.App.div({
            attrs: {"data-workflow-field-settings-body": section},
            className: ["d-flex", "flex-column", "gap-3", "p-3"],
            children: [
                fieldInput("placeholder", settings.fieldPlaceholder),
                CoreReactive.App.div({className: ["d-flex", "flex-column", "gap-1"], children: [
                    CoreReactive.App.span({propsBind: {textContent: CoreLanguage.App.translate(settings.fieldDefault)}}),
                    preview,
                ]}),
                CoreReactive.App.label({
                    className: ["d-flex", "align-items-center", "gap-2"],
                    children: [
                        CoreReactive.App.input({
                            attrs: {type: "checkbox", "data-workflow-field-setting": "required"},
                            props: {checked: values.required === true},
                        }),
                        CoreReactive.App.span({propsBind: {textContent: requiredLabel}}),
                    ],
                }),
                CoreReactive.App.div({
                    className: ["d-flex", "flex-column", "gap-1"],
                    children: [
                        CoreReactive.App.span({propsBind: {textContent: CoreLanguage.App.translate(settings.fieldOptions)}}),
                        options,
                    ],
                }),
            ],
        });
        let popup!: ComponentWindow;
        popup = new ComponentWindow({
            prop_title: CoreLanguage.App.translate(settings.fieldSettings),
            prop_isVisible: true,
            prop_isFullSize: true,
            prop_body: body,
            prop_showAccept: true,
            prop_showCancel: true,
            prop_acceptText: CoreLanguage.App.translate(settings.confirm),
            prop_cancelText: CoreLanguage.App.translate(settings.cancel),
            prop_showBtnResize: false,
        }, {
            ACCEPT: () => {
                const root = popup.getElement();
                const value = (key: string) => root.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[data-workflow-field-setting="${key}"]`);
                const next = {
                    ...values,
                    placeholder: value("placeholder")?.value ?? "",
                    defaultValue: defaultValue ?? null,
                    required: Boolean(root.querySelector<HTMLInputElement>('[data-workflow-field-setting="required"]')?.checked),
                    componentProperties,
                };
                onSave(JSON.stringify(next));
                this.closeFieldSettingsWindow(popup);
            },
            CANCEL: () => this.closeFieldSettingsWindow(popup),
            CLOSE: () => this.closeFieldSettingsWindow(popup),
        });
        popup.getElement().setAttribute("data-workflow-field-settings-window", section);
        popup.getElement().setAttribute("data-workflow-field-row", rowId);
        this._FIELD_SETTINGS_WINDOWS.add(popup);
        document.body.appendChild(popup.getElement());
        popup.call_open();
        let editor: import("../componentElementCreator/ComponentElementCreator").ComponentElementCreator | null = null;
        const disposeControl = () => {
            control?.dispose();
            control?.getScope?.().dispose();
            control = null;
        };
        this._FIELD_SETTINGS_CLEANUP.set(popup, () => {
            disposeControl();
            editor?.dispose();
            editor?.getScope().dispose();
        });
        const entry = COMPONENT_REGISTRY_CATALOG.find((candidate) => candidate.componentId === row.component);
        void Promise.all([
            entry ? entry.loadComponent() : Promise.resolve(ComponentInput),
            import("../componentElementCreator/ComponentElementCreator"),
        ]).then(async ([reference, {ComponentElementCreator}]) => {
            if (!this._FIELD_SETTINGS_WINDOWS.has(popup)) return;
            const renderControl = () => {
                disposeControl();
                const props: Record<string, any> = {
                    prop_placeholder: values.placeholder ?? null,
                    ...componentProperties,
                    prop_name: String(row.name || rowId),
                    prop_labelTitle: String(row.label || ""),
                    ...(defaultValue !== undefined ? {
                        prop_value: defaultValue,
                        prop_inputValue: defaultValue,
                        prop_itemSelected: defaultValue,
                        prop_selectValue: defaultValue,
                    } : {}),
                };
                if (row.type === "number" && row.component === "component_input" && props.prop_type === undefined) props.prop_type = "number";
                if (row.component === "component_input_list_selector" && Array.isArray(props.prop_columns)) {
                    const selected = Array.isArray(defaultValue) ? defaultValue : [defaultValue];
                    props.prop_columns = props.prop_columns.map((column: any) => ({...column, selected: selected.includes(column.id)}));
                }
                const change = (_event: Event, data: any, args: any) => {
                    for (const source of [args, data]) {
                        if (!source || typeof source !== "object") continue;
                        for (const key of ["VALUE", "COLOR"]) {
                            if (Object.prototype.hasOwnProperty.call(source, key)) {
                                defaultValue = source[key];
                                return;
                            }
                        }
                        if (Array.isArray(source.VALID_FILES)) {
                            defaultValue = source.VALID_FILES;
                            return;
                        }
                    }
                    if (control) defaultValue = control.get("prop_value");
                };
                const selectionChange = () => {
                    const source = control?.get("prop_columns");
                    const columns = CoreObservable.App.isObservable(source) ? source.get() : source;
                    if (Array.isArray(columns)) defaultValue = columns.filter((column) => column.selected).map((column) => column.id);
                };
                const methods = {
                    INPUT_CHANGE: change, INPUT: change, CHANGE: change, CLICK: change, SELECT_CHANGE: change,
                    SELECT_ITEM: change, VALUE_CHANGE: change, CHANGE_FILES: change,
                    CALLBACK_COL_SELECTOR: selectionChange, DELETE_SELECTED_ITEM: selectionChange,
                };
                control = typeof (reference as any).prototype?.getElement === "function"
                    ? new (reference as any)(props, methods) : (reference as any)(props, methods);
                if (defaultValue === undefined) {
                    const valueProp = row.component === "component_select_custom_simple" ? "prop_selectValue"
                        : ["component_input_radio_box", "component_input_select_option"].includes(String(row.component)) ? "prop_itemSelected"
                        : ["component_input_simple", "component_input_description_simple"].includes(String(row.component)) ? "prop_inputValue"
                        : "prop_value";
                    const initial = control.get(valueProp);
                    defaultValue = CoreObservable.App.isObservable(initial) ? initial.get() : initial ?? null;
                }
                preview.getElement().replaceChildren(control.getElement());
            };
            renderControl();
            editor = new ComponentElementCreator({prop_component: null, prop_componentProperties: {}});
            const content = await editor.call_createPropertiesEditor(reference, componentProperties, (properties) => {
                componentProperties = properties;
                renderControl();
            }, ["prop_value", "prop_inputValue", "prop_itemSelected", "prop_selectValue", "prop_name"]);
            if (content && this._FIELD_SETTINGS_WINDOWS.has(popup)) options.getElement().replaceChildren(content.getElement());
        }).catch((error) => console.error("[ComponentWorkflow] Could not load field settings.", error));
    }

    private closeFieldSettingsWindow(popup: ComponentWindow): void {
        if (!this._FIELD_SETTINGS_WINDOWS.delete(popup)) return;
        this._FIELD_SETTINGS_CLEANUP.get(popup)?.();
        this._FIELD_SETTINGS_CLEANUP.delete(popup);
        popup.call_close();
        popup.dispose();
        popup.getScope().dispose();
        popup.getElement().remove();
    }

    private toWorkflowFields(rows: TableEditRow[]): WorkflowField[] | null {
        const names = new Set<string>();
        const fields: WorkflowField[] = [];
        for (const row of rows) {
            if (typeof row.label !== "string" || !row.label.trim()
                || typeof row.name !== "string" || !row.name.trim()
                || typeof row.type !== "string" || !row.type.trim() || names.has(row.name)) return null;
            names.add(row.name);
            let settings: NonNullable<WorkflowField["settings"]> = {};
            if (typeof row.settings === "string" && row.settings) {
                try {
                    const parsed: unknown = JSON.parse(row.settings);
                    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
                    for (const [key, value] of Object.entries(parsed)) {
                        if (["__proto__", "prototype", "constructor"].includes(key) || !isWorkflowSettingValue(value)) return null;
                        settings[key] = value;
                    }
                } catch {return null;}
            }
            fields.push({
                id: row.id,
                label: row.label,
                name: row.name,
                type: row.type,
                ...(typeof row.component === "string" && row.component ? {component: row.component} : {}),
                ...(Object.keys(settings).length ? {settings} : {}),
            });
        }
        return fields;
    }

    private checkNodeFieldsValidation(): boolean {
        const settings = WorkflowKeys.category.components.workflow.settings;
        const results = (["config", "forms", "response"] as const).flatMap((section) => {
            const table = this._NODE_FIELD_TABLES[section];
            if (!table) return [];
            return [{section, result: table.fn_checkValidate()}];
        });
        const messages = results.flatMap(({section, result}) => result.errors.map((error) =>
            `${CoreLanguage.App.translate(settings[section]).get()}: ${error}`));
        const keyResults = WORKFLOW_KEY_SECTIONS.flatMap((section) => {
            const table = this._NODE_KEY_TABLES[section];
            if (!table) return [];
            const result = table.fn_checkValidate();
            messages.push(...result.errors.map((error) => `${CoreLanguage.App.translate(settings.keys).get()} / ${CoreLanguage.App.translate(settings[section]).get()}: ${error}`));
            return [result];
        });
        const valid = results.every(({result}) => result.status) && keyResults.every((result) => result.status);
        this._NODE_SETTINGS_MESSAGES?.set("prop_messages", !valid && !messages.length
            ? [CoreLanguage.App.translate(settings.invalidFields).get()] : messages);
        return valid;
    }

    private writeNodeFields(node: SVGSVGElement, section: "config" | "forms" | "response", fields: WorkflowField[]): void {
        const attribute = `data-workflow-${section}`;
        if (fields.length) node.setAttribute(attribute, JSON.stringify(fields));
        else node.removeAttribute(attribute);
    }

    private openRouteDeleteWindow(path: SVGPathElement): void {
        this.closeNodeWindow();
        const actions = WorkflowKeys.category.components.workflow.actions;
        this._NODE_WINDOW = new ComponentWindowConfirm({
            prop_title: CoreLanguage.App.translate(actions.deleteRoute),
            prop_message: CoreLanguage.App.translate(actions.deleteRouteConfirm),
            prop_acceptText: CoreLanguage.App.translate(actions.remove),
            prop_cancelText: CoreLanguage.App.translate(actions.cancel),
        }, {
            CONFIRM: () => {
                const route = this._ROUTES.find((entry) => entry.path === path);
                if (route) {
                    if (this._SELECTED_ROUTE === path) this.selectRoute(null);
                    route.path.remove();
                    route.hit.remove();
                    route.label.remove();
                    this._ROUTES = this._ROUTES.filter((entry) => entry !== route);
                }
                this.closeNodeWindow();
            },
            CANCEL: () => this.closeNodeWindow(),
        });
        const popup = this._NODE_WINDOW;
        popup.getElement().setAttribute("data-workflow-route-window", "delete");
        document.body.appendChild(popup.getElement());
        popup.call_open();
    }

    private validatePrograms(programs: WorkflowProgram[]): void {
        if (!Array.isArray(programs)) throw new Error("Invalid workflow program");
        const names = new Set<string>(["public", "__proto__", "prototype", "constructor"]);
        for (const program of programs) {
            if (!program || typeof program.name !== "string" || !program.name.trim()
                || names.has(program.name) || typeof program.title !== "string" || typeof program.render !== "function") {
                throw new Error("Invalid or duplicate workflow program name");
            }
            names.add(program.name);
            if (program.initialValue !== undefined && !isWorkflowSettingValue(program.initialValue)) {
                throw new Error("Invalid workflow program initialValue");
            }
        }
    }

    private validateStepGroups(groups: WorkflowStepGroup[]): void {
        if (!Array.isArray(groups)) throw new Error("Invalid workflow step groups");
        const ids = new Set(["system", "other", "__proto__", "prototype", "constructor"]);
        for (const group of groups) {
            if (!group || typeof group.id !== "string" || !group.id.trim() || group.id !== group.id.trim()
                || ids.has(group.id) || typeof group.title !== "string" || !group.title.trim()) {
                throw new Error("Invalid or duplicate workflow step group");
            }
            ids.add(group.id);
        }
    }

    private validateStepTypes(types: WorkflowStepType[]): void {
        if (!Array.isArray(types)) throw new Error("Invalid workflow step types");
        const ids = new Set<string>(["linear", "__proto__", "prototype", "constructor"]);
        for (const entry of types) {
            if (!entry || typeof entry.id !== "string" || !entry.id.trim() || entry.id !== entry.id.trim()
                || ids.has(entry.id) || (entry.name !== undefined && (typeof entry.name !== "string" || !entry.name.trim()))
                || (!["start", "process", "end"].includes(entry.id) && entry.name === undefined)
                || (entry.icon !== undefined && (typeof entry.icon !== "string" || !/^[a-zA-Z][a-zA-Z0-9]*$/.test(entry.icon)))) {
                throw new Error("Invalid or duplicate workflow step type");
            }
            ids.add(entry.id);
            if (entry.groupId !== undefined && (typeof entry.groupId !== "string" || !entry.groupId.trim())) {
                throw new Error("Invalid workflow step group ID");
            }
            if (entry.programs !== undefined) this.validatePrograms(entry.programs);
            if (entry.conditions !== undefined) validateWorkflowConditions(entry.conditions);
        }
    }

    private createProgramTabs(node: SVGSVGElement, programs: WorkflowProgram[]): TabType[] {
        const snapshot = this.call_getSchema().nodes.find((entry) => entry.id === node.getAttribute("data-workflow-node"))!;
        const draft = validateWorkflowProgress(snapshot.progress ?? {});
        this._NODE_PROGRESS_DRAFT = draft;
        return programs.map((program) => {
            if (!Object.prototype.hasOwnProperty.call(draft, program.name)) {
                draft[program.name] = JSON.parse(JSON.stringify(program.initialValue === undefined ? {} : program.initialValue));
            }
            const editor = program.render({
                node: JSON.parse(JSON.stringify(snapshot)),
                name: program.name,
                value: JSON.parse(JSON.stringify(draft[program.name])),
                setValue: (value) => {
                    if (this._NODE_PROGRESS_DRAFT !== draft) return;
                    if (!isWorkflowSettingValue(value)) throw new Error("Invalid workflow program value");
                    draft[program.name] = JSON.parse(JSON.stringify(value));
                },
            });
            if (!editor || typeof editor !== "object") throw new Error("Invalid workflow program editor");
            this._NODE_PROGRAM_EDITORS.push({program, editor});
            const content = editor.content instanceof HTMLElement ? editor.content : editor.content?.getElement();
            if (!(content instanceof HTMLElement)) throw new Error("Invalid workflow program content");
            return {
                id: program.name,
                title: program.title,
                body: CoreReactive.App.div({
                    attrs: {"data-workflow-program": program.name},
                    styles: {padding: "16px"},
                    children: [content],
                }),
            };
        });
    }

    private checkProgramValidation(): boolean {
        let firstInvalid: string | null = null;
        const messages: string[] = [];
        for (const {program, editor} of this._NODE_PROGRAM_EDITORS) {
            try {
                const result = editor.validate?.();
                if (result && !result.status) {
                    firstInvalid ??= program.name;
                    const errors = result.errors.length ? result.errors
                        : [CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.settings.invalidFields).get()];
                    messages.push(...errors.map((error) => `${program.title}: ${error}`));
                }
            } catch (error) {
                firstInvalid ??= program.name;
                messages.push(`${program.title}: ${CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.settings.invalidFields).get()}`);
                console.error("[ComponentWorkflow] Could not validate program editor.", error);
            }
        }
        this._NODE_SETTINGS_MESSAGES?.set("prop_messages", messages);
        if (firstInvalid !== null) this._NODE_SETTINGS_TABS?.set("prop_tabSelected", firstInvalid);
        return firstInvalid === null;
    }

    private openNodeWindow(node: SVGSVGElement, deleting: boolean): void {
        this.closeNodeWindow();
        const title = node.querySelector("[data-workflow-node-title]")?.textContent ?? "";
        const actions = WorkflowKeys.category.components.workflow.actions;
        if (deleting) {
            this._NODE_WINDOW = new ComponentWindowConfirm({
                prop_title: CoreLanguage.App.translate(actions.deleteNode),
                prop_message: CoreLanguage.App.translate(actions.deleteNodeConfirm, {title}),
                prop_acceptText: CoreLanguage.App.translate(actions.remove),
                prop_cancelText: CoreLanguage.App.translate(actions.cancel),
            }, {
                CONFIRM: () => {
                    if (this._SELECTED_NODE === node) this.selectBoardNode(null);
                    node.remove();
                    if (this._ROUTE_SOURCE === node) this.cancelRoute();
                    this.updateRoutes();
                    if (node.getAttribute("data-workflow-node-shape") === "start") {
                        this._HAS_START_NODE = false;
                        this.refreshPalette();
                    }
                    this.closeNodeWindow();
                },
                CANCEL: () => this.closeNodeWindow(),
            });
        } else {
            const stepType = node.getAttribute("data-workflow-step-type") ??
                (node.getAttribute("data-workflow-node-shape") === "linear" ? "process" : node.getAttribute("data-workflow-node-shape")!);
            const definition = this.getPaletteTypes().find((entry) => entry.id === stepType);
            const programs = definition ? definition.programs ?? null : [];
            if (programs !== null) this.validatePrograms(programs);
            this._NODE_SETTINGS_SCOPE = new CoreObservable.Scope();
            this._NODE_TITLE_INPUT = new ComponentInput({
                prop_value: title,
                prop_title: CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.settings.title),
            });
            const input = this._NODE_TITLE_INPUT;
            input.getElement().setAttribute("data-workflow-title-input", "");
            const isStart = programs === null && node.getAttribute("data-workflow-node-shape") === "start";
            const settings = WorkflowKeys.category.components.workflow.settings;
            this._NODE_DESCRIPTION_INPUT = new ComponentInputDescription({
                prop_value: node.getAttribute("data-workflow-description") ?? "",
                prop_title: CoreLanguage.App.translate(settings.description),
            });
            const descriptionInput = this._NODE_DESCRIPTION_INPUT;
            descriptionInput.getElement().setAttribute("data-workflow-description-input", "");
            const keysBody = isStart ? this.createKeysBody(node) : null;
            if (isStart) {
                this.createFieldTable("config", node);
                this.createFieldTable("forms", node);
                this.createFieldTable("response", node);
            }
            if (isStart || programs !== null) {
                this._NODE_SETTINGS_MESSAGES = new ComponentMessages({
                    prop_type: MessageTypes.ERROR,
                    prop_messages: [],
                });
                this._NODE_SETTINGS_MESSAGES.getElement().setAttribute("data-workflow-settings-errors", "");
                this._NODE_SETTINGS_MESSAGES.getElement().setAttribute("role", "alert");
            }
            const tabs: TabType[] = [{
                    id: "public",
                    title: CoreLanguage.App.translate(settings.public) as any,
                    icon: UiIcons.Src.FileSetting.Definition,
                    body: CoreReactive.App.div({className: ["d-flex", "flex-column", "gap-3"], styles: {padding: "16px"},
                        children: [input.getElement(), descriptionInput.getElement(), ...(definition ? [] : [CoreReactive.App.span({
                            attrs: {"data-workflow-unknown-step-type-message": "", role: "status"},
                            propsBind: {textContent: CoreLanguage.App.translate(settings.unknownStepType, {id: stepType})},
                        })])]}),
                }, ...(isStart ? [{
                    id: "config",
                    title: CoreLanguage.App.translate(settings.config) as any,
                    icon: UiIcons.Src.FileSetting.Definition,
                    body: CoreReactive.App.div({attrs: {"data-workflow-fields": "config"}, styles: {padding: "16px"}, children: [this._NODE_FIELD_TABLES.config!.getElement()]}),
                }, {
                    id: "forms",
                    title: CoreLanguage.App.translate(settings.forms) as any,
                    icon: UiIcons.Src.PanelSettingCustomForm.Definition,
                    body: CoreReactive.App.div({attrs: {"data-workflow-fields": "forms"}, styles: {padding: "16px"}, children: [this._NODE_FIELD_TABLES.forms!.getElement()]}),
                }, {
                    id: "response",
                    title: CoreLanguage.App.translate(settings.response) as any,
                    icon: UiIcons.Src.PanelSettingCustomForm.Definition,
                    body: CoreReactive.App.div({attrs: {"data-workflow-fields": "response"}, styles: {padding: "16px"}, children: [this._NODE_FIELD_TABLES.response!.getElement()]}),
                }, {
                    id: "keys",
                    title: CoreLanguage.App.translate(settings.keys) as any,
                    icon: UiIcons.Src.FileSetting.Definition,
                    body: keysBody!,
                }] : [])];
            if (programs !== null) {
                try {tabs.push(...this.createProgramTabs(node, programs));}
                catch (error) {this.closeNodeWindow(); throw error;}
            }
            this._NODE_SETTINGS_TABS = new ComponentTabs({
                prop_tabsView: "float",
                styles: {paddingTop: "16px"},
                prop_tabs: tabs,
                prop_tabSelected: "public",
            });
            this._NODE_WINDOW = new ComponentWindow({
                prop_title: CoreLanguage.App.translate(actions.settingsTitle, {title}),
                prop_isVisible: true,
                prop_isFullSize: true,
                prop_body: this._NODE_SETTINGS_MESSAGES ? CoreReactive.App.section({
                    className: ["d-flex", "flex-column", "gap-2"],
                    children: [this._NODE_SETTINGS_MESSAGES.getElement(), this._NODE_SETTINGS_TABS.getReactiveElement()],
                }) : this._NODE_SETTINGS_TABS.getReactiveElement(),
                prop_showAccept: true,
                prop_showCancel: true,
                prop_acceptText: CoreLanguage.App.translate(settings.confirm),
                prop_cancelText: CoreLanguage.App.translate(settings.cancel),
                prop_showBtnResize: false,
                prop_closeOnAccept: false,
            }, {
                ACCEPT: () => {
                    if (this._BOARD_SHAPES?.contains(node)) {
                        if (!this.checkNodeFieldsValidation()) return;
                        if (!this.checkProgramValidation()) return;
                        const configRows = this._NODE_FIELD_TABLES.config?.call_getData() ?? [];
                        const formsRows = this._NODE_FIELD_TABLES.forms?.call_getData() ?? [];
                        const config = isStart ? this.toWorkflowFields(configRows) : [];
                        const forms = isStart ? this.toWorkflowFields(formsRows) : [];
                        const response = isStart ? this.toWorkflowFields(this._NODE_FIELD_TABLES.response?.call_getData() ?? []) : [];
                        if (config === null || forms === null || response === null) {
                            this._NODE_SETTINGS_MESSAGES?.set("prop_messages", [CoreLanguage.App.translate(settings.invalidFields).get()]);
                            return;
                        }
                        const keys = isStart ? validateWorkflowKeys(Object.fromEntries(WORKFLOW_KEY_SECTIONS.map((section) => [section,
                            (this._NODE_KEY_TABLES[section]?.call_getData() ?? []).map((row) => ({id: row.id, code: Number(row.code), message: String(row.message ?? "")})),
                        ]))) : null;
                        const nextTitle = input.get("prop_value") ?? "";
                        const description = descriptionInput.get("prop_value") ?? "";
                        if (description) node.setAttribute("data-workflow-description", description);
                        else node.removeAttribute("data-workflow-description");
                        if (nextTitle !== title) {
                            node.setAttribute("data-workflow-custom-title", nextTitle);
                            this.updateNodeTitle(node, nextTitle);
                        }
                        if (programs === null) {
                            this.writeNodeFields(node, "config", config);
                            this.writeNodeFields(node, "forms", forms);
                            this.writeNodeFields(node, "response", response);
                        }
                        if (this._NODE_PROGRESS_DRAFT !== null) {
                            node.setAttribute("data-workflow-progress", JSON.stringify(this._NODE_PROGRESS_DRAFT));
                        }
                        if (keys) {
                            if (WORKFLOW_KEY_SECTIONS.some((section) => keys[section].length)) node.setAttribute("data-workflow-keys", JSON.stringify(keys));
                            else node.removeAttribute("data-workflow-keys");
                        }
                    }
                    this.closeNodeWindow();
                },
                CANCEL: () => this.closeNodeWindow(),
                CLOSE: () => this.closeNodeWindow(),
            });
        }
        const popup = this._NODE_WINDOW;
        popup.getElement().setAttribute("data-workflow-node-window", deleting ? "delete" : "settings");
        document.body.appendChild(popup.getElement());
        popup.call_open();
    }

    private addBoardShape(event: MouseEvent): void {
        if (event.button === 0 && !this._ROUTE_SOURCE && event.target instanceof Element) {
            const routeTarget = event.target.closest("[data-workflow-route], [data-workflow-route-hit], [data-workflow-route-label]");
            const route = this._ROUTES.find((entry) => entry.path === routeTarget || entry.hit === routeTarget || entry.label === routeTarget);
            if (route) {
                this._BOARD_POINTER_START = null;
                this._BOARD_DRAGGED = false;
                this.selectRoute(route.path);
                return;
            }
        }
        const port = event.target instanceof Element ? event.target.closest("[data-workflow-port]") : null;
        const portNode = port?.closest<SVGSVGElement>("[data-workflow-node]");
        if (event.button === 0 && port && portNode && this._BOARD_SHAPES?.contains(portNode)) {
            this._BOARD_POINTER_START = null;
            this._BOARD_DRAGGED = false;
            this.handlePortClick(port, portNode);
            return;
        }
        if (this._ROUTE_SOURCE) {
            this.cancelRoute();
            return;
        }
        const start = this._BOARD_POINTER_START;
        this._BOARD_POINTER_START = null;
        const dragged = this._BOARD_DRAGGED || (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5);
        this._BOARD_DRAGGED = false;
        if (event.button !== 0 || dragged || !this._BOARD || !this._BOARD_SHAPES) return;
        this.selectRoute(null);
        const target = event.target instanceof Element ? event.target : null;
        const nodeTarget = target?.closest<SVGSVGElement>("[data-workflow-node]") ?? null;
        if (nodeTarget && this._BOARD_SHAPES.contains(nodeTarget)) {
            this.selectBoardNode(nodeTarget);
            return;
        }
        this.selectBoardNode(null);
        const shape = this._SELECTED_SHAPE.get();
        if (!shape) return;
        const label = this.getStageTitle(shape);
        if (shape === "start" && this._HAS_START_NODE) return;
        if (target?.closest("[data-workflow-node]")) return;

        const local = this.getBoardPoint(event.clientX, event.clientY);
        if (!local) return;
        const node = this.createBoardNode(shape, label, `node-${++this._BOARD_NODE_ID}`);
        this.positionBoardShape(node, local);
        this.set("prop_workflowSelectedShape", null);
    }

    private createBoardNode(shape: NonNullable<PropsType["prop_workflowSelectedShape"]>, label: string, id: string): SVGSVGElement {
        // The sidebar's idle SHAN color matches the board background. Board nodes
        // need the contrasting theme PRIMARY color, independently of palette state.
        const node = this.renderShapeIcon(shape, label, true, true).getElement() as unknown as SVGSVGElement;
        this.updateNodeTitle(node, label);
        node.setAttribute("data-workflow-node", id);
        node.setAttribute("data-workflow-node-shape", this.getStructuralShape(shape));
        node.setAttribute("data-workflow-step-type", shape === "linear" ? "process" : shape);
        this.markUnknownStepType(node);
        node.setAttribute("width", "96");
        node.setAttribute("height", "72");
        node.style.width = "96px";
        node.style.height = "72px";
        node.style.pointerEvents = "auto";
        node.style.cursor = "pointer";
        node.style.touchAction = "none";
        node.appendChild(CoreReactive.App.svgRect({
            attrs: {
                x: "0", y: "0", width: "64", height: "52", fill: "transparent",
                "pointer-events": "all", "data-workflow-node-hit-area": "",
            },
        }).getElement());
        node.querySelectorAll("[data-workflow-port]").forEach((port) => node.appendChild(port));
        this._BOARD_SHAPES!.appendChild(node);
        if (shape === "start") {
            this._HAS_START_NODE = true;
            this.refreshPalette();
        }
        return node;
    }

    private getStageTitle(shape: NonNullable<PropsType["prop_workflowSelectedShape"]>): string {
        const id = shape === "linear" ? "process" : shape;
        return this._STEP_TYPES.find((entry) => entry.id === id)?.name ??
            (id === "start" || id === "process" || id === "end"
                ? CoreLanguage.App.translate(WorkflowKeys.category.components.workflow.stages[this.getStructuralShape(id)]).get() : id);
    }

    private getStructuralShape(id: string): "start" | "linear" | "end" {
        return id === "start" || id === "end" ? id : "linear";
    }

    private updateNodeTitle(node: Element, label: string): void {
        node.setAttribute("aria-label", label);
        const title = node.querySelector("[data-workflow-node-title]");
        if (title) title.textContent = label;
    }

    private renderShapeIcon(
        shape: NonNullable<PropsType["prop_workflowSelectedShape"]>,
        label: string,
        selected: boolean,
        showTitle = false,
    ): CoreReactive.App {
        const strokeAttrs = {stroke: this.getShapeColor(selected), "stroke-width": "2.5", fill: "none"};
        let shapeElement: CoreReactive.App;

        const structuralShape = this.getStructuralShape(shape);
        switch (structuralShape) {
            case "start":
                shapeElement = CoreReactive.App.svgCircle({
                    attrs: {cx: "32", cy: "24", r: "15", "stroke-dasharray": "5 3"},
                    attrsBind: strokeAttrs,
                });
                break;
            case "linear":
                shapeElement = CoreReactive.App.svgRect({
                    attrs: {x: "10", y: "10", width: "44", height: "28"},
                    attrsBind: strokeAttrs,
                });
                break;
            case "end":
                shapeElement = CoreReactive.App.svgCircle({
                    attrs: {cx: "32", cy: "24", r: "15"},
                    attrsBind: strokeAttrs,
                });
                break;
        }

        const definition = this._STEP_TYPES.find((entry) => entry.id === (shape === "linear" ? "process" : shape));
        if (definition?.icon && definition.icon !== "rectangle") {
            const fallback = shapeElement;
            shapeElement = CoreReactive.App.svgG({children: [fallback]});
            const host = shapeElement.getElement();
            void loadInputIcon(definition.icon).then((iconDefinition) => {
                if (!iconDefinition || this._SCHEMA_DISPOSED) return;
                const icon = CreateIcon(iconDefinition, {size: 28, primaryColor: this.getShapeColor(selected)}).getElement();
                icon.setAttribute("x", "18"); icon.setAttribute("y", "10");
                icon.setAttribute("width", "28"); icon.setAttribute("height", "28");
                host.replaceChildren(icon);
            }).catch(() => { /* Keep the structural shape when the icon is unavailable. */ });
        }
        const children = [shapeElement];
        shapeElement.getElement().setAttribute("data-workflow-node-shape-body", "");
        if (showTitle) {
            shapeElement.getElement().setAttribute("transform", "translate(0 -3)");
            const ports: Array<{type: "receiver" | "sender"; x: number; y: number}> = [
                ...(structuralShape === "start" ? [] : [
                    {type: "receiver" as const, x: 5, y: 21},
                ]),
                ...(structuralShape === "end" ? [] : [
                    {type: "sender" as const, x: 59, y: 21},
                ]),
            ];
            for (const [index, port] of ports.entries()) {
                children.push(CoreReactive.App.svgCircle({
                    attrs: {
                        "data-workflow-port": port.type,
                        "data-workflow-port-id": `${port.type}-${index}`,
                        cx: String(port.x), cy: String(port.y), r: "2.5",
                        stroke: this.getShapeColor(true),
                        "stroke-width": "1.5",
                        fill: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                    },
                    styles: {pointerEvents: "auto", cursor: "crosshair", display: port.type === "receiver" ? "none" : ""},
                }));
            }
            const title = CoreReactive.App.svgText({
                attrs: {
                    "data-workflow-node-title": "",
                    x: "32", y: "47",
                    "text-anchor": "middle",
                    "font-size": "6",
                    "font-weight": "bold",
                    fill: this.getShapeColor(true),
                    direction: "auto",
                },
                children: [this.getStageTitle(shape)],
            });
            children.push(title);
        }
        return CoreReactive.App.svg({
            attrs: {viewBox: showTitle ? "0 0 64 52" : "0 0 64 48", role: "img", "aria-label": label, focusable: "false"},
            styles: {display: "block", height: "40px", pointerEvents: "none", width: "56px"},
            children,
        });
    }

    override renderContentComponent(): CoreReactive.App {
        return this.executeSchemaPart(Schemas.MOUSE_SCROLLER.part, {});
    }

    override renderManagerComponent(
        partName: string,
        attrsDefault: CoreComponents.PartAttrDefault,
        data: Record<string, CoreObservable.App<any>>,
        extra?: any,
    ): CoreReactive.App {
        switch (partName) {
            case ComponentStructureTrait.schemas.COMPONENT.part:
                return ComponentStructureTrait.renderComponentSchema(this, attrsDefault, data);
            case ComponentStructureTrait.schemas.STRUCTURE.part:
                return ComponentStructureTrait.renderStructureSchema(this, attrsDefault, data);
            case Schemas.MOUSE_SCROLLER.part:
                this.disposeMouseScroller();
                this._MOUSE_SCROLLER = new ComponentMouseScroller({
                    ...data,
                    prop_content: this.getBoard(),
                    styles: {height: "100%", flex: "1 1 0%", minHeight: "0"},
                    prop_structureStyles: {height: "100%"},
                });
                return CoreReactive.App.section({
                    attrs: {...attrsDefault},
                    styles: {height: "100%", display: "flex", flexDirection: "column", minHeight: "0"},
                    children: [this._MOUSE_SCROLLER.getElement()],
                });
            default:
                return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }
}
