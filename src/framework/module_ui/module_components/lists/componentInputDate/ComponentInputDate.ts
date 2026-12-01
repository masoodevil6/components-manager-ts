import * as Core from "@/core";
import * as CoreConfig from "@/core_configs";
import * as CoreComponents from "@/core_components";
import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import * as CoreLanguage from "@/core_languages";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import {toGregorian, toJalaali} from "jalaali-js";
import {PartAttrDefault} from "@/core_components";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import {ComponentInputDateBase} from "./ComponentInputDateBase";
import {InputDateType, PropsConfigType} from "./Props";
import {TableSelectedType} from "../componentTable/Props";
import {Schemas} from "./Schemas";
import {MethodsConfigType} from "./Methods";
import {createInputDateStep} from "./Step";
import {Keys} from "../../../module_categories/languages/keys/components/inputDate";

type InputDateRuntime = {
    PositionMenu: typeof import("../componentPositionMenu/runtime");
    Border: typeof import("../componentBorder/runtime");
    Label: typeof import("../componentLabel/runtime");
    Icon: typeof import("../componentIcon/runtime");
    InputSimple: typeof import("../componentInputSimple/runtime");
    InputCheckBox: typeof import("../componentInputCheckBox/runtime");
    InputSelectOption: typeof import("../componentInputSelectOption/runtime");
    Table: typeof import("../componentTable/runtime");
    IconFactory: typeof import("../../../module_icons/basic/methods");
    DateIcon: typeof import("../../../module_icons/src/inputCalender/Definition");
};

type WorkflowChild = {dispose?: () => void; disposeStep?: () => void};

export class ComponentInputDate extends ComponentInputDateBase<ReturnType<typeof createInputDateStep>> {
    private _RUNTIME: InputDateRuntime | null = null;
    private _RUNTIME_PROMISE: Promise<InputDateRuntime | null> | null = null;
    private readonly _RUNTIME_READY = new CoreObservable.App(0);
    private readonly _CHILDREN: WorkflowChild[] = [];
    private _POSITION_MENU: any = null;
    private _HEADER_LABEL: any = null;
    private _HEADER_BORDER: any = null;
    private _HEADER_ICON: any = null;
    private _HEADER_INPUT: any = null;
    private _HEADER_CHECKBOX: any = null;
    private _HEADER_CONTROLS: CoreReactive.App | null = null;
    private _HEADER: CoreReactive.App | null = null;
    private _MENU_SECTION_ONE_BORDER: any = null;
    private _MENU_SECTION_ONE_LEFT_BORDER: any = null;
    private _MENU_SECTION_ONE_RIGHT_BORDER: any = null;
    private _YEAR_SELECT: any = null;
    private _MONTH_SELECT: any = null;
    private _CALENDAR_TYPE: CoreObservable.App<InputDateType> | null = null;
    private _SELECTED_YEAR: CoreObservable.App<number | null> | null = null;
    private _SELECTED_MONTH: CoreObservable.App<number | null> | null = null;
    private _MENU_SECTION_TWO_BORDER: any = null;
    private _CALENDAR_TABLE: any = null;
    private _DISPOSED = false;

    constructor(
        config?: Partial<StructurePropsType & PropsConfigType>,
        methods?: MethodsConfigType<ComponentInputDate>,
        identity?: {unique?: any; emit?: any; events?: Record<string, any> | null},
    ) {
        super(identity, createInputDateStep());
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
    }

    dispose(): void {
        if (this._DISPOSED) return;
        this._DISPOSED = true;
        this._CHILDREN.forEach((child) => child.dispose ? child.dispose() : child.disposeStep?.());
        this._CHILDREN.length = 0;
        this._POSITION_MENU = null;
        this._HEADER_LABEL = null;
        this._HEADER_BORDER = null;
        this._HEADER_ICON = null;
        this._HEADER_INPUT = null;
        this._HEADER_CHECKBOX = null;
        this._HEADER_CONTROLS = null;
        this._HEADER = null;
        this._MENU_SECTION_ONE_BORDER = null;
        this._MENU_SECTION_ONE_LEFT_BORDER = null;
        this._MENU_SECTION_ONE_RIGHT_BORDER = null;
        this._YEAR_SELECT = null;
        this._MONTH_SELECT = null;
        this._CALENDAR_TYPE = null;
        this._SELECTED_YEAR = null;
        this._SELECTED_MONTH = null;
        this._MENU_SECTION_TWO_BORDER = null;
        this._CALENDAR_TABLE = null;
        this._RUNTIME_PROMISE = null;
        this.getScope().dispose();
        this.disposeStep();
    }

    override renderContentComponent(
        _attrsDefault: PartAttrDefault,
        _data: Record<string, CoreObservable.App<any>>,
    ): CoreReactive.App {
        return this.executeSchemaPart(Schemas.MAIN.part, {});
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
            case Schemas.MAIN.part:
                return this.renderMain(attrsDefault);
            case Schemas.HEADER.part:
                return this.renderHeader(attrsDefault);
            case Schemas.HEADER_CONTROLS.part:
                return this.renderHeaderControls(attrsDefault, data);
            case Schemas.MENU_PLACEHOLDER.part:
                return this.renderMenuPlaceholder(attrsDefault);
            default:
                return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }

    private renderMain(attrs: PartAttrDefault): CoreReactive.App {
        return CoreObservable.App.computed(() => {
            const runtime = this._RUNTIME;
            if (!runtime) {
                void this.loadRuntime();
                return CoreReactive.App.part("section", {
                    attrs: {...attrs},
                    className: ["d-block", "w-100"],
                });
            }

            if (!this._POSITION_MENU) {
                const selector = this.executeSchemaPart(Schemas.HEADER.part, {});
                this._POSITION_MENU = this.createWorkflowChild(
                    Core.Dictionary.WorkflowNodeNames.inputDatePositionMenu,
                    () => new runtime.PositionMenu.Component({
                        classList: ["position-relative", "d-block", "w-100"],
                        prop_structureClass: ["w-100"],
                        prop_menuSelector: selector,
                        prop_menuBody: "",
                        prop_menuBodyWidth: "100%",
                        prop_menuBackgroundColor_body: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
                        prop_menuBtnAcceptHas: true,
                        prop_menuBtnRejectHas: true,
                    } as any, {} as any),
                );
                this._POSITION_MENU.set(
                    "prop_menuBody",
                    this.executeSchemaPart(Schemas.MENU_PLACEHOLDER.part, {}),
                );
            }

            return CoreReactive.App.part("section", {
                attrs: {...attrs},
                className: ["d-block", "w-100"],
                children: [this._POSITION_MENU.getReactiveElement()],
            });
        }, [this._RUNTIME_READY], this.getScope()) as any;
    }

    private renderHeader(attrs: PartAttrDefault): CoreReactive.App {
        if (!this._HEADER) {
            const runtime = this._RUNTIME;
            if (!runtime) return CoreReactive.App.part("section", {attrs: {...attrs}});
            this._HEADER_LABEL = this.createWorkflowChild(
                Core.Dictionary.WorkflowNodeNames.inputDateHeaderLabel,
                () => new runtime.Label.Component({
                    prop_labelTitle: CoreLanguage.App.translate(Keys.category.components.inputDate.texts.label).get(),
                    classList: ["d-block"],
                    styles: {marginBlockEnd: UtilStyle.Css_Margin(CoreConfig.Settings.SizeName.get())},
                } as any, {} as any),
            );
            const controls = this.executeSchemaPart(Schemas.HEADER_CONTROLS.part, {});
            this._HEADER = CoreReactive.App.part("section", {
                attrs: {...attrs},
                className: ["d-flex", "flex-column", "w-100"],
                children: [this._HEADER_LABEL.getReactiveElement(), controls],
            });
        }
        return this._HEADER;
    }

    private renderHeaderControls(attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        if (!this._HEADER_CONTROLS) {
            const runtime = this._RUNTIME;
            if (!runtime) return CoreReactive.App.part("section", {attrs: {...attrs}});
            const bind = this._COMPONENT_PROPS_BIND;
            const iconShow = data?.["prop_iconShow"] ?? bind.prop_iconShow;
            const directionRtl = CoreConfig.Settings.DirectionRtl.observable();
            const leftBorderRadiusHas = CoreObservable.App.computed(
                (isRtl: boolean, showIcon: boolean) => !isRtl && !showIcon,
                [directionRtl, iconShow],
                this.getScope(),
            );
            const rightBorderRadiusHas = CoreObservable.App.computed(
                (isRtl: boolean, showIcon: boolean) => isRtl && !showIcon,
                [directionRtl, iconShow],
                this.getScope(),
            );
            const sizeName = CoreConfig.Settings.SizeName.observable();
            const iconBoxSize = CoreObservable.App.computed((size) => UtilStyle.Css_SizeCalc(
                UtilStyle.Css_Padding(size) as any,
                UtilConst.Operation.ADD,
                UtilStyle.Css_Height(size) as any,
                UtilConst.Operation.ADD,
                UtilStyle.Css_Padding(size) as any,
            ), [sizeName], this.getScope());
            const iconContainerStyles = CoreObservable.App.computed((boxSize, showIcon) => ({
                display: showIcon ? "block" : "none",
                width: boxSize,
                direction: "ltr",
                height: boxSize,
                flex: "0 0 auto",
                textAlign: "center",
            }), [iconBoxSize, iconShow], this.getScope());
            const iconElementStyles = CoreObservable.App.computed((boxSize) => ({
                outline: "none",
                cursor: "pointer",
                margin: "auto",
                width: boxSize,
                height: boxSize,
                lineHeight: boxSize,
                color: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
            }), [iconBoxSize], this.getScope());
            const borderStyles = CoreObservable.App.computed((size) => ({
                display: "flex",
                flexDirection: "row",
                alignItems: "stretch",
                height: UtilStyle.Css_SizeCalc(
                    UtilStyle.Css_Padding(size) as any,
                    UtilConst.Operation.ADD,
                    UtilStyle.Css_Height(size) as any,
                    UtilConst.Operation.ADD,
                    UtilStyle.Css_Padding(size) as any,
                ),
            }), [sizeName], this.getScope());
            this._HEADER_BORDER = this.createWorkflowChild(
                Core.Dictionary.WorkflowNodeNames.inputDateHeaderControlsBorder,
                () => new runtime.Border.Component({
                    prop_content: CoreReactive.App.part("section", {}),
                    prop_borderColor: null,
                    prop_borderColor_hover: null,
                    prop_contentBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1),
                    prop_borderClass: ["position-relative", "d-block", "w-100"],
                    prop_borderStyles: borderStyles,
                } as any, {} as any),
            );
            const prop_icon = runtime.IconFactory.CreateIcon(runtime.DateIcon.Definition, {
                size: 24,
                scope: this.getScope(),
            });
            this._HEADER_ICON = this.createWorkflowChildFor(
                this._HEADER_BORDER,
                Core.Dictionary.WorkflowNodeNames.inputDateHeaderIcon,
                () => new runtime.Icon.Component({
                    prop_icon,
                    styles: iconContainerStyles,
                    prop_iconStyles: iconElementStyles,
                } as any, {} as any),
            );
            this._HEADER_INPUT = this.createWorkflowChildFor(
                this._HEADER_BORDER,
                Core.Dictionary.WorkflowNodeNames.inputDateHeaderInput,
                () => new runtime.InputSimple.Component({
                    prop_inputBorderTopLeftRadiusHas: leftBorderRadiusHas,
                    prop_inputBorderBottomLeftRadiusHas: leftBorderRadiusHas,
                    prop_inputBorderTopRightRadiusHas: rightBorderRadiusHas,
                    prop_inputBorderBottomRightRadiusHas: rightBorderRadiusHas,
                    styles: CoreObservable.App.computed((sizeName: any, showIcon: boolean) => {
                        const padding = UtilStyle.Css_Padding(sizeName) as any;
                        const checkboxWidth = UtilStyle.Css_SizeCalc(
                            padding,
                            UtilConst.Operation.ADD,
                            UtilStyle.Css_Height(sizeName) as any,
                            UtilConst.Operation.ADD,
                            padding,
                        );
                        const iconWidth = UtilStyle.Css_SizeCalc(
                            UtilStyle.Css_IconSize(sizeName) as any,
                            UtilConst.Operation.ADD,
                            padding,
                            UtilConst.Operation.ADD,
                            padding,
                        );
                        const width = showIcon && prop_icon != null
                            ? UtilStyle.Css_SizeCalc("100%" as any, UtilConst.Operation.MINUS, checkboxWidth as any, UtilConst.Operation.MINUS, iconWidth as any)
                            : UtilStyle.Css_SizeCalc("100%" as any, UtilConst.Operation.MINUS, checkboxWidth as any);
                        return {width, minWidth: UtilStyle.Css_SizeUnit(0, UtilConst.Units.PERCENT), flex: "0 0 auto"};
                    }, [CoreConfig.Settings.SizeName.observable(), iconShow], this.getScope()),
                } as any, {} as any),
            );
            this._HEADER_CHECKBOX = this.createWorkflowChildFor(
                this._HEADER_BORDER,
                Core.Dictionary.WorkflowNodeNames.inputDateHeaderCheckBox,
                () => {
                    const checkbox = new runtime.InputCheckBox.Component({} as any, {
                        CLICK: () => {
                            if (this._POSITION_MENU?.get("prop_menuIsOpen")) {
                                this._POSITION_MENU.closeMenu();
                            }
                        },
                    } as any);
                    (checkbox.getElement() as HTMLElement | null)?.setAttribute("data-float-menu-trigger-ignore", "");
                    return checkbox;
                },
            );
            const section = CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
                (component: any, childName?: string) => {
                    if (component !== this._HEADER_BORDER) {
                        this._HEADER_BORDER.renderWorkflowChild(component, childName);
                    }
                },
                () => CoreReactive.App.part("section", {
                    attrs: {...attrs},
                    className: ["d-flex", "w-100"],
                    styles: {display: "flex", flexDirection: "row", alignItems: "stretch", height: "100%"},
                    children: [
                        this._HEADER_ICON.getReactiveElement(),
                        this._HEADER_INPUT.getReactiveElement(),
                        this._HEADER_CHECKBOX.getReactiveElement(),
                    ],
                }),
                this._HEADER_BORDER.getComponentWorkflow(),
            );
            this._HEADER_BORDER.set("prop_content", section);
            this._HEADER_CONTROLS = this._HEADER_BORDER.getReactiveElement() as CoreReactive.App;
        }
        return this._HEADER_CONTROLS;
    }

    private renderMenuPlaceholder(attrs: PartAttrDefault): CoreReactive.App {
        const runtime = this._RUNTIME;
        if (!runtime) return CoreReactive.App.part("section", {attrs: {...attrs}});

        if (!this._MENU_SECTION_ONE_BORDER) {
            this._MENU_SECTION_ONE_BORDER = this.createWorkflowChildFor(
                this._POSITION_MENU,
                Core.Dictionary.WorkflowNodeNames.inputDateMenuSectionOneBorder,
                () => new runtime.Border.Component({
                    prop_content: CoreReactive.App.part("section", {
                        attrs: {"data-part-name": "part-input-date-menu-section-1"},
                        className: ["d-flex", "w-100"],
                        styles: {display: "flex", flexDirection: "row", width: "100%"},
                        children: [],
                    }),
                    prop_borderColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                    prop_contentBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                    prop_borderBottomLeftRadiusHas: false,
                    prop_borderBottomRightRadiusHas: false,
                    prop_borderBottomHas: false,
                    prop_borderClass: ["d-block", "w-100"],
                } as any, {} as any),
            );
        }

        if (!this._MENU_SECTION_ONE_LEFT_BORDER) {
            this._MENU_SECTION_ONE_LEFT_BORDER = this.createWorkflowChildFor(
                this._MENU_SECTION_ONE_BORDER,
                Core.Dictionary.WorkflowNodeNames.inputDateMenuSectionOneLeftBorder,
                () => new runtime.Border.Component({
                    prop_workflowChildName: Core.Dictionary.WorkflowNodeNames.inputDateMenuSectionOneLeftBorder,
                    prop_content: CoreReactive.App.part("section", {
                        attrs: {"data-part-name": "part-input-date-menu-section-1-left"},
                        className: ["d-block", "w-100"],
                        children: ["Hello World"],
                    }),
                    prop_borderColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                    prop_contentBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
                    prop_width: "100%",
                    prop_borderTopLeftRadiusHas: true,
                    prop_borderTopRightRadiusHas: true,
                    prop_borderBottomLeftRadiusHas: true,
                    prop_borderBottomRightRadiusHas: true,
                    prop_borderTopHas: true,
                    prop_borderBottomHas: true,
                    prop_borderLeftHas: true,
                    prop_borderRightHas: true,
                    prop_borderStyles: {boxSizing: "border-box", minWidth: "0"},
                    prop_borderClass: ["d-block", "w-100"],
                } as any, {} as any),
            );
        }

        if (!this._MENU_SECTION_ONE_RIGHT_BORDER) {
            this._MENU_SECTION_ONE_RIGHT_BORDER = this.createWorkflowChildFor(
                this._MENU_SECTION_ONE_BORDER,
                Core.Dictionary.WorkflowNodeNames.inputDateMenuSectionOneRightBorder,
                () => new runtime.Border.Component({
                    prop_workflowChildName: Core.Dictionary.WorkflowNodeNames.inputDateMenuSectionOneRightBorder,
                    prop_content: CoreReactive.App.part("section", {
                        attrs: {"data-part-name": "part-input-date-menu-section-1-right"},
                        className: ["d-block", "w-100"],
                        children: ["Hello World"],
                    }),
                    prop_borderColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                    prop_contentBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
                    prop_width: "100%",
                    prop_borderTopLeftRadiusHas: true,
                    prop_borderTopRightRadiusHas: true,
                    prop_borderBottomLeftRadiusHas: true,
                    prop_borderBottomRightRadiusHas: true,
                    prop_borderTopHas: true,
                    prop_borderBottomHas: true,
                    prop_borderLeftHas: true,
                    prop_borderRightHas: true,
                    prop_borderStyles: {boxSizing: "border-box", minWidth: "0"},
                    prop_borderClass: ["d-block", "w-100"],
                } as any, {} as any),
            );
        }

        if (!this._YEAR_SELECT || !this._MONTH_SELECT) {
            const bind = this._COMPONENT_PROPS_BIND;
            const directionRtl = CoreConfig.Settings.DirectionRtl.observable();
            const language = CoreConfig.Settings.Language.observable();
            const calendarType = CoreObservable.App.computed(
                (requestedType: InputDateType | null, isRtl: boolean) => requestedType ?? (isRtl ? InputDateType.SOLAR : InputDateType.GREGORIAN),
                [bind.prop_type, directionRtl],
                this.getScope(),
            );
            const yearOptions = CoreObservable.App.computed(
                (type: InputDateType, currentLanguage: any) => this.getYearOptions(type, currentLanguage),
                [calendarType, language],
                this.getScope(),
            );
            const monthOptions = CoreObservable.App.computed(
                (type: InputDateType, currentLanguage: any) => this.getMonthOptions(type, currentLanguage),
                [calendarType, language],
                this.getScope(),
            );
            const selectedYear = new CoreObservable.App<number | null>(this.getCurrentYear(calendarType.get()));
            const selectedMonth = new CoreObservable.App<number | null>(this.getCurrentMonth(calendarType.get()));
            this._CALENDAR_TYPE = calendarType;
            this._SELECTED_YEAR = selectedYear;
            this._SELECTED_MONTH = selectedMonth;
            calendarType.subscribe((type) => {
                selectedYear.set(this.getCurrentYear(type));
                selectedMonth.set(this.getCurrentMonth(type));
            }, this.getScope());

            if (!this._YEAR_SELECT) {
                const childName = Core.Dictionary.WorkflowNodeNames.inputDateYearSelect;
                this._YEAR_SELECT = this.createWorkflowChildFor(
                    this._MENU_SECTION_ONE_LEFT_BORDER,
                    childName,
                    () => new runtime.InputSelectOption.Component({
                        prop_workflowChildName: childName,
                        classList: ["d-block", "w-100"],
                        prop_structureClass: ["w-100"],
                        prop_name: null,
                        prop_labelShow: false,
                        prop_placeholder: CoreLanguage.App.translate(Keys.category.components.inputDate.texts.year).get(),
                        prop_itemSelected: selectedYear,
                        prop_options: yearOptions,
                        prop_backgroundColorForm: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
                        prop_inputStyles: CoreObservable.App.computed(
                            (sizeName: UtilConst.Sizes) => ({padding: UtilStyle.Css_Padding(sizeName)}),
                            [CoreConfig.Settings.SizeName.observable()],
                            this.getScope(),
                        ),
                    } as any, {
                        SELECT_CHANGE: (_event: Event, _dataArgs: any, componentArgs: any) => {
                            const value = componentArgs?.VALUE;
                            selectedYear.set(value == null ? null : Number(value));
                        },
                    } as any),
                );
                const yearSelectContent = CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
                    (component: any, nestedName?: string) => {
                        if (component !== this._MENU_SECTION_ONE_LEFT_BORDER) {
                            this._MENU_SECTION_ONE_LEFT_BORDER.renderWorkflowChild(component, nestedName ?? childName);
                        }
                    },
                    () => CoreReactive.App.part("section", {
                        attrs: {"data-part-name": "part-input-date-year-select-content"},
                        className: ["d-block", "w-100"],
                        children: [this._YEAR_SELECT.getReactiveElement()],
                    }),
                    this._MENU_SECTION_ONE_LEFT_BORDER.getComponentWorkflow(),
                );
                this._MENU_SECTION_ONE_LEFT_BORDER.set("prop_content", yearSelectContent);
            }

            if (!this._MONTH_SELECT) {
                const childName = Core.Dictionary.WorkflowNodeNames.inputDateMonthSelect;
                this._MONTH_SELECT = this.createWorkflowChildFor(
                    this._MENU_SECTION_ONE_RIGHT_BORDER,
                    childName,
                    () => new runtime.InputSelectOption.Component({
                        prop_workflowChildName: childName,
                        classList: ["d-block", "w-100"],
                        prop_structureClass: ["w-100"],
                        prop_name: null,
                        prop_labelShow: false,
                        prop_placeholder: CoreLanguage.App.translate(Keys.category.components.inputDate.texts.month).get(),
                        prop_itemSelected: selectedMonth,
                        prop_options: monthOptions,
                        prop_backgroundColorForm: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
                        prop_inputStyles: CoreObservable.App.computed(
                            (sizeName: UtilConst.Sizes) => ({padding: UtilStyle.Css_Padding(sizeName)}),
                            [CoreConfig.Settings.SizeName.observable()],
                            this.getScope(),
                        ),
                    } as any, {
                        SELECT_CHANGE: (_event: Event, _dataArgs: any, componentArgs: any) => {
                            const value = componentArgs?.VALUE;
                            selectedMonth.set(value == null ? null : Number(value));
                        },
                    } as any),
                );
                const monthSelectContent = CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
                    (component: any, nestedName?: string) => {
                        if (component !== this._MENU_SECTION_ONE_RIGHT_BORDER) {
                            this._MENU_SECTION_ONE_RIGHT_BORDER.renderWorkflowChild(component, nestedName ?? childName);
                        }
                    },
                    () => CoreReactive.App.part("section", {
                        attrs: {"data-part-name": "part-input-date-month-select-content"},
                        className: ["d-block", "w-100"],
                        children: [this._MONTH_SELECT.getReactiveElement()],
                    }),
                    this._MENU_SECTION_ONE_RIGHT_BORDER.getComponentWorkflow(),
                );
                this._MENU_SECTION_ONE_RIGHT_BORDER.set("prop_content", monthSelectContent);
            }
        }

        const sectionOneContent = CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
            (component: any, childName?: string) => {
                if (component !== this._MENU_SECTION_ONE_BORDER) {
                    this._MENU_SECTION_ONE_BORDER.renderWorkflowChild(
                        component,
                        childName ?? component.get?.("prop_workflowChildName"),
                    );
                }
            },
            () => CoreReactive.App.part("section", {
                attrs: {"data-part-name": "part-input-date-menu-section-1"},
                className: ["d-flex", "w-100"],
                styles: {display: "flex", flexDirection: "row", width: "100%"},
                children: [
                    CoreReactive.App.part("section", {
                        attrs: {"data-part-name": "part-input-date-menu-section-1-left-container"},
                        className: ["d-block"],
                        styles: {width: "50%", flex: "0 0 50%", minWidth: "0", boxSizing: "border-box"},
                        children: [this._MENU_SECTION_ONE_LEFT_BORDER.getReactiveElement()],
                    }),
                    CoreReactive.App.part("section", {
                        attrs: {"data-part-name": "part-input-date-menu-section-1-right-container"},
                        className: ["d-block"],
                        styles: {width: "50%", flex: "0 0 50%", minWidth: "0", boxSizing: "border-box"},
                        children: [this._MENU_SECTION_ONE_RIGHT_BORDER.getReactiveElement()],
                    }),
                ],
            }),
            this._MENU_SECTION_ONE_BORDER.getComponentWorkflow(),
        );
        this._MENU_SECTION_ONE_BORDER.set("prop_content", sectionOneContent);

        if (!this._MENU_SECTION_TWO_BORDER) {
            this._MENU_SECTION_TWO_BORDER = this.createWorkflowChildFor(
                this._POSITION_MENU,
                Core.Dictionary.WorkflowNodeNames.inputDateMenuSectionTwoBorder,
                () => new runtime.Border.Component({
                    prop_content: CoreReactive.App.part("section", {
                        attrs: {"data-part-name": "part-input-date-menu-section-2"},
                        className: ["d-block", "w-100"],
                        styles: {minHeight: "0", overflow: "hidden"},
                    }),
                    prop_borderColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                    prop_contentBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
                    prop_borderTopLeftRadiusHas: false,
                    prop_borderTopRightRadiusHas: false,
                    prop_borderClass: ["d-block", "w-100"],
                    prop_borderStyles: {boxSizing: "border-box", overflow: "hidden"},
                } as any, {} as any),
            );
        }

        if (!this._CALENDAR_TABLE && this._CALENDAR_TYPE && this._SELECTED_YEAR && this._SELECTED_MONTH) {
            const language = CoreConfig.Settings.Language.observable();
            const calendarHeaders = CoreObservable.App.computed(
                (type: InputDateType, currentLanguage: any) => this.getWeekdayHeaders(type, currentLanguage),
                [this._CALENDAR_TYPE, language],
                this.getScope(),
            );
            const calendarRows = CoreObservable.App.computed(
                (type: InputDateType, year: number | null, month: number | null, currentLanguage: any) => this.getCalendarRows(
                    type,
                    year ?? this.getCurrentYear(type),
                    month ?? this.getCurrentMonth(type),
                    currentLanguage,
                ),
                [this._CALENDAR_TYPE, this._SELECTED_YEAR, this._SELECTED_MONTH, language],
                this.getScope(),
            );
            const childName = Core.Dictionary.WorkflowNodeNames.inputDateCalendarTable;
            this._CALENDAR_TABLE = this.createWorkflowChildFor(
                this._MENU_SECTION_TWO_BORDER,
                childName,
                () => new runtime.Table.Component({
                    prop_workflowChildName: childName,
                    prop_size: CoreConfig.Settings.SizeName.observable(),
                    prop_order: ["day_0", "day_1", "day_2", "day_3", "day_4", "day_5", "day_6"],
                    prop_header: calendarHeaders,
                    prop_data: calendarRows,
                    prop_valueType: TableSelectedType.COL,
                    prop_valueCol_backgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1),
                    prop_valueCol_textColor: UtilStyle.Css_Color(UtilConst.ColorMain.DARK, UtilConst.ColorGrad.GRADE_1),
                    prop_hasColNumber: false,
                    prop_hasColSelector: false,
                    prop_doColSelector: false,
                    prop_tableClass: ["table", "table-sm", "table-borderless", "m-0", "w-100"],
                    prop_tableStyles: {width: "100%", tableLayout: "fixed", marginBottom: "0"},
                    prop_tableBorderless: true,
                    prop_tableHeadStyles: {
                        backgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
                        color: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                        verticalAlign: "middle",
                    },
                    prop_tableItemHeadStyles: {
                        padding: UtilStyle.Css_Padding(UtilConst.Sizes.S),
                        backgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
                        color: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                        fontSize: UtilStyle.Css_FontSize(UtilConst.Sizes.S),
                        fontWeight: "600",
                        textAlign: "center",
                        border: `${UtilStyle.Css_BorderWidth(UtilConst.Sizes.S)} solid ${UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1)}`,
                    },
                    prop_tableItemBodyClass: ["text-center"],
                    prop_tableItemBodyStyles: {
                        padding: UtilStyle.Css_Padding(UtilConst.Sizes.S),
                        color: UtilStyle.Css_Color(UtilConst.ColorMain.DARK, UtilConst.ColorGrad.GRADE_1),
                        backgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                        fontSize: UtilStyle.Css_FontSize(UtilConst.Sizes.S),
                        lineHeight: UtilStyle.Css_Height(UtilConst.Sizes.S),
                        boxSizing: "border-box",
                    },
                    prop_tableItemBodyHoverStyles: {
                        backgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_5),
                    },
                } as any, {} as any),
            );
            const tableContent = CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
                (component: any, nestedName?: string) => {
                    if (component !== this._MENU_SECTION_TWO_BORDER) {
                        this._MENU_SECTION_TWO_BORDER.renderWorkflowChild(component, nestedName ?? childName);
                    }
                },
                () => CoreReactive.App.part("section", {
                    attrs: {"data-part-name": "part-input-date-calendar"},
                    className: ["d-block", "w-100"],
                    styles: {minHeight: "0", overflow: "hidden"},
                    children: [this._CALENDAR_TABLE.getReactiveElement()],
                }),
                this._MENU_SECTION_TWO_BORDER.getComponentWorkflow(),
            );
            this._MENU_SECTION_TWO_BORDER.set("prop_content", tableContent);
        }

        return CoreReactive.App.part("section", {
            attrs: {...attrs},
            className: ["d-flex", "flex-column", "w-100"],
            children: [
                this._MENU_SECTION_ONE_BORDER.getReactiveElement(),
                this._MENU_SECTION_TWO_BORDER.getReactiveElement(),
            ],
        });
    }

    private getIntlLocale(language: any): string {
        const code = typeof language?.code === "string" ? language.code.trim() : "";
        if (/^fa(?:-|$)/i.test(code)) return code.includes("-") ? code : "fa-IR";
        if (/^en(?:-|$)/i.test(code)) return code.includes("-") ? code : "en-US";
        if (!code) return "en-US";
        try {
            new Intl.DateTimeFormat(code);
            return code;
        } catch {
            return "en-US";
        }
    }

    private getCurrentYear(type: InputDateType): number {
        const now = new Date();
        return type === InputDateType.SOLAR ? toJalaali(now).jy : now.getFullYear();
    }

    private getCurrentMonth(type: InputDateType): number {
        const now = new Date();
        return type === InputDateType.SOLAR ? toJalaali(now).jm : now.getMonth() + 1;
    }

    private getYearOptions(type: InputDateType, language: any): Array<{id: number; name: string}> {
        const currentYear = this.getCurrentYear(type);
        const numberFormat = new Intl.NumberFormat(this.getIntlLocale(language), {useGrouping: false});
        return Array.from({length: 101}, (_value, index) => {
            const year = currentYear - index;
            return {id: year, name: numberFormat.format(year)};
        });
    }

    private getMonthOptions(type: InputDateType, language: any): Array<{id: number; name: string}> {
        const locale = this.getIntlLocale(language);
        const calendar = type === InputDateType.SOLAR ? "persian" : "gregory";
        const numericFormatter = new Intl.DateTimeFormat(locale, {
            calendar,
            month: "numeric",
            numberingSystem: "latn",
            timeZone: "UTC",
        });
        const nameFormatter = new Intl.DateTimeFormat(locale, {
            calendar,
            month: "long",
            timeZone: "UTC",
        });
        const names = new Map<number, string>();

        // Sample several dates per Gregorian month so every calendar month is represented.
        for (let gregorianMonth = 0; gregorianMonth < 12; gregorianMonth += 1) {
            for (const day of [1, 15, 28]) {
                const date = new Date(Date.UTC(2025, gregorianMonth, day));
                const monthPart = numericFormatter.formatToParts(date).find((part) => part.type === "month")?.value;
                const monthId = Number(monthPart);
                if (Number.isInteger(monthId) && monthId >= 1 && monthId <= 12 && !names.has(monthId)) {
                    names.set(monthId, nameFormatter.format(date));
                }
            }
        }

        const numberFormat = new Intl.NumberFormat(locale, {useGrouping: false});
        return Array.from({length: 12}, (_value, index) => {
            const month = index + 1;
            return {id: month, name: names.get(month) ?? numberFormat.format(month)};
        });
    }

    private getWeekdayHeaders(type: InputDateType, language: any): Array<{id: string; content: string}> {
        const locale = this.getIntlLocale(language);
        const calendar = type === InputDateType.SOLAR ? "persian" : "gregory";
        const formatter = new Intl.DateTimeFormat(locale, {calendar, weekday: "short", timeZone: "UTC"});
        // The old Jalali calendar starts on Saturday; Gregorian starts on Sunday.
        const firstDay = type === InputDateType.SOLAR ? 6 : 0;
        const sunday = Date.UTC(2023, 0, 1);
        return Array.from({length: 7}, (_value, index) => ({
            id: `day_${index}`,
            content: formatter.format(new Date(sunday + ((firstDay + index) % 7) * 86400000)),
        }));
    }

    private getCalendarRows(
        type: InputDateType,
        year: number,
        month: number,
        language: any,
    ): Array<Record<string, string>> {
        const locale = this.getIntlLocale(language);
        const numberFormat = new Intl.NumberFormat(locale, {useGrouping: false});
        let dayCount: number;
        let firstWeekday: number;

        if (type === InputDateType.SOLAR) {
            const firstDate = toGregorian(year, month, 1);
            const nextDate = month === 12 ? toGregorian(year + 1, 1, 1) : toGregorian(year, month + 1, 1);
            const firstTimestamp = Date.UTC(firstDate.gy, firstDate.gm - 1, firstDate.gd);
            const nextTimestamp = Date.UTC(nextDate.gy, nextDate.gm - 1, nextDate.gd);
            dayCount = Math.round((nextTimestamp - firstTimestamp) / 86400000);
            firstWeekday = (new Date(firstTimestamp).getUTCDay() + 1) % 7;
        } else {
            dayCount = new Date(Date.UTC(year, month, 0)).getUTCDate();
            firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
        }

        const rows = Array.from({length: 6}, () => ({
            day_0: "", day_1: "", day_2: "", day_3: "", day_4: "", day_5: "", day_6: "",
        }));
        for (let day = 1; day <= dayCount; day += 1) {
            const cellIndex = firstWeekday + day - 1;
            rows[Math.floor(cellIndex / 7)][`day_${cellIndex % 7}`] = numberFormat.format(day);
        }
        return rows;
    }

    private createWorkflowChild<T>(name: string, create: () => T): T {
        return this.createWorkflowChildFor(this, name, create);
    }

    private createWorkflowChildFor<T>(parent: any, name: string, create: () => T): T {
        const child = CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
            (component: any, childName?: string) => {
                if (component !== parent) parent.renderWorkflowChild(component, childName ?? name);
            },
            create,
            parent.getComponentWorkflow(),
        );
        this._CHILDREN.push(child as WorkflowChild);
        return child;
    }

    private loadRuntime(): Promise<InputDateRuntime | null> {
        if (this._RUNTIME) return Promise.resolve(this._RUNTIME);
        if (this._RUNTIME_PROMISE) return this._RUNTIME_PROMISE;
        this._RUNTIME_PROMISE = Promise.all([
            import("../componentPositionMenu/runtime"),
            import("../componentBorder/runtime"),
            import("../componentLabel/runtime"),
            import("../componentIcon/runtime"),
            import("../componentInputSimple/runtime"),
            import("../componentInputCheckBox/runtime"),
            import("../componentInputSelectOption/runtime"),
            import("../componentTable/runtime"),
            import("../../../module_icons/basic/methods"),
            import("../../../module_icons/src/inputCalender/Definition"),
        ]).then(([PositionMenu, Border, Label, Icon, InputSimple, InputCheckBox, InputSelectOption, Table, IconFactory, DateIcon]) => {
            this._RUNTIME_PROMISE = null;
            if (this._DISPOSED) return null;
            this._RUNTIME = {PositionMenu, Border, Label, Icon, InputSimple, InputCheckBox, InputSelectOption, Table, IconFactory, DateIcon};
            this._RUNTIME_READY.set(this._RUNTIME_READY.get() + 1);
            return this._RUNTIME;
        }).catch((error) => {
            this._RUNTIME_PROMISE = null;
            if (!this._DISPOSED) console.error("ComponentInputDate could not load its structural runtime", error);
            return null;
        });
        return this._RUNTIME_PROMISE;
    }
}
