import * as CoreReactive   from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as UtilStyle      from "@/util_styles";
import * as UtilConst      from "@/util_consts";
import {CreateIcon}        from "@/ui_icons";
// --------------------------------
import {ComponentSidebarBase}    from "./ComponentSidebarBase";
import {createSidebarStep}       from "./Step";
import {Schemas}                from "./Schemas";
import {MethodsConfigType}     from "./Methods";
import {PropsType as StructurePropsType} from "../componentStructure/Props";
import {PropsConfigType as SidebarPropsConfigType, SidebarDirection} from "./Props";
import {PartAttrDefault}       from "@/core_components";
import {ComponentStructureTrait}   from "../../traits/componentStructureTrait";
// --------------------------------
import {getSidebarToggleIconDefinition} from "./SidebarToggleIcon";

type SidebarToggleButtonRuntime = typeof import("../componentButton/ComponentButton");
type SidebarToggleButtonAction = import("../componentButton/Props").ButtonAction;


/**
 * ComponentSidebar â€” Ú©Ù„Ø§Ø³ Ù†Ù‡Ø§ÛŒÛŒ
 *
 * Ù…Ø¹Ù…Ø§Ø±ÛŒ Composition:
 *   ComponentSidebar HAS-A ComponentStructure (Ù†Ù‡ IS-A)
 *   ComponentStructure Ø¯Ø± renderContentComponent Ø³Ø§Ø®ØªÙ‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯
 *   Ùˆ content Ø¢Ù† = renderSidebarContent (Ù…Ø­ØªÙˆØ§ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ ComponentSidebar)
 *
 * Constructor Ø§Ù…Ø¶Ø§: (config, methods, identity?)
 *   config  â€” Ø´Ø§Ù…Ù„ propÙ‡Ø§ÛŒ Ù¾Ø§ÛŒÙ‡ + propÙ‡Ø§ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ
 *   methods â€” methodÙ‡Ø§ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ (TOGGLE)
 *   identity â€” { unique?, emit?, events? }
 *
 * Plan 9.1 â€” Step Ø¯Ø§Ø®Ù„ÛŒ Ø¯Ø± constructor Ø³Ø§Ø®ØªÙ‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯ (factory function).
 * Plan 11.2 â€” Ù„Ø§ÛŒÙ‡ <component-sidebar> + <section> Ø§Ø² Schema Ù¾Ø§ÛŒÙ‡ Ø±Ù†Ø¯Ø± Ù…ÛŒâ€ŒØ´ÙˆØ¯.
 *
 * Positioning: inline styles (Ø¬Ø§ÛŒÚ¯Ø²ÛŒÙ† ComponentElementPosition)
 */
export class ComponentSidebar extends ComponentSidebarBase<ReturnType<typeof createSidebarStep>>{

    private _DEFAULT_OPACITY: CoreObservable.App<any> | null = null;
    private _DELAYED_SIDEBAR_IS_OPEN: CoreObservable.App<boolean> | null = null;
    private _SIDEBAR_IS_OPEN_SOURCE: unknown = null;
    private _SIDEBAR_IS_OPEN_UNSUBSCRIBE: (() => void) | null = null;
    private _SIDEBAR_OPEN_DELAY_TIMER: number | null = null;
    private _TOGGLE_BUTTON_RUNTIME: SidebarToggleButtonRuntime | null = null;
    private _TOGGLE_BUTTON_RUNTIME_PROMISE: Promise<SidebarToggleButtonRuntime | null> | null = null;
    private _TOGGLE_BUTTON_INSTANCE: InstanceType<SidebarToggleButtonRuntime["ComponentButton"]> | null = null;
    private _ACTIVE_TOGGLE_BUTTON_HOST: HTMLElement | null = null;
    private _SIDEBAR_DISPOSED = false;

    constructor(
        config?:  Partial<StructurePropsType & SidebarPropsConfigType>,
        methods?: MethodsConfigType<ComponentSidebar>,
        identity?: {
            unique?: any;
            emit?:   any;
            events?: Record<string, any> | null;
        },
    ) {
        const step = createSidebarStep();

        super("sidebar", null, identity, step);

        this.renderComponent(
            config as any,
            methods as any,
            identity?.events ?? null,
        );
    }


    /* ---------------------------------------------
       Plan 9.1 â€” Component Disposal
    --------------------------------------------- */
    dispose(): void {
        this._SIDEBAR_DISPOSED = true;
        this._ACTIVE_TOGGLE_BUTTON_HOST = null;
        this._TOGGLE_BUTTON_INSTANCE?.dispose();
        this._TOGGLE_BUTTON_INSTANCE = null;
        this.clearSidebarOpenDelay();
        this._SIDEBAR_IS_OPEN_UNSUBSCRIBE?.();
        this._SIDEBAR_IS_OPEN_UNSUBSCRIBE = null;
        this._DELAYED_SIDEBAR_IS_OPEN = null;
        this._SIDEBAR_IS_OPEN_SOURCE = null;
        this.disposeStep();
    }

    private clearSidebarOpenDelay(): void {
        if (this._SIDEBAR_OPEN_DELAY_TIMER === null) return;
        window.clearTimeout(this._SIDEBAR_OPEN_DELAY_TIMER);
        this._SIDEBAR_OPEN_DELAY_TIMER = null;
    }

    private getDelayedSidebarOpenState(
        propSidebarIsOpen: CoreObservable.App<any>,
        propDelayOpen: CoreObservable.App<any>,
        propDelayClose: CoreObservable.App<any>,
    ): CoreObservable.App<boolean> {
        if (this._DELAYED_SIDEBAR_IS_OPEN && this._SIDEBAR_IS_OPEN_SOURCE === propSidebarIsOpen) {
            return this._DELAYED_SIDEBAR_IS_OPEN;
        }

        this.clearSidebarOpenDelay();
        this._SIDEBAR_IS_OPEN_UNSUBSCRIBE?.();
        this._SIDEBAR_IS_OPEN_SOURCE = propSidebarIsOpen;
        const read = (value: any) => CoreObservable.App.isObservable(value) ? value.get() : value;
        const delayedState = new CoreObservable.App<boolean>(Boolean(read(propSidebarIsOpen)));
        this._DELAYED_SIDEBAR_IS_OPEN = delayedState;

        if (CoreObservable.App.isObservable(propSidebarIsOpen)) {
            this._SIDEBAR_IS_OPEN_UNSUBSCRIBE = propSidebarIsOpen.subscribe((requestedValue) => {
                const nextIsOpen = Boolean(requestedValue);
                this.clearSidebarOpenDelay();
                if (delayedState.get() === nextIsOpen) return;

                const delayValue = read(nextIsOpen ? propDelayOpen : propDelayClose);
                const delayMs = Math.max(0, Number(delayValue) || 0);
                if (delayMs === 0) {
                    delayedState.set(nextIsOpen);
                    return;
                }

                this._SIDEBAR_OPEN_DELAY_TIMER = window.setTimeout(() => {
                    this._SIDEBAR_OPEN_DELAY_TIMER = null;
                    if (Boolean(read(propSidebarIsOpen)) === nextIsOpen) {
                        delayedState.set(nextIsOpen);
                    }
                }, delayMs);
            });
        }

        return delayedState;
    }


    /* ---------------------------------------------
       Plan 11.2 â€” renderContentComponent
       Ù„Ø§ÛŒÙ‡ Ø³Ø§Ø®ØªØ§Ø± Ø§Ø² Ø·Ø±ÛŒÙ‚ Schema Ù¾Ø§ÛŒÙ‡ (COMPONENT + STRUCTURE) Ø±Ù†Ø¯Ø± Ù…ÛŒâ€ŒØ´ÙˆØ¯.
       renderContentComponent ÙÙ‚Ø· Ù…Ø­ØªÙˆØ§ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ Ø±Ø§ Ø±Ù†Ø¯Ø± Ù…ÛŒâ€ŒÚ©Ù†Ø¯.
    --------------------------------------------- */
    override renderContentComponent(
        attrsDefault: PartAttrDefault,
        data:         Record<string, CoreObservable.App<any>>,
        extra?:       any,
    ): CoreReactive.App {
        return this.executeSchemaPart(Schemas.CONTENT.part, {});
    }


    /* ---------------------------------------------
       renderManagerComponent â€” Routing
       Plan 11.2 â€” COMPONENT + STRUCTURE Ø§Ø² TraitØŒ Ø¨Ù‚ÛŒÙ‡ Ø§Ø®ØªØµØ§ØµÛŒ
    --------------------------------------------- */
    override renderManagerComponent(
        partName:     string,
        attrsDefault: PartAttrDefault,
        data:         Record<string, CoreObservable.App<any>>,
        extra?:       any,
    ): CoreReactive.App {

        switch (partName) {
            // --- Plan 11.2: Schema Ù¾Ø§ÛŒÙ‡ ---
            case ComponentStructureTrait.schemas.COMPONENT.part:
                return ComponentStructureTrait.renderComponentSchema(this, attrsDefault, data);
            case ComponentStructureTrait.schemas.STRUCTURE.part:
                return ComponentStructureTrait.renderStructureSchema(this, attrsDefault, data);
            // --- Schema Ø§Ø®ØªØµØ§ØµÛŒ ---
            case Schemas.CONTENT.part:
                return this.renderContent(attrsDefault, data, extra);
            case Schemas.CONTENT_BLUR.part:
                return this.renderContentBlur(attrsDefault, data, extra);
            case Schemas.CONTENT_SIDEBAR.part:
                return this.renderContentSidebar(attrsDefault, data, extra);
            case Schemas.CONTENT_SIDEBAR_CONTENT.part:
                return this.renderContentSidebarContent(attrsDefault, data, extra);
            case Schemas.CONTENT_SIDEBAR_CONTENT_POSITION.part:
                return this.renderContentSidebarContentPosition(attrsDefault, data, extra);
            case Schemas.CONTENT_SIDEBAR_CONTENT_POSITION_BUTTON.part:
                return this.renderContentSidebarContentPositionButton(attrsDefault, data, extra);
            case Schemas.CONTENT_SIDEBAR_CONTENT_POSITION_BUTTON_ICON.part:
                return this.renderContentSidebarContentPositionButtonIcon(attrsDefault, data, extra);
            default:
                return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }


    /* ---------------------------------------------
       renderContent â€” Ø¨Ø®Ø´ Ø§ØµÙ„ÛŒ
    --------------------------------------------- */
    protected renderContent(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        return CoreReactive.App.section({
            attrs: {
                ...attrsDefault,
            },
            children: [
                this.executeSchemaPart(Schemas.CONTENT_BLUR.part, {}),
                this.executeSchemaPart(Schemas.CONTENT_SIDEBAR.part, {}),
            ],
        });
    }


    /* ---------------------------------------------
       renderContentBlur â€” Ù¾Ø³â€ŒØ²Ù…ÛŒÙ†Ù‡ blur
    --------------------------------------------- */
    protected renderContentBlur(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const bind = this._COMPONENT_PROPS_BIND;

        const prop_blurBackground = data?.["prop_blurBackground"] ?? bind.prop_blurBackground;
        const prop_blurHas        = data?.["prop_blurHas"]        ?? bind.prop_blurHas;

        return CoreReactive.App.div({
            attrs: {
                ...attrsDefault,
            },
            styles: {
                position: "absolute",
                left: "0",
                top: "0",
                width: "100%",
                height: "100%",
                zIndex: String(UtilStyle.Css_ZIndex(UtilConst.ZIndex.tools_blur)),
            },
            stylesBind: {
                backgroundColor: prop_blurBackground,
                opacity: CoreObservable.App.computed(
                    (has) => has ? "0.2" : "0",
                    [prop_blurHas],
                    this.getScope(),
                ),
            },
        });
    }


    /* ---------------------------------------------
       renderContentSidebar â€” Ø¨Ø®Ø´ sidebar (inline positioning)
    --------------------------------------------- */
    protected renderContentSidebar(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const bind = this._COMPONENT_PROPS_BIND;

        const prop_sidebarBackground   = data?.["prop_sidebarBackground"]   ?? bind.prop_sidebarBackground;
        const prop_sidebarBorderRadius = data?.["prop_sidebarBorderRadius"] ?? bind.prop_sidebarBorderRadius;
        const prop_sidebarWidth        = data?.["prop_sidebarWidth"]        ?? bind.prop_sidebarWidth;
        const prop_sidebarIsOpen       = data?.["prop_sidebarIsOpen"]       ?? bind.prop_sidebarIsOpen;
        const prop_sidebarDirection    = data?.["prop_sidebarDirection"]    ?? bind.prop_sidebarDirection;
        const prop_sidebarDuration     = data?.["prop_sidebarDuration"]     ?? bind.prop_sidebarDuration;
        const prop_delayOpen           = data?.["prop_delayOpen"]           ?? bind.prop_delayOpen;
        const prop_delayClose          = data?.["prop_delayClose"]          ?? bind.prop_delayClose;
        const prop_sidebarPositionStart = data?.["prop_sidebarPositionStart"] ?? bind.prop_sidebarPositionStart;
        const prop_sidebarPositionEnd   = data?.["prop_sidebarPositionEnd"]   ?? bind.prop_sidebarPositionEnd;
        const prop_sidebarMargin        = data?.["prop_sidebarMargin"]        ?? bind.prop_sidebarMargin;
        const prop_sidebarOpacity       = data?.["prop_sidebarOpacity"]       ?? bind.prop_sidebarOpacity;

        this._DEFAULT_OPACITY = CoreObservable.App.computed(
            (v) => v,
            [prop_sidebarOpacity],
            this.getScope(),
        );

        const delayedSidebarIsOpen = this.getDelayedSidebarOpenState(
            prop_sidebarIsOpen,
            prop_delayOpen,
            prop_delayClose,
        );

        const sidebarStyles = CoreObservable.App.computed(
            (direction, duration, borderRadius, margin, opacity, isOpen, width, posStart, posEnd) => {
                const widthCss = typeof width === "number"
                    ? UtilStyle.Css_SizeUnit(width, UtilConst.Units.PEXEL)
                    : String(width ?? UtilStyle.Css_SizeUnit(120, UtilConst.Units.PEXEL));
                const hiddenPosition = UtilStyle.Css_SizeCalc(
                    UtilStyle.Css_SizeUnit(0, UtilConst.Units.PEXEL),
                    UtilConst.Operation.MINUS,
                    widthCss as any,
                );
                const styles: Record<string, string> = {
                    position: "absolute",
                    zIndex: String(UtilStyle.Css_ZIndex(UtilConst.ZIndex.popup)),
                    backgroundColor: prop_sidebarBackground?.get?.() ?? "",
                    transition: `opacity 500ms`,
                };

                // border radius
                if (margin != null) {
                    if (typeof borderRadius === "string" && UtilStyle.Css_BorderRadius(borderRadius as any)) {
                        styles["borderRadius"] = `var(--borderRadius${borderRadius})`;
                    } else if (typeof borderRadius === "number") {
                        styles["borderRadius"] = `${borderRadius}px`;
                    }
                } else {
                    switch (direction) {
                        case SidebarDirection.LTR:
                            if (typeof borderRadius === "string") {
                                styles["borderTopRightRadius"] = `var(--borderRadius${borderRadius})`;
                                styles["borderBottomRightRadius"] = `var(--borderRadius${borderRadius})`;
                            } else if (typeof borderRadius === "number") {
                                styles["borderTopRightRadius"] = `${borderRadius}px`;
                                styles["borderBottomRightRadius"] = `${borderRadius}px`;
                            }
                            break;
                        case SidebarDirection.TTB:
                            if (typeof borderRadius === "string") {
                                styles["borderBottomRightRadius"] = `var(--borderRadius${borderRadius})`;
                                styles["borderBottomLeftRadius"] = `var(--borderRadius${borderRadius})`;
                            } else if (typeof borderRadius === "number") {
                                styles["borderBottomRightRadius"] = `${borderRadius}px`;
                                styles["borderBottomLeftRadius"] = `${borderRadius}px`;
                            }
                            break;
                        case SidebarDirection.RTL:
                            if (typeof borderRadius === "string") {
                                styles["borderTopLeftRadius"] = `var(--borderRadius${borderRadius})`;
                                styles["borderBottomLeftRadius"] = `var(--borderRadius${borderRadius})`;
                            } else if (typeof borderRadius === "number") {
                                styles["borderTopLeftRadius"] = `${borderRadius}px`;
                                styles["borderBottomLeftRadius"] = `${borderRadius}px`;
                            }
                            break;
                        case SidebarDirection.BTT:
                            if (typeof borderRadius === "string") {
                                styles["borderTopLeftRadius"] = `var(--borderRadius${borderRadius})`;
                                styles["borderTopRightRadius"] = `var(--borderRadius${borderRadius})`;
                            } else if (typeof borderRadius === "number") {
                                styles["borderTopLeftRadius"] = `${borderRadius}px`;
                                styles["borderTopRightRadius"] = `${borderRadius}px`;
                            }
                            break;
                    }
                }

                // transition
                if (direction === SidebarDirection.LTR) {
                    styles["transition"] = `opacity 500ms, left ${duration}ms`;
                }
                if (direction === SidebarDirection.TTB) {
                    styles["transition"] = `opacity 500ms, top ${duration}ms`;
                    styles["height"] = "100%";
                }
                if (direction === SidebarDirection.RTL) {
                    styles["transition"] = `opacity 500ms, right ${duration}ms`;
                }
                if (direction === SidebarDirection.BTT) {
                    styles["transition"] = `opacity 500ms, bottom ${duration}ms`;
                    styles["height"] = "100%";
                }

                // opacity
                styles["opacity"] = opacity != null ? `${opacity}%` : "100%";

                // position based on direction and isOpen
                const marginVal = margin != null ? parseFloat(margin as string) || 0 : 0;

                if (direction === SidebarDirection.LTR) {
                    styles["left"] = isOpen ? `${marginVal}px` : hiddenPosition;
                    styles["top"] = posStart != null ? String(posStart) : "0";
                    styles["bottom"] = posEnd != null ? String(posEnd) : "0";
                    styles["width"] = widthCss;
                }
                if (direction === SidebarDirection.RTL) {
                    styles["right"] = isOpen ? `${marginVal}px` : hiddenPosition;
                    styles["top"] = posStart != null ? String(posStart) : "0";
                    styles["bottom"] = posEnd != null ? String(posEnd) : "0";
                    styles["width"] = widthCss;
                }
                if (direction === SidebarDirection.TTB) {
                    styles["top"] = isOpen ? `${marginVal}px` : hiddenPosition;
                    styles["left"] = posStart != null ? String(posStart) : "0";
                    styles["right"] = posEnd != null ? String(posEnd) : "0";
                    styles["height"] = widthCss;
                }
                if (direction === SidebarDirection.BTT) {
                    styles["bottom"] = isOpen ? `${marginVal}px` : hiddenPosition;
                    styles["left"] = posStart != null ? String(posStart) : "0";
                    styles["right"] = posEnd != null ? String(posEnd) : "0";
                    styles["height"] = widthCss;
                }

                return styles;
            },
            [prop_sidebarDirection, prop_sidebarDuration, prop_sidebarBorderRadius, prop_sidebarMargin, this._DEFAULT_OPACITY, delayedSidebarIsOpen, prop_sidebarWidth, prop_sidebarPositionStart, prop_sidebarPositionEnd],
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: {
                ...attrsDefault,
            },
            styles: {
                position: "absolute",
            },
            stylesBind: sidebarStyles as any,
            children: [
                this.executeSchemaPart(Schemas.CONTENT_SIDEBAR_CONTENT.part, {}),
            ],
        });
    }


    /* ---------------------------------------------
       renderContentSidebarContent â€” Ù…Ø­ØªÙˆØ§ÛŒ sidebar
    --------------------------------------------- */
    protected renderContentSidebarContent(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const bind = this._COMPONENT_PROPS_BIND;

        const prop_sidebarContent   = data?.["prop_sidebarContent"]   ?? bind.prop_sidebarContent;
        const prop_sidebarBtnOpenHas = data?.["prop_sidebarBtnOpenHas"] ?? bind.prop_sidebarBtnOpenHas;
        const prop_show = data?.["prop_show"] ?? bind.prop_show;
        const prop_sidebarToggleVisible = CoreObservable.App.computed(
            (show, hasToggle) => Boolean(show && hasToggle),
            [prop_show, prop_sidebarBtnOpenHas],
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: {
                ...attrsDefault,
            },
            children: CoreObservable.App.conditionSwitch(
                prop_sidebarToggleVisible as any,
                {
                    true: () => CoreReactive.App.div({
                        children: [
                            prop_sidebarContent,
                            this.executeSchemaPart(Schemas.CONTENT_SIDEBAR_CONTENT_POSITION.part, {}),
                        ],
                    }),
                    false: () => {
                        this._ACTIVE_TOGGLE_BUTTON_HOST = null;
                        return CoreReactive.App.div({children: [prop_sidebarContent]});
                    },
                },
                this.getScope(),
            ),
        });
    }


    /* ---------------------------------------------
       renderContentSidebarContentPosition â€” Ø¯Ú©Ù…Ù‡ toggle (inline positioning)
    --------------------------------------------- */
    protected renderContentSidebarContentPosition(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const bind = this._COMPONENT_PROPS_BIND;

        const prop_sidebarBtnOpenSize = data?.["prop_sidebarBtnOpenSize"] ?? bind.prop_sidebarBtnOpenSize;
        const prop_sidebarBtnOpenAtStart = data?.["prop_sidebarBtnOpenAtStart"] ?? bind.prop_sidebarBtnOpenAtStart;
        const prop_sidebarDirection   = data?.["prop_sidebarDirection"]   ?? bind.prop_sidebarDirection;
        const prop_sidebarIsOpen      = data?.["prop_sidebarIsOpen"]      ?? bind.prop_sidebarIsOpen;
        const prop_delayOpen          = data?.["prop_delayOpen"]          ?? bind.prop_delayOpen;
        const prop_delayClose         = data?.["prop_delayClose"]         ?? bind.prop_delayClose;
        const delayedSidebarIsOpen   = this.getDelayedSidebarOpenState(prop_sidebarIsOpen, prop_delayOpen, prop_delayClose);

        const positionStyles = CoreObservable.App.computed(
            (btnSize, atStart, direction, isOpen) => {
                const styles: Record<string, string> = {
                    position: "absolute",
                    zIndex: String(UtilStyle.Css_ZIndex(UtilConst.ZIndex.tools_btn)),
                };

                const size = `${btnSize}px`;

                if (direction === SidebarDirection.LTR) {
                    if (isOpen && atStart) {
                        styles["left"] = `calc(-${size} + ${btnSize / 4}px)`;
                    } else {
                        styles["right"] = isOpen
                            ? `calc(-${size} + ${btnSize / 4}px)`
                            : `-${size}`;
                    }
                    styles["top"] = "50%";
                    styles["transform"] = "translate(0, -50%)";
                    styles["width"] = size;
                    styles["height"] = size;
                } else if (direction === SidebarDirection.RTL) {
                    if (isOpen && atStart) {
                        styles["right"] = `calc(-${size} + ${btnSize / 4}px)`;
                    } else {
                        styles["left"] = isOpen
                            ? `calc(-${size} + ${btnSize / 4}px)`
                            : `-${size}`;
                    }
                    styles["top"] = "50%";
                    styles["transform"] = "translate(0, -50%)";
                    styles["width"] = size;
                    styles["height"] = size;
                } else if (direction === SidebarDirection.TTB) {
                    styles["bottom"] = isOpen
                        ? `calc(-${size} + ${btnSize / 4}px)`
                        : `-${size}`;
                    styles["left"] = "50%";
                    styles["transform"] = "translate(-50%, 0)";
                    styles["width"] = size;
                    styles["height"] = size;
                } else if (direction === SidebarDirection.BTT) {
                    styles["top"] = isOpen
                        ? `calc(-${size} + ${btnSize / 4}px)`
                        : `-${size}`;
                    styles["left"] = "50%";
                    styles["transform"] = "translate(-50%, 0)";
                    styles["width"] = size;
                    styles["height"] = size;
                }

                return styles;
            },
            [prop_sidebarBtnOpenSize, prop_sidebarBtnOpenAtStart, prop_sidebarDirection, delayedSidebarIsOpen],
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: {
                ...attrsDefault,
            },
            styles: {
                position: "absolute",
            },
            stylesBind: positionStyles as any,
            children: [
                this.executeSchemaPart(Schemas.CONTENT_SIDEBAR_CONTENT_POSITION_BUTTON.part, {}),
            ],
        });
    }


    /* ---------------------------------------------
       renderContentSidebarContentPositionButton â€” Ø¯Ú©Ù…Ù‡ toggle
    --------------------------------------------- */
    protected renderContentSidebarContentPositionButton(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const host = CoreReactive.App.section({
            attrs: {...attrsDefault, "data-sidebar-toggle-button-host": ""},
            styles: {display: "contents"},
        });
        this._ACTIVE_TOGGLE_BUTTON_HOST = host.getElement();
        this.mountToggleButton(host);
        return host;
    }

    private mountToggleButton(host: CoreReactive.App): void {
        const hostElement = host.getElement();
        void this.loadToggleButtonRuntime().then((runtime) => {
            if (!runtime || this._SIDEBAR_DISPOSED || this._ACTIVE_TOGGLE_BUTTON_HOST !== hostElement) return;

            if (!this._TOGGLE_BUTTON_INSTANCE) {
                const bind = this._COMPONENT_PROPS_BIND;
                const prop_sidebarBtnOpenSize = bind.prop_sidebarBtnOpenSize;
                this._TOGGLE_BUTTON_INSTANCE = new runtime.ComponentButton(
                    {
                        classList: [],
                        prop_btnStyles: {padding: "0"},
                        prop_btnWidth: CoreObservable.App.computed(
                            (size) => `${size}px`,
                            [prop_sidebarBtnOpenSize],
                            this.getScope(),
                        ) as any,
                        prop_btnHeight: CoreObservable.App.computed(
                            (size) => `${size}px`,
                            [prop_sidebarBtnOpenSize],
                            this.getScope(),
                        ) as any,
                        prop_btnType: "button" as SidebarToggleButtonAction,
                        prop_btnTitle: this.executeSchemaPart(Schemas.CONTENT_SIDEBAR_CONTENT_POSITION_BUTTON_ICON.part, {}),
                    } as any,
                    {
                        CLICK: () => {
                            const isOpen = this.get("prop_sidebarIsOpen");
                            this.set("prop_sidebarIsOpen", !isOpen);
                        },
                    } as any,
                );
            }

            const reactiveButton = (this._TOGGLE_BUTTON_INSTANCE as any).getReactiveElement?.();
            const buttonElement = reactiveButton?.getElement?.() ?? this._TOGGLE_BUTTON_INSTANCE?.getElement();
            if (buttonElement && buttonElement.parentElement !== hostElement) {
                hostElement.replaceChildren(buttonElement);
            }
        });
    }

    private loadToggleButtonRuntime(): Promise<SidebarToggleButtonRuntime | null> {
        if (this._TOGGLE_BUTTON_RUNTIME) return Promise.resolve(this._TOGGLE_BUTTON_RUNTIME);
        if (this._TOGGLE_BUTTON_RUNTIME_PROMISE) return this._TOGGLE_BUTTON_RUNTIME_PROMISE;

        this._TOGGLE_BUTTON_RUNTIME_PROMISE = import("../componentButton/ComponentButton")
            .then((runtime) => {
                this._TOGGLE_BUTTON_RUNTIME = runtime;
                this._TOGGLE_BUTTON_RUNTIME_PROMISE = null;
                return runtime;
            })
            .catch((error) => {
                this._TOGGLE_BUTTON_RUNTIME_PROMISE = null;
                console.error("ComponentSidebar could not load its toggle button", error);
                return null;
            });

        return this._TOGGLE_BUTTON_RUNTIME_PROMISE;
    }

    /* ---------------------------------------------
       renderContentSidebarContentPositionButtonIcon â€” Ø¢ÛŒÚ©ÙˆÙ† Ø¯Ú©Ù…Ù‡ toggle
    --------------------------------------------- */
    protected renderContentSidebarContentPositionButtonIcon(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const bind = this._COMPONENT_PROPS_BIND;

        const prop_sidebarBtnOpenSize = data?.["prop_sidebarBtnOpenSize"] ?? bind.prop_sidebarBtnOpenSize;
        const prop_sidebarIsOpen     = data?.["prop_sidebarIsOpen"]     ?? bind.prop_sidebarIsOpen;
        const prop_sidebarDirection   = data?.["prop_sidebarDirection"]   ?? bind.prop_sidebarDirection;
        const prop_delayOpen         = data?.["prop_delayOpen"]          ?? bind.prop_delayOpen;
        const prop_delayClose        = data?.["prop_delayClose"]         ?? bind.prop_delayClose;
        const delayedSidebarIsOpen   = this.getDelayedSidebarOpenState(prop_sidebarIsOpen, prop_delayOpen, prop_delayClose);

        const iconColor = UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1);

        const iconDefObservable = CoreObservable.App.computed(
            (isOpen, direction) => {
                return getSidebarToggleIconDefinition(isOpen, direction);
            },
            [delayedSidebarIsOpen, prop_sidebarDirection],
            this.getScope(),
        );

        const iconSizeObservable = CoreObservable.App.computed(
            (btnSize) => Math.round(2 * btnSize / 3),
            [prop_sidebarBtnOpenSize],
            this.getScope(),
        );
        return CoreReactive.App.i({
            attrs: {...attrsDefault},
            styles: {
                outline: "none",
                textAlign: "center",
            },
            on: {
                click: (event: Event) => event.preventDefault(),
                mouseenter: (event: Event) => event.preventDefault(),
                mouseleave: (event: Event) => event.preventDefault(),
            },
            children: [CreateIcon(iconDefObservable as any, {
                size: iconSizeObservable as any,
                primaryColor: iconColor,
            })],
        });
    }
}
