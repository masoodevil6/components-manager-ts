import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreConfig from "@/core_configs";
import * as CoreLanguage from "@/core_languages";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import {PartAttrDefault} from "@/core_components";
import {ComponentInputJsonBase} from "./ComponentInputJsonBase";
import type {PropsConfigType} from "./Props";
import {Schemas} from "./Schemas";
import type {MethodsConfigType} from "./Methods";
import {createInputJsonStep} from "./Step";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import {Props as LabelProps} from "../componentLabel/Props";
import type {JsonValue} from "../componentJsonTree/Types";
import type {MethodsConfigType as JsonTreeMethodsConfigType} from "../componentJsonTree/runtime";
import {Keys} from "../../../module_categories/languages/keys/components/inputJson";

type ParseResult = {valid: true; value: JsonValue; error: null} | {valid: false; value: undefined; error: string};
type DisposableChild = {dispose?: () => void; disposeStep?: () => void};
type JsonTreeRuntime = typeof import("../componentJsonTree/runtime");
type JsonTreeInstance = InstanceType<JsonTreeRuntime["Component"]>;
type JsonEditorInstance = import("./EditorRuntime").JsonEditorInstance;
type JsonEditorTheme = import("./EditorRuntime").JsonEditorTheme;
type ComponentValidateInstance = InstanceType<typeof import("../componentValidate/runtime").Component>;
type InputJsonValidateRuntime = typeof import("../componentValidate/runtime");
type JsonErrorRuntime = typeof import("../componentErrorIsEmpty/runtime");
type JsonErrorInstance = InstanceType<JsonErrorRuntime["Component"]>;
type JsonLabelRuntime = typeof import("../componentLabel/runtime");
type JsonLabelInstance = InstanceType<JsonLabelRuntime["Component"]>;

export class ComponentInputJson extends ComponentInputJsonBase<ReturnType<typeof createInputJsonStep>>{
    private _EDITOR: JsonEditorInstance | null = null;
    private _EDITOR_FALLBACK: HTMLTextAreaElement | null = null;
    private _EDITOR_RUNTIME_PROMISE: Promise<unknown> | null = null;
    private _EDITOR_RUNTIME_REQUESTED = false;
    private _EDITOR_ALL_FOLDED = false;
    private _EDITOR_SEARCH_QUERY = "";
    private _VALIDATE_RUNTIME: InputJsonValidateRuntime | null = null;
    private _VALIDATE_RUNTIME_PROMISE: Promise<InputJsonValidateRuntime | null> | null = null;
    private readonly _VALIDATE_RUNTIME_READY = new CoreObservable.App(0);
    private _VALIDATOR: ComponentValidateInstance | null = null;
    private _JSON_ERROR_RUNTIME: JsonErrorRuntime | null = null;
    private _JSON_ERROR_RUNTIME_PROMISE: Promise<JsonErrorRuntime | null> | null = null;
    private readonly _JSON_ERROR_RUNTIME_READY = new CoreObservable.App(0);
    private _LABEL_RUNTIME: JsonLabelRuntime | null = null;
    private _LABEL_RUNTIME_PROMISE: Promise<JsonLabelRuntime | null> | null = null;
    private readonly _LABEL_RUNTIME_READY = new CoreObservable.App(0);
    private _LABEL_COMPONENT: JsonLabelInstance | null = null;
    private _JSON_TREE: JsonTreeInstance | null = null;
    private _JSON_TREE_RUNTIME: JsonTreeRuntime | null = null;
    private _JSON_TREE_RUNTIME_PROMISE: Promise<JsonTreeRuntime> | null = null;
    private _JSON_TREE_RUNTIME_REQUESTED = false;
    private readonly _JSON_PREVIEW_CONTENT = new CoreObservable.App<CoreReactive.App | null>(null);
    private _JSON_ERROR: JsonErrorInstance | null = null;
    private _HEADER_CONTAINER: CoreReactive.App | null = null;
    private _PARSE_RESULT: CoreObservable.App<ParseResult> | null = null;
    private _CHILDREN: DisposableChild[] = [];
    private _DISPOSED = false;

    constructor(config?: Partial<StructurePropsType & PropsConfigType>, methods?: MethodsConfigType<ComponentInputJson>, identity?: {unique?: any; emit?: any; events?: Record<string, any> | null}) {
        super(identity, createInputJsonStep());
        this.renderComponent({...config} as any, methods as any, identity?.events ?? null);
    }

    override getElement(): HTMLElement {
        return super.getElement() as HTMLElement;
    }

    dispose(): void {
        if (this._DISPOSED) return;
        this._DISPOSED = true;
        this._CHILDREN.forEach((child) => child.dispose ? child.dispose() : child.disposeStep?.());
        this._CHILDREN = [];
        this._EDITOR?.destroy();
        this._EDITOR = null;
        this._EDITOR_FALLBACK?.remove();
        this._EDITOR_FALLBACK = null;
        this._EDITOR_RUNTIME_PROMISE = null;
        this._EDITOR_RUNTIME_REQUESTED = false;
        this._VALIDATE_RUNTIME_PROMISE = null;
        this._VALIDATOR = null;
        this._JSON_ERROR_RUNTIME_PROMISE = null;
        this._LABEL_RUNTIME_PROMISE = null;
        this._LABEL_COMPONENT = null;
        this._JSON_TREE = null;
        this._JSON_TREE_RUNTIME_PROMISE = null;
        this._JSON_TREE_RUNTIME_REQUESTED = false;
        this._JSON_PREVIEW_CONTENT.set(null);
        this._JSON_ERROR = null;
        this._HEADER_CONTAINER = null;
        this.getScope().dispose();
        this.disposeStep();
    }

    override renderContentComponent(attrsDefault: PartAttrDefault): CoreReactive.App {
        return CoreReactive.App.section({
            attrs: {...attrsDefault},
            children: [
                this.executeSchemaPart(Schemas.LABEL.part, {}),
                this.executeSchemaPart(Schemas.FORM.part, {}),
                this.executeSchemaPart(Schemas.VALIDATE.part, {}),
            ],
        });
    }

    override renderManagerComponent(partName: string, attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>, extra?: any): CoreReactive.App {
        switch (partName) {
            case ComponentStructureTrait.schemas.COMPONENT.part: return ComponentStructureTrait.renderComponentSchema(this, attrsDefault, data);
            case ComponentStructureTrait.schemas.STRUCTURE.part: return ComponentStructureTrait.renderStructureSchema(this, attrsDefault, data);
            case Schemas.LABEL.part: return this.renderLabel(data);
            case Schemas.FORM.part: return this.renderForm(attrsDefault, data);
            case Schemas.HEADER.part: return this.renderHeader(attrsDefault, data);
            case Schemas.EDITOR.part: return this.renderEditor(attrsDefault, data);
            case Schemas.CODE.part: return this.renderCodeEditor(attrsDefault, data);
            case Schemas.ERROR.part: return this.renderParseError(attrsDefault);
            case Schemas.PREVIEW.part: return this.renderJsonPreview(attrsDefault, data);
            case Schemas.VALIDATE.part: return this.renderValidate(data);
            default: return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }

    private renderForm(attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const background = data?.prop_backgroundColorForm ?? bind.prop_backgroundColorForm;
        const radius = data?.prop_formBorderRadius ?? bind.prop_formBorderRadius;
        const hasHeader = data?.prop_hasHeader ?? bind.prop_hasHeader;
        const styles = CoreObservable.App.computed((backgroundColor: string, radiusSize: any) => ({
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            width: "100%",
            minWidth: "0",
            backgroundColor,
            borderRadius: UtilStyle.Css_BorderRadius(radiusSize),
        }), [background, radius], this.getScope());
        const headerContent = this.executeSchemaPart(Schemas.HEADER.part, {});
        const header = CoreObservable.App.conditionWhen(
            [hasHeader],
            (show: boolean) => show,
            () => headerContent,
            () => null,
            this.getScope(),
        );
        return CoreReactive.App.section({
            attrs: {...attrs},
            stylesBind: styles,
            children: [
                header as any,
                this.executeSchemaPart(Schemas.EDITOR.part, {}),
            ],
        });
    }

    private renderHeader(_attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        if (this._HEADER_CONTAINER) return this._HEADER_CONTAINER;
        const bind = this._COMPONENT_PROPS_BIND;
        const headerTitle = data?.prop_headerTitle ?? bind.prop_headerTitle;
        const validationTitle = data?.prop_title ?? bind.prop_title;
        const defaultTitle = CoreLanguage.App.translate(Keys.category.components.inputJson.texts.editorTitle);
        const accessibleTitle = CoreObservable.App.computed((header: string | null, fallback: string | null, defaultValue: string) => ({
            "aria-label": header?.trim() || fallback?.trim() || defaultValue,
        }), [headerTitle, validationTitle, defaultTitle], this.getScope());
        this._HEADER_CONTAINER = CoreReactive.App.section({
            attrs: {"data-part-name": "part-input-json-header"},
            attrsBind: accessibleTitle as any,
            styles: {display: "block", width: "100%", minWidth: "0"},
        });
        return this._HEADER_CONTAINER;
    }

    private renderEditor(attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const height = data?.prop_editorHeight ?? this._COMPONENT_PROPS_BIND.prop_editorHeight;
        const childStyles = CoreObservable.App.computed((editorHeight: string) => ({
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            width: "100%",
            height: editorHeight,
            minWidth: "0",
            minHeight: "0",
            overflow: "hidden",
            boxSizing: "border-box",
        }), [height], this.getScope());
        return CoreReactive.App.section({
            attrs: {...attrs},
            stylesBind: childStyles,
            children: [
                this.executeSchemaPart(Schemas.CODE.part, {}),
                CoreReactive.App.section({
                    attrs: {"data-part-name": "part-input-json-preview-panel"},
                    styles: {display: "flex", flexDirection: "column", flex: "0 0 50%", width: "50%", minWidth: "0", minHeight: "0", overflow: "hidden"},
                    children: [this.executeSchemaPart(Schemas.ERROR.part, {}), this.executeSchemaPart(Schemas.PREVIEW.part, {})],
                }),
            ],
        });
    }

    private renderCodeEditor(attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const value = data?.prop_value ?? bind.prop_value;
        const disabled = data?.prop_isDisable ?? bind.prop_isDisable;
        const name = data?.prop_name ?? bind.prop_name;
        const placeholder = data?.prop_placeholder ?? bind.prop_placeholder;
        const numbersBackgroundColor = data?.prop_numbersBackgroundColor ?? bind.prop_numbersBackgroundColor;
        const numbersColor = data?.prop_numbersColor ?? bind.prop_numbersColor;
        const numberActiveBackgroundColor = data?.prop_numberActiveBackgroundColor ?? bind.prop_numberActiveBackgroundColor;
        const lineActiveBackgroundColor = data?.prop_lineActiveBackgroundColor ?? bind.prop_lineActiveBackgroundColor;
        const themeLightBackgroundColor = data?.prop_themeLightBackgroundColor ?? bind.prop_themeLightBackgroundColor;
        const themeDarkBackgroundColor = data?.prop_themeDarkBackgroundColor ?? bind.prop_themeDarkBackgroundColor;
        const isDarkTheme = data?.prop_isDarkTheme ?? bind.prop_isDarkTheme;
        const sizeName = CoreConfig.Settings.SizeName.observable();
        const host = CoreReactive.App.section({
            attrs: {
                ...attrs,
                "data-name": String((name as any)?.get?.() ?? name ?? ""),
                "aria-label": CoreLanguage.App.translate(Keys.category.components.inputJson.texts.editorTitle).get(),
            },
            styles: {display: "block", flex: "0 0 50%", width: "50%", height: "100%", minWidth: "0", minHeight: "0", overflow: "hidden"},
        });
        const hostElement = host.getElement() as HTMLElement;
        const fallback = document.createElement("textarea");
        fallback.value = value.get() ?? "";
        fallback.disabled = Boolean(disabled.get());
        fallback.placeholder = placeholder.get() || "";
        fallback.setAttribute("aria-label", CoreLanguage.App.translate(Keys.category.components.inputJson.texts.editorTitle).get());
        fallback.spellcheck = false;
        Object.assign(fallback.style, {
            display: "block",
            width: "100%",
            height: "100%",
            minWidth: "0",
            minHeight: "0",
            boxSizing: "border-box",
            resize: "none",
            overflow: "auto",
            border: "0",
            outline: "none",
            whiteSpace: "pre",
            lineHeight: "1.5",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
        });
        fallback.addEventListener("input", (event) => this.handleInputChange(event, fallback.value));
        hostElement.append(fallback);
        this._EDITOR_FALLBACK = fallback;
        const createTheme = (): {theme: JsonEditorTheme; dark: boolean} => {
            const isDark = Boolean(isDarkTheme.get());
            const foregroundColor = UtilStyle.Css_Color(
                isDark ? UtilConst.ColorMain.SHAN : UtilConst.ColorMain.PRIMARY,
                UtilConst.ColorGrad.GRADE_1,
            );
            return {dark: isDark, theme: {
                "&": {
                    height: "100%",
                    color: foregroundColor,
                    backgroundColor: isDark ? themeDarkBackgroundColor.get() : themeLightBackgroundColor.get(),
                    fontSize: UtilStyle.Css_FontSize(sizeName.get()),
                },
                ".cm-scroller": {overflow: "auto", lineHeight: "1.5", fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"},
                ".cm-content": {padding: UtilStyle.Css_Padding(sizeName.get()), caretColor: foregroundColor},
                ".cm-gutters": {backgroundColor: numbersBackgroundColor.get(), color: numbersColor.get(), border: "0"},
                ".cm-activeLineGutter": {backgroundColor: numberActiveBackgroundColor.get()},
                ".cm-activeLine": {backgroundColor: lineActiveBackgroundColor.get()},
                ".cm-foldGutter .cm-gutterElement": {cursor: "pointer"},
                ".cm-input-json-search-match": {
                    backgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_4),
                    borderRadius: "2px",
                },
            }};
        };
        const updateFallbackTheme = () => {
            const {theme} = createTheme();
            const root = theme["&"];
            fallback.style.color = root.color;
            fallback.style.backgroundColor = root.backgroundColor;
            fallback.style.fontSize = root.fontSize;
            fallback.style.padding = theme[".cm-content"].padding;
        };
        const updateTheme = () => {
            updateFallbackTheme();
            const nextTheme = createTheme();
            this._EDITOR?.setTheme(nextTheme.theme, nextTheme.dark);
        };
        value.subscribe((nextValue) => {
            const next = nextValue ?? "";
            if (this._EDITOR) this._EDITOR.applyExternalValue(next);
            else if (fallback.value !== next) fallback.value = next;
        }, this.getScope());
        disabled.subscribe((nextDisabled) => {
            fallback.disabled = Boolean(nextDisabled);
            this._EDITOR?.setReadOnly(Boolean(nextDisabled));
        }, this.getScope());
        placeholder.subscribe((nextPlaceholder) => {
            fallback.placeholder = String(nextPlaceholder ?? "");
            this._EDITOR?.setPlaceholder(fallback.placeholder);
        }, this.getScope());
        sizeName.subscribe(updateTheme, this.getScope());
        numbersBackgroundColor.subscribe(updateTheme, this.getScope());
        numbersColor.subscribe(updateTheme, this.getScope());
        numberActiveBackgroundColor.subscribe(updateTheme, this.getScope());
        lineActiveBackgroundColor.subscribe(updateTheme, this.getScope());
        themeLightBackgroundColor.subscribe(updateTheme, this.getScope());
        themeDarkBackgroundColor.subscribe(updateTheme, this.getScope());
        isDarkTheme.subscribe(updateTheme, this.getScope());
        updateFallbackTheme();

        const loadEditor = () => {
            if (this._DISPOSED || this._EDITOR_RUNTIME_REQUESTED) return;
            this._EDITOR_RUNTIME_REQUESTED = true;
            this._EDITOR_RUNTIME_PROMISE = import("./EditorRuntime")
                .then(({createJsonEditor}) => {
                    if (this._DISPOSED) return;
                    const fallbackWasFocused = document.activeElement === this._EDITOR_FALLBACK;
                    const selectionStart = this._EDITOR_FALLBACK?.selectionStart ?? 0;
                    const selectionEnd = this._EDITOR_FALLBACK?.selectionEnd ?? selectionStart;
                    const selectionDirection = this._EDITOR_FALLBACK?.selectionDirection;
                    const currentTheme = createTheme();
                    this._EDITOR = createJsonEditor({
                        parent: hostElement,
                        value: value.get() ?? "",
                        readOnly: Boolean(disabled.get()),
                        placeholder: String(placeholder.get() ?? ""),
                        theme: currentTheme.theme,
                        dark: currentTheme.dark,
                        markerDOM: (open) => this.createFoldMarkerDOM(open),
                        onChange: (nextValue) => {
                            if (!this._DISPOSED) this.handleInputChange(new Event("change"), nextValue);
                        },
                    });
                    this._EDITOR_FALLBACK?.remove();
                    this._EDITOR_FALLBACK = null;
                    if (this._EDITOR_ALL_FOLDED || this._EDITOR_SEARCH_QUERY) {
                        this._EDITOR.applySearch(this._EDITOR_SEARCH_QUERY, this._EDITOR_ALL_FOLDED);
                    }
                    if (fallbackWasFocused) {
                        const anchor = selectionDirection === "backward" ? selectionEnd : selectionStart;
                        const head = selectionDirection === "backward" ? selectionStart : selectionEnd;
                        this._EDITOR.view.dispatch({selection: {anchor, head}});
                        this._EDITOR.view.focus();
                    }
                })
                .catch((error) => {
                    this._EDITOR_RUNTIME_PROMISE = null;
                    this._EDITOR_RUNTIME_REQUESTED = false;
                    if (!this._DISPOSED) console.error("ComponentInputJson could not load its editor runtime", error);
                });
        };
        fallback.addEventListener("focus", loadEditor);
        const resolvedName = (name as any)?.get?.() ?? name ?? "";
        host.getElement().setAttribute("data-name", String(resolvedName));
        return host;
    }

    private createFoldMarkerDOM(open: boolean): HTMLElement {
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
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("width", "14");
        svg.setAttribute("height", "14");
        svg.setAttribute("fill", "none");
        svg.setAttribute("aria-hidden", "true");
        svg.setAttribute("focusable", "false");
        svg.style.display = "block";
        svg.style.width = "14px";
        svg.style.height = "14px";
        svg.style.pointerEvents = "none";
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", open ? "M6 9l6 6 6-6" : "M9 6l6 6-6 6");
        path.setAttribute("stroke", UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1));
        path.setAttribute("stroke-width", String(UtilStyle.Css_IconStrokeWidth(14, 24, 24)));
        path.setAttribute("stroke-linecap", "round");
        path.setAttribute("stroke-linejoin", "round");
        svg.append(path);
        marker.append(svg);

        return marker;
    }

    private renderParseError(attrs: PartAttrDefault): CoreReactive.App {
        const result = this.getParseResult();
        const errorContent = CoreObservable.App.conditionWhen([result, this._JSON_ERROR_RUNTIME_READY], (parsed: ParseResult) => !parsed.valid, () => {
            const runtime = this._JSON_ERROR_RUNTIME;
            if (!runtime) {
                void this.loadJsonErrorRuntime();
                return null;
            }
            if (!this._JSON_ERROR) {
                const title = CoreObservable.App.computed((parsed: ParseResult) => {
                    if (parsed.valid) return "";
                    const heading = CoreLanguage.App.translate(Keys.category.components.inputJson.texts.invalidJson).get();
                    return `${heading}: ${parsed.error}`;
                }, [result], this.getScope());
                this._JSON_ERROR = new runtime.Component({
                    prop_title: title as any,
                    prop_titleColor: "var(--errorColor1)",
                    prop_titleStyles: {whiteSpace: "normal", overflowWrap: "anywhere"},
                    prop_btnHas: false,
                    prop_borderClass: [],
                    prop_borderColor: null,
                    prop_borderStyles: {
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxSizing: "border-box",
                        border: "0",
                        backgroundColor: "transparent",
                        padding: "0",
                    },
                    styles: {display: "block", width: "100%", height: "100%", minWidth: "0", minHeight: "0"},
                    prop_structureStyles: {display: "block", width: "100%", height: "100%", minWidth: "0", minHeight: "0"},
                } as any);
                this._CHILDREN.push(this._JSON_ERROR as any);
            }
            return this._JSON_ERROR.getReactiveElement() as CoreReactive.App;
        }, () => null, this.getScope()) as any;
        const errorStyles = CoreObservable.App.computed((parsed: ParseResult) => parsed.valid
            ? {display: "none"}
            : {display: "flex", width: "100%", height: "100%", minWidth: "0", minHeight: "0", alignItems: "center", justifyContent: "center", boxSizing: "border-box"},
        [result], this.getScope());
        return CoreReactive.App.section({
            attrs: {...attrs, role: "alert", "aria-live": "polite"},
            stylesBind: errorStyles,
            children: [errorContent],
        });
    }

    private loadJsonErrorRuntime(): Promise<JsonErrorRuntime | null> {
        if (this._JSON_ERROR_RUNTIME) return Promise.resolve(this._JSON_ERROR_RUNTIME);
        if (this._JSON_ERROR_RUNTIME_PROMISE) return this._JSON_ERROR_RUNTIME_PROMISE;
        this._JSON_ERROR_RUNTIME_PROMISE = import("../componentErrorIsEmpty/runtime")
            .then((runtime) => {
                this._JSON_ERROR_RUNTIME_PROMISE = null;
                if (this._DISPOSED) return runtime;
                this._JSON_ERROR_RUNTIME = runtime;
                this._JSON_ERROR_RUNTIME_READY.set(this._JSON_ERROR_RUNTIME_READY.get() + 1);
                return runtime;
            })
            .catch((error) => {
                this._JSON_ERROR_RUNTIME_PROMISE = null;
                console.error("ComponentInputJson could not load its parse-error display", error);
                return null;
            });
        return this._JSON_ERROR_RUNTIME_PROMISE;
    }

    private renderJsonPreview(attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const parsedValue = CoreObservable.App.computed((parsed: ParseResult) => parsed.valid ? parsed.value : undefined, [this.getParseResult()], this.getScope());
        if (!this._JSON_TREE_RUNTIME && !this._JSON_TREE_RUNTIME_REQUESTED) {
            this._JSON_TREE_RUNTIME_REQUESTED = true;
            const load = () => {
                if (this._DISPOSED) return;
                void this.loadJsonTreeRuntime(parsedValue).catch((error) => {
                    if (!this._DISPOSED) console.error("ComponentInputJson could not load its preview runtime", error);
                });
            };
            if (typeof requestAnimationFrame === "function") requestAnimationFrame(load);
            else queueMicrotask(load);
        }
        const treeStyles = CoreObservable.App.computed((parsed: ParseResult) => ({
            display: parsed.valid ? "block" : "none",
            flex: "1 1 auto",
            width: "100%",
            height: "100%",
            minWidth: "0",
            minHeight: "0",
            overflow: "hidden",
        }), [this.getParseResult()], this.getScope());
        return CoreReactive.App.section({
            attrs: {...attrs},
            stylesBind: treeStyles,
            children: [this._JSON_PREVIEW_CONTENT],
        });
    }

    private loadJsonTreeRuntime(parsedValue: CoreObservable.App<any>): Promise<JsonTreeRuntime> {
        if (this._JSON_TREE_RUNTIME) return Promise.resolve(this._JSON_TREE_RUNTIME);
        if (!this._JSON_TREE_RUNTIME_PROMISE) {
            this._JSON_TREE_RUNTIME_PROMISE = import("../componentJsonTree/runtime")
                .then((runtime) => {
                    if (this._DISPOSED) return runtime;
                    this._JSON_TREE_RUNTIME = runtime;
                    this._JSON_TREE = new runtime.Component({
                        prop_data: parsedValue as any,
                        prop_initialExpandDepth: 2,
                        prop_showSearch: true,
                        prop_showExpandControls: true,
                        prop_showCopyButton: true,
                        styles: {display: "block", width: "100%", height: "100%", minWidth: "0", minHeight: "0", overflow: "hidden"},
                        prop_structureStyles: {width: "100%", height: "100%", minWidth: "0", minHeight: "0"},
                    } as any, {
                        SEARCH_CHANGE: (_event, args) => this.applyEditorSearch(String(args?.QUERY ?? "")),
                        EXPAND_ALL: () => this.expandCodeEditor(),
                        COLLAPSE_ALL: () => this.collapseCodeEditor(),
                    } as JsonTreeMethodsConfigType);
                    this._CHILDREN.push(this._JSON_TREE as any);
                    const treeToolbar = this._JSON_TREE.getToolbarElement();
                    if (treeToolbar && this._HEADER_CONTAINER) this._HEADER_CONTAINER.getElement().append(treeToolbar);
                    this._JSON_PREVIEW_CONTENT.set(this._JSON_TREE.getReactiveElement() as CoreReactive.App);
                    return runtime;
                })
                .catch((error) => {
                    this._JSON_TREE_RUNTIME_PROMISE = null;
                    this._JSON_TREE_RUNTIME_REQUESTED = false;
                    throw error;
                });
        }
        return this._JSON_TREE_RUNTIME_PROMISE;
    }

    private renderLabel(data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const labelTitle = data?.prop_labelTitle ?? bind.prop_labelTitle;
        const tooltipDescription = data?.prop_labelTooltipDescription ?? bind.prop_labelTooltipDescription;
        const show = data?.prop_labelShow ?? bind.prop_labelShow;
        return CoreObservable.App.conditionWhen([show, labelTitle, tooltipDescription, this._LABEL_RUNTIME_READY], (isShown, title, description) =>
            !!isShown && ((title != null && title !== "") || (description != null && description !== "")), () => {
            const runtime = this._LABEL_RUNTIME;
            if (!runtime) {
                void this.loadLabelRuntime();
                return null;
            }
            const labelProps: Record<string, any> = {};
            for (const propName of Object.keys(LabelProps)) labelProps[propName] = data?.[propName] ?? bind[propName];
            labelProps.classList = ["d-block"];
            labelProps.styles = {marginBlockEnd: UtilStyle.Css_Margin(CoreConfig.Settings.SizeName.get())};
            if (!this._LABEL_COMPONENT) {
                this._LABEL_COMPONENT = new runtime.Component(labelProps, {CLICK: () => this.focusEditor()} as any);
                this._CHILDREN.push(this._LABEL_COMPONENT as any);
            }
            return this._LABEL_COMPONENT.getReactiveElement() as CoreReactive.App;
        }, () => null, this.getScope()) as any;
    }

    private loadLabelRuntime(): Promise<JsonLabelRuntime | null> {
        if (this._LABEL_RUNTIME) return Promise.resolve(this._LABEL_RUNTIME);
        if (this._LABEL_RUNTIME_PROMISE) return this._LABEL_RUNTIME_PROMISE;
        this._LABEL_RUNTIME_PROMISE = import("../componentLabel/runtime")
            .then((runtime) => {
                this._LABEL_RUNTIME_PROMISE = null;
                if (this._DISPOSED) return runtime;
                this._LABEL_RUNTIME = runtime;
                this._LABEL_RUNTIME_READY.set(this._LABEL_RUNTIME_READY.get() + 1);
                return runtime;
            })
            .catch((error) => {
                this._LABEL_RUNTIME_PROMISE = null;
                console.error("ComponentInputJson could not load its label runtime", error);
                return null;
            });
        return this._LABEL_RUNTIME_PROMISE;
    }

    private renderValidate(data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const enabled = data?.prop_hasRules ?? bind.prop_hasRules;
        const rules = data?.prop_listRules ?? bind.prop_listRules;
        const title = data?.prop_title ?? bind.prop_title;
        const absolute = data?.prop_isAbsoluteRule ?? bind.prop_isAbsoluteRule;
        const messages = data?.prop_msgRules ?? bind.prop_msgRules;
        const value = data?.prop_value ?? bind.prop_value;
        return CoreObservable.App.conditionWhen([enabled, rules, this._VALIDATE_RUNTIME_READY], (isEnabled, list) => !!isEnabled && Array.isArray(list) && list.length > 0, () => {
            const runtime = this._VALIDATE_RUNTIME;
            if (!runtime) {
                void this.loadValidateRuntime();
                return null;
            }
            if (!this._VALIDATOR) this._VALIDATOR = new runtime.Component({
                prop_listRules: rules as any,
                prop_msgRules: messages as any,
                prop_isAbsolute: absolute as any,
                prop_title: CoreObservable.App.computed((customTitle: string | null, label: string | null) => customTitle || label || "", [title, data?.prop_labelTitle ?? bind.prop_labelTitle], this.getScope()) as any,
                prop_value: value as any,
                prop_referenceComponent: this,
            } as any);
            if (!this._CHILDREN.includes(this._VALIDATOR as any)) this._CHILDREN.push(this._VALIDATOR as any);
            return this._VALIDATOR.getReactiveElement() as CoreReactive.App;
        }, () => null, this.getScope()) as any;
    }

    private loadValidateRuntime(): Promise<InputJsonValidateRuntime | null> {
        if (this._VALIDATE_RUNTIME) return Promise.resolve(this._VALIDATE_RUNTIME);
        if (this._VALIDATE_RUNTIME_PROMISE) return this._VALIDATE_RUNTIME_PROMISE;
        this._VALIDATE_RUNTIME_PROMISE = import("../componentValidate/runtime")
            .then((runtime) => {
                this._VALIDATE_RUNTIME_PROMISE = null;
                if (this._DISPOSED) return runtime;
                this._VALIDATE_RUNTIME = runtime;
                this._VALIDATE_RUNTIME_READY.set(this._VALIDATE_RUNTIME_READY.get() + 1);
                return runtime;
            })
            .catch((error) => {
                this._VALIDATE_RUNTIME_PROMISE = null;
                console.error("ComponentInputJson could not load validation support", error);
                return null;
            });
        return this._VALIDATE_RUNTIME_PROMISE;
    }

    private handleInputChange(event: Event, value: string): void {
        this.set("prop_value", value);
        const parsed = this.parseJson(value);
        this.executeMethod("INPUT_CHANGE", event, {
            VALUE: value,
            JSON: parsed.valid ? parsed.value : null,
            IS_VALID: parsed.valid,
        });
    }

    private parseJson(value: string): ParseResult {
        try {
            return {valid: true, value: JSON.parse(value) as JsonValue, error: null};
        } catch (error) {
            return {valid: false, value: undefined, error: error instanceof Error ? error.message : String(error)};
        }
    }

    private getParseResult(): CoreObservable.App<ParseResult> {
        if (!this._PARSE_RESULT) {
            this._PARSE_RESULT = CoreObservable.App.computed(
                (value: string) => this.parseJson(value ?? ""),
                [this._COMPONENT_PROPS_BIND.prop_value],
                this.getScope(),
            );
        }
        return this._PARSE_RESULT;
    }

    private focusEditor(): void {
        if (this._EDITOR) this._EDITOR.view.focus();
        else this._EDITOR_FALLBACK?.focus();
    }

    private applyEditorSearch(value: string): void {
        if (this._DISPOSED) return;
        this._EDITOR_SEARCH_QUERY = value.trim();
        this._EDITOR?.applySearch(this._EDITOR_SEARCH_QUERY, this._EDITOR_ALL_FOLDED);
    }

    private expandCodeEditor(): void {
        if (this._DISPOSED) return;
        this._EDITOR_ALL_FOLDED = false;
        this._EDITOR?.expandAll();
    }

    private collapseCodeEditor(): void {
        if (this._DISPOSED) return;
        this._EDITOR_ALL_FOLDED = true;
        this._EDITOR?.collapseAll();
    }
}
