import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreConfig from "@/core_configs";
import * as CoreComponents from "@/core_components";
import * as CoreEvent from "@/core_event";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import {PartAttrDefault} from "@/core_components";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {PropsType as StructurePropsType} from "../componentStructure/Props";
import * as ComponentBorder from "../componentBorder/runtime";
import type * as ComponentConsole from "../componentConsole/runtime";
import {createInlineIconSvg} from "../componentIcon/InlineElement";
import type {IconDefinition} from "../../../module_icons/basic/interface";
import {Definition as ArrowChevronDownIcon} from "../../../module_icons/src/arrowChevronDown/Definition";
import {Definition as ArrowChevronRightIcon} from "../../../module_icons/src/arrowChevronRight/Definition";
import {Definition as FileApplicationIcon} from "../../../module_icons/src/fileApplication/Definition";
import {Definition as SeparatorHorizontalIcon} from "../../../module_icons/src/separatorHorizontal/Definition";
import {Definition as SeparatorVerticalIcon} from "../../../module_icons/src/separatorVertical/Definition";
import {Definition as ShapePlayIcon} from "../../../module_icons/src/shapePlay/Definition";
import {Definition as StatusDebugIcon} from "../../../module_icons/src/statusDebug/Definition";
import {Definition as StatusMoonIcon} from "../../../module_icons/src/statusMoon/Definition";
import {Definition as StatusSunIcon} from "../../../module_icons/src/statusSun/Definition";
import {Definition as StatusThemeIcon} from "../../../module_icons/src/statusTheme/Definition";
import {Html as HtmlLanguageIcon, JavaScript as JavaScriptLanguageIcon} from "../../../module_icons/src/programmingLanguage/Definition";
import {ComponentCodeMirrorBase} from "./ComponentCodeMirrorBase";
import {CodeMirrorLanguage, PropsConfigType} from "./Props";
import {Schemas} from "./Schemas";
import {MethodsConfigType} from "./Methods";
import {createCodeMirrorStep} from "./Step";
import {serializeConsoleValue} from "../componentConsole/Types";
import type {ConsoleEntry, ConsoleLevel} from "../componentConsole/Types";

const CODE_MIRROR_CONSOLE_HEIGHT = "220px";

type CodeMirrorConsoleRuntime = typeof import("../componentConsole/runtime");
type CodeMirrorMenuMoreRuntime = typeof import("../componentMenuMore/runtime");
type CodeMirrorEditorRuntime = typeof import("./EditorRuntime");
type CodeMirrorButtonRuntime = typeof import("../componentButton/runtime");

const COPY_ICON: IconDefinition = {
    title: FileApplicationIcon.title,
    description: FileApplicationIcon.description,
    viewBoxX: 24,
    viewBoxY: 24,
    render(context) {
        return [
            CoreReactive.App.svgPath({
                attrs: {d: "M8 8h11v11H8z", fill: "none", "stroke-linejoin": "round"},
                attrsBind: {stroke: context.primaryColor, "stroke-width": context.strokeWidth},
            }),
            CoreReactive.App.svgPath({
                attrs: {d: "M5 5h11v11H5z", "stroke-linejoin": "round"},
                attrsBind: {fill: context.secondaryColor, stroke: context.primaryColor, "stroke-width": context.strokeWidth},
            }),
        ];
    },
};

export class ComponentCodeMirror extends ComponentCodeMirrorBase<ReturnType<typeof createCodeMirrorStep>>{
    private _EDITOR: any = null;
    private _EDITOR_RUNTIME: CodeMirrorEditorRuntime | null = null;
    private _EDITOR_RUNTIME_PROMISE: Promise<CodeMirrorEditorRuntime> | null = null;
    private _HEADER_BORDER: InstanceType<typeof ComponentBorder.Component> | null = null;
    private _HEADER_MENU: InstanceType<CodeMirrorMenuMoreRuntime["Component"]> | null = null;
    private _MENU_MORE_RUNTIME: CodeMirrorMenuMoreRuntime | null = null;
    private _MENU_MORE_RUNTIME_PROMISE: Promise<CodeMirrorMenuMoreRuntime | null> | null = null;
    private readonly _HEADER_MENU_CONTENT = new CoreObservable.App<any>(null);
    private _HEADER_LANGUAGE_ICON: CoreReactive.App | null = null;
    private _EDITOR_COPY_BUTTON: InstanceType<CodeMirrorButtonRuntime["Component"]> | null = null;
    private _EDITOR_COPY_BUTTON_HOST: HTMLElement | null = null;
    private _EDITOR_COPY_BUTTON_RUNTIME_PROMISE: Promise<CodeMirrorButtonRuntime> | null = null;
    private _BORDER: InstanceType<typeof ComponentBorder.Component> | null = null;
    private _EDITOR_BORDER: InstanceType<typeof ComponentBorder.Component> | null = null;
    private _RUN_BORDER: InstanceType<typeof ComponentBorder.Component> | null = null;
    private _RUN_PANE: CoreReactive.App | null = null;
    private _RUN_PANEL: HTMLElement | null = null;
    private _RUN_FRAME: HTMLIFrameElement | null = null;
    private readonly _RUN_OUTPUT_WORKFLOW_CHILDREN = new Map<string, {
        workflow: CoreEvent.TStepRef;
        component: any;
    }>();
    private _CONSOLE_RUNTIME: CodeMirrorConsoleRuntime | null = null;
    private _CONSOLE_RUNTIME_PROMISE: Promise<CodeMirrorConsoleRuntime> | null = null;
    private _CONSOLE_COMPONENT: InstanceType<typeof ComponentConsole.Component> | null = null;
    private _CONSOLE_PANE: CoreReactive.App | null = null;
    private readonly _CONSOLE_CONTENT = new CoreObservable.App<any>(null);
    private readonly _CONSOLE_ENTRIES = new CoreObservable.App<ConsoleEntry[]>([]);
    private readonly _SHOW_CONSOLE = new CoreObservable.App(false);
    private readonly _RUN_MESSAGE_LISTENER = (event: MessageEvent) => this.handleRunMessage(event);
    private _FOLD_ICON_OPEN: SVGSVGElement | null = null;
    private _FOLD_ICON_CLOSED: SVGSVGElement | null = null;
    private _LANGUAGE_COMPARTMENT: any = null;
    private readonly _LANGUAGE_EXTENSION_CACHE = new Map<CodeMirrorLanguage, any>();
    private readonly _LANGUAGE_EXTENSION_PROMISES = new Map<CodeMirrorLanguage, Promise<any>>();
    private _LANGUAGE_REQUEST_VERSION = 0;
    private _READ_ONLY_COMPARTMENT: any = null;
    private _PLACEHOLDER_COMPARTMENT: any = null;
    private _WRAPPING_COMPARTMENT: any = null;
    private _THEME_COMPARTMENT: any = null;
    private _IS_DARK_THEME = new CoreObservable.App(false);
    private _IS_VERTICAL_LAYOUT = new CoreObservable.App(false);
    private _APPLYING_EXTERNAL_VALUE = false;
    private _DISPOSED = false;

    constructor(
        config?: Partial<StructurePropsType & PropsConfigType>,
        methods?: MethodsConfigType<ComponentCodeMirror>,
        identity?: {unique?: any; emit?: any; events?: Record<string, any> | null},
    ) {
        super("code-mirror", null, identity, createCodeMirrorStep());
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
        window.addEventListener("message", this._RUN_MESSAGE_LISTENER);
    }

    /**
     * Lazy runtimes resolve outside the parent's render context. Re-enter the
     * owner's event runtime before constructing any live component so every
     * embedded workflow shares one dispatcher.
     */
    private inWorkflowDispatcher<T>(callback: () => T): T {
        return CoreEvent.withDispatcher(CoreEvent.getDispatcherFor(this.getComponentWorkflow()), callback);
    }

    dispose(): void {
        if (this._DISPOSED) return;
        this._DISPOSED = true;
        this.clearRunOutput();
        this._EDITOR?.destroy();
        this._EDITOR = null;
        this._HEADER_MENU?.dispose();
        this._HEADER_MENU = null;
        this._HEADER_MENU_CONTENT.set(null);
        this._EDITOR_COPY_BUTTON?.dispose();
        this._EDITOR_COPY_BUTTON = null;
        this._EDITOR_COPY_BUTTON_HOST = null;
        this._HEADER_LANGUAGE_ICON = null;
        this._HEADER_BORDER?.dispose();
        this._HEADER_BORDER = null;
        this._EDITOR_BORDER?.dispose();
        this._EDITOR_BORDER = null;
        this._RUN_BORDER?.dispose();
        this._RUN_BORDER = null;
        this._RUN_PANE = null;
        this._BORDER?.dispose();
        this._BORDER = null;
        this._RUN_FRAME?.remove();
        this._RUN_FRAME = null;
        this._RUN_PANEL = null;
        window.removeEventListener("message", this._RUN_MESSAGE_LISTENER);
        this._CONSOLE_COMPONENT?.dispose();
        this._CONSOLE_COMPONENT = null;
        this._CONSOLE_CONTENT.set(null);
        this._CONSOLE_PANE = null;
        this._FOLD_ICON_OPEN = null;
        this._FOLD_ICON_CLOSED = null;
        this.getScope().dispose();
        this.disposeStep();
    }

    override renderContentComponent(
        _attrsDefault: PartAttrDefault,
        _data: Record<string, CoreObservable.App<any>>,
        _extra?: any,
    ): CoreReactive.App {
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
                return this.renderRoot(attrsDefault, data);
            case Schemas.EDITOR.part:
                return this.renderEditor(attrsDefault, data);
            default:
                return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }

    private renderRoot(attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const editor = this.executeSchemaPart(Schemas.EDITOR.part, {});
        const sizeName = CoreConfig.Settings.SizeName.observable();
        const directionRtl = CoreConfig.Settings.DirectionRtl.observable();
        const requestedCanRun = data?.["prop_canRun"] ?? this._COMPONENT_PROPS_BIND.prop_canRun;
        const canRun = CoreObservable.App.computed(
            (allowRun: boolean, language: CodeMirrorLanguage) => !!allowRun && this.normalizeLanguage(language) !== CodeMirrorLanguage.JSON,
            [requestedCanRun, this._COMPONENT_PROPS_BIND.prop_language],
            this.getScope(),
        );
        const menuItems = CoreObservable.App.computed((allowRun: boolean, language: CodeMirrorLanguage) => {
            const groups: any[] = [{
                type: "group",
                id: "code-mirror-language-group",
                items: [{
                    id: "code-mirror-language",
                    title: "Language",
                    openOn: "hover",
                    children: [
                        {id: "code-mirror-language-html", title: "HTML", action: "language-html"},
                        {id: "code-mirror-language-javascript", title: "JavaScript", action: "language-javascript"},
                        {id: "code-mirror-language-json", title: "JSON", action: "language-json"},
                    ],
                }],
            }, {
                type: "group",
                id: "code-mirror-theme-group",
                items: [{
                    id: "code-mirror-theme",
                    icon: StatusThemeIcon,
                    openOn: "hover",
                    children: [
                        {id: "code-mirror-theme-light", title: "Light", icon: StatusSunIcon, action: "theme-light"},
                        {id: "code-mirror-theme-dark", title: "Dark", icon: StatusMoonIcon, action: "theme-dark"},
                    ],
                }],
            }];
            if (allowRun && this.normalizeLanguage(language) !== CodeMirrorLanguage.JSON) {
                groups.push({
                    type: "group",
                    id: "code-mirror-separators-group",
                    items: [
                        {id: "code-mirror-separator-horizontal", icon: SeparatorHorizontalIcon, action: "layout-vertical"},
                        {id: "code-mirror-separator-vertical", icon: SeparatorVerticalIcon, action: "layout-horizontal"},
                    ],
                }, {
                    type: "group",
                    id: "code-mirror-run-group",
                    items: [
                        {id: "code-mirror-console", title: "Console", icon: StatusDebugIcon, action: "console"},
                        {id: "code-mirror-run", title: "Run", icon: ShapePlayIcon, action: "run"},
                    ],
                });
            }
            return groups;
        }, [requestedCanRun, this._COMPONENT_PROPS_BIND.prop_language], this.getScope());
        this.loadHeaderMenu(menuItems);
        const headerIconColor = UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1);
        const headerIconSize = CoreObservable.App.computed(
            (sizeName: UtilConst.Sizes) => UtilStyle.Css_IconSize(sizeName),
            [CoreConfig.Settings.SizeName.observable()],
            this.getScope(),
        );
        const headerIconSecondaryColor = UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1);
        const languageIcon = CoreObservable.App.computed(
            (language: CodeMirrorLanguage, sizeName: UtilConst.Sizes) => {
                const normalized = this.normalizeLanguage(language);
                const definition = normalized === CodeMirrorLanguage.JAVASCRIPT
                    ? JavaScriptLanguageIcon
                    : normalized === CodeMirrorLanguage.JSON
                        ? FileApplicationIcon
                        : HtmlLanguageIcon;
                return createInlineIconSvg(definition, {
                    size: sizeName,
                    primaryColor: headerIconColor,
                    secondaryColor: headerIconSecondaryColor,
                });
            },
            [this._COMPONENT_PROPS_BIND.prop_language, CoreConfig.Settings.SizeName.observable()],
            this.getScope(),
        );
        this._HEADER_LANGUAGE_ICON = CoreReactive.App.span({
            stylesBind: CoreObservable.App.computed((size: string) => ({
                display: "inline-flex",
                width: size,
                height: size,
                flex: `0 0 ${size}`,
                alignItems: "center",
                justifyContent: "center",
            }), [headerIconSize], this.getScope()),
            children: [languageIcon as any],
        });
        const headerTitleText = CoreObservable.App.computed(
            (title: string | null, language: CodeMirrorLanguage) => {
                const customTitle = title?.trim();
                if (customTitle) return customTitle;
                const normalized = this.normalizeLanguage(language);
                if (normalized === CodeMirrorLanguage.JAVASCRIPT) return "JavaScript";
                if (normalized === CodeMirrorLanguage.JSON) return "JSON";
                return "HTML";
            },
            [this._COMPONENT_PROPS_BIND.prop_title, this._COMPONENT_PROPS_BIND.prop_language],
            this.getScope(),
        );
        const headerTitle = CoreReactive.App.part("b", {
            attrs: {"data-part-name": "part-code-mirror-header-title"},
            styles: {
                display: "block",
                minWidth: "0",
                maxWidth: "100%",
                overflow: "hidden",
                textOverflow: "ellipsis",
                color: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                whiteSpace: "nowrap",
            },
            stylesBind: CoreObservable.App.computed((size: any) => ({
                height: UtilStyle.Css_Height(size),
                lineHeight: UtilStyle.Css_Height(size),
                paddingTop: UtilStyle.Css_Padding(size),
                paddingBottom: UtilStyle.Css_Padding(size),
            }), [sizeName], this.getScope()),
            children: [headerTitleText as any],
        });
        const headerTitleSection = CoreReactive.App.section({
            attrs: {"data-part-name": "part-code-mirror-header-title-section"},
            styles: {
                display: "flex",
                alignItems: "center",
                flex: "0 0 40%",
                width: "40%",
                minWidth: "0",
            },
            stylesBind: CoreObservable.App.computed(
                (size: any) => ({gap: UtilStyle.Css_Margin(size)}),
                [sizeName],
                this.getScope(),
            ),
            children: [this._HEADER_LANGUAGE_ICON.getReactiveElement(), headerTitle],
        });
        const headerMenuSection = CoreReactive.App.section({
            attrs: {"data-part-name": "part-code-mirror-header-menu-section"},
            styles: {
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                flex: "0 0 60%",
                width: "60%",
                minWidth: "0",
            },
            children: [this._HEADER_MENU_CONTENT],
        });
        const headerContent = CoreReactive.App.section({
            attrs: {"data-part-name": "part-code-mirror-header-content"},
            styles: {
                display: "flex",
                alignItems: "center",
                width: "100%",
                minWidth: "0",
                height: "100%",
            },
            children: [headerTitleSection, headerMenuSection],
        });
        this._HEADER_BORDER = new ComponentBorder.Component({
            styles: {
                position: "relative",
                zIndex: String(UtilStyle.Css_ZIndex(UtilConst.ZIndex.SELECTOR)),
            },
            prop_content: headerContent,
            prop_contentBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
            prop_borderClass: ["position-relative", "d-block", "component-code-mirror-header"],
            prop_borderStyles: CoreObservable.App.computed((size) => ({
                width: "100%",
                minWidth: "0",
                position: "relative",
                zIndex: String(UtilStyle.Css_ZIndex(UtilConst.ZIndex.SELECTOR)),
                padding: UtilStyle.Css_Padding(size),
                boxSizing: "border-box",
            }), [sizeName], this.getScope()) as any,
            prop_borderTopLeftRadiusHas: false,
            prop_borderTopRightRadiusHas: false,
            prop_borderBottomLeftRadiusHas: false,
            prop_borderBottomRightRadiusHas: false,
            prop_borderTopHas: false,
            prop_borderRightHas: false,
            prop_borderBottomHas: false,
            prop_borderLeftHas: false,
        });
        const requestedEditorHeight = this._COMPONENT_PROPS_BIND.prop_editorHeight;
        const bodyHeight = CoreObservable.App.computed(
            (customHeight: string | null, size: UtilConst.Sizes) => customHeight || `calc(${Array(10).fill(UtilStyle.Css_Height(size)).join(" + ")})`,
            [requestedEditorHeight, sizeName],
            this.getScope(),
        );
        const editorBorderRightHas = CoreObservable.App.computed(
            (allowRun: boolean, isRtl: boolean, isVertical: boolean) => !!allowRun && !isVertical && !isRtl,
            [canRun, directionRtl, this._IS_VERTICAL_LAYOUT],
            this.getScope(),
        );
        const editorBorderLeftHas = CoreObservable.App.computed(
            (allowRun: boolean, isRtl: boolean, isVertical: boolean) => !!allowRun && !isVertical && !!isRtl,
            [canRun, directionRtl, this._IS_VERTICAL_LAYOUT],
            this.getScope(),
        );
        const editorBorderBottomHas = CoreObservable.App.computed(
            (allowRun: boolean, isVertical: boolean) => !!allowRun && isVertical,
            [canRun, this._IS_VERTICAL_LAYOUT],
            this.getScope(),
        );
        const runBorderTopHas = CoreObservable.App.computed(
            (allowRun: boolean, isVertical: boolean) => !!allowRun && isVertical,
            [canRun, this._IS_VERTICAL_LAYOUT],
            this.getScope(),
        );
        const editorBorderStyles = CoreObservable.App.computed(
            (allowRun: boolean, isRtl: boolean, isVertical: boolean, size: UtilConst.Sizes) => ({
                width: "100%",
                height: "100%",
                minWidth: "0",
                padding: "0",
                position: "relative",
                zIndex: allowRun && isVertical
                    ? String(UtilStyle.Css_ZIndex(UtilConst.ZIndex.basic))
                    : "auto",
                overflow: "hidden",
                boxSizing: "border-box",
                "border-right-width": UtilStyle.Style_Important(
                    allowRun && !isVertical && !isRtl ? UtilStyle.Css_BorderWidth(size) : UtilStyle.Css_SizeUnit(0, UtilConst.Units.PEXEL),
                ),
                "border-left-width": UtilStyle.Style_Important(
                    allowRun && !isVertical && isRtl ? UtilStyle.Css_BorderWidth(size) : UtilStyle.Css_SizeUnit(0, UtilConst.Units.PEXEL),
                ),
                "border-bottom-width": UtilStyle.Style_Important(
                    allowRun && isVertical ? UtilStyle.Css_BorderWidth(size) : UtilStyle.Css_SizeUnit(0, UtilConst.Units.PEXEL),
                ),
                "border-bottom-style": allowRun && isVertical ? "solid" : "none",
                "border-bottom-color": allowRun && isVertical
                    ? UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1)
                    : "transparent",
                // This is applied to the inner `part-border` of the editor
                // ComponentBorder. The shorthand keeps the separator visible
                // when the layout is switched to the vertical code/run mode.
                borderBottom: allowRun && isVertical
                    ? `${UtilStyle.Css_BorderWidth(size)} solid ${UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1)} !important`
                    : "none",
            }),
            [canRun, directionRtl, this._IS_VERTICAL_LAYOUT, sizeName],
            this.getScope(),
        );
        this._EDITOR_BORDER = new ComponentBorder.Component({
            styles: {
                display: "block",
                width: "100%",
                height: "100%",
                minWidth: "0",
            },
            prop_content: editor,
            prop_contentSize: UtilConst.Sizes.M,
            prop_contentBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
            prop_borderClass: ["position-relative", "d-block"],
            prop_borderStyles: editorBorderStyles as any,
            prop_borderTopLeftRadiusHas: false,
            prop_borderTopRightRadiusHas: false,
            prop_borderBottomLeftRadiusHas: false,
            prop_borderBottomRightRadiusHas: false,
            prop_borderTopHas: false,
            prop_borderRightHas: editorBorderRightHas as any,
            prop_borderBottomHas: editorBorderBottomHas as any,
            prop_borderLeftHas: editorBorderLeftHas as any,
        });
        const editorPane = CoreReactive.App.section({
            attrs: {"data-part-name": "part-code-mirror-body-editor"},
            styles: {
                display: "block",
                width: "100%",
                height: "100%",
                minWidth: "0",
                position: "relative",
                overflow: "hidden",
                boxSizing: "border-box",
            },
            children: [this._EDITOR_BORDER.getReactiveElement()],
        });
        this._EDITOR_COPY_BUTTON_HOST = editorPane.getElement() as HTMLElement;

        const runPane = CoreObservable.App.conditionWhen(
            [canRun],
            (allowRun: boolean) => !!allowRun,
            () => {
                if (this._RUN_PANE) return this._RUN_PANE;

                const runPanel = CoreReactive.App.section({
                    attrs: {
                        "data-part-name": "part-code-mirror-run-panel",
                        "aria-label": "Run output",
                    },
                    styles: {
                        display: "block",
                        width: "100%",
                        // Start at zero so rendered output cannot define the panel's height.
                        // The panel then fills the height provided by the run-content flex column.
                        flex: "1 1 0%",
                        height: "100%",
                        minHeight: "0",
                        maxHeight: "100%",
                        minWidth: "0",
                        overflow: "auto",
                        boxSizing: "border-box",
                    },
                    stylesBind: CoreObservable.App.computed(
                        (size: UtilConst.Sizes) => ({padding: UtilStyle.Css_Padding(size)}),
                        [sizeName],
                        this.getScope(),
                    ),
                });
                this._RUN_PANEL = runPanel.getElement() as HTMLElement;
                const runContent = CoreReactive.App.section({
                    attrs: {"data-part-name": "part-code-mirror-run-content"},
                    styles: {
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "stretch",
                        width: "100%",
                        height: "100%",
                        minWidth: "0",
                        minHeight: "0",
                        boxSizing: "border-box",
                    },
                    children: [runPanel],
                });
                this._RUN_BORDER = new ComponentBorder.Component({
                    styles: {
                        display: "block",
                        width: "100%",
                        height: "100%",
                        minWidth: "0",
                    },
                    prop_structureStyles: {
                        display: "block",
                        width: "100%",
                        height: "100%",
                        minHeight: "0",
                        boxSizing: "border-box",
                    },
                    prop_content: runContent,
                    prop_contentSize: UtilConst.Sizes.M,
                    prop_contentBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                    prop_borderClass: ["position-relative", "d-block"],
                    prop_borderStyles: {
                        display: "block",
                        width: "100%",
                        height: "100%",
                        minWidth: "0",
                        padding: "0",
                        position: "relative",
                        overflow: "hidden",
                        boxSizing: "border-box",
                    },
                    prop_borderTopLeftRadiusHas: false,
                    prop_borderTopRightRadiusHas: false,
                    prop_borderBottomLeftRadiusHas: false,
                    prop_borderBottomRightRadiusHas: false,
                    prop_borderTopHas: runBorderTopHas as any,
                    prop_borderRightHas: false,
                    prop_borderBottomHas: false,
                    prop_borderLeftHas: false,
                } as any);
                this._RUN_PANE = CoreReactive.App.section({
                    attrs: {"data-part-name": "part-code-mirror-body-run"},
                    styles: {
                        display: "block",
                        width: "100%",
                        height: "100%",
                        minWidth: "0",
                        minHeight: "0",
                        maxHeight: "100%",
                        overflow: "auto",
                        boxSizing: "border-box",
                    },
                    children: [this._RUN_BORDER.getReactiveElement()],
                });
                return this._RUN_PANE;
            },
            () => null,
            this.getScope(),
        );
        canRun.subscribe((enabled) => {
            if (enabled) return;
            this._SHOW_CONSOLE.set(false);
            this._CONSOLE_ENTRIES.set([]);
            this.clearRunOutput();
            this._RUN_BORDER?.dispose();
            this._RUN_BORDER = null;
            this._RUN_PANE = null;
            this._RUN_PANEL = null;
        }, this.getScope());

        const bodyContent = CoreReactive.App.section({
            attrs: {"data-part-name": "part-code-mirror-body-content"},
            styles: {
                display: "grid",
                alignItems: "stretch",
                width: "100%",
                maxWidth: "100%",
                minWidth: "0",
                overflow: "hidden",
                boxSizing: "border-box",
            },
            stylesBind: CoreObservable.App.computed((height: string, allowRun: boolean, isVertical: boolean) => ({
                height,
                gridTemplateColumns: allowRun && !isVertical ? "minmax(0, 1fr) minmax(0, 1fr)" : "minmax(0, 1fr)",
                gridTemplateRows: allowRun && isVertical ? "minmax(0, 1fr) minmax(0, 1fr)" : "minmax(0, 1fr)",
            }), [bodyHeight, canRun, this._IS_VERTICAL_LAYOUT], this.getScope()),
            children: [editorPane, runPane as any],
        });
        this._BORDER = new ComponentBorder.Component({
            styles: {
                display: "block",
                width: "100%",
                minWidth: "0",
                position: "relative",
                zIndex: String(UtilStyle.Css_ZIndex(UtilConst.ZIndex.basic)),
            },
            prop_content: bodyContent,
            prop_contentSize: UtilConst.Sizes.M,
            prop_contentBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
            prop_borderClass: ["position-relative", "d-block"],
            prop_borderStyles: {
                width: "100%",
                minWidth: "0",
                padding: "0",
                position: "relative",
                zIndex: String(UtilStyle.Css_ZIndex(UtilConst.ZIndex.basic)),
                overflow: "hidden",
                boxSizing: "border-box",
            },
            // ComponentBorder represents a null border radius by disabling each corner.
            prop_borderTopLeftRadiusHas: false,
            prop_borderTopRightRadiusHas: false,
            prop_borderBottomLeftRadiusHas: false,
            prop_borderBottomRightRadiusHas: false,
        });

        const consolePane = CoreObservable.App.conditionWhen(
            [canRun, this._SHOW_CONSOLE],
            (allowRun: boolean, showConsole: boolean) => !!allowRun && !!showConsole,
            () => this.renderConsolePane(),
            () => null,
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: {...attrsDefault},
            styles: {width: "100%", minWidth: "0"},
            children: [this._HEADER_BORDER.getReactiveElement(), this._BORDER.getReactiveElement(), consolePane as any],
        });
    }

    private renderConsolePane(): CoreReactive.App {
        if (this._CONSOLE_PANE) {
            if (this._CONSOLE_RUNTIME && !this._CONSOLE_COMPONENT) this.mountConsole(this._CONSOLE_RUNTIME);
            return this._CONSOLE_PANE;
        }
        this._CONSOLE_PANE = CoreReactive.App.section({
            attrs: {"data-part-name": "part-code-mirror-console"},
            styles: {
                display: "block",
                width: "100%",
                height: CODE_MIRROR_CONSOLE_HEIGHT,
                maxHeight: CODE_MIRROR_CONSOLE_HEIGHT,
                minWidth: "0",
                minHeight: CODE_MIRROR_CONSOLE_HEIGHT,
                flex: `0 0 ${CODE_MIRROR_CONSOLE_HEIGHT}`,
                overflow: "hidden",
                boxSizing: "border-box",
            },
            children: [this._CONSOLE_CONTENT as any],
        });

        if (this._CONSOLE_RUNTIME) {
            this.mountConsole(this._CONSOLE_RUNTIME);
        } else {
            void this.loadConsoleRuntime()
                .then((runtime) => {
                    if (this._DISPOSED || !this._SHOW_CONSOLE.get()) return;
                    this.inWorkflowDispatcher(() => this.mountConsole(runtime));
                })
                .catch((error) => console.error("ComponentCodeMirror could not load console", error));
        }
        return this._CONSOLE_PANE;
    }

    private loadHeaderMenu(menuItems: CoreObservable.App<any>): void {
        void this.loadMenuMoreRuntime().then((runtime) => {
            if (!runtime || this._DISPOSED || this._HEADER_MENU) return;

            this.inWorkflowDispatcher(() => {
                this._HEADER_MENU = new runtime.Component({
                    styles: {
                        display: "block",
                        width: "fit-content",
                        maxWidth: "100%",
                        minWidth: "0",
                        flex: "0 0 auto",
                        marginInlineStart: "auto",
                    },
                    prop_orientation: runtime.MenuMoreOrientation.HORIZONTAL,
                    prop_direction: CoreObservable.App.computed(
                        (isRtl: boolean) => isRtl
                            ? runtime.MenuMoreDirection.LTR
                            : runtime.MenuMoreDirection.RTL,
                        [CoreConfig.Settings.DirectionRtl.observable()],
                        this.getScope(),
                    ),
                    prop_items: menuItems,
                } as any, {
                    SELECT_ITEM: (_event, dataArgs) => {
                        if (dataArgs?.ITEM?.action === "language-html") this.set("prop_language", CodeMirrorLanguage.HTML);
                        if (dataArgs?.ITEM?.action === "language-javascript") this.set("prop_language", CodeMirrorLanguage.JAVASCRIPT);
                        if (dataArgs?.ITEM?.action === "language-json") this.set("prop_language", CodeMirrorLanguage.JSON);
                        if (dataArgs?.ITEM?.action === "theme-light") this._IS_DARK_THEME.set(false);
                        if (dataArgs?.ITEM?.action === "theme-dark") this._IS_DARK_THEME.set(true);
                        if (dataArgs?.ITEM?.action === "layout-horizontal") this._IS_VERTICAL_LAYOUT.set(false);
                        if (dataArgs?.ITEM?.action === "layout-vertical") this._IS_VERTICAL_LAYOUT.set(true);
                        if (dataArgs?.ITEM?.action === "run") this.runCurrentCode();
                        if (dataArgs?.ITEM?.action === "console") this._SHOW_CONSOLE.set(!this._SHOW_CONSOLE.get());
                    },
                } as any);
                this._HEADER_MENU_CONTENT.set(this._HEADER_MENU.getReactiveElement() as any);
            });
        });
    }

    private loadMenuMoreRuntime(): Promise<CodeMirrorMenuMoreRuntime | null> {
        if (this._MENU_MORE_RUNTIME) return Promise.resolve(this._MENU_MORE_RUNTIME);
        if (this._MENU_MORE_RUNTIME_PROMISE) return this._MENU_MORE_RUNTIME_PROMISE;

        this._MENU_MORE_RUNTIME_PROMISE = import("../componentMenuMore/runtime")
            .then((runtime) => {
                this._MENU_MORE_RUNTIME_PROMISE = null;
                if (this._DISPOSED) return null;
                this._MENU_MORE_RUNTIME = runtime;
                return runtime;
            })
            .catch((error) => {
                this._MENU_MORE_RUNTIME_PROMISE = null;
                console.error("ComponentCodeMirror could not load header menu support", error);
                return null;
            });

        return this._MENU_MORE_RUNTIME_PROMISE;
    }

    private loadConsoleRuntime(): Promise<CodeMirrorConsoleRuntime> {
        if (!this._CONSOLE_RUNTIME_PROMISE) {
            this._CONSOLE_RUNTIME_PROMISE = import("../componentConsole/runtime")
                .then((runtime) => {
                    this._CONSOLE_RUNTIME = runtime;
                    return runtime;
                })
                .catch((error) => {
                    this._CONSOLE_RUNTIME_PROMISE = null;
                    throw error;
                });
        }
        return this._CONSOLE_RUNTIME_PROMISE;
    }

    private mountConsole(runtime: CodeMirrorConsoleRuntime): void {
        if (this._DISPOSED || this._CONSOLE_COMPONENT) return;
        this._CONSOLE_COMPONENT = new runtime.Component({
            styles: {
                display: "block",
                width: "100%",
                height: CODE_MIRROR_CONSOLE_HEIGHT,
                maxHeight: CODE_MIRROR_CONSOLE_HEIGHT,
                minHeight: CODE_MIRROR_CONSOLE_HEIGHT,
                minWidth: "0",
                flex: `0 0 ${CODE_MIRROR_CONSOLE_HEIGHT}`,
                overflow: "hidden",
                boxSizing: "border-box",
            },
            prop_structureStyles: {
                display: "block",
                width: "100%",
                height: "100%",
                minHeight: "0",
                overflow: "hidden",
                boxSizing: "border-box",
            },
            prop_componentBorderStyles: {
                display: "block",
                width: "100%",
                height: "100%",
                minHeight: "0",
                overflow: "hidden",
                boxSizing: "border-box",
            },
            prop_componentBorderStructureStyles: {
                display: "block",
                width: "100%",
                height: "100%",
                minHeight: "0",
                overflow: "hidden",
                boxSizing: "border-box",
            },
            prop_entries: this._CONSOLE_ENTRIES,
            prop_showClearButton: true,
            prop_showLevelFilter: true,
        } as any);
        this._CONSOLE_CONTENT.set(this._CONSOLE_COMPONENT.getReactiveElement() as any);
    }

    private renderEditor(
        attrsDefault: PartAttrDefault,
        data: Record<string, CoreObservable.App<any>>,
    ): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const value = data?.["prop_value"] ?? bind.prop_value;
        const language = data?.["prop_language"] ?? bind.prop_language;
        const readOnly = data?.["prop_isReadOnly"] ?? bind.prop_isReadOnly;
        const editorPlaceholder = data?.["prop_placeholder"] ?? bind.prop_placeholder;
        const lineWrapping = data?.["prop_lineWrapping"] ?? bind.prop_lineWrapping;
        const requestedHeight = data?.["prop_editorHeight"] ?? bind.prop_editorHeight;
        const numbersBackgroundColor = data?.["prop_numbersBackgroundColor"] ?? bind.prop_numbersBackgroundColor;
        const numbersColor = data?.["prop_numbersColor"] ?? bind.prop_numbersColor;
        const numberActiveBackgroundColor = data?.["prop_numberActiveBackgroundColor"] ?? bind.prop_numberActiveBackgroundColor;
        const lineActiveBackgroundColor = data?.["prop_lineActiveBackgroundColor"] ?? bind.prop_lineActiveBackgroundColor;
        const themeLightBackgroundColor = data?.["prop_themeLightBackgroundColor"] ?? bind.prop_themeLightBackgroundColor;
        const themeDarkBackgroundColor = data?.["prop_themeDarkBackgroundColor"] ?? bind.prop_themeDarkBackgroundColor;
        const sizeName = CoreConfig.Settings.SizeName.observable();
        const directionRtl = CoreConfig.Settings.DirectionRtl.observable();
        const editorCopyButtonStyles = CoreObservable.App.computed((isRtl: boolean, size: UtilConst.Sizes) => {
            const padding = UtilStyle.Css_Padding(size);
            const controlSize = UtilStyle.Css_SizeCalc(
                padding as any,
                UtilConst.Operation.ADD,
                UtilStyle.Css_Height(size) as any,
                UtilConst.Operation.ADD,
                padding as any,
            );
            return {
                display: "block",
                position: "absolute",
                top: padding,
                ...(isRtl ? {left: padding} : {right: padding}),
                zIndex: "3",
                width: controlSize,
                height: controlSize,
                minWidth: controlSize,
                minHeight: controlSize,
            };
        }, [directionRtl, sizeName], this.getScope()) as any;
        const requestedCanRun = data?.["prop_canRun"] ?? bind.prop_canRun;
        const canRun = CoreObservable.App.computed(
            (allowRun: boolean, editorLanguage: CodeMirrorLanguage) => !!allowRun && this.normalizeLanguage(editorLanguage) !== CodeMirrorLanguage.JSON,
            [requestedCanRun, language],
            this.getScope(),
        );

        const height = CoreObservable.App.computed(
            (customHeight: string | null, size: any, allowRun: boolean, isVertical: boolean) => {
                const fullHeight = customHeight || `calc(${Array(10).fill(UtilStyle.Css_Height(size)).join(" + ")})`;
                return allowRun && isVertical ? `calc((${fullHeight}) / 2)` : fullHeight;
            },
            [requestedHeight, sizeName, canRun, this._IS_VERTICAL_LAYOUT],
            this.getScope(),
        );

        const host = CoreReactive.App.section({
            attrs: {...attrsDefault},
            className: ["component-code-mirror-editor"],
            styles: {
                width: "100%",
                minWidth: "0",
                boxSizing: "border-box",
                overflow: "hidden",
            },
            stylesBind: CoreObservable.App.computed(
                (editorHeight: string) => ({height: editorHeight, minHeight: "0"}),
                [height],
                this.getScope(),
            ),
        });

        void this.loadEditorRuntime()
            .then((runtime) => {
                if (this._DISPOSED) return;
                this._EDITOR_RUNTIME = runtime;
                this.inWorkflowDispatcher(() => this.mountEditorRuntime(runtime, host, {
                    bind, value, language, readOnly, editorPlaceholder, lineWrapping,
                    sizeName, numbersBackgroundColor, numbersColor, numberActiveBackgroundColor,
                    lineActiveBackgroundColor, themeLightBackgroundColor, themeDarkBackgroundColor,
                    editorCopyButtonStyles,
                }));
            })
            .catch((error) => {
                if (!this._DISPOSED) console.error("ComponentCodeMirror could not load editor runtime", error);
            });

        return host;
    }

    private mountEditorRuntime(
        runtime: CodeMirrorEditorRuntime,
        host: CoreReactive.App,
        props: {
            bind: typeof this._COMPONENT_PROPS_BIND;
            value: CoreObservable.App<any>;
            language: CoreObservable.App<any>;
            readOnly: CoreObservable.App<any>;
            editorPlaceholder: CoreObservable.App<any>;
            lineWrapping: CoreObservable.App<any>;
            sizeName: CoreObservable.App<any>;
            numbersBackgroundColor: CoreObservable.App<any>;
            numbersColor: CoreObservable.App<any>;
            numberActiveBackgroundColor: CoreObservable.App<any>;
            lineActiveBackgroundColor: CoreObservable.App<any>;
            themeLightBackgroundColor: CoreObservable.App<any>;
            themeDarkBackgroundColor: CoreObservable.App<any>;
            editorCopyButtonStyles: CoreObservable.App<any>;
        },
    ): void {
        const {
            bind, value, language, readOnly, editorPlaceholder, lineWrapping, sizeName,
            numbersBackgroundColor, numbersColor, numberActiveBackgroundColor,
            lineActiveBackgroundColor, themeLightBackgroundColor, themeDarkBackgroundColor,
            editorCopyButtonStyles,
        } = props;
        this._LANGUAGE_COMPARTMENT = new runtime.Compartment();
        this._READ_ONLY_COMPARTMENT = new runtime.Compartment();
        this._PLACEHOLDER_COMPARTMENT = new runtime.Compartment();
        this._WRAPPING_COMPARTMENT = new runtime.Compartment();
        this._THEME_COMPARTMENT = new runtime.Compartment();

        const initialLanguage = this.normalizeLanguage(language.get());
        this._FOLD_ICON_OPEN ??= this.createFoldIcon(ArrowChevronDownIcon);
        this._FOLD_ICON_CLOSED ??= this.createFoldIcon(ArrowChevronRightIcon);
        const initialTheme = this.themeExtension(
            sizeName.get(), numbersBackgroundColor.get(), numbersColor.get(),
            numberActiveBackgroundColor.get(), lineActiveBackgroundColor.get(),
            themeLightBackgroundColor.get(), themeDarkBackgroundColor.get(), this._IS_DARK_THEME.get(),
        );
        const updateTheme = () => this.reconfigure(
            this._THEME_COMPARTMENT,
            this.themeExtension(
                sizeName.get(), numbersBackgroundColor.get(), numbersColor.get(),
                numberActiveBackgroundColor.get(), lineActiveBackgroundColor.get(),
                themeLightBackgroundColor.get(), themeDarkBackgroundColor.get(), this._IS_DARK_THEME.get(),
            ),
        );
        const extensions = [
            runtime.createCodeMirrorSetup((open) => this.createFoldMarkerDOM(open)),
            this._LANGUAGE_COMPARTMENT.of([]),
            this._READ_ONLY_COMPARTMENT.of(this.readOnlyExtension(Boolean(readOnly.get()))),
            this._PLACEHOLDER_COMPARTMENT.of(this.placeholderExtension(editorPlaceholder.get())),
            this._WRAPPING_COMPARTMENT.of(Boolean(lineWrapping.get()) ? runtime.EditorView.lineWrapping : []),
            this._THEME_COMPARTMENT.of(initialTheme),
            runtime.EditorView.updateListener.of((update) => {
                if (!update.docChanged || this._APPLYING_EXTERNAL_VALUE || this._DISPOSED) return;
                const nextValue = update.state.doc.toString();
                const currentLanguage = this.normalizeLanguage(bind.prop_language.get());
                this.set("prop_value", nextValue);
                this.executeMethod("CHANGE", new Event("change"), {VALUE: nextValue, LANGUAGE: currentLanguage});
            }),
        ];

        this._EDITOR = new runtime.EditorView({
            state: runtime.EditorState.create({doc: value.get() ?? "", extensions}),
            parent: host.getElement() as HTMLElement,
        });
        value.subscribe((nextValue) => this.applyExternalValue(nextValue), this.getScope());
        language.subscribe((nextLanguage) => this.requestLanguageExtension(this.normalizeLanguage(nextLanguage)), this.getScope());
        this.requestLanguageExtension(initialLanguage);
        readOnly.subscribe((nextReadOnly) => this.reconfigure(this._READ_ONLY_COMPARTMENT, this.readOnlyExtension(Boolean(nextReadOnly))), this.getScope());
        editorPlaceholder.subscribe((nextPlaceholder) => this.reconfigure(this._PLACEHOLDER_COMPARTMENT, this.placeholderExtension(nextPlaceholder)), this.getScope());
        lineWrapping.subscribe((wrap) => this.reconfigure(this._WRAPPING_COMPARTMENT, Boolean(wrap) ? runtime.EditorView.lineWrapping : []), this.getScope());
        sizeName.subscribe(updateTheme, this.getScope());
        numbersBackgroundColor.subscribe(updateTheme, this.getScope());
        numbersColor.subscribe(updateTheme, this.getScope());
        numberActiveBackgroundColor.subscribe(updateTheme, this.getScope());
        lineActiveBackgroundColor.subscribe(updateTheme, this.getScope());
        themeLightBackgroundColor.subscribe(updateTheme, this.getScope());
        themeDarkBackgroundColor.subscribe(updateTheme, this.getScope());
        this._IS_DARK_THEME.subscribe(updateTheme, this.getScope());

        void this.loadEditorCopyButtonRuntime()
            .then((runtime) => {
                if (this._DISPOSED || this._EDITOR_COPY_BUTTON || !this._EDITOR_COPY_BUTTON_HOST) return;
                this.inWorkflowDispatcher(() => {
                    this._EDITOR_COPY_BUTTON = new runtime.Component({
                        styles: editorCopyButtonStyles,
                        prop_btnTitle: "Copy code",
                        prop_btnType: "button",
                        prop_btnVariant: "icon",
                        prop_btnSemantic: "submit",
                        prop_btnIcon: COPY_ICON,
                        prop_btnIconStyles: {width: "18px", height: "18px"},
                        prop_btnTitleStyles: {display: "none"},
                        prop_btnStyles: {width: "100%", height: "100%", minWidth: "100%", minHeight: "100%", padding: "0"},
                    } as any, {
                        CLICK: () => this.copyEditorContent(),
                    } as any);
                    this._EDITOR_COPY_BUTTON_HOST.append(this._EDITOR_COPY_BUTTON.getElement() as HTMLElement);
                });
            })
            .catch((error) => {
                if (!this._DISPOSED) console.error("ComponentCodeMirror could not load copy button runtime", error);
            });
    }

    private loadEditorRuntime(): Promise<CodeMirrorEditorRuntime> {
        if (!this._EDITOR_RUNTIME_PROMISE) {
            this._EDITOR_RUNTIME_PROMISE = import("./EditorRuntime")
                .then((runtime) => {
                    this._EDITOR_RUNTIME = runtime;
                    return runtime;
                })
                .catch((error) => {
                    this._EDITOR_RUNTIME_PROMISE = null;
                    throw error;
                });
        }
        return this._EDITOR_RUNTIME_PROMISE;
    }

    private loadEditorCopyButtonRuntime(): Promise<CodeMirrorButtonRuntime> {
        if (!this._EDITOR_COPY_BUTTON_RUNTIME_PROMISE) {
            this._EDITOR_COPY_BUTTON_RUNTIME_PROMISE = import("../componentButton/runtime")
                .catch((error) => {
                    this._EDITOR_COPY_BUTTON_RUNTIME_PROMISE = null;
                    throw error;
                });
        }
        return this._EDITOR_COPY_BUTTON_RUNTIME_PROMISE;
    }

    private applyExternalValue(rawValue: string | null | undefined): void {
        const view = this._EDITOR;
        const nextValue = rawValue ?? "";
        if (!view || view.state.doc.toString() === nextValue) return;

        const previous = view.state.doc.toString();
        let prefix = 0;
        const sharedLimit = Math.min(previous.length, nextValue.length);
        while (prefix < sharedLimit && previous[prefix] === nextValue[prefix]) prefix++;

        let suffix = 0;
        while (
            suffix < previous.length - prefix &&
            suffix < nextValue.length - prefix &&
            previous[previous.length - suffix - 1] === nextValue[nextValue.length - suffix - 1]
        ) suffix++;

        this._APPLYING_EXTERNAL_VALUE = true;
        try {
            view.dispatch({
                changes: {
                    from: prefix,
                    to: previous.length - suffix,
                    insert: nextValue.slice(prefix, nextValue.length - suffix),
                },
            });
        } finally {
            this._APPLYING_EXTERNAL_VALUE = false;
        }
    }

    public run(): void {
        this.runCurrentCode();
    }

    private copyEditorContent(): void {
        const text = this._EDITOR?.state.doc.toString() ?? "";
        if (!text) return;
        if (navigator.clipboard?.writeText) {
            void navigator.clipboard.writeText(text).catch(() => this.copyEditorContentFallback(text));
            return;
        }
        this.copyEditorContentFallback(text);
    }

    private copyEditorContentFallback(text: string): void {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.append(textarea);
        textarea.select();
        try { document.execCommand("copy"); } finally { textarea.remove(); }
    }

    private runCurrentCode(): void {
        if (this._DISPOSED || !this._RUN_PANEL) return;

        const source = this._EDITOR?.state.doc.toString() ?? this._COMPONENT_PROPS_BIND.prop_value.get() ?? "";
        const language = this.normalizeLanguage(this._COMPONENT_PROPS_BIND.prop_language.get());

        const runHandler = this._COMPONENT_PROPS_BIND.prop_run?.get();
        if (typeof runHandler === "function") {
            this.clearRunOutput();
            this._CONSOLE_ENTRIES.set([]);
            try {
                const output = CoreEvent.withDispatcher(
                    CoreEvent.getDispatcherFor(this.getComponentWorkflow()),
                    () => runHandler(source, language, {
                        console: {
                            log: (...values) => this.appendRunConsole("log", values),
                            info: (...values) => this.appendRunConsole("info", values),
                            warn: (...values) => this.appendRunConsole("warn", values),
                            error: (...values) => this.appendRunConsole("error", values),
                            debug: (...values) => this.appendRunConsole("debug", values),
                        },
                    }),
                );
                if (output instanceof Node) {
                    this.attachRunOutputWorkflowComponents(output);
                    this._RUN_PANEL.replaceChildren(output);
                } else if (typeof output === "string") {
                    const outputElement = document.createElement("pre");
                    outputElement.style.margin = "0";
                    outputElement.style.padding = UtilStyle.Css_Padding(CoreConfig.Settings.SizeName.get());
                    outputElement.style.whiteSpace = "pre-wrap";
                    outputElement.textContent = output;
                    this._RUN_PANEL.replaceChildren(outputElement);
                }
            } catch (error) {
                const outputElement = document.createElement("pre");
                outputElement.style.margin = "0";
                outputElement.style.padding = UtilStyle.Css_Padding(CoreConfig.Settings.SizeName.get());
                outputElement.style.whiteSpace = "pre-wrap";
                outputElement.style.color = UtilStyle.Css_Color(UtilConst.ColorMain.ERROR, UtilConst.ColorGrad.GRADE_1);
                outputElement.textContent = error instanceof Error ? error.stack ?? error.message : String(error);
                this._RUN_PANEL.replaceChildren(outputElement);
                this._CONSOLE_ENTRIES.set([{
                    id: `run-error-${Date.now()}`,
                    level: "error",
                    timestamp: Date.now(),
                    values: [{type: "string", preview: outputElement.textContent}],
                }]);
            }
            return;
        }

        const frame = document.createElement("iframe");
        frame.title = "Code output";
        frame.setAttribute("sandbox", "allow-scripts");
        frame.setAttribute("loading", "lazy");
        frame.style.display = "block";
        frame.style.width = "100%";
        frame.style.height = "100%";
        frame.style.border = "0";
        frame.style.backgroundColor = UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1);

        this.clearRunOutput();
        this._CONSOLE_ENTRIES.set([]);
        this._RUN_PANEL.replaceChildren(frame);
        this._RUN_FRAME = frame;
        frame.srcdoc = this.createRunDocument(source, language);
    }

    private handleRunMessage(event: MessageEvent): void {
        if (this._DISPOSED || !this._RUN_FRAME || event.source !== this._RUN_FRAME.contentWindow) return;
        const data = event.data as any;
        if (!data || data.__componentCodeMirrorConsole !== true) return;
        const levels: ConsoleLevel[] = ["log", "info", "warn", "error", "debug"];
        const level: ConsoleLevel = levels.includes(data.level) ? data.level : "log";
        const values = Array.isArray(data.values) ? data.values.map((value: unknown) => ({type: "string", preview: String(value)})) : [];
        const timestamp = Date.now();
        this._CONSOLE_ENTRIES.set([
            ...this._CONSOLE_ENTRIES.get(),
            {id: `run-${timestamp}-${Math.random().toString(36).slice(2)}`, level, timestamp, values},
        ]);
    }

    private appendRunConsole(level: ConsoleLevel, values: unknown[]): void {
        const timestamp = Date.now();
        this._CONSOLE_ENTRIES.set([
            ...this._CONSOLE_ENTRIES.get(),
            {
                id: `run-${timestamp}-${Math.random().toString(36).slice(2)}`,
                level,
                timestamp,
                values: values.map((value) => serializeConsoleValue(value)),
            },
        ]);
    }

    private clearRunOutput(): void {
        this.disposeRunOutputWorkflowComponents();
        this._RUN_FRAME?.remove();
        this._RUN_FRAME = null;
        this._RUN_PANEL?.replaceChildren();
    }

    private attachRunOutputWorkflowComponents(output: Node): void {
        const components: any[] = [];
        const seen = new Set<object>();
        const visit = (element: Element): void => {
            const owner = CoreComponents.Tools.Workflow.Get_ComponentWorkflowElementOwner(element) as any;
            if (owner) {
                if (!seen.has(owner)) {
                    seen.add(owner);
                    components.push(owner);
                }
                return;
            }
            for (const child of Array.from(element.children)) visit(child);
        };

        if (output instanceof Element) {
            visit(output);
        } else {
            for (const child of Array.from(output.childNodes)) {
                if (child instanceof Element) visit(child);
            }
        }

        const nameCounts = new Map<string, number>();
        components.forEach((component) => {
            const workflow = component?.getComponentWorkflow?.() as CoreEvent.TStepRef | undefined;
            if (!workflow) return;

            const definition = component.getComponentDefinition?.() ?? component._COMPONENT_DEFINITION ?? {};
            const configuredName = component.get?.("prop_workflowChildName");
            const identityName = typeof configuredName === "string" && configuredName.trim()
                ? configuredName.trim()
                : String(definition.id ?? definition.name ?? component._COMPONENT_ID ?? "component");
            const safeName = identityName.replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "component";
            const count = (nameCounts.get(safeName) ?? 0) + 1;
            nameCounts.set(safeName, count);
            const childName = `runOutput-${safeName}${count > 1 ? `-${count}` : ""}`;

            CoreComponents.Tools.Workflow.Attach_ComponentWorkflow(
                this.getComponentWorkflow(),
                childName,
                workflow,
                {
                    component: {
                        name: definition.name ?? component._COMPONENT_NAME ?? safeName,
                        id: definition.id ?? component._COMPONENT_ID ?? safeName,
                    },
                },
            );
            this._RUN_OUTPUT_WORKFLOW_CHILDREN.set(childName, {workflow, component});
        });
    }

    private disposeRunOutputWorkflowComponents(): void {
        const parent = this.getComponentWorkflow();
        for (const [childName, child] of this._RUN_OUTPUT_WORKFLOW_CHILDREN) {
            const detached = CoreComponents.Tools.Workflow.Detach_ComponentWorkflow(parent, childName, child.workflow);
            if (detached) child.component?.dispose?.();
        }
        this._RUN_OUTPUT_WORKFLOW_CHILDREN.clear();
    }

    private createRunDocument(source: string, language: CodeMirrorLanguage): string {
        const contentSecurityPolicy = "default-src 'none'; img-src data: blob:; style-src 'unsafe-inline'; script-src 'unsafe-inline' 'unsafe-eval'; font-src data:; media-src data: blob:; connect-src 'none'; object-src 'none'; frame-src 'none'; form-action 'none'";
        const policy = `<meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy}">`;
        if (language === CodeMirrorLanguage.HTML) {
            return `<!doctype html><html><head><meta charset="utf-8">${policy}</head><body>${source}</body></html>`;
        }

        const serializedSource = JSON.stringify(source).replace(/[<\u2028\u2029]/g, (character) =>
            `\\u${character.charCodeAt(0).toString(16).padStart(4, "0")}`,
        );
        return `<!doctype html><html><head><meta charset="utf-8">${policy}<style>body{font:14px ui-monospace,monospace;margin:0;padding:12px}#code-mirror-console{white-space:pre-wrap;overflow-wrap:anywhere;color:#b42318}</style></head><body><pre id="code-mirror-console" aria-live="polite"></pre><script>
const source = ${serializedSource};
const output = document.getElementById("code-mirror-console");
const format = value => typeof value === "string" ? value : (() => { try { return JSON.stringify(value); } catch { return String(value); } })();
const write = (level, ...values) => {
    output.textContent += values.map(format).join(" ") + "\\n";
    try { window.parent.postMessage({__componentCodeMirrorConsole: true, level, values: values.map(format)}, "*"); } catch {}
};
for (const method of ["log", "info", "warn", "error", "debug"]) console[method] = (...values) => write(method, ...values);
window.onerror = message => { write("error", message); };
try { (0, eval)(source); } catch (error) { write(error && error.stack ? error.stack : error); }
</script></body></html>`;
    }

    private reconfigure(compartment: any, extension: any): void {
        if (!this._EDITOR || !compartment || this._DISPOSED) return;
        this._EDITOR.dispatch({effects: compartment.reconfigure(extension)});
    }

    private normalizeLanguage(language: unknown): CodeMirrorLanguage {
        if (language === CodeMirrorLanguage.JAVASCRIPT) return CodeMirrorLanguage.JAVASCRIPT;
        if (language === CodeMirrorLanguage.JSON) return CodeMirrorLanguage.JSON;
        return CodeMirrorLanguage.HTML;
    }

    private requestLanguageExtension(language: CodeMirrorLanguage): void {
        const requestVersion = ++this._LANGUAGE_REQUEST_VERSION;
        const cachedExtension = this._LANGUAGE_EXTENSION_CACHE.get(language);
        if (cachedExtension) {
            this.reconfigure(this._LANGUAGE_COMPARTMENT, cachedExtension);
            return;
        }

        void this.loadLanguageExtension(language)
            .then((extension) => {
                if (
                    this._DISPOSED ||
                    requestVersion !== this._LANGUAGE_REQUEST_VERSION ||
                    this.normalizeLanguage(this._COMPONENT_PROPS_BIND.prop_language.get()) !== language
                ) return;
                this.reconfigure(this._LANGUAGE_COMPARTMENT, extension);
            })
            .catch((error) => {
                if (!this._DISPOSED) console.error(`ComponentCodeMirror could not load ${language} language support`, error);
            });
    }

    private loadLanguageExtension(language: CodeMirrorLanguage): Promise<any> {
        const pending = this._LANGUAGE_EXTENSION_PROMISES.get(language);
        if (pending) return pending;

        const extensionPromise = language === CodeMirrorLanguage.HTML
            ? import("@codemirror/lang-html").then(({html}) => html())
            : language === CodeMirrorLanguage.JAVASCRIPT
                ? import("@codemirror/lang-javascript").then(({javascript}) => javascript())
                : import("@codemirror/lang-json").then(({json}) => json());

        const trackedPromise = extensionPromise
            .then((extension) => {
                this._LANGUAGE_EXTENSION_PROMISES.delete(language);
                if (!this._DISPOSED) this._LANGUAGE_EXTENSION_CACHE.set(language, extension);
                return extension;
            })
            .catch((error) => {
                this._LANGUAGE_EXTENSION_PROMISES.delete(language);
                throw error;
            });

        this._LANGUAGE_EXTENSION_PROMISES.set(language, trackedPromise);
        return trackedPromise;
    }

    private readOnlyExtension(readOnly: boolean): any[] {
        const runtime = this._EDITOR_RUNTIME;
        if (!runtime) return [];
        return [runtime.EditorState.readOnly.of(readOnly), runtime.EditorView.editable.of(!readOnly)];
    }

    private placeholderExtension(value: string | null | undefined): any {
        return value && this._EDITOR_RUNTIME ? this._EDITOR_RUNTIME.placeholder(value) : [];
    }

    private createFoldIcon(definition: IconDefinition): SVGSVGElement {
        const color = UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1);
        return createInlineIconSvg(definition, {size: 14, primaryColor: color}).getElement() as SVGSVGElement;
    }

    private createFoldMarkerDOM(open: boolean): HTMLElement {
        const sourceSvg = open ? this._FOLD_ICON_OPEN : this._FOLD_ICON_CLOSED;
        const marker = document.createElement("span");
        const title = open ? "Fold line" : "Unfold line";

        marker.className = "component-code-mirror-fold-marker";
        marker.title = title;
        marker.setAttribute("aria-label", title);
        marker.style.display = "inline-flex";
        marker.style.width = "16px";
        marker.style.height = "100%";
        marker.style.alignItems = "center";
        marker.style.justifyContent = "center";

        if (sourceSvg) {
            const svg = sourceSvg.cloneNode(true) as SVGSVGElement;
            svg.removeAttribute("role");
            svg.removeAttribute("aria-label");
            svg.setAttribute("aria-hidden", "true");
            svg.setAttribute("focusable", "false");
            svg.style.display = "block";
            svg.style.width = "14px";
            svg.style.height = "14px";
            svg.style.pointerEvents = "none";
            marker.append(svg);
        }

        return marker;
    }

    private themeExtension(
        size: any,
        numbersBackgroundColor: string,
        numbersColor: string,
        numberActiveBackgroundColor: string,
        lineActiveBackgroundColor: string,
        themeLightBackgroundColor: string,
        themeDarkBackgroundColor: string,
        isDark: boolean,
    ): any {
        const foregroundColor = UtilStyle.Css_Color(
            isDark ? UtilConst.ColorMain.SHAN : UtilConst.ColorMain.PRIMARY,
            UtilConst.ColorGrad.GRADE_1,
        );
        const backgroundColor = isDark ? themeDarkBackgroundColor : themeLightBackgroundColor;
        const runtime = this._EDITOR_RUNTIME;
        if (!runtime) return [];
        return runtime.EditorView.theme({
            "&": {
                height: "100%",
                zIndex: "0",
                color: foregroundColor,
                backgroundColor,
                fontSize: UtilStyle.Css_FontSize(size),
            },
            ".cm-scroller": {
                overflow: "auto",
                lineHeight: "1.5",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
            },
            ".cm-content": {
                padding: UtilStyle.Css_Padding(size),
                caretColor: foregroundColor,
            },
            ".cm-gutters": {
                backgroundColor: numbersBackgroundColor,
                color: numbersColor,
                border: "0",
            },
            ".cm-activeLineGutter": {
                backgroundColor: numberActiveBackgroundColor,
            },
            ".cm-activeLine": {
                backgroundColor: lineActiveBackgroundColor,
            },
            ".cm-foldGutter .cm-gutterElement": {
                cursor: "pointer",
            },
        }, {dark: isDark});
    }
}
