import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreLanguage from "@/core_languages";
import * as CoreConfig from "@/core_configs";
import type {PartAttrDefault} from "@/core_components";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import type {PropsType as StructureProps} from "../componentStructure/Props";
import {Component as Button} from "../componentButton/runtime";
import {ButtonAction, ButtonSemantic} from "../componentButton/Props";
import {Component as PositionMenu} from "../componentPositionMenu/runtime";
import {Component as Label} from "../componentLabel/runtime";
import {Keys} from "../../../module_categories/languages/keys/components/inputColorSimple";
import {ComponentInputColorSimpleBase, type InputColorSimpleIdentity} from "./ComponentInputColorSimpleBase";
import type {PropsConfigType} from "./Props";
import type {MethodsConfigType} from "./Methods";
import {Schemas} from "./Schemas";
import {createInputColorSimpleStep} from "./Step";
import {InputColorSimplePalette, findSimpleColor, normalizeSimpleColor} from "./Palette";

const texts = Keys.category.components.inputColorSimple.texts;
type Child = {dispose(): void};

export class ComponentInputColorSimple extends ComponentInputColorSimpleBase<ReturnType<typeof createInputColorSimpleStep>> {
    private readonly draft = new CoreObservable.App<string | null>(null);
    private readonly opened = new CoreObservable.App(false);
    private readonly validationContent = new CoreObservable.App<CoreReactive.App | null>(null);
    private children: Child[] = [];
    private menu: PositionMenu | null = null;
    private trigger: HTMLButtonElement | null = null;
    private paletteElement: HTMLElement | null = null;
    private disposed = false;

    constructor(config?: Partial<StructureProps & PropsConfigType>, methods?: MethodsConfigType<ComponentInputColorSimple>, identity?: InputColorSimpleIdentity) {
        super(identity, createInputColorSimpleStep());
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
    }

    private translated(key: Parameters<typeof CoreLanguage.App.translate>[0]) {
        return CoreLanguage.App.translate(key);
    }

    private computed<T>(fn: (...values: any[]) => T, dependencies: any[]): CoreObservable.App<T> {
        return CoreObservable.App.computed(fn, dependencies, this.getScope());
    }

    override renderContentComponent(): CoreReactive.App {
        return this.executeSchemaPart(Schemas.MAIN.part, {});
    }

    override renderManagerComponent(part: string, attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>, extra?: any): CoreReactive.App {
        if (part === ComponentStructureTrait.schemas.COMPONENT.part) return ComponentStructureTrait.renderComponentSchema(this, attrs, data);
        if (part === ComponentStructureTrait.schemas.STRUCTURE.part) return ComponentStructureTrait.renderStructureSchema(this, attrs, data);
        if (part === Schemas.MAIN.part) return this.renderMain(attrs);
        if (part === Schemas.TRIGGER.part) return this.renderTrigger(attrs);
        if (part === Schemas.PALETTE.part) return this.renderPalette(attrs);
        if (part === Schemas.COLOR.part) return this.renderColor(attrs, extra.index);
        return super.renderManagerComponent(part, attrs, data, extra);
    }

    private renderMain(attrs: PartAttrDefault): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        // Normalize both initial and externally supplied values, preserving invalid values for feedback.
        const syncValue = (value: unknown) => {
            const normalized = normalizeSimpleColor(value);
            if (normalized !== value) this.set("prop_value", normalized);
            this.draft.set(findSimpleColor(normalized)?.value ?? null);
            this.updateValidity();
        };
        bind.prop_value.subscribe(syncValue, this.getScope());
        syncValue(bind.prop_value.get());
        const trigger = this.executeSchemaPart(Schemas.TRIGGER.part, {});
        this.menu = new PositionMenu({
            prop_menuSelector: trigger,
            prop_menuBody: this.executeSchemaPart(Schemas.PALETTE.part, {}),
            prop_menuBodyWidth: "min(320px, calc(100vw - 32px))",
            prop_menuBtnAcceptHas: bind.prop_confirmSelection,
            prop_menuBtnRejectHas: bind.prop_confirmSelection,
        } as any, {
            CLICK_OPEN: () => {
                if (this.get("prop_isDisable")) { this.close(); return; }
                this.draft.set(findSimpleColor(this.get("prop_value"))?.value ?? null);
                this.opened.set(true);
                queueMicrotask(() => {
                    if (!this.disposed && this.opened.get()) this.focusOption();
                });
            },
            CLICK_ACCEPT: (event: Event) => {
                if (!this.get("prop_isDisable")) this.commit(this.draft.get(), event);
                this.close();
                return true;
            },
            CLICK_REJECT: () => this.close(false),
        } as any);
        this.children.push(this.menu);
        this.menu.getObservable("prop_menuIsOpen")?.subscribe((open: boolean) => {
            this.opened.set(open);
            if (!open) this.draft.set(findSimpleColor(this.get("prop_value"))?.value ?? null);
        }, this.getScope());
        bind.prop_isDisable.subscribe((disabled: boolean) => { if (disabled) this.close(false); this.updateValidity(); }, this.getScope());
        const escape = (event: KeyboardEvent) => {
            if (event.key === "Escape" && this.opened.get()) {
                event.preventDefault();
                this.close();
            }
        };
        document.addEventListener("keydown", escape);
        this.getScope().track(() => document.removeEventListener("keydown", escape));
        const labelProps: Record<string, unknown> = {};
        for (const key of Object.keys(ComponentLabelTraitDefinition.props)) labelProps[key] = bind[key];
        const label = new Label(labelProps as any, {CLICK: () => this.trigger?.focus()});
        this.children.push(label);
        this.loadValidation();
        this.updateValidity();
        return CoreReactive.App.section({attrs: {...attrs}, children: [
            label.getReactiveElement(), this.menu.getReactiveElement(),
            CoreReactive.App.input({
                props: {type: "hidden"},
                attrsBind: {name: bind.prop_name, disabled: bind.prop_isDisable},
                propsBind: {value: this.computed((value: string | null) => findSimpleColor(value)?.value ?? "", [bind.prop_value])},
            }),
            CoreReactive.App.section({
                attrs: {"data-part-name": Schemas.VALIDATION.part, role: "alert"},
                styles: {color: "var(--errorColor1)"},
                children: [this.computed((value: string | null, disabled: boolean, message: string) => !disabled && value != null && !findSimpleColor(value) ? message : "", [bind.prop_value, bind.prop_isDisable, this.translated(texts.invalid)]), this.validationContent],
            }),
        ]});
    }

    private renderTrigger(attrs: PartAttrDefault): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const caption = this.computed((value, showName, placeholder, defaultText) => {
            const color = findSimpleColor(value);
            if (!color) return placeholder || defaultText;
            return showName ? CoreLanguage.App.translate(color.name).get() : "";
        }, [bind.prop_value, bind.prop_showColorName, bind.prop_placeholder, this.translated(texts.placeholder), CoreConfig.App.state(CoreConfig.States.Language).observable()]);
        const button = new Button({
            prop_btnTitle: caption,
            prop_btnType: ButtonAction.BUTTON,
            prop_btnSemantic: ButtonSemantic.BACK,
            prop_btnDisabled: bind.prop_isDisable,
            prop_btnStyles: {width: "100%", justifyContent: "space-between", textAlign: "start"},
        } as any);
        this.children.push(button);
        this.trigger = button.getElement().querySelector("button");
        if (this.trigger) {
            this.trigger.setAttribute("aria-haspopup", "dialog");
            this.trigger.setAttribute("aria-label", CoreLanguage.App.translate(texts.placeholder).get());
            const native = this.trigger;
            this.opened.subscribe((open) => native.setAttribute("aria-expanded", String(open)), this.getScope());
            native.setAttribute("aria-expanded", "false");
            const swatch = CoreReactive.App.section({
                attrs: {"aria-hidden": "true"},
                stylesBind: this.computed((value) => ({width: "1.4rem", height: "1.4rem", flexShrink: "0", marginInline: "0.5rem", borderRadius: "var(--borderRadiusMedium)", border: "1px solid var(--darkColor1)", backgroundColor: findSimpleColor(value)?.value ?? "transparent"}), [bind.prop_value]),
            });
            native.prepend(swatch.getElement());
            native.addEventListener("keydown", this.onTriggerKey);
            this.getScope().track(() => native.removeEventListener("keydown", this.onTriggerKey));
        }
        return CoreReactive.App.section({attrs: {...attrs}, children: [button.getReactiveElement()]});
    }

    private readonly onTriggerKey = (event: KeyboardEvent) => {
        if (event.key === "ArrowDown" && !this.get("prop_isDisable")) {
            event.preventDefault();
            if (this.opened.get()) this.focusOption(); else this.trigger?.click();
        }
    };

    private renderPalette(attrs: PartAttrDefault): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const grid = CoreReactive.App.section({
            attrs: {role: "radiogroup", "aria-label": "Color palette"},
            attrsBind: {"aria-label": this.translated(texts.palette)},
            styles: {display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "6px"},
            children: InputColorSimplePalette.map((_, index) => this.executeSchemaPart(Schemas.COLOR.part, {index})),
            on: {keydown: (event) => this.moveFocus(event as KeyboardEvent)},
        });
        this.paletteElement = grid.getElement() as HTMLElement;
        const clear = new Button({
            prop_btnTitle: this.translated(texts.clear), prop_btnType: ButtonAction.BUTTON,
            prop_btnSemantic: ButtonSemantic.BACK, prop_show: bind.prop_allowClear,
            prop_btnDisabled: bind.prop_isDisable,
        } as any, {CLICK: (event: Event) => {
            if (this.get("prop_isDisable") || !this.get("prop_allowClear")) return;
            this.draft.set(null);
            if (!this.get("prop_confirmSelection")) { this.commit(null, event); this.close(); }
        }});
        this.children.push(clear);
        return CoreReactive.App.section({attrs: {...attrs, role: "dialog"}, attrsBind: {"aria-label": this.translated(texts.palette)}, styles: {padding: "14px"}, children: [
            grid,
            CoreReactive.App.section({
                stylesBind: this.computed((allowClear) => ({display: allowClear ? "flex" : "none", justifyContent: "center", paddingBlockStart: "12px", marginBlockStart: "12px", borderBlockStart: "1px solid var(--darkColor1)"}), [bind.prop_allowClear]),
                children: [clear.getReactiveElement()],
            }),
        ]});
    }

    private renderColor(attrs: PartAttrDefault, index: number): CoreReactive.App {
        const color = InputColorSimplePalette[index];
        const selected = this.computed((value) => value === color.value, [this.draft]);
        const foreground = ["white", "yellow", "lime", "amber", "green", "cyan"].includes(color.id) ? "#0f172a" : "#ffffff";
        const option = new Button({
            prop_btnTitle: this.translated(color.name),
            prop_btnType: ButtonAction.BUTTON, prop_btnSemantic: ButtonSemantic.CUSTOM,
            prop_btnDisabled: this._COMPONENT_PROPS_BIND.prop_isDisable,
            prop_btnTitleColor: "inherit",
            prop_btnTitleColor_hover: "inherit",
            prop_btnTitleStyles: {padding: "0", fontSize: "11px", lineHeight: "1.4", fontWeight: "500"},
            prop_btnBackgroundColor: "transparent",
            prop_btnBackgroundColor_hover: "transparent",
            prop_btnStyles: this.computed((checked) => ({width: "100%", height: "auto", minHeight: "78px", padding: "8px 4px", gap: "7px", flexDirection: "column", borderRadius: "12px", border: checked ? "1px solid var(--primaryColor1)" : "1px solid transparent", backgroundColor: checked ? "color-mix(in srgb, var(--primaryColor1) 10%, transparent)" : "transparent", fontSize: "11px", lineHeight: "1.4", justifyContent: "center", transition: "background-color 160ms ease, border-color 160ms ease"}), [selected]),
        } as any, {CLICK: (event: Event) => {
            if (this.get("prop_isDisable")) return;
            this.draft.set(color.value);
            if (!this.get("prop_confirmSelection")) { this.commit(color.value, event); this.close(); }
        }});
        this.children.push(option);
        const native = option.getElement().querySelector("button")!;
        const swatch = CoreReactive.App.section({
            attrs: {"aria-hidden": "true"},
            stylesBind: this.computed((checked) => ({display: "flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", flexShrink: "0", borderRadius: "10px", backgroundColor: color.value, color: foreground, fontSize: "20px", fontWeight: "700", boxShadow: checked ? `0 0 0 2px ${foreground}, 0 0 0 3px ${color.value}` : "inset 0 0 0 1px rgba(15, 23, 42, 0.12), 0 2px 4px rgba(15, 23, 42, 0.08)", transition: "box-shadow 160ms ease"}), [selected]),
            children: [this.computed((checked) => checked ? "✓" : "", [selected])],
        });
        native.prepend(swatch.getElement());
        native.setAttribute("role", "radio");
        native.setAttribute("data-color", color.value);
        native.setAttribute("data-part-name", Schemas.COLOR.part);
        const label = this.translated(color.name);
        const updateLabel = (name: string) => { native.setAttribute("aria-label", name); native.title = name; };
        updateLabel(label.get());
        label.subscribe(updateLabel, this.getScope());
        const updateSelected = (checked: boolean) => { native.setAttribute("aria-checked", String(checked)); };
        updateSelected(selected.get());
        selected.subscribe(updateSelected, this.getScope());
        // One tab stop for the group; arrows move focus without committing a draft.
        const tabIndex = this.computed((value) => value === color.value || (!value && index === 0) ? 0 : -1, [this.draft]);
        native.tabIndex = tabIndex.get();
        tabIndex.subscribe((value) => { native.tabIndex = value; }, this.getScope());
        return CoreReactive.App.section({attrs: {...attrs}, children: [option.getReactiveElement()]});
    }

    private moveFocus(event: KeyboardEvent): void {
        const options = Array.from(this.paletteElement?.querySelectorAll<HTMLButtonElement>('[role="radio"]') ?? []);
        const index = options.indexOf(event.target as HTMLButtonElement);
        if (index < 0) return;
        const rtl = CoreConfig.Settings.DirectionRtl.get();
        const delta = {ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: 4, ArrowUp: -4}[event.key];
        if (delta === undefined && event.key !== "Home" && event.key !== "End") return;
        event.preventDefault();
        const next = event.key === "Home" ? 0 : event.key === "End" ? 15 : (index + delta + 16) % 16;
        options.forEach((button, i) => { button.tabIndex = i === next ? 0 : -1; });
        options[next].focus();
    }

    private focusOption(): void {
        const options = this.paletteElement?.querySelectorAll<HTMLButtonElement>('[role="radio"]');
        const index = Math.max(0, InputColorSimplePalette.findIndex((color) => color.value === this.draft.get()));
        options?.[index]?.focus();
    }

    private close(restoreFocus = true): void {
        this.menu?.closeMenu();
        this.opened.set(false);
        this.draft.set(findSimpleColor(this.get("prop_value"))?.value ?? null);
        if (restoreFocus && !this.disposed) this.trigger?.focus();
    }

    private commit(value: string | null, event: Event): void {
        if (this.get("prop_isDisable") || (value != null && !findSimpleColor(value))) return;
        const previous = normalizeSimpleColor(this.get("prop_value"));
        if (value === previous) return;
        this.set("prop_value", value);
        this.executeMethod("CHANGE", event, {PREVIOUS_COLOR: previous});
    }

    private updateValidity(): void {
        const value = this.get("prop_value");
        const invalid = !this.get("prop_isDisable") && value != null && !findSimpleColor(value);
        this.trigger?.setCustomValidity(invalid ? CoreLanguage.App.translate(texts.invalid).get() : "");
        this.trigger?.setAttribute("aria-invalid", String(invalid));
    }

    private loadValidation(): void {
        const bind = this._COMPONENT_PROPS_BIND;
        let validator: InstanceType<typeof import("../componentValidate/runtime").Component> | null = null;
        let pending = false;
        const update = () => {
            if (this.disposed) return;
            const enabled = this.get("prop_hasRules") && !this.get("prop_isDisable");
            if (!enabled) { this.validationContent.set(null); return; }
            if (validator) { this.validationContent.set(validator.getReactiveElement()); return; }
            if (pending) return;
            pending = true;
            void import("../componentValidate/runtime").then((runtime) => {
                if (this.disposed) return;
                validator = new runtime.Component({
                    prop_listRules: bind.prop_listRules,
                    prop_msgRules: bind.prop_msgRules,
                    prop_isAbsolute: bind.prop_isAbsoluteRule,
                    prop_title: bind.prop_labelTitle,
                    prop_value: this.computed((value) => value ?? "", [bind.prop_value]),
                    prop_referenceComponent: this,
                } as any);
                this.children.push(validator);
                pending = false;
                update();
            }).catch((error) => { pending = false; if (!this.disposed) console.error("InputColorSimple could not load validation", error); });
        };
        bind.prop_hasRules.subscribe(update, this.getScope());
        bind.prop_isDisable.subscribe(update, this.getScope());
        update();
    }

    dispose(): void {
        if (this.disposed) return;
        this.disposed = true;
        this.close(false);
        this.children.reverse().forEach((child) => child.dispose());
        this.children = [];
        this.getScope().dispose();
        this.disposeStep();
    }
}
