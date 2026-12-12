import * as CoreComponents from "@/core_components";
import * as Reactive from "@/core_reactive";
import * as Observable from "@/core_observable";
import * as Const from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import {Css_Color} from "@/util_styles";
import {CreateIcon} from "../../../module_icons/basic/methods";
import {Definition as SuccessIcon} from "../../../module_icons/src/statusChecked/Definition";
import {Definition as ErrorIcon} from "../../../module_icons/src/statusError/Definition";
import {Definition as WarningIcon} from "../../../module_icons/src/symbolExclumationWarning/Definition";
import {ComponentElementPosition} from "../componentElementPosition/ComponentElementPosition";
import {ElementPositionTypes} from "../componentElementPosition/Props";
import {ComponentBorder} from "../componentBorder/ComponentBorder";
import {ComponentIcon} from "../componentIcon/ComponentIcon";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import {Definition} from "./Definition";
import {Props, type PropsType, type PropsConfigType} from "./Props";
import {Schemas, type SchemasType} from "./Schemas";
import {Methods, type MethodsType, type MethodsConfigType} from "./Methods";

const ANIMATION_MS = 200;

export class ComponentMessagePosition extends CoreComponents.App<PropsType & Record<string, any>, SchemasType, any, MethodsType, CoreComponents.ComponentWorkflow> {
    protected _COMPONENT_DEFINITION = Definition;
    protected _COMPONENT_PATTERN = CoreComponents.DefineProp<PropsType & Record<string, any>>({...ComponentStructureTrait.props, ...Props});
    protected _COMPONENT_SCHEMA = CoreComponents.DefineSchema<SchemasType, PropsType & Record<string, any>>(Schemas);
    protected _COMPONENT_METHODS = CoreComponents.DefineMethod<MethodsType, PropsType & Record<string, any>>(Methods);
    private position: ComponentElementPosition | null = null;
    private border: ComponentBorder | null = null;
    private icon: ComponentIcon | null = null;
    private observer: MutationObserver | null = null;
    private timer: ReturnType<typeof setTimeout> | null = null;
    private disposed = false;
    private started = false;

    constructor(config?: Partial<StructurePropsType & PropsConfigType>, methods?: MethodsConfigType<ComponentMessagePosition>, identity?: {unique?: any; emit?: any; events?: Record<string, any> | null}) {
        super("message-position", null);
        this.renderComponent(config as any, methods as any, identity?.events ?? null, identity?.unique, identity?.emit);
        // Start only after mounting, so time spent constructing a detached tree is not counted.
        this.observer = new MutationObserver(() => this.start());
        this.observer.observe(document.documentElement, {childList: true, subtree: true});
        this.start();
    }

    override renderContentComponent(): Reactive.App {
        return this.executeSchemaPart(Schemas.POSITION_BORDER.part, {});
    }

    override renderManagerComponent(partName: string, attrs: CoreComponents.PartAttrDefault, data: Record<string, Observable.App<any>>, extra?: any): Reactive.App {
        if (partName === ComponentStructureTrait.schemas.COMPONENT.part) return ComponentStructureTrait.renderComponentSchema(this, attrs, data);
        if (partName === ComponentStructureTrait.schemas.STRUCTURE.part) return ComponentStructureTrait.renderStructureSchema(this, attrs, data);
        if (partName !== Schemas.POSITION_BORDER.part) return super.renderManagerComponent(partName, attrs, data, extra);
        const bind = this._COMPONENT_PROPS_BIND;
        const color = (custom: Observable.App<any>, background = false) => Observable.App.computed((type, value) => {
            const palette = {success: Const.ColorMain.SUCCESS, warning: Const.ColorMain.WARNING, error: Const.ColorMain.ERROR}[type as string];
            return palette ? Css_Color(palette, background ? Const.ColorGrad.GRADE_4 : Const.ColorGrad.GRADE_1) : value;
        }, [bind.prop_type, custom], this.getScope());
        const textColor = color(bind.prop_textColor);
        const iconValue = Observable.App.computed((selected, type, primaryColor, iconWidth) => {
            const name = selected ?? (type === "custom" ? null : type);
            if (!name || typeof name !== "string") return name;
            const definition = {success: SuccessIcon, warning: WarningIcon, error: ErrorIcon}[name];
            return definition ? CreateIcon(definition, {size: iconWidth, primaryColor: primaryColor ?? "currentColor"}) : null;
        }, [bind.prop_icon, bind.prop_type, color(bind.prop_iconColor), bind.prop_iconWidth], this.getScope());
        this.icon = new ComponentIcon({prop_icon: iconValue});
        const iconWrapper = Reactive.App.div({
            attrs: {"data-message-position-icon-wrapper": ""},
            styles: {display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box"},
            stylesBind: Observable.App.computed((iconWidth: string) => ({width: iconWidth, flex: `0 0 ${iconWidth}`}), [bind.prop_iconWidth], this.getScope()),
            children: [this.icon.getElement()],
        });
        const content = Reactive.App.section({
            attrs: {...attrs, "data-message-position-content": ""},
            styles: {display: "flex", alignItems: "center", gap: "12px", width: "100%", boxSizing: "border-box", overflowWrap: "anywhere"},
            attrsBind: {role: bind.prop_type.map(type => type === "error" || type === "warning" ? "alert" : "status", this.getScope())},
            children: [
                Reactive.App.create("b", {propsBind: {textContent: bind.prop_message}, styles: {flex: "1", minWidth: "0", overflowWrap: "anywhere"}}),
                iconWrapper,
            ],
        });
        const borderStyles = Observable.App.computed((padding: Const.Sizes) => ({
            borderWidth: "1px", borderRadius: "8px", boxSizing: "border-box", padding: UtilStyle.Css_Padding(padding),
        }), [bind.prop_padding], this.getScope());
        this.border = new ComponentBorder({
            prop_content: content, prop_width: bind.prop_width as any, prop_contentColor: textColor.get(),
            prop_contentBackgroundColor: color(bind.prop_backgroundColor, true).get(), prop_borderColor: color(bind.prop_borderColor).get(),
            prop_borderClass: ["shadow-sm", "position-relative"],
            prop_borderStyles: borderStyles as any,
        });
        textColor.subscribe(value => this.border?.set("prop_contentColor", value), this.getScope());
        color(bind.prop_backgroundColor, true).subscribe(value => this.border?.set("prop_contentBackgroundColor", value), this.getScope());
        color(bind.prop_borderColor).subscribe(value => this.border?.set("prop_borderColor", value), this.getScope());
        this.border.getElement().setAttribute("data-part-name", "positionBorder");
        this.position = new ComponentElementPosition({
            prop_content: this.border.getElement(), prop_positionType: ElementPositionTypes.FIX,
            prop_positionWidth: "max-content", prop_positionZIndex: 10000,
            prop_positionStyles: {maxWidth: "calc(100vw - 24px)", transition: `transform ${ANIMATION_MS}ms ease`, visibility: "hidden"},
        });
        for (const name of ["prop_position", "prop_distance"] as const) bind[name].subscribe(() => this.place(!this.started), this.getScope());
        this.place(true);
        return this.position.getReactiveElement() as Reactive.App;
    }

    private place(hidden: boolean): void {
        if (!this.position) return;
        const edge = this.get("prop_position");
        const distance = this.get("prop_distance");
        const vertical = edge === "top" || edge === "bottom";
        for (const side of ["top", "bottom", "left", "right"] as const) {
            this.position.set(`prop_position${side[0].toUpperCase()}${side.slice(1)}` as any, side === edge ? distance : (side === (vertical ? "left" : "top") ? "50%" : null));
        }
        const offset = `calc(100% + ${distance} + 2px)`;
        this.position.set("prop_positionTranslate", vertical
            ? `translate(-50%, ${hidden ? (edge === "top" ? `calc(-100% - ${distance} - 2px)` : offset) : "0px"})`
            : `translate(${hidden ? (edge === "left" ? `calc(-100% - ${distance} - 2px)` : offset) : "0px"}, -50%)`);
    }

    private start(): void {
        if (this.disposed || this.started || !this.getElement().isConnected) return;
        this.started = true;
        this.observer?.disconnect();
        this.observer = null;
        const element = this.position!.getElement().querySelector<HTMLElement>('[data-part-name="part-position"]');
        if (element) {element.style.visibility = "visible"; void element.offsetHeight;}
        this.place(false);
        this.timer = setTimeout(() => {
            const duration = this.get("prop_duration");
            this.timer = setTimeout(() => this.call_close(), Number.isFinite(duration) ? Math.max(0, duration) : 1500);
        }, ANIMATION_MS);
    }

    call_close(): void {
        if (this.disposed) return;
        if (this.timer !== null) clearTimeout(this.timer);
        this.place(true);
        this.timer = setTimeout(() => this.dispose(), ANIMATION_MS);
    }

    dispose(): void {
        if (this.disposed) return;
        this.disposed = true;
        if (this.timer !== null) clearTimeout(this.timer);
        this.observer?.disconnect();
        this.getElement().remove();
        this.icon?.disposeStep();
        this.icon?.getScope().dispose();
        this.border?.dispose();
        this.border?.getScope().dispose();
        this.position?.dispose();
        this.getScope().dispose();
    }
}
