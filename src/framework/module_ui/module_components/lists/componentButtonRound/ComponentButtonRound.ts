import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreEvent from "@/core_event";
import * as CoreConfig from "@/core_configs";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import type * as UiIcons from "@/ui_icons";
import {PartAttrDefault} from "@/core_components";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {PropsType as StructurePropsType} from "../componentStructure/Props";
import {PropsConfigType as ButtonRoundPropsConfigType} from "./Props";
import {ComponentButtonRoundBase} from "./ComponentButtonRoundBase";
import {Schemas} from "./Schemas";
import {MethodsConfigType} from "./Methods";
import {createButtonRoundStep} from "./Step";

type ButtonRoundIconRuntime = typeof import("./IconRuntime");

export class ComponentButtonRound extends ComponentButtonRoundBase<ReturnType<typeof createButtonRoundStep>> {
    private _ICON_RUNTIME: ButtonRoundIconRuntime | null = null;
    private _ICON_RUNTIME_PROMISE: Promise<ButtonRoundIconRuntime> | null = null;
    private readonly _ICON_RUNTIME_READY = new CoreObservable.App(0);
    private readonly _TITLE_HOVERED = new CoreObservable.App(false);
    private _DISPOSED = false;

    constructor(
        config?: Partial<StructurePropsType & ButtonRoundPropsConfigType>,
        methods?: MethodsConfigType<ComponentButtonRound>,
        identity?: {unique?: any; emit?: any; events?: Record<string, any> | null},
    ) {
        const step = createButtonRoundStep();
        super("button-round", identity, step);
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
    }

    dispose(): void {
        this._DISPOSED = true;
        this._ICON_RUNTIME_PROMISE = null;
        this.disposeStep();
    }

    override renderContentComponent(
        _attrsDefault: PartAttrDefault,
        _data: Record<string, CoreObservable.App<any>>,
        _extra?: any,
    ): CoreReactive.App {
        return this.executeSchemaPart(Schemas.BUTTON.part);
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
            case Schemas.BUTTON.part:
                return this.renderButton(attrsDefault, data);
            case Schemas.BUTTON_ICON.part:
                return this.renderButtonIcon(attrsDefault, data);
            case Schemas.BUTTON_TITLE.part:
                return this.renderButtonTitle(attrsDefault, data);
            default:
                return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }

    private renderButton(attrsDefault?: PartAttrDefault, data?: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const title = data?.prop_btnTitle ?? bind.prop_btnTitle;
        const ariaLabel = data?.prop_btnAriaLabel ?? bind.prop_btnAriaLabel;
        const disabled = data?.prop_btnDisabled ?? bind.prop_btnDisabled;
        const customStyles = data?.prop_btnStyles ?? bind.prop_btnStyles;
        const customClass = data?.prop_btnClass ?? bind.prop_btnClass;
        const sizeName = CoreConfig.Settings.SizeName.observable();
        const resolvedAriaLabel = CoreObservable.App.computed(
            (label: string | null, text: string) => label?.trim() || text?.trim() || "",
            [ariaLabel, title],
            this.getScope(),
        );
        const rootStyles = CoreObservable.App.computed(
            (size: string, isDisabled: boolean, titleColor: string | null, styles: Record<string, string>) => ({
                display: "inline-flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: UtilStyle.Css_Margin(size as any),
                maxWidth: "100%",
                minWidth: "0",
                padding: "0",
                border: "0",
                backgroundColor: "transparent",
                color: titleColor ?? UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_5),
                cursor: isDisabled ? "not-allowed" : "pointer",
                opacity: isDisabled ? "0.55" : "1",
                transition: "color 200ms, opacity 200ms",
                ...(styles ?? {}),
            }),
            [sizeName, disabled, bind.prop_btnTitleColor, customStyles],
            this.getScope(),
        );

        return CoreReactive.App.button({
            attrs: {...attrsDefault},
            attrsBind: {
                type: "button",
                disabled,
                "aria-label": resolvedAriaLabel,
            },
            className: ["component-button-round"],
            classBind: [customClass],
            stylesBind: rootStyles,
            unique: this._COMPONENT_STEP?.click,
            emit: () => ({value: title.get(), valid: true}),
            on: {
                click: (event: Event) => this.handleClick(event),
                mouseenter: () => this._TITLE_HOVERED.set(true),
                mouseleave: () => this._TITLE_HOVERED.set(false),
            },
            children: [
                this.executeSchemaPart(Schemas.BUTTON_ICON.part),
                this.executeSchemaPart(Schemas.BUTTON_TITLE.part),
            ],
        });
    }

    private renderButtonIcon(attrsDefault?: PartAttrDefault, data?: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const icon = data?.prop_btnIcon ?? bind.prop_btnIcon;
        const buttonPadding = data?.prop_buttonPadding ?? bind.prop_buttonPadding;
        const background = data?.prop_btnIconBackgroundColor ?? bind.prop_btnIconBackgroundColor;
        const iconContainerStyles = data?.prop_btnIconContainerStyles ?? bind.prop_btnIconContainerStyles;
        const iconContainerClass = data?.prop_btnIconContainerClass ?? bind.prop_btnIconContainerClass;
        const iconSize = CoreConfig.Settings.SizeName.observable();
        const circleStyles = CoreObservable.App.computed(
            (size: string, outerPadding: UtilStyle.TSizeExp, custom: Record<string, string>) => {
                const tokenPadding = UtilStyle.Css_Padding(size as any);
                const height = UtilStyle.Css_Height(size as any);
                const iconDimension = `calc(${tokenPadding} + ${height} + ${tokenPadding})`;
                const borderWidth = UtilStyle.Css_BorderWidth(size as any);
                const dimension = `calc(${iconDimension} + ${outerPadding} + ${outerPadding} + ${borderWidth} + ${borderWidth})`;
                return {
                    ...(custom ?? {}),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    alignSelf: "center",
                    width: dimension,
                    height: dimension,
                    flex: `0 0 ${dimension}`,
                    boxSizing: "border-box",
                    padding: outerPadding,
                    borderRadius: "100%",
                };
            },
            [iconSize, buttonPadding, iconContainerStyles],
            this.getScope(),
        );

        return CoreObservable.App.conditionWhen(
            [this._ICON_RUNTIME_READY],
            (ready: number) => ready > 0,
            () => this.createIconBorder(attrsDefault, icon, background, circleStyles, iconContainerClass, iconSize),
            () => {
                void this.loadIconRuntime().catch((error) => {
                    if (!this._DISPOSED) console.error("ComponentButtonRound could not load its icon runtime", error);
                });
                return CoreReactive.App.span({
                    attrs: {...attrsDefault, "aria-hidden": "true"},
                    stylesBind: CoreObservable.App.computed(
                        (styles, color) => ({...styles, backgroundColor: color ?? undefined}),
                        [circleStyles, background],
                        this.getScope(),
                    ),
                    classBind: [iconContainerClass],
                });
            },
            this.getScope(),
        );
    }

    private createIconBorder(
        attrsDefault: PartAttrDefault | undefined,
        iconDefinition: CoreObservable.App<UiIcons.IIconDefinition | null>,
        background: CoreObservable.App<string | null>,
        circleStyles: CoreObservable.App<Record<string, string>>,
        iconContainerClass: CoreObservable.App<string[]>,
        iconSize: CoreObservable.App<any>,
    ): CoreReactive.App {
        const runtime = this._ICON_RUNTIME;
        if (!runtime) return CoreReactive.App.span({attrs: {...attrsDefault, "aria-hidden": "true"}});

        const bind = this._COMPONENT_PROPS_BIND;
        const dispatcher = CoreEvent.getDispatcherFor(this.getComponentWorkflow());
        return CoreEvent.withDispatcher(dispatcher, () => {
            const iconInstance = new runtime.ComponentIcon({
                prop_icon: CoreObservable.App.computed(
                    (definition: UiIcons.IIconDefinition | null, color: string | null, size: string) => definition
                        ? runtime.CreateIcon(definition, {
                            primaryColor: color ?? UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                            size,
                            scope: this.getScope(),
                        })
                        : null,
                    [iconDefinition, bind.prop_btnIconColor, iconSize],
                    this.getScope(),
                ) as any,
                prop_iconTitle: "",
                prop_iconClass: bind.prop_btnIconClass,
                prop_iconStyles: CoreObservable.App.computed(
                    (styles: Record<string, string>) => ({
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "100%",
                        height: "100%",
                        ...(styles ?? {}),
                    }),
                    [bind.prop_btnIconStyles],
                    this.getScope(),
                ),
                styles: {width: "100%", height: "100%"},
                prop_structureStyles: {width: "100%", height: "100%"},
            });
            const decorativeIcon = CoreReactive.App.span({
                attrs: {"aria-hidden": "true"},
                styles: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%",
                    height: "100%",
                },
                children: [iconInstance.getReactiveElement()],
            });
            const border = new runtime.ComponentBorder({
                prop_content: decorativeIcon,
                prop_contentBackgroundColor: background,
                prop_contentBackgroundColor_hover: bind.prop_btnIconBackgroundColor_hover,
                prop_contentColor: bind.prop_btnIconColor,
                prop_borderColor: bind.prop_btnIconBorderColor,
                prop_borderColor_hover: bind.prop_btnIconBorderColor_hover,
                prop_borderClass: iconContainerClass,
                prop_borderStyles: circleStyles,
                prop_borderTopHas: true,
                prop_borderRightHas: true,
                prop_borderBottomHas: true,
                prop_borderLeftHas: true,
            }, {
                CLICK_BORDER: (event: Event) => this.handleClick(event),
            } as any);
            return border.getReactiveElement();
        });
    }

    private renderButtonTitle(attrsDefault?: PartAttrDefault, data?: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const title = data?.prop_btnTitle ?? bind.prop_btnTitle;
        const color = bind.prop_btnTitleColor;
        const colorHover = bind.prop_btnTitleColor_hover;
        const styles = data?.prop_btnTitleStyles ?? bind.prop_btnTitleStyles;
        const classes = data?.prop_btnTitleClass ?? bind.prop_btnTitleClass;
        const sizeName = CoreConfig.Settings.SizeName.observable();
        const titleStyles = CoreObservable.App.computed(
            (size: string, titleColor: string | null, titleColorHover: string | null, hovered: boolean, custom: Record<string, string>) => {
                const normalColor = custom?.color ?? titleColor ?? UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_3);
                return {
                    ...(custom ?? {}),
                    display: "block",
                    maxWidth: "100%",
                    fontSize: UtilStyle.Css_FontSize(size as any),
                    lineHeight: UtilStyle.Css_Height(size as any),
                    color: hovered ? titleColorHover ?? normalColor : normalColor,
                    transition: "color 200ms",
                };
            },
            [sizeName, color, colorHover, this._TITLE_HOVERED, styles],
            this.getScope(),
        );
        return CoreObservable.App.conditionWhen(
            [title],
            (value: string) => value != null && value !== "",
            () => CoreReactive.App.b({
                attrs: {...attrsDefault},
                stylesBind: titleStyles,
                classBind: [classes],
                children: [title],
            }),
            () => this.renderEmptyContent(attrsDefault),
            this.getScope(),
        );
    }

    private handleClick(event: Event): void {
        if (this._COMPONENT_PROPS_BIND.prop_btnDisabled.get()) {
            event.preventDefault();
            return;
        }
        this.executeMethod("CLICK", event, {});
    }

    private loadIconRuntime(): Promise<ButtonRoundIconRuntime> {
        if (this._ICON_RUNTIME) return Promise.resolve(this._ICON_RUNTIME);
        if (this._ICON_RUNTIME_PROMISE) return this._ICON_RUNTIME_PROMISE;
        this._ICON_RUNTIME_PROMISE = import("./IconRuntime").then((runtime) => {
            this._ICON_RUNTIME_PROMISE = null;
            if (!this._DISPOSED) {
                this._ICON_RUNTIME = runtime;
                this._ICON_RUNTIME_READY.set(this._ICON_RUNTIME_READY.get() + 1);
            }
            return runtime;
        }).catch((error) => {
            this._ICON_RUNTIME_PROMISE = null;
            throw error;
        });
        return this._ICON_RUNTIME_PROMISE;
    }
}
