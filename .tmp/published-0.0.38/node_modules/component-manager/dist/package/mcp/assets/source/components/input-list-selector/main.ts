import * as CoreReactive   from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreConfig     from "@/core_configs";
import * as UtilStyle      from "@/util_styles";
import * as UtilConst      from "@/util_consts";
import * as UiIcons        from "@/ui_icons";
import * as CoreComponents from "@/core_components";
// --------------------------------
import {ComponentInputListSelectorBase}    from "./ComponentInputListSelectorBase";
import {Schemas}                           from "./Schemas";
import {Props, type ColumnItem, type PropsType} from "./Props";
import {createInputListSelectorStep}      from "./Step";
import {ComponentStructureTrait}           from "../../traits/componentStructureTrait";
import {PartAttrDefault}                    from "@/core_components";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
// --------------------------------
import type {MethodsConfigType}             from "./Methods";
// --------------------------------
import {ComponentBorder}                    from "../componentBorder/ComponentBorder";
import type {ComponentLabel}                from "../componentLabel/ComponentLabel";
type ListSelectedScrollerRuntime = typeof import("../componentListSelectedScroller/runtime");

type LabelRuntime = typeof import("../componentLabel/runtime");
type PositionMenuRuntime = typeof import("../componentPositionMenu/runtime");

/**
 * ComponentInputListSelector â€” Ø§Ù†ØªØ®Ø§Ø¨â€ŒÚ¯Ø± Ù„ÛŒØ³Øª Ø¨Ø§ Ù…Ù†ÙˆÛŒ Ø´Ù†Ø§ÙˆØ±
 *
 * Ù…Ø¹Ù…Ø§Ø±ÛŒ Composition:
 *   ComponentInputListSelector HAS-A ComponentPositionMenu (Ù…Ù†ÙˆÛŒ Ø´Ù†Ø§ÙˆØ± Ø¨Ø§ selector + body)
 *   ComponentInputListSelector HAS-A ComponentInputAgreementCheckBox (Ú†Ú©â€ŒØ¨Ø§Ú©Ø³â€ŒÙ‡Ø§ÛŒ Ø§Ù†ØªØ®Ø§Ø¨ Ø³ØªÙˆÙ†)
 *   ComponentInputListSelector HAS-A ComponentListSelectedScroller (Ø§Ø³Ú©Ø±ÙˆÙ„Ø± Ø¢ÛŒØªÙ…â€ŒÙ‡Ø§ÛŒ Ø§Ù†ØªØ®Ø§Ø¨â€ŒØ´Ø¯Ù‡)
 *   ComponentInputListSelector HAS-A ComponentBorder (Ø¸Ø±Ù Ø§ØµÙ„ÛŒ)
 *   ComponentInputListSelector HAS-A ComponentIcon (Ø¢ÛŒÚ©ÙˆÙ† Ø§Ù†ØªØ®Ø§Ø¨â€ŒÚ¯Ø±)
 *
 * Constructor Ø§Ù…Ø¶Ø§: (config, methods, identity?)
 *   config  â€” Ø´Ø§Ù…Ù„ propÙ‡Ø§ÛŒ Ù¾Ø§ÛŒÙ‡ + propÙ‡Ø§ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ
 *   methods â€” methodÙ‡Ø§ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ (CLICK_ICON, CLICK_ACCEPT, CLICK_REJECT, CALLBACK_COL_SELECTOR, DELETE_SELECTED_ITEM)
 *   identity â€” { unique?, emit?, events? }
 */
export class ComponentInputListSelector extends ComponentInputListSelectorBase<ReturnType<typeof createInputListSelectorStep>>{

    private _DISPOSED = false;
    private var_columns: CoreObservable.App<ColumnItem[]>;
    private var_tempOrder: CoreObservable.App<(string | number)[]>;
    private var_showPopup: CoreObservable.App<boolean>;
    private _OPTIONS_RUNTIME: typeof import("./OptionsRuntime") | null = null;
    private _OPTIONS_RUNTIME_PROMISE: Promise<typeof import("./OptionsRuntime") | null> | null = null;
    private readonly _OPTIONS_RUNTIME_READY = new CoreObservable.App(0);
    private _LABEL_RUNTIME: LabelRuntime | null = null;
    private _LABEL_RUNTIME_PROMISE: Promise<LabelRuntime | null> | null = null;
    private readonly _LABEL_RUNTIME_READY = new CoreObservable.App(0);
    private _POSITION_MENU_RUNTIME: PositionMenuRuntime | null = null;
    private _POSITION_MENU_RUNTIME_PROMISE: Promise<PositionMenuRuntime | null> | null = null;
    private readonly _POSITION_MENU_RUNTIME_READY = new CoreObservable.App(0);
    private _POSITION_MENU_INSTANCE: InstanceType<PositionMenuRuntime["Component"]> | null = null;
    private _LIST_SELECTED_SCROLLER_RUNTIME: ListSelectedScrollerRuntime | null = null;
    private _LIST_SELECTED_SCROLLER_RUNTIME_PROMISE: Promise<ListSelectedScrollerRuntime | null> | null = null;
    private readonly _LIST_SELECTED_SCROLLER_RUNTIME_READY = new CoreObservable.App(0);
    private _POSITION_MENU_OPEN_REQUESTED = false;
    private _REQUEST_OPEN_POSITION_MENU: (() => void) | null = null;
    private _checkBoxInstance: import("../componentInputAgreementCheckBox/ComponentInputAgreementCheckBox").ComponentInputAgreementCheckBox | null = null;
    private _columnsBackup: ColumnItem[] = [];


    constructor(
        config?:  Partial<StructurePropsType & PropsType>,
        methods?: MethodsConfigType<ComponentInputListSelector>,
        identity?: {
            unique?: any;
            emit?:   any;
            events?: Record<string, any> | null;
        },
    ) {
        const step = createInputListSelectorStep();

        super("input-list-selector", null, identity, step);

        const rawColumns = (config as any)?.["prop_columns"] ?? [];
        const initialColumns: ColumnItem[] = CoreObservable.App.isObservable(rawColumns)
            ? rawColumns.get()
            : Array.isArray(rawColumns) ? rawColumns : [];

        this.var_columns  = new CoreObservable.App<ColumnItem[]>([...initialColumns]);
        this.var_tempOrder = new CoreObservable.App<(string | number)[]>([]);
        this.var_showPopup = new CoreObservable.App<boolean>(false);

        this.renderComponent(
            config as any,
            methods as any,
            identity?.events ?? null,
        );
    }


    dispose(): void {
        this._DISPOSED = true;
        this.disposeStep();
    }


    override renderContentComponent(
        attrsDefault: PartAttrDefault,
        data:         Record<string, CoreObservable.App<any>>,
        extra?:       any,
    ): CoreReactive.App {
        return this.executeSchemaPart(Schemas.MAIN.part, {});
    }


    override renderManagerComponent(
        partName:     string,
        attrsDefault: PartAttrDefault,
        data:         Record<string, CoreObservable.App<any>>,
        extra?:       any,
    ): CoreReactive.App {

        switch (partName) {
            case ComponentStructureTrait.schemas.COMPONENT.part:
                return ComponentStructureTrait.renderComponentSchema(this, attrsDefault, data);
            case ComponentStructureTrait.schemas.STRUCTURE.part:
                return ComponentStructureTrait.renderStructureSchema(this, attrsDefault, data);
            case Schemas.MAIN.part:
                return this.renderMain(attrsDefault, data, extra);
            case Schemas.MAIN_LABEL.part:
                return this.renderLabel(attrsDefault, data, extra);
            case Schemas.MAIN_FORM_FLOAT_MENU.part:
                return this.renderFormFloatMenu(attrsDefault, data, extra);
            case Schemas.MAIN_FORM_FLOAT_MENU_ICON_LIST.part:
                return this.renderFormFloatMenuIconList(attrsDefault, data, extra);
            case Schemas.MAIN_FORM_FLOAT_MENU_CHECK_BOXES.part:
                return this.renderFormFloatMenuCheckBoxes(attrsDefault, data, extra);
            case Schemas.MAIN_FORM_LIST_SELECTED.part:
                return this.renderFormListSelected(attrsDefault, data, extra);
            default:
                return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }


    /* ---------------------------------------------
       renderMain â€” Ø¸Ø±Ù Ø§ØµÙ„ÛŒ Ø¨Ø§ ComponentBorder
    --------------------------------------------- */
    protected renderMain(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const bind = this._COMPONENT_PROPS_BIND;
        const prop_inputBackgroundColor = data?.["prop_inputBackgroundColor"] ?? bind.prop_inputBackgroundColor;

        const border = new ComponentBorder(
            {
                prop_borderClass: [],
                styles: {},
                prop_content: CoreReactive.App.div({
                    styles: {
                        display: "flex",
                        alignItems: "center",
                        minWidth: "0",
                    },
                    children: [
                        this.executeSchemaPart(Schemas.MAIN_FORM_FLOAT_MENU.part, {}),
                        this.executeSchemaPart(Schemas.MAIN_FORM_LIST_SELECTED.part, {}),
                    ],
                }),
                prop_borderColor: null,
                prop_contentBackgroundColor: prop_inputBackgroundColor as any,
            } as any,
            {} as any,
        );

        return CoreReactive.App.part("div", {
            attrs: { ...attrsDefault },
            children: [
                this.executeSchemaPart(Schemas.MAIN_LABEL.part, {}),
                border.getReactiveElement() as CoreReactive.App,
            ],
        });
    }


    /* ---------------------------------------------
       renderLabel â€” Ø¨Ø±Ú†Ø³Ø¨ Ú©Ø§Ù…Ù¾ÙˆÙ†Ù†Øª
    --------------------------------------------- */
    protected renderLabel(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const bind = this._COMPONENT_PROPS_BIND;
        const prop_labelShow              = data?.["prop_labelShow"]              ?? bind.prop_labelShow;
        const prop_labelTitle             = data?.["prop_labelTitle"]             ?? bind.prop_labelTitle;
        const prop_labelTooltipDescription = data?.["prop_labelTooltipDescription"] ?? bind.prop_labelTooltipDescription;

        return CoreObservable.App.conditionWhen(
            [prop_labelShow, prop_labelTooltipDescription, this._LABEL_RUNTIME_READY],
            (show, desc) => !!show && desc != null,
            () => {
                if (!this._LABEL_RUNTIME) {
                    void this.loadLabelRuntime();
                    return this.renderEmptyContent(attrsDefault);
                }
                const label = new this._LABEL_RUNTIME.Component(
                    {
                        classList: [],
                        styles: CoreObservable.App.computed((sizeName: any) => ({marginBlockEnd: UtilStyle.Css_Margin(sizeName)}), [CoreConfig.Settings.SizeName.observable()], this.getScope()),
                        prop_labelTitle: prop_labelTitle as any,
                        prop_labelTooltipDescription: prop_labelTooltipDescription as any,
                        prop_labelShow: true,
                    } as any,
                    {} as any,
                );
                return label.getReactiveElement() as CoreReactive.App;
            },
            () => this.renderEmptyContent(attrsDefault),
            this.getScope(),
        ) as any;
    }

    private loadLabelRuntime(): Promise<LabelRuntime | null> {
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
                if (!this._DISPOSED) console.error("ComponentInputListSelector could not load label runtime", error);
                return null;
            });

        return this._LABEL_RUNTIME_PROMISE;
    }


    /* ---------------------------------------------
       renderFormFloatMenu â€” Ù…Ù†ÙˆÛŒ Ø´Ù†Ø§ÙˆØ± Ø¨Ø§ ComponentPositionMenu
    --------------------------------------------- */
    protected renderFormFloatMenu(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const bind = this._COMPONENT_PROPS_BIND;

        const prop_menuBackgroundColor = data?.["prop_menuBackgroundColor"] ?? bind.prop_menuBackgroundColor;
        const prop_menuBorderColor     = data?.["prop_menuBorderColor"]     ?? bind.prop_menuBorderColor;
        const prop_widthBody           = data?.["prop_widthBody"]           ?? bind.prop_widthBody;
        const prop_heightBody          = data?.["prop_heightBody"]          ?? bind.prop_heightBody;

        this._REQUEST_OPEN_POSITION_MENU = () => {
            if (this._POSITION_MENU_INSTANCE || this._POSITION_MENU_OPEN_REQUESTED || this._DISPOSED) return;
            this._POSITION_MENU_OPEN_REQUESTED = true;
            void this.loadPositionMenuRuntime().then((runtime) => {
                if (!runtime || this._DISPOSED) {
                    this._POSITION_MENU_OPEN_REQUESTED = false;
                    return;
                }
                const instance = createPositionMenu(runtime);
                setTimeout(() => {
                    this._POSITION_MENU_OPEN_REQUESTED = false;
                    if (this._DISPOSED || !instance) return;
                    instance.getElement()
                        .querySelector<HTMLElement>('[data-part-name="part-formFloatMenu-selector"]')
                        ?.click();
                }, 0);
            }).catch((error) => {
                this._POSITION_MENU_OPEN_REQUESTED = false;
                if (!this._DISPOSED) console.error("ComponentInputListSelector could not open its position menu", error);
            });
        };
        const selectorContent = this.executeSchemaPart(Schemas.MAIN_FORM_FLOAT_MENU_ICON_LIST.part, {});
        const placeholder = CoreReactive.App.part("section", {
            className: ["d-block", "w-100", "h-100"],
            children: [selectorContent],
        });
        const menuContent = CoreObservable.App.computed((_runtimeVersion: number) => {
            const instance = this._POSITION_MENU_INSTANCE;
            return instance ? [instance.getReactiveElement()] : [placeholder];
        }, [this._POSITION_MENU_RUNTIME_READY], this.getScope());

        const createPositionMenu = (runtime: PositionMenuRuntime) => {
            if (this._POSITION_MENU_INSTANCE || this._DISPOSED) return this._POSITION_MENU_INSTANCE;
            const create = () => new runtime.Component(
                {
                    classList: [],
                    styles: CoreObservable.App.computed(
                        (sizeName: any) => {
                            const iconSize = UtilStyle.Css_IconSize(sizeName);
                            return {
                                display: "block",
                                width: iconSize,
                                height: iconSize,
                            };
                        },
                        [CoreConfig.Settings.SizeName.observable()],
                        this.getScope(),
                    ),
                    prop_structureClass: ["w-100", "h-100"],
                    prop_menuIsOpen: this.var_showPopup,
                    prop_menuBackgroundColor: prop_menuBackgroundColor as any,
                    prop_menuBorderColor: prop_menuBorderColor as any,
                    prop_menuSelector: selectorContent,
                    prop_menuBody: this.executeSchemaPart(Schemas.MAIN_FORM_FLOAT_MENU_CHECK_BOXES.part, {}),
                    prop_menuBodyWidth: prop_widthBody ?? "300px",
                    prop_menuBodyHeight: prop_heightBody ?? "300px",
                } as any,
                {
                    CLICK_OPEN: (event: Event) => {
                        event.preventDefault();
                        this.fn_onClickIcon(event);
                    },
                    CLICK_ACCEPT: (event: Event) => {
                        event.preventDefault();
                        this.fn_onClickAccept(event);
                        return true;
                    },
                    CLICK_REJECT: (event: Event) => {
                        event.preventDefault();
                        this.fn_onClickReject(event);
                    },
                } as any,
            );
            this._POSITION_MENU_INSTANCE = CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
                (child, childName) => {
                    if (child !== this) this.renderWorkflowChild(child, childName);
                },
                create,
                this.getComponentWorkflow(),
            );
            this._POSITION_MENU_RUNTIME_READY.set(this._POSITION_MENU_RUNTIME_READY.get() + 1);
            return this._POSITION_MENU_INSTANCE;
        };

        const host = CoreReactive.App.part("div", {
            attrs: { ...attrsDefault },
            className: ["position-relative"],
            styles: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "0 0 auto",
            },
            stylesBind: {
                width: CoreObservable.App.computed(
                    (sizeName: any) => {
                        return UtilStyle.Css_SizeCalc(
                            UtilStyle.Css_Padding(sizeName) as any,
                            UtilConst.Operation.ADD,
                            UtilStyle.Css_Height(sizeName) as any,
                            UtilConst.Operation.ADD,
                            UtilStyle.Css_Padding(sizeName) as any,
                        );
                    },
                    [CoreConfig.Settings.SizeName.observable()],
                    this.getScope(),
                ),
                height: CoreObservable.App.computed(
                    (sizeName: any) => {
                        return UtilStyle.Css_SizeCalc(
                            UtilStyle.Css_BorderWidth(sizeName) as any,
                            UtilConst.Operation.ADD,
                            UtilStyle.Css_Padding(sizeName) as any,
                            UtilConst.Operation.ADD,
                            UtilStyle.Css_Height(sizeName) as any,
                            UtilConst.Operation.ADD,
                            UtilStyle.Css_Padding(sizeName) as any,
                            UtilConst.Operation.ADD,
                            UtilStyle.Css_BorderWidth(sizeName) as any,
                        );
                    },
                    [CoreConfig.Settings.SizeName.observable()],
                    this.getScope(),
                ),
            },
            children: [menuContent as any],
        });
        host.getElement().addEventListener("click", () => {
            this._REQUEST_OPEN_POSITION_MENU?.();
        }, {capture: true});
        return host;
    }

    private loadPositionMenuRuntime(): Promise<PositionMenuRuntime | null> {
        if (this._POSITION_MENU_RUNTIME) return Promise.resolve(this._POSITION_MENU_RUNTIME);
        if (this._POSITION_MENU_RUNTIME_PROMISE) return this._POSITION_MENU_RUNTIME_PROMISE;

        this._POSITION_MENU_RUNTIME_PROMISE = import("../componentPositionMenu/runtime")
            .then((runtime) => {
                this._POSITION_MENU_RUNTIME_PROMISE = null;
                if (this._DISPOSED) return runtime;
                this._POSITION_MENU_RUNTIME = runtime;
                return runtime;
            })
            .catch((error) => {
                this._POSITION_MENU_RUNTIME_PROMISE = null;
                if (!this._DISPOSED) console.error("ComponentInputListSelector could not load position menu runtime", error);
                return null;
            });

        return this._POSITION_MENU_RUNTIME_PROMISE;
    }


    private loadListSelectedScrollerRuntime(): Promise<ListSelectedScrollerRuntime | null> {
        if (this._LIST_SELECTED_SCROLLER_RUNTIME) return Promise.resolve(this._LIST_SELECTED_SCROLLER_RUNTIME);
        if (this._LIST_SELECTED_SCROLLER_RUNTIME_PROMISE) return this._LIST_SELECTED_SCROLLER_RUNTIME_PROMISE;

        this._LIST_SELECTED_SCROLLER_RUNTIME_PROMISE = import("../componentListSelectedScroller/runtime")
            .then((runtime) => {
                this._LIST_SELECTED_SCROLLER_RUNTIME_PROMISE = null;
                if (this._DISPOSED) return runtime;
                this._LIST_SELECTED_SCROLLER_RUNTIME = runtime;
                this._LIST_SELECTED_SCROLLER_RUNTIME_READY.set(this._LIST_SELECTED_SCROLLER_RUNTIME_READY.get() + 1);
                return runtime;
            })
            .catch((error) => {
                this._LIST_SELECTED_SCROLLER_RUNTIME_PROMISE = null;
                if (!this._DISPOSED) console.error("ComponentInputListSelector could not load selected-list scroller runtime", error);
                return null;
            });

        return this._LIST_SELECTED_SCROLLER_RUNTIME_PROMISE;
    }


    /* ---------------------------------------------
       renderFormFloatMenuIconList â€” Ø¢ÛŒÚ©ÙˆÙ† Ø§Ù†ØªØ®Ø§Ø¨â€ŒÚ¯Ø±
    --------------------------------------------- */
    protected renderFormFloatMenuIconList(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const bind = this._COMPONENT_PROPS_BIND;
        const prop_icon               = data?.["prop_icon"]               ?? bind.prop_icon;
        const prop_backgroundColorIcon = data?.["prop_backgroundColorIcon"] ?? bind.prop_backgroundColorIcon;
        const prop_colorIcon          = data?.["prop_colorIcon"]          ?? bind.prop_colorIcon;

        const iconValue = CoreObservable.App.isObservable(prop_icon)
            ? (prop_icon as CoreObservable.App<UiIcons.IIconDefinition | null>).get()
            : prop_icon;
        const iconInstance = iconValue != null
            ? UiIcons.CreateIcon(iconValue as any, {size: CoreConfig.Settings.SizeName.observable()})
            : null;

        const iconStyles = CoreObservable.App.computed(
            (backgroundColor: string | null, color: string | null) => ({
                display: "flex",
                width: "100%",
                height: "100%",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                ...(backgroundColor ? {backgroundColor} : {}),
                ...(color ? {color} : {}),
            }),
            [prop_backgroundColorIcon, prop_colorIcon],
            this.getScope(),
        );

        return CoreReactive.App.i({
            className: ["position-relative", "w-100", "h-100"],
            styles: {outline: "none"},
            stylesBind: iconStyles as any,
            on: {
                click: (event: Event) => event.preventDefault(),
                mouseenter: (event: Event) => event.preventDefault(),
                mouseleave: (event: Event) => event.preventDefault(),
            },
            children: iconInstance ? [iconInstance as any] : [],
        });
    }


    /* ---------------------------------------------
       renderFormFloatMenuCheckBoxes â€” Ú†Ú©â€ŒØ¨Ø§Ú©Ø³â€ŒÙ‡Ø§ÛŒ Ø§Ù†ØªØ®Ø§Ø¨ Ø³ØªÙˆÙ†
    --------------------------------------------- */
    protected renderFormFloatMenuCheckBoxes(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const bind = this._COMPONENT_PROPS_BIND;
        const prop_titleAll  = data?.["prop_titleAll"]  ?? bind.prop_titleAll;
        const prop_draggable = data?.["prop_draggable"] ?? bind.prop_draggable;

        const placeholder = CoreReactive.App.part("div", {
            attrs: { ...attrsDefault },
            styles: {
                height: "100%",
            },
        });

        return CoreObservable.App.computed(
            (_runtimeVersion: number) => {
                const runtime = this._OPTIONS_RUNTIME;
                if (!runtime) return placeholder;

                return CoreReactive.App.part("div", {
                    attrs: { ...attrsDefault },
                    styles: {height: "100%"},
                    children: CoreObservable.App.computed(
                        (columns) => {
                            const checkBoxList = columns.map((col: ColumnItem) => ({
                                id: col.id,
                                title: col.title,
                            }));
                            const selectedIds = columns
                                .filter((c: ColumnItem) => c.selected)
                                .map((c: ColumnItem) => c.id);
                            const orderIds = selectedIds.slice();

                            const checkBox = new runtime.ComponentInputAgreementCheckBox(
                                {
                                    prop_name: "input-list-selector-checkboxes",
                                    prop_labelShow: false,
                                    prop_checkBoxOrderStatus: prop_draggable ?? true,
                                    prop_checkBoxList: checkBoxList,
                                    prop_value: selectedIds,
                                    prop_checkBoxOrder: orderIds,
                                    prop_checkBoxAllTitle: prop_titleAll ?? "Select All",
                                    prop_maxHeightItems: "none",
                                } as any,
                                {
                                    CLICK_ALL: (event: Event, _dataArgs: any, componentArgs: any) => {
                                        event.stopPropagation();
                                        const currentValue = componentArgs?.VALUE;
                                        const list = componentArgs?.LIST;
                                        if (Array.isArray(currentValue) && Array.isArray(list)) {
                                            const newOrder = list
                                                .filter((item: any) => currentValue.includes(item.id))
                                                .map((item: any) => item.id);
                                            this.var_tempOrder.set(newOrder);
                                        }
                                    },
                                    CLICK_ITEM: (event: Event, _dataArgs: any, componentArgs: any) => {
                                        event.stopPropagation();
                                        const currentValue = componentArgs?.VALUE;
                                        const list = componentArgs?.LIST;
                                        if (Array.isArray(currentValue) && Array.isArray(list)) {
                                            const newOrder = list
                                                .filter((item: any) => currentValue.includes(item.id))
                                                .map((item: any) => item.id);
                                            this.var_tempOrder.set(newOrder);
                                        }
                                    },
                                } as any,
                            );
                            this._checkBoxInstance = checkBox;
                            return [checkBox.getReactiveElement()];
                        },
                        [this.var_columns],
                        this.getScope(),
                    ),
                });
            },
            [this._OPTIONS_RUNTIME_READY],
            this.getScope(),
        ) as any;
    }


    /* ---------------------------------------------
       renderFormListSelected â€” Ø§Ø³Ú©Ø±ÙˆÙ„Ø± Ø¢ÛŒØªÙ…â€ŒÙ‡Ø§ÛŒ Ø§Ù†ØªØ®Ø§Ø¨â€ŒØ´Ø¯Ù‡
    --------------------------------------------- */
    protected renderFormListSelected(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const bind = this._COMPONENT_PROPS_BIND;
        const prop_showListSelected = data?.["prop_showListSelected"] ?? bind.prop_showListSelected;
        const workflowComposition = CoreComponents.Tools.Workflow.Capture_ComponentWorkflowComposition();

        return CoreObservable.App.conditionWhen(
            [prop_showListSelected],
            (statusShowListScroller) => !!statusShowListScroller,
            () => {
                return CoreReactive.App.part("div", {
                    attrs: { ...attrsDefault },
                    className: ["p-0", "m-0"],
                    styles: {
                        flex: "1",
                        minWidth: "0",
                    },
                    children: CoreObservable.App.computed(
                        (columns, _runtimeVersion) => {
                            const runtime = this._LIST_SELECTED_SCROLLER_RUNTIME;
                            if (!runtime) {
                                void this.loadListSelectedScrollerRuntime();
                                return [];
                            }

                            const selectedList = columns
                                .filter((c: ColumnItem) => c.selected)
                                .map((c: ColumnItem) => ({
                                    id: c.id,
                                    title: c.title,
                                    canDelete: true,
                                }));

                            const selectedIds = columns
                                .filter((c: ColumnItem) => c.selected)
                                .map((c: ColumnItem) => c.id);
                            const directionRtl = CoreConfig.Settings.DirectionRtl.observable();
                            const directionLtr = directionRtl.map((isRtl: boolean) => !isRtl, this.getScope());

                            const createScroller = () => new runtime.Component(
                                {
                                    classList: [],
                                    styles: {},
                                    prop_borderColor: UtilStyle.Css_Color(
                                        UtilConst.ColorMain.PRIMARY,
                                        UtilConst.ColorGrad.GRADE_1,
                                    ),
                                    prop_borderStyles: CoreObservable.App.computed(
                                        (sizeName: any) => ({
                                            height: UtilStyle.Css_SizeCalc(
                                                UtilStyle.Css_BorderWidth(sizeName) as any,
                                                UtilConst.Operation.ADD,
                                                UtilStyle.Css_Padding(sizeName) as any,
                                                UtilConst.Operation.ADD,
                                                UtilStyle.Css_Height(sizeName) as any,
                                                UtilConst.Operation.ADD,
                                                UtilStyle.Css_Padding(sizeName) as any,
                                                UtilConst.Operation.ADD,
                                                UtilStyle.Css_BorderWidth(sizeName) as any,
                                            ),
                                        }),
                                        [CoreConfig.Settings.SizeName.observable()],
                                        this.getScope(),
                                    ),
                                    prop_list: selectedList,
                                    prop_value: selectedIds,
                                    prop_borderTopLeftRadiusHas: directionRtl,
                                    prop_borderBottomLeftRadiusHas: directionRtl,
                                    prop_borderTopRightRadiusHas: directionLtr,
                                    prop_borderBottomRightRadiusHas: directionLtr,
                                } as any,
                                {
                                    DELETE_ITEM: (event: Event, dataArgs: any) => {
                                        this.fn_onDeleteSelectedItem(event, dataArgs);
                                    },
                                } as any,
                            );
                            const scroller = workflowComposition
                                ? CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(workflowComposition, createScroller)
                                : createScroller();

                            return [scroller.getReactiveElement()];
                        },
                        [this.var_columns, this._LIST_SELECTED_SCROLLER_RUNTIME_READY],
                        this.getScope(),
                    ),
                });
            },
            () => this.renderEmptyContent(attrsDefault),
            this.getScope(),
        ) as any;
    }


    /* ---------------------------------------------
       FUNCTIONs â€” Ù…Ù†Ø·Ù‚ Ø§Ø®ØªØµØ§ØµÛŒ
    --------------------------------------------- */

    private fn_onClickIcon(event: any) {
        void this.loadOptionsRuntime();

        if (this.var_showPopup.get()) {
            const columns = this.var_columns.get();
            const selectedIds = columns.filter(c => c.selected).map(c => c.id);
            this.var_tempOrder.set([...selectedIds]);
            this._columnsBackup = columns.map(c => ({ ...c }));
        }

        this.executeMethod("CLICK_ICON", event, {});
    }

    private loadOptionsRuntime(): Promise<typeof import("./OptionsRuntime") | null> {
        if (this._OPTIONS_RUNTIME) return Promise.resolve(this._OPTIONS_RUNTIME);
        if (this._OPTIONS_RUNTIME_PROMISE) return this._OPTIONS_RUNTIME_PROMISE;

        this._OPTIONS_RUNTIME_PROMISE = import("./OptionsRuntime")
            .then((runtime) => {
                this._OPTIONS_RUNTIME_PROMISE = null;
                if (this._DISPOSED) return runtime;
                this._OPTIONS_RUNTIME = runtime;
                this._OPTIONS_RUNTIME_READY.set(this._OPTIONS_RUNTIME_READY.get() + 1);
                return runtime;
            })
            .catch((error) => {
                this._OPTIONS_RUNTIME_PROMISE = null;
                console.error("ComponentInputListSelector could not load checkbox options", error);
                return null;
            });

        return this._OPTIONS_RUNTIME_PROMISE;
    }

    private fn_onClickAccept(event: any) {
        let tempOrder = this.var_tempOrder.get();

        if (this._checkBoxInstance) {
            const cbValue = this._checkBoxInstance.get("prop_value");
            const cbOrder = this._checkBoxInstance.get("prop_checkBoxOrder");
            if (Array.isArray(cbValue)) {
                const valueSet = new Set(cbValue);
                const orderSet = new Set(cbOrder);
                tempOrder = (Array.isArray(cbOrder) ? cbOrder : []).filter(
                    (id: string | number) => valueSet.has(id),
                );
                cbValue.forEach((id: string | number) => {
                    if (!orderSet.has(id)) tempOrder.push(id);
                });
            }
        }

        const columns = this.var_columns.get();
        const colMap = new Map(columns.map(c => [c.id, c]));
        const selectedSet = new Set(tempOrder);
        const orderedSelected: ColumnItem[] = tempOrder
            .map((id: string | number) => {
                const col = colMap.get(id);
                if (col) return { ...col, selected: true };
                return null;
            })
            .filter(Boolean) as ColumnItem[];
        const rest: ColumnItem[] = columns
            .filter(c => !selectedSet.has(c.id))
            .map(c => ({ ...c, selected: false }));
        const newColumns: ColumnItem[] = [...orderedSelected, ...rest];

        this.var_columns.set(newColumns);
        this.set("prop_columns", newColumns);

        this.var_showPopup.set(false);
        this.executeMethod("CLICK_ACCEPT", event, {});
        this.executeMethod("CALLBACK_COL_SELECTOR", event, {});

        this.var_tempOrder.set([]);
    }

    private fn_onClickReject(event: any) {
        if (this._columnsBackup.length > 0) {
            const restored = this._columnsBackup.map(c => ({ ...c }));
            this.var_columns.set(restored);
            this.set("prop_columns", restored);
        }
        this.var_tempOrder.set([]);
        this.var_showPopup.set(false);

        this.executeMethod("CLICK_REJECT", event, {});
    }

    private fn_onDeleteSelectedItem(event: any, dataArgs: any) {
        const itemId = dataArgs?.ID;
        const columns = this.var_columns.get();

        const newColumns: ColumnItem[] = columns.map(col => {
            if (col.id === itemId) {
                return { ...col, selected: false };
            }
            return col;
        });

        this.var_columns.set(newColumns);
        this.set("prop_columns", newColumns);

        this.executeMethod("DELETE_SELECTED_ITEM", event, {});
    }

}
