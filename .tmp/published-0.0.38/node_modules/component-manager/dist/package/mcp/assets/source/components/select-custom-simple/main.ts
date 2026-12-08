import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreComponents from "@/core_components";
import * as CoreConfig from "@/core_configs";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import type {ComponentFloatMenu as ComponentFloatMenuType} from "../componentFloatMenu/ComponentFloatMenu";
type SelectFloatMenuRuntime = typeof import("../componentFloatMenu/lazyRuntime");
import * as CoreLanguage from "@/core_languages";
import {PartAttrDefault} from "@/core_components";
import {ComponentSelectCustomSimpleBase} from "./ComponentSelectCustomSimpleBase";
import {PropsConfigType, SelectCustomSimpleOption, SelectTypeShow} from "./Props";
import {Schemas} from "./Schemas";
import {MethodsConfigType} from "./Methods";
import {createSelectCustomSimpleStep} from "./Step";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {PropsType as StructurePropsType} from "../componentStructure/Props";
import {Keys} from "../../../module_categories/languages/keys/components/selectCustomSimple";
import * as ComponentBorder from "../componentBorder/runtime";
import type * as ComponentRecyclerView from "../componentRecyclerView/runtime";
import {createInlineIconSvg} from "../componentIcon/InlineElement";
import {Definition as ArrowChevronDownIcon} from "../../../module_icons/src/arrowChevronDown/Definition";
import {Definition as ArrowChevronUpIcon} from "../../../module_icons/src/arrowChevronUp/Definition";

type SelectRecyclerViewRuntime = typeof import("../componentRecyclerView/runtime");
type SelectInputSimpleRuntime = typeof import("../componentInputSimple/runtime");

export class ComponentSelectCustomSimple extends ComponentSelectCustomSimpleBase<ReturnType<typeof createSelectCustomSimpleStep>>{
    private readonly _IS_OPEN = new CoreObservable.App(false);
    private readonly _SEARCH = new CoreObservable.App("");
    private _BORDER: InstanceType<typeof ComponentBorder.Component> | null = null;
    private _SEARCH_INPUT: InstanceType<SelectInputSimpleRuntime["Component"]> | null = null;
    private _SEARCH_INPUT_RUNTIME: SelectInputSimpleRuntime | null = null;
    private _SEARCH_INPUT_RUNTIME_PROMISE: Promise<SelectInputSimpleRuntime | null> | null = null;
    private _SEARCH_INPUT_HOST: HTMLElement | null = null;
    private _SEARCH_INPUT_DISABLED: CoreObservable.App<any> | null = null;
    private _SEARCH_INPUT_PLACEHOLDER: any = null;
    private _OPTIONS_LIST: InstanceType<typeof ComponentRecyclerView.Component> | null = null;
    private _OPTIONS_LIST_RUNTIME: SelectRecyclerViewRuntime | null = null;
    private _OPTIONS_LIST_RUNTIME_PROMISE: Promise<SelectRecyclerViewRuntime> | null = null;
    private _OPTIONS_WORKFLOW_COMPOSITION: ReturnType<typeof CoreComponents.Tools.Workflow.Capture_ComponentWorkflowComposition> = null;
    private _OPTIONS_COMPONENTS: CoreReactive.App | null = null;
    private readonly _OPTIONS_CONTENT = new CoreObservable.App<any>(null);
    private _FLOAT_MENU: ComponentFloatMenuType | null = null;
    private _FLOAT_MENU_RUNTIME: SelectFloatMenuRuntime | null = null;
    private _FLOAT_MENU_RUNTIME_PROMISE: Promise<SelectFloatMenuRuntime | null> | null = null;
    private readonly _FLOAT_MENU_RUNTIME_READY = new CoreObservable.App(0);
    private _FLOAT_MENU_OPEN_REQUESTED = false;
    private _LAZY_FLOAT_MENU_CLICK_HANDLER: ((event: MouseEvent) => void) | null = null;
    private _DOCUMENT_LISTENER: ((event: MouseEvent | KeyboardEvent) => void) | null = null;
    private _DISPOSED = false;

    constructor(config?: Partial<StructurePropsType & PropsConfigType>, methods?: MethodsConfigType<ComponentSelectCustomSimple>, identity?: {unique?: any; emit?: any; events?: Record<string, any> | null}) {
        super("select-custom-simple", identity, createSelectCustomSimpleStep());
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
        this.installLazyFloatMenuClickHandler();
    }

    dispose(): void {
        if (this._DISPOSED) return;
        this._DISPOSED = true;
        this._removeDocumentListener();
        if (this._LAZY_FLOAT_MENU_CLICK_HANDLER) {
            (this.getElement() as HTMLElement | null)?.removeEventListener("click", this._LAZY_FLOAT_MENU_CLICK_HANDLER, true);
            this._LAZY_FLOAT_MENU_CLICK_HANDLER = null;
        }
        this._OPTIONS_LIST?.dispose();
        this._OPTIONS_LIST = null;
        this._OPTIONS_CONTENT.set(null);
        this._OPTIONS_WORKFLOW_COMPOSITION = null;
        this._OPTIONS_COMPONENTS = null;
        this._SEARCH_INPUT?.dispose();
        this._SEARCH_INPUT = null;
        this._SEARCH_INPUT_HOST = null;
        this._SEARCH_INPUT_DISABLED = null;
        this._SEARCH_INPUT_PLACEHOLDER = null;
        this._SEARCH_INPUT_RUNTIME_PROMISE = null;
        this._FLOAT_MENU?.dispose();
        this._BORDER?.dispose();
        this.getScope().dispose();
        this.disposeStep();
    }

    override renderContentComponent(_attrsDefault: PartAttrDefault, _data: Record<string, CoreObservable.App<any>>, _extra?: any): CoreReactive.App {
        return this.executeSchemaPart(Schemas.FORM.part, {});
    }

    override renderManagerComponent(partName: string, attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>, extra?: any): CoreReactive.App {
        switch (partName) {
            case ComponentStructureTrait.schemas.COMPONENT.part: return ComponentStructureTrait.renderComponentSchema(this, attrsDefault, data);
            case ComponentStructureTrait.schemas.STRUCTURE.part: return ComponentStructureTrait.renderStructureSchema(this, attrsDefault, data);
            case Schemas.FORM.part: return this.renderForm(attrsDefault, data);
            case Schemas.FORM_VALUE.part: return this.renderFormValue(attrsDefault, data);
            case Schemas.SELECT.part: return this.renderSelect(attrsDefault, data);
            case Schemas.SELECT_HEADER.part: return this.renderHeader(attrsDefault, data);
            case Schemas.SELECT_HEADER_TEXT.part: return this.renderHeaderText(attrsDefault, data);
            case Schemas.SELECT_HEADER_ICON.part: return this.renderHeaderIcon(attrsDefault, data);
            case Schemas.SELECT_BODY.part: return this.renderBody(attrsDefault, data);
            case Schemas.SELECT_SEARCH.part: return this.renderSearch(attrsDefault, data);
            case Schemas.SELECT_OPTIONS.part: return this.renderOptions(attrsDefault, data);
            case Schemas.SELECT_OPTION.part: return this.renderOption(attrsDefault, data, extra);
            default: return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }

    private renderForm(attrsDefault: PartAttrDefault, _data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        return CoreReactive.App.section({attrs: {...attrsDefault}, className: ["d-block"], children: [this.executeSchemaPart(Schemas.FORM_VALUE.part, {}), this.executeSchemaPart(Schemas.SELECT.part, {})]});
    }

    private renderFormValue(attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const name = data?.["prop_selectName"] ?? bind.prop_selectName;
        const value = data?.["prop_selectValue"] ?? bind.prop_selectValue;
        const disabled = data?.["prop_selectDisable"] ?? bind.prop_selectDisable;
        return CoreObservable.App.conditionWhen([name, disabled], (fieldName, isDisabled) => !!fieldName && !isDisabled,
            () => CoreReactive.App.input({attrs: {...attrsDefault, type: "hidden"}, attrsBind: {name, value: CoreObservable.App.computed((selected) => selected == null ? "" : String(selected), [value], this.getScope())}}),
            () => CoreReactive.App.section({attrs: {...attrsDefault}}), this.getScope()) as unknown as CoreReactive.App;
    }

    private renderSelect(attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const disabled = data?.["prop_selectDisable"] ?? bind.prop_selectDisable;
        const workflowComposition = CoreComponents.Tools.Workflow.Capture_ComponentWorkflowComposition();
        this._OPTIONS_WORKFLOW_COMPOSITION = workflowComposition;
        const selectorContent = this.executeSchemaPart(Schemas.SELECT_HEADER.part, {});
        const placeholder = CoreReactive.App.section({
            attrs: {...attrsDefault},
            className: ["d-block", "w-100"],
            children: [selectorContent],
        });
        const body = CoreObservable.App.conditionWhen(
            [disabled],
            (isDisabled) => !isDisabled,
            () => this.executeSchemaPart(Schemas.SELECT_BODY.part, {}),
            () => CoreReactive.App.section({children: []}),
            this.getScope(),
        );
        const content = CoreObservable.App.computed((_runtimeVersion: number) => {
            const runtime = this._FLOAT_MENU_RUNTIME;
            if (!runtime) return placeholder;

            const createFloatMenu = () => {
                this._FLOAT_MENU = new runtime.ComponentFloatMenu({
                    classList: ["position-relative", "d-block", "w-100"],
                    prop_selectorClass: ["d-block", "w-100"],
                    prop_selectorContent: selectorContent,
                    prop_selectorShowType: runtime.ShowTypes.CLICK,
                    prop_floatContent: body,
                    prop_floatDirectionType: runtime.DirectionTypes.BOTTOM,
                    prop_floatWidth: UtilStyle.Css_SizeUnit(100, UtilConst.Units.PERCENT),
                    prop_floatMinWidth: UtilStyle.Css_SizeUnit(100, UtilConst.Units.PERCENT),
                    prop_floatArrowWidth: 0,
                    prop_floatDistance: 0,
                    prop_floatBorderWidth: UtilConst.Sizes.S,
                    prop_floatBorderColor: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
                    prop_floatBorderRadius: UtilConst.Sizes.S,
                    prop_floatBackground: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                    prop_floatShowControlWithSelf: false,
                    prop_floatIsShow: this._IS_OPEN,
                    prop_floatUsePortal: true,
                    prop_floatStyles: {display: "block"},
                } as any, {});
                return CoreReactive.App.section({
                    attrs: {...attrsDefault},
                    className: ["d-block", "w-100"],
                    children: [this._FLOAT_MENU.getReactiveElement()],
                });
            };

            return workflowComposition
                ? CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(workflowComposition, createFloatMenu)
                : createFloatMenu();
        }, [this._FLOAT_MENU_RUNTIME_READY], this.getScope()) as any;
        this._IS_OPEN.subscribe((isOpen) => {
            const event = new MouseEvent("click", {bubbles: true});
            if (isOpen) {
                void this.loadOptionsListRuntime();
                void this.loadSearchInputRuntime().then(() => this.mountSearchInput());
                this._SEARCH.set("");
                this.executeMethod("SELECT_OPEN", event, {VALUE: this._COMPONENT_PROPS_BIND.prop_selectValue.get()} as any);
                this._addDocumentListener();
            } else {
                this._removeDocumentListener();
                this.executeMethod("SELECT_CLOSE", event, {VALUE: this._COMPONENT_PROPS_BIND.prop_selectValue.get()} as any);
            }
        }, this.getScope());
        return content;
    }

    private loadFloatMenuRuntime(): Promise<SelectFloatMenuRuntime | null> {
        if (this._FLOAT_MENU_RUNTIME) return Promise.resolve(this._FLOAT_MENU_RUNTIME);
        if (this._FLOAT_MENU_RUNTIME_PROMISE) return this._FLOAT_MENU_RUNTIME_PROMISE;

        this._FLOAT_MENU_RUNTIME_PROMISE = import("../componentFloatMenu/lazyRuntime")
            .then((runtime) => {
                this._FLOAT_MENU_RUNTIME_PROMISE = null;
                if (this._DISPOSED) return runtime;
                this._FLOAT_MENU_RUNTIME = runtime;
                this._FLOAT_MENU_RUNTIME_READY.set(this._FLOAT_MENU_RUNTIME_READY.get() + 1);
                return runtime;
            })
            .catch((error) => {
                this._FLOAT_MENU_RUNTIME_PROMISE = null;
                console.error("ComponentSelectCustomSimple could not load FloatMenu support", error);
                return null;
            });

        return this._FLOAT_MENU_RUNTIME_PROMISE;
    }

    private installLazyFloatMenuClickHandler(): void {
        const root = this.getElement() as HTMLElement | null;
        if (!root || this._LAZY_FLOAT_MENU_CLICK_HANDLER) return;

        this._LAZY_FLOAT_MENU_CLICK_HANDLER = (event: MouseEvent) => {
            if (this._FLOAT_MENU || this._DISPOSED || this._COMPONENT_PROPS_BIND.prop_selectDisable.get()) return;
            const header = root.querySelector<HTMLElement>('[data-part-name="part-select-custom-simple-header"]');
            if (header?.contains(event.target as Node)) this.requestOpenAfterFloatMenuLoad();
        };
        root.addEventListener("click", this._LAZY_FLOAT_MENU_CLICK_HANDLER, true);
    }

    private requestOpenAfterFloatMenuLoad(): void {
        if (this._FLOAT_MENU_OPEN_REQUESTED || this._DISPOSED || this._COMPONENT_PROPS_BIND.prop_selectDisable.get()) return;
        this._FLOAT_MENU_OPEN_REQUESTED = true;

        void Promise.all([this.loadFloatMenuRuntime(), this.loadSearchInputRuntime()]).then(([runtime]) => {
            if (!runtime || this._DISPOSED || this._COMPONENT_PROPS_BIND.prop_selectDisable.get()) {
                this._FLOAT_MENU_OPEN_REQUESTED = false;
                return;
            }

            this.mountSearchInput();
            window.setTimeout(() => {
                this._FLOAT_MENU_OPEN_REQUESTED = false;
                if (this._DISPOSED || !this._FLOAT_MENU) return;
                this._IS_OPEN.set(true);
                this._FLOAT_MENU.setShow(true);
            }, 0);
        });
    }

    private renderHeader(attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const disabled = data?.["prop_selectDisable"] ?? bind.prop_selectDisable;
        const classList = data?.["prop_selectClass"] ?? bind.prop_selectClass;
        const styles = data?.["prop_selectStyles"] ?? bind.prop_selectStyles;
        const headerStylesEnabled = data?.["prop_selectHeaderStylesEnabled"] ?? bind.prop_selectHeaderStylesEnabled;
        const borderStyles = CoreObservable.App.computed((sizeName, customStyles) => ({
            transition: "background-color 1000ms, color 1000ms, border-color 1000ms",
            display: "flow-root",
            "border-top-width": UtilStyle.Style_Important(UtilStyle.Css_BorderWidth(sizeName)),
            "border-right-width": UtilStyle.Style_Important(UtilStyle.Css_BorderWidth(sizeName)),
            "border-bottom-width": UtilStyle.Style_Important(UtilStyle.Css_BorderWidth(sizeName)),
            "border-left-width": UtilStyle.Style_Important(UtilStyle.Css_BorderWidth(sizeName)),
            padding: UtilStyle.Css_Padding(sizeName),
            height: UtilStyle.Css_SizeCalc(
                UtilStyle.Css_Padding(sizeName) as any,
                UtilConst.Operation.ADD,
                UtilStyle.Css_Padding(sizeName) as any,
                UtilConst.Operation.ADD,
                UtilStyle.Css_Height(sizeName) as any,
            ),
            lineHeight: UtilStyle.Css_Height(sizeName),
            ...(customStyles ?? {}),
            "border-color": UtilStyle.Style_Important(UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1)),
        }), [CoreConfig.Settings.SizeName.observable(), styles], this.getScope());
        const props: Record<string, any> = {
            prop_contentSize: CoreConfig.Settings.SizeName.observable() as any,
            prop_borderClass: ["position-relative", "d-flex", "align-items-center", "w-100", ...((classList.get?.() ?? classList) as string[])],
            prop_content: [this.executeSchemaPart(Schemas.SELECT_HEADER_TEXT.part, {}), this.executeSchemaPart(Schemas.SELECT_HEADER_ICON.part, {})],
            prop_contentBackgroundColor: CoreObservable.App.computed((isDisabled) => isDisabled ? UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_5) : UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1), [disabled], this.getScope()),
            prop_borderTopHas: true,
            prop_borderRightHas: true,
            prop_borderBottomHas: true,
            prop_borderLeftHas: true,
            prop_borderColor: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
            prop_borderOpacity: 100,
            prop_borderStyles: borderStyles,
        };
        const radiusMap: Array<[string, string]> = [["prop_selectBorderTopLeftRadiusHas", "prop_borderTopLeftRadiusHas"], ["prop_selectBorderTopRightRadiusHas", "prop_borderTopRightRadiusHas"], ["prop_selectBorderBottomLeftRadiusHas", "prop_borderBottomLeftRadiusHas"], ["prop_selectBorderBottomRightRadiusHas", "prop_borderBottomRightRadiusHas"], ["prop_selectBorderTopHas", "prop_borderTopHas"], ["prop_selectBorderRightHas", "prop_borderRightHas"], ["prop_selectBorderBottomHas", "prop_borderBottomHas"], ["prop_selectBorderLeftHas", "prop_borderLeftHas"]];
        for (const [source, target] of radiusMap) props[target] = data?.[source] ?? bind[source];
        this._BORDER = new ComponentBorder.Component(props as any);
        const headerStyles = CoreObservable.App.computed((enabled: boolean, size, isRtl, customStyles) => enabled ? ({
            display: "block",
            width: "100%",
            lineHeight: UtilStyle.Css_Height(size),
            fontSize: UtilStyle.Css_FontSize(size),
            direction: isRtl ? "rtl" : "ltr",
            ...(customStyles ?? {}),
        }) : ({}), [headerStylesEnabled, CoreConfig.Settings.SizeName.observable(), CoreConfig.Settings.DirectionRtl.observable(), styles], this.getScope());
        return CoreReactive.App.section({
            attrs: {...attrsDefault, role: "combobox", tabindex: "0", "aria-haspopup": "listbox"},
            attrsBind: {"aria-expanded": CoreObservable.App.computed((open) => String(open), [this._IS_OPEN], this.getScope()), "aria-disabled": CoreObservable.App.computed((isDisabled) => String(isDisabled), [disabled], this.getScope())},
            className: ["d-block", "w-100"],
            stylesBind: headerStyles,
            on: {
                keydown: (event: KeyboardEvent) => {
                    if (event.key === "Enter" || event.key === " ") this.toggleMenu(event, disabled);
                },
            },
            children: [this._BORDER.getReactiveElement()],
        });
    }

    private renderHeaderText(attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const value = data?.["prop_selectValue"] ?? bind.prop_selectValue;
        const options = data?.["prop_selectOptions"] ?? bind.prop_selectOptions;
        const placeholder = data?.["prop_selectPlaceholder"] ?? bind.prop_selectPlaceholder;
        const type = data?.["prop_selectTypeShow"] ?? bind.prop_selectTypeShow;
        const text = CoreObservable.App.computed((selected, list, emptyText, displayType) => {
            const option = Array.isArray(list) ? list.find((item: SelectCustomSimpleOption) => String(item.id) === String(selected)) : null;
            if (!option) return emptyText ?? "";
            const name = String(option.name ?? "---");
            const prefix = String(option.prefix ?? "");
            if (displayType === SelectTypeShow.JUST_NAME) return name;
            if (displayType === SelectTypeShow.JUST_PREFIX) return prefix;
            return prefix ? `${prefix} | ${name}` : name;
        }, [value, options, placeholder, type], this.getScope());
        const textStyles = CoreObservable.App.computed((sizeName) => ({
            minWidth: "0",
            paddingInlineStart: UtilStyle.Css_Padding(sizeName),
            paddingInlineEnd: UtilStyle.Css_Padding(sizeName),
        }), [CoreConfig.Settings.SizeName.observable()], this.getScope());
        return CoreReactive.App.section({attrs: {...attrsDefault}, className: ["flex-grow-1", "text-truncate"], stylesBind: textStyles, children: [text]});
    }

    private renderHeaderIcon(attrsDefault: PartAttrDefault, _data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const icon = CoreObservable.App.computed(
            (open) => createInlineIconSvg(open ? ArrowChevronUpIcon : ArrowChevronDownIcon),
            [this._IS_OPEN],
            this.getScope(),
        );
        const iconContent = CoreReactive.App.i({
            attrs: {"data-part-name": "part-icon"},
            styles: {outline: "none"},
            stylesBind: {cursor: "pointer"},
            className: ["d-block", "text-center"],
            on: {
                click: (event: Event) => event.preventDefault(),
            },
            children: [icon],
        });
        const iconStructure = CoreReactive.App.component("structure", {
            className: ["show"],
            styles: {display: "block", width: "100%"},
            children: [iconContent],
        });
        const iconComponent = CoreReactive.App.component("icon", {
            attrs: {"data-part-name": "part-component"},
            styles: {display: "block", width: "100%"},
            stylesBind: {direction: CoreConfig.Settings.DirectionRtl.observable().mapBoolean("rtl", "ltr")},
            children: [iconStructure],
        });
        return CoreReactive.App.section({attrs: {...attrsDefault}, className: ["ms-2", "flex-shrink-0"], children: [iconComponent]});
    }

    private renderBody(attrsDefault: PartAttrDefault, _data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        return CoreReactive.App.section({
            attrs: {...attrsDefault},
            className: ["d-flex", "flex-column", "p-2", "w-100"],
            children: [this.executeSchemaPart(Schemas.SELECT_SEARCH.part, {}), this.executeSchemaPart(Schemas.SELECT_OPTIONS.part, {})],
        });
    }

    private renderSearch(attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        this._SEARCH_INPUT_DISABLED = data?.["prop_selectDisable"] ?? this._COMPONENT_PROPS_BIND.prop_selectDisable;
        this._SEARCH_INPUT_PLACEHOLDER = CoreLanguage.App.translate(Keys.category.components.selectCustomSimple.texts.searchPlaceholder);
        const host = CoreReactive.App.section({attrs: {...attrsDefault}, className: ["d-block", "w-100", "mb-2"], children: []});
        this._SEARCH_INPUT_HOST = host.getElement() as HTMLElement;
        if (this._IS_OPEN.get()) void this.loadSearchInputRuntime().then(() => this.mountSearchInput());
        return host;
    }

    private loadSearchInputRuntime(): Promise<SelectInputSimpleRuntime | null> {
        if (this._SEARCH_INPUT_RUNTIME) return Promise.resolve(this._SEARCH_INPUT_RUNTIME);
        if (this._SEARCH_INPUT_RUNTIME_PROMISE) return this._SEARCH_INPUT_RUNTIME_PROMISE;
        if (this._DISPOSED) return Promise.resolve(null);

        this._SEARCH_INPUT_RUNTIME_PROMISE = import("../componentInputSimple/runtime")
            .then((runtime) => {
                this._SEARCH_INPUT_RUNTIME_PROMISE = null;
                if (this._DISPOSED) return runtime;
                this._SEARCH_INPUT_RUNTIME = runtime;
                return runtime;
            })
            .catch((error) => {
                this._SEARCH_INPUT_RUNTIME_PROMISE = null;
                if (!this._DISPOSED) console.error("ComponentSelectCustomSimple could not load search input support", error);
                return null;
            });

        return this._SEARCH_INPUT_RUNTIME_PROMISE;
    }

    private mountSearchInput(): void {
        if (this._DISPOSED || !this._SEARCH_INPUT_HOST || !this._SEARCH_INPUT_RUNTIME) return;
        if (!this._SEARCH_INPUT) {
            this._SEARCH_INPUT = new this._SEARCH_INPUT_RUNTIME.Component({
                prop_inputDisable: this._SEARCH_INPUT_DISABLED ?? this._COMPONENT_PROPS_BIND.prop_selectDisable,
                prop_inputValue: this._SEARCH,
                prop_inputPlaceholder: this._SEARCH_INPUT_PLACEHOLDER as any,
                prop_inputClass: ["form-control"],
            } as any, {
                INPUT_CHANGE: (_event, _dataArgs, componentArgs) => {
                    const query = String(componentArgs?.VALUE ?? "");
                    this._SEARCH.set(query);
                    this.executeMethod("SELECT_SEARCH", _event as Event, {VALUE: query} as any);
                },
            });
        }
        this._SEARCH_INPUT_HOST.replaceChildren(this._SEARCH_INPUT.getElement());
    }

    private renderOptions(attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const options = data?.["prop_selectOptions"] ?? bind.prop_selectOptions;
        const safeOptions = CoreObservable.App.computed((items) => Array.isArray(items) ? items : [], [options], this.getScope());
        const components = CoreObservable.App.for(safeOptions, (option: SelectCustomSimpleOption, _index: number, context: any) => {
            if (!option || option.id == null) return CoreReactive.App.section({children: []});
            const query = String(context?.search ?? "").trim().toLocaleLowerCase();
            const matches = `${option.name ?? ""} ${option.prefix ?? ""}`.toLocaleLowerCase().includes(query);
            return matches ? this.executeSchemaPart(Schemas.SELECT_OPTION.part, {option}) : CoreReactive.App.section({children: []});
        }, {search: this._SEARCH}, {}, this.getScope());
        this._OPTIONS_COMPONENTS = components;
        this.mountOptionsList();
        return CoreReactive.App.section({attrs: {...attrsDefault}, className: ["d-block", "w-100", "overflow-y-auto"], styles: {maxHeight: "16rem"}, children: [this._OPTIONS_CONTENT as any]});
    }

    private loadOptionsListRuntime(): Promise<SelectRecyclerViewRuntime> {
        if (this._OPTIONS_LIST_RUNTIME) {
            this.mountOptionsList();
            return Promise.resolve(this._OPTIONS_LIST_RUNTIME);
        }
        if (!this._OPTIONS_LIST_RUNTIME_PROMISE) {
            this._OPTIONS_LIST_RUNTIME_PROMISE = import("../componentRecyclerView/runtime")
                .then((runtime) => {
                    this._OPTIONS_LIST_RUNTIME = runtime;
                    this._OPTIONS_LIST_RUNTIME_PROMISE = null;
                    if (this._IS_OPEN.get()) this.mountOptionsList();
                    return runtime;
                })
                .catch((error) => {
                    this._OPTIONS_LIST_RUNTIME_PROMISE = null;
                    console.error("ComponentSelectCustomSimple could not load RecyclerView support", error);
                    throw error;
                });
            void this._OPTIONS_LIST_RUNTIME_PROMISE.catch(() => undefined);
        }
        return this._OPTIONS_LIST_RUNTIME_PROMISE;
    }

    private mountOptionsList(): void {
        if (this._DISPOSED || this._OPTIONS_LIST || !this._OPTIONS_LIST_RUNTIME || !this._OPTIONS_COMPONENTS) return;
        const createOptionsList = () => new this._OPTIONS_LIST_RUNTIME!.Component({
            prop_formDirection: "vertical",
            prop_formComponents: this._OPTIONS_COMPONENTS as any,
            prop_formStyles: {width: "100%"},
        });
        this._OPTIONS_LIST = this._OPTIONS_WORKFLOW_COMPOSITION
            ? CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(this._OPTIONS_WORKFLOW_COMPOSITION, createOptionsList)
            : createOptionsList();
        this._OPTIONS_CONTENT.set(this._OPTIONS_LIST.getReactiveElement() as any);
    }

    private renderOption(attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>, extra?: any): CoreReactive.App {
        const option = extra?.option as SelectCustomSimpleOption | undefined;
        if (!option) return CoreReactive.App.section({attrs: {...attrsDefault}});
        const selected = data?.["prop_selectValue"] ?? this._COMPONENT_PROPS_BIND.prop_selectValue;
        const prefixItemsWidth = data?.["prop_prefixItemsWidth"] ?? this._COMPONENT_PROPS_BIND.prop_prefixItemsWidth;
        const isSelected = CoreObservable.App.computed((current) => String(current) === String(option.id), [selected], this.getScope());
        const sizeName = CoreConfig.Settings.SizeName.observable();
        const lineHeight = CoreObservable.App.computed((size) => `calc(${UtilStyle.Css_Height(size)})`, [sizeName], this.getScope());
        const prefixStyles = CoreObservable.App.computed((width: string) => ({
            width,
            flex: `0 0 ${width}`,
            opacity: "0.75",
            fontWeight: "600",
        }), [prefixItemsWidth], this.getScope());
        const content = CoreReactive.App.div({className: ["d-flex", "align-items-center", "w-100"], styles: {gap: UtilStyle.Css_Margin(UtilConst.Sizes.M)}, children: [
            CoreReactive.App.span({stylesBind: prefixStyles, children: [String(option.prefix ?? "")]}),
            CoreReactive.App.b({className: ["text-truncate"], styles: {minWidth: "0", flex: "1", fontWeight: "500"}, children: [String(option.name ?? "---")]})
        ]});
        const border = new ComponentBorder.Component({
            prop_content: content as any,
            prop_borderClass: ["shadow-sm", "position-relative", "px-2"],
            prop_borderStyles: CoreObservable.App.computed((height) => ({
                transition: "background-color 180ms ease, color 180ms ease, border-color 180ms ease, box-shadow 180ms ease",
                display: "flow-root",
                "border-width": UtilStyle.Style_Important("0px"),
                lineHeight: height,
            }), [lineHeight], this.getScope()) as any,
            prop_borderTopHas: false,
            prop_borderRightHas: false,
            prop_borderBottomHas: false,
            prop_borderLeftHas: false,
            prop_borderTopLeftRadiusHas: true,
            prop_borderTopRightRadiusHas: true,
            prop_borderBottomLeftRadiusHas: true,
            prop_borderBottomRightRadiusHas: true,
            prop_borderColor: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
            prop_contentBackgroundColor: CoreObservable.App.computed((active) => UtilStyle.Css_Color(active ? UtilConst.ColorMain.PRIMARY : UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1), [isSelected], this.getScope()),
            prop_contentColor: CoreObservable.App.computed((active) => UtilStyle.Css_Color(active ? UtilConst.ColorMain.SHAN : UtilConst.ColorMain.DARK, UtilConst.ColorGrad.GRADE_1), [isSelected], this.getScope()),
            prop_contentBackgroundColor_hover: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_5),
            prop_contentColor_hover: UtilStyle.Css_Color(UtilConst.ColorMain.DARK, UtilConst.ColorGrad.GRADE_1),
        } as any, {
            CLICK_BORDER: (event: Event) => {
                if (this._COMPONENT_PROPS_BIND.prop_selectDisable.get()) return;
                this.set("prop_selectValue", option.id);
                this._IS_OPEN.set(false);
                this._FLOAT_MENU?.setShow(false);
                this._removeDocumentListener();
                this.executeMethod("SELECT_CHANGE", event, {VALUE: option.id} as any);
            },
        } as any);
        return CoreReactive.App.part("component-border", {
            attrs: {...attrsDefault, role: "option"},
            attrsBind: {"aria-selected": CoreObservable.App.computed((active) => String(active), [isSelected], this.getScope())},
            styles: {cursor: "pointer", borderRadius: UtilStyle.Css_BorderRadius(UtilConst.Sizes.M)},
            stylesBind: {
                marginTop: CoreObservable.App.computed((size) => UtilStyle.Css_Margin(size), [sizeName], this.getScope()),
                lineHeight,
            },
            children: [border.getReactiveElement()],
        });
    }

    private _addDocumentListener(): void {
        this._removeDocumentListener();
        this._DOCUMENT_LISTENER = (event: any) => {
            const root = this.getElement() as HTMLElement;
            if (event instanceof KeyboardEvent && event.key === "Escape") { this.closeMenu(event); return; }
            if (
                event instanceof MouseEvent &&
                !root.contains(event.target as Node) &&
                !this._FLOAT_MENU?.containsTarget(event.target)
            ) this.closeMenu(event);
        };
        document.addEventListener("click", this._DOCUMENT_LISTENER as EventListener, true);
        document.addEventListener("keydown", this._DOCUMENT_LISTENER as EventListener, true);
    }

    private _removeDocumentListener(): void {
        if (!this._DOCUMENT_LISTENER) return;
        document.removeEventListener("click", this._DOCUMENT_LISTENER as EventListener, true);
        document.removeEventListener("keydown", this._DOCUMENT_LISTENER as EventListener, true);
        this._DOCUMENT_LISTENER = null;
    }

    private closeMenu(event: Event): void {
        if (!this._IS_OPEN.get()) return;
        this._IS_OPEN.set(false);
        this._FLOAT_MENU?.setShow(false);
        this._removeDocumentListener();
    }

    private toggleMenu(event: Event, disabled: CoreObservable.App<boolean>): void {
        event.preventDefault();
        if (disabled.get() || this._DISPOSED) return;
        if (this._IS_OPEN.get()) {
            this._FLOAT_MENU?.setShow(false);
            this.closeMenu(event);
        }
        else {
            if (this._FLOAT_MENU) {
                this._IS_OPEN.set(true);
                this._FLOAT_MENU.setShow(true);
            } else {
                this.requestOpenAfterFloatMenuLoad();
            }
        }
    }
}

