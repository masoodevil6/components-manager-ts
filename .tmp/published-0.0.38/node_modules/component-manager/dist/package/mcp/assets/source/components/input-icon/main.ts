import * as Reactive from "@/core_reactive";
import * as Observable from "@/core_observable";
import * as Language from "@/core_languages";
import * as Config from "@/core_configs";
import * as UtilStyle from "@/util_styles";
import * as UtilConst from "@/util_consts";
import type {PartAttrDefault} from "@/core_components";
import {Tools} from "@/core_components";
import {Component as PositionMenu} from "../componentPositionMenu/runtime";
import {Component as Button} from "../componentButton/runtime";
import {ButtonAction, ButtonSemantic} from "../componentButton/Props";
import {Component as Label} from "../componentLabel/runtime";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import type {PropsType as StructureProps} from "../componentStructure/Props";
import {CreateIcon} from "../../../module_icons/basic/methods";
import type {IconDefinition} from "../../../module_icons/basic/interface";
import {Keys} from "../../../module_categories/languages/keys/components/inputIcon";
import {ComponentInputIconBase, type InputIconIdentity} from "./ComponentInputIconBase";
import type {PropsConfigType, InputIconValue} from "./Props";
import type {MethodsConfigType} from "./Methods";
import {Schemas} from "./Schemas";
import {createInputIconStep} from "./Step";
import {InputIconCatalog, loadInputIcon} from "./Catalog";

const texts = Keys.category.components.inputIcon.texts;
type Child = {dispose(): void};

export class ComponentInputIcon extends ComponentInputIconBase<ReturnType<typeof createInputIconStep>> {
    private readonly draftIcon = new Observable.App<string | null>(null);
    private readonly draftSize = new Observable.App<number | null>(24);
    private readonly draftColor = new Observable.App<string | null>(null);
    private readonly draftSecondaryColor = new Observable.App<string | null>(null);
    private readonly stage = new Observable.App<"choose" | "appearance">("choose");
    private appearanceElement: HTMLElement | null = null;
    private readonly search = new Observable.App<string | null>(null);
    private readonly opened = new Observable.App(false);
    private readonly selectedTitle = new Observable.App<string | null>(null);
    private readonly content = new Observable.App<Reactive.App | null>(null);
    private readonly children: Child[] = [];
    private menu: PositionMenu | null = null;
    private trigger: HTMLElement | null = null;
    private searchElement: HTMLInputElement | null = null;
    private menuLoading: Promise<void> | null = null;
    private menuReady = false;
    private disposed = false;
    private composition: ReturnType<typeof Tools.Workflow.Capture_ComponentWorkflowComposition> = null;

    constructor(config?: Partial<StructureProps & PropsConfigType>, methods?: MethodsConfigType<ComponentInputIcon>, identity?: InputIconIdentity) {
        super(identity, createInputIconStep());
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
    }

    private computed<T>(fn: (...values: any[]) => T, dependencies: any[]): Observable.App<T> {
        return Observable.App.computed(fn, dependencies, this.getScope());
    }
    private text(key: Parameters<typeof Language.App.translate>[0]) { return Language.App.translate(key); }
    private child<T extends Child>(child: T): T { this.children.push(child); return child; }

    override renderContentComponent(): Reactive.App { return this.executeSchemaPart(Schemas.MAIN.part, {}); }

    override renderManagerComponent(part: string, attrs: PartAttrDefault, data: Record<string, Observable.App<any>>, extra?: any): Reactive.App {
        switch (part) {
            case ComponentStructureTrait.schemas.COMPONENT.part: return ComponentStructureTrait.renderComponentSchema(this, attrs, data);
            case ComponentStructureTrait.schemas.STRUCTURE.part: return ComponentStructureTrait.renderStructureSchema(this, attrs, data);
            case Schemas.MAIN.part: return this.renderMain(attrs);
            case Schemas.TRIGGER.part: return this.renderTrigger(attrs);
            case Schemas.MENU.part: return Reactive.App.section({attrs: {...attrs}, children: [this.content]});
            default: return super.renderManagerComponent(part, attrs, data, extra);
        }
    }

    private renderMain(attrs: PartAttrDefault): Reactive.App {
        this.composition = Tools.Workflow.Capture_ComponentWorkflowComposition();
        const bind = this._COMPONENT_PROPS_BIND;
        const trigger = this.executeSchemaPart(Schemas.TRIGGER.part, {});
        this.menu = this.child(new PositionMenu({
            prop_menuSelector: trigger,
            prop_menuBody: this.executeSchemaPart(Schemas.MENU.part, {}),
            prop_menuBodyWidth: "min(440px, calc(100vw - 32px))",
            prop_menuBtnAcceptHas: true,
            prop_menuBtnRejectHas: true,
        } as any, {
            CLICK_OPEN: () => {
                if (this.get("prop_isDisable")) { this.close(false); return; }
                this.resetDraft();
                this.stage.set(this.draftIcon.get() ? "appearance" : "choose");
                this.search.set(null);
                this.opened.set(true);
                void this.ensureMenu();
            },
            CLICK_ACCEPT: (event: Event) => {
                if (!this.get("prop_isDisable")) this.commit(event);
                this.close();
                return true;
            },
            CLICK_REJECT: () => this.close(),
        } as any));
        this.menu.getObservable("prop_menuIsOpen")?.subscribe((open: boolean) => {
            this.opened.set(open);
            if (!open) this.resetDraft();
        }, this.getScope());
        bind.prop_value.subscribe(() => this.resetDraft(), this.getScope());
        bind.prop_isDisable.subscribe((disabled: boolean) => { if (disabled) this.close(false); }, this.getScope());
        const escape = (event: KeyboardEvent) => {
            // The color picker owns Escape while its nested menu is open.
            if (event.key === "Escape" && this.opened.get() && !this.colorMenuOpen()) {
                event.preventDefault();
                this.close();
            }
        };
        document.addEventListener("keydown", escape);
        this.getScope().track(() => document.removeEventListener("keydown", escape));
        const labelProps: Record<string, any> = {};
        for (const key of Object.keys(ComponentLabelTraitDefinition.props)) labelProps[key] = bind[key];
        const label = this.child(new Label(labelProps, {CLICK: () => this.trigger?.focus()}));
        return Reactive.App.section({attrs: {...attrs}, className: ["w-100"], children: [
            label.getReactiveElement(), this.menu.getReactiveElement(),
            Reactive.App.input({
                props: {type: "hidden"},
                attrsBind: {name: bind.prop_name, disabled: bind.prop_isDisable},
                propsBind: {value: this.computed((value: InputIconValue | null) => value ? JSON.stringify(value) : "", [bind.prop_value])},
            }),
        ]});
    }

    private renderTrigger(attrs: PartAttrDefault): Reactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const custom = bind.prop_menuSelector.get() as HTMLElement | Reactive.App | null;
        if (custom != null) {
            const element = custom instanceof HTMLElement ? custom : custom.getElement() as HTMLElement;
            this.trigger = element.matches("button, a[href], input, [tabindex]")
                ? element : element.querySelector<HTMLElement>("button, a[href], input, [tabindex]") ?? element;
            const trigger = this.trigger;
            const attributes = ["role", "tabindex", "aria-haspopup", "aria-expanded", "aria-disabled"];
            const previous = attributes.map((name) => [name, trigger.getAttribute(name)] as const);
            if (!trigger.matches("button, a[href], input, [tabindex]")) {
                trigger.setAttribute("role", "button");
                trigger.tabIndex = 0;
            }
            trigger.setAttribute("aria-haspopup", "dialog");
            trigger.setAttribute("aria-expanded", "false");
            trigger.setAttribute("aria-disabled", String(bind.prop_isDisable.get()));
            this.opened.subscribe((open) => trigger.setAttribute("aria-expanded", String(open)), this.getScope());
            bind.prop_isDisable.subscribe((disabled: boolean) => trigger.setAttribute("aria-disabled", String(disabled)), this.getScope());
            const keydown = (event: KeyboardEvent) => {
                const native = trigger.matches("button, input, a[href]");
                if (event.key === "ArrowDown" || (!native && (event.key === "Enter" || event.key === " "))) {
                    event.preventDefault();
                    if (!this.get("prop_isDisable")) trigger.click();
                }
            };
            trigger.addEventListener("keydown", keydown);
            this.getScope().track(() => {
                trigger.removeEventListener("keydown", keydown);
                for (const [name, value] of previous) {
                    if (value == null) trigger.removeAttribute(name);
                    else trigger.setAttribute(name, value);
                }
            });
            return Reactive.App.section({attrs: {...attrs}, children: [custom]});
        }
        const button = this.child(new Button({
            prop_btnTitle: this.computed((value, title, placeholder, fallback) => value ? title || value.icon : placeholder || fallback,
                [bind.prop_value, this.selectedTitle, bind.prop_placeholder, this.text(texts.placeholder)]),
            prop_btnType: ButtonAction.BUTTON,
            prop_btnSemantic: ButtonSemantic.CUSTOM,
            prop_btnBackgroundColor: "transparent",
            prop_btnBackgroundColor_hover: "transparent",
            prop_btnDisabled: bind.prop_isDisable,
            prop_btnStyles: {width: "100%", gap: "10px", justifyContent: "space-between", textAlign: "start"},
        } as any));
        this.trigger = button.getElement().querySelector("button");
        if (this.trigger) {
            this.trigger.setAttribute("aria-haspopup", "dialog");
            this.trigger.setAttribute("aria-expanded", "false");
            this.opened.subscribe((open) => this.trigger?.setAttribute("aria-expanded", String(open)), this.getScope());
            const selection = this.computed((value: InputIconValue | null) => value, [bind.prop_value]);
            this.trigger.prepend(this.preview(selection, true).getElement());
            const arrow = document.createElement("span");
            arrow.textContent = "▾";
            arrow.setAttribute("aria-hidden", "true");
            this.trigger.appendChild(arrow);
            const down = (event: KeyboardEvent) => {
                if (event.key === "ArrowDown" && !this.get("prop_isDisable")) { event.preventDefault(); this.trigger?.click(); }
            };
            this.trigger.addEventListener("keydown", down);
            this.getScope().track(() => this.trigger?.removeEventListener("keydown", down));
        }
        return Reactive.App.section({
            attrs: {...attrs},
            stylesBind: this.computed((sizeName: UtilConst.Sizes) => ({marginTop: UtilStyle.Css_Margin(sizeName)}), [Config.Settings.SizeName.observable()]),
            children: [button.getReactiveElement()],
        });
    }

    private preview(value: Observable.App<InputIconValue | null>, compact = false): Reactive.App {
        const preview = Reactive.App.section({
            attrs: {"data-icon-preview": compact ? "trigger" : "menu", "aria-hidden": "true"},
            styles: {display: "flex", justifyContent: "center", alignItems: "center", flexShrink: "0", minWidth: compact ? UtilStyle.Css_IconSize(UtilConst.Sizes.XS) : "32px", minHeight: compact ? UtilStyle.Css_IconSize(UtilConst.Sizes.XS) : "144px"},
        });
        const element = preview.getElement() as HTMLElement;
        let request = 0;
        const update = async (selection: InputIconValue | null) => {
            const current = ++request;
            if (compact) this.selectedTitle.set(null);
            element.replaceChildren();
            if (!selection) { element.textContent = "⊞"; return; }
            try {
                const definition = await loadInputIcon(selection.icon);
                if (this.disposed || current !== request) return;
                if (!definition) { element.textContent = "⊞"; return; }
                const size = compact ? UtilConst.Sizes.XS : Math.max(8, Math.min(128, Number(selection.size) || 24));
                const icon = CreateIcon(definition, {
                    size,
                    primaryColor: (selection.primaryColor !== undefined ? selection.primaryColor : selection.color) || "var(--primaryColor1)",
                    secondaryColor: selection.secondaryColor || "var(--secondaryColor1)",
                });
                element.appendChild(icon.getElement());
                if (compact) {
                    const title = this.text(definition.title).get() || selection.icon;
                    this.selectedTitle.set(title);
                }
            } catch { if (!this.disposed && current === request) element.textContent = "⊞"; }
        };
        value.subscribe((selection) => { void update(selection); }, this.getScope());
        Config.App.state(Config.States.Language).observable().subscribe(() => { void update(value.get()); }, this.getScope());
        void update(value.get());
        return preview;
    }

    private resetDraft(): void {
        const value = this.get("prop_value") as InputIconValue | null;
        this.draftIcon.set(value?.icon ?? null);
        this.draftSize.set(value?.size ?? 24);
        this.draftColor.set(value?.primaryColor !== undefined ? value.primaryColor : value?.color ?? null);
        this.draftSecondaryColor.set(value?.secondaryColor ?? null);
    }

    private async ensureMenu(): Promise<void> {
        if (this.menuReady) { this.focusStage(); return; }
        if (this.menuLoading) return this.menuLoading;
        this.content.set(Reactive.App.section({styles: {padding: "16px"}, children: [this.text(texts.loading)]}));
        this.menuLoading = this.buildMenu().catch(() => {
            if (!this.disposed) this.content.set(Reactive.App.section({styles: {padding: "16px"}, children: [this.text(texts.error)]}));
        }).finally(() => { this.menuLoading = null; });
        return this.menuLoading;
    }

    private async buildMenu(): Promise<void> {
        const [runtime, definitions] = await Promise.all([
            import("./MenuRuntime"),
            Promise.all(InputIconCatalog.map(async ({id}) => ({id, definition: await loadInputIcon(id)}))),
        ]);
        if (this.disposed) return;
        Tools.Workflow.With_ComponentWorkflowComposition(this.composition, () => this.renderMenuContent(runtime, definitions));
    }

    private renderMenuContent(runtime: typeof import("./MenuRuntime"), definitions: Array<{id: string; definition: IconDefinition | null}>): void {
        const disabled = this._COMPONENT_PROPS_BIND.prop_isDisable;
        const search = this.child(new runtime.InputSimple({
            prop_inputType: runtime.InputSimpleTypes.SEARCH,
            prop_inputValue: this.search,
            prop_inputPlaceholder: this.text(texts.search),
        } as any, {INPUT_CHANGE: (_event, _args, args) => this.search.set(args.VALUE)}));
        this.searchElement = search.getElement().querySelector("input");
        this.searchElement?.setAttribute("aria-label", this.text(texts.search).get());
        const size = this.child(new runtime.InputSize({
            prop_value: this.draftSize, prop_min: 8, prop_max: 128,
            prop_labelShow: true, prop_labelTitle: this.text(texts.size), prop_isDisable: disabled,
            prop_buttonsWidth: 32,
        } as any));
        const color = this.child(new runtime.InputColorSimple({
            prop_value: this.draftColor, prop_confirmSelection: false,
            prop_labelShow: true, prop_labelTitle: this.text(texts.primaryColor), prop_isDisable: disabled,
        } as any));
        const secondaryColor = this.child(new runtime.InputColorSimple({
            prop_value: this.draftSecondaryColor, prop_confirmSelection: false,
            prop_labelShow: true, prop_labelTitle: this.text(texts.secondaryColor), prop_isDisable: disabled,
        } as any));
        this.colorMenuOpen = () => [color, secondaryColor].some((picker) => picker.getElement().querySelector('[aria-expanded="true"]') != null);
        const grid = Reactive.App.section({
            attrs: {role: "group", "data-icon-grid": "true"},
            styles: {display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: "6px", maxHeight: "240px", overflowY: "auto", padding: "4px"},
            children: definitions.filter((item): item is {id: string; definition: IconDefinition} => !!item.definition).map(({id, definition}) => this.renderOption(id, definition)),
            on: {keydown: (event) => this.moveGridFocus(event as KeyboardEvent)},
        });
        const empty = Reactive.App.section({styles: {padding: "12px", textAlign: "center"}, children: [this.text(texts.empty)]});
        const filter = () => {
            let count = 0;
            for (const option of Array.from(grid.getElement().querySelectorAll<HTMLButtonElement>("[data-icon-id]"))) {
                if (option.style.display !== "none") count++;
            }
            (empty.getElement() as HTMLElement).style.display = count ? "none" : "block";
        };
        this.search.subscribe(filter, this.getScope());
        Config.App.state(Config.States.Language).observable().subscribe(filter, this.getScope());
        filter();
        const selection = this.computed((icon: string | null, size: number | null, primaryColor: string | null, secondaryColor: string | null) => icon ? {icon, size: size ?? 24, primaryColor, secondaryColor} : null,
            [this.draftIcon, this.draftSize, this.draftColor, this.draftSecondaryColor]);
        const chooser = Reactive.App.section({
            attrs: {"data-icon-stage": "choose"},
            attrsBind: {"aria-label": this.text(texts.choose)},
            stylesBind: this.computed((stage: string, sizeName: UtilConst.Sizes) => ({display: stage === "choose" ? "grid" : "none", gap: "12px", marginTop: UtilStyle.Css_Margin(sizeName)}), [this.stage, Config.Settings.SizeName.observable()]),
            children: [search.getReactiveElement(), grid, empty],
        });
        const appearance = Reactive.App.section({
            attrs: {"data-icon-stage": "appearance"},
            attrsBind: {"aria-label": this.text(texts.appearance)},
            stylesBind: this.computed((stage: string, sizeName: UtilConst.Sizes) => ({display: stage === "appearance" ? "grid" : "none", gap: "16px", marginTop: UtilStyle.Css_Margin(sizeName)}), [this.stage, Config.Settings.SizeName.observable()]),
            children: [
                Reactive.App.section({styles: {textAlign: "center"}, children: [this.preview(selection)]}),
                size.getReactiveElement(),
                Reactive.App.section({styles: {display: "flex", flexWrap: "wrap", gap: "12px"}, children: [
                    Reactive.App.section({attrs: {"data-icon-color": "primary"}, styles: {flex: "1 1 160px", minWidth: "0"}, children: [color.getReactiveElement()]}),
                    Reactive.App.section({attrs: {"data-icon-color": "secondary"}, styles: {flex: "1 1 160px", minWidth: "0"}, children: [secondaryColor.getReactiveElement()]}),
                ]}),
            ],
        });
        this.appearanceElement = appearance.getElement() as HTMLElement;
        const tabs = this.child(new runtime.Tabs({
            prop_tabSelected: this.stage,
            prop_tabsView: "full_width",
            prop_borderMinWidth: "0",
            prop_tabs: this.computed((choose: string, appearanceTitle: string) => [
                {id: "choose", title: choose, body: chooser},
                {id: "appearance", title: appearanceTitle, body: appearance},
            ], [this.text(texts.choose), this.text(texts.appearance)]),
        } as any, {CLICK_TAB: () => this.focusStage()}));
        this.content.set(Reactive.App.section({attrs: {role: "dialog"}, attrsBind: {"aria-label": this.text(texts.placeholder)}, styles: {padding: "14px", display: "grid", gap: "12px"}, children: [
            tabs.getReactiveElement(),
        ]}));
        this.menuReady = true;
        if (this.opened.get()) this.focusStage();
    }

    private focusStage(): void {
        if (this.stage.get() === "choose") this.searchElement?.focus();
        else this.appearanceElement?.querySelector<HTMLInputElement>('input[type="number"]')?.focus();
    }

    private colorMenuOpen = (): boolean => false;

    private renderOption(id: string, definition: IconDefinition): Reactive.App {
        const selected = this.computed((icon: string | null) => icon === id, [this.draftIcon]);
        const title = this.computed((name: string) => name || id, [this.text(definition.title)]);
        const visible = this.computed((query: string | null, name: string) => {
            const search = (query ?? "").trim().toLocaleLowerCase();
            return !search || `${id} ${name}`.toLocaleLowerCase().includes(search);
        }, [this.search, title]);
        return Reactive.App.part("button", {
            attrs: {type: "button", "data-icon-id": id},
            attrsBind: {title, "aria-label": title, "aria-pressed": selected.map((value) => String(value), this.getScope()), disabled: this._COMPONENT_PROPS_BIND.prop_isDisable},
            stylesBind: this.computed((active: boolean, show: boolean) => ({
                display: show ? "flex" : "none", alignItems: "center", justifyContent: "center", minWidth: "0", height: "48px",
                cursor: "pointer", borderRadius: "8px", color: "inherit",
                border: active ? "2px solid var(--primaryColor1)" : "2px solid transparent",
                background: active ? "var(--secondaryColor1)" : "transparent",
            }), [selected, visible]),
            children: [CreateIcon(definition, {size: 24})],
            on: {click: () => { if (!this.get("prop_isDisable")) this.draftIcon.set(id); }},
        });
    }

    private moveGridFocus(event: KeyboardEvent): void {
        const grid = event.currentTarget as HTMLElement;
        const options = Array.from(grid.querySelectorAll<HTMLButtonElement>("[data-icon-id]")).filter((option) => option.style.display !== "none");
        const index = options.indexOf(event.target as HTMLButtonElement);
        if (index < 0) return;
        const rtl = Config.Settings.DirectionRtl.get();
        const delta = {ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: 6, ArrowUp: -6}[event.key];
        if (delta == null && event.key !== "Home" && event.key !== "End") return;
        event.preventDefault();
        const next = event.key === "Home" ? 0 : event.key === "End" ? options.length - 1 : (index + delta! + options.length) % options.length;
        options[next]?.focus();
    }

    private commit(event: Event): void {
        const icon = this.draftIcon.get();
        const value: InputIconValue | null = icon ? {icon, size: Math.max(8, Math.min(128, Number(this.draftSize.get()) || 24)), primaryColor: this.draftColor.get(), secondaryColor: this.draftSecondaryColor.get()} : null;
        const previous = this.get("prop_value") as InputIconValue | null;
        const previousPrimary = previous?.primaryColor !== undefined ? previous.primaryColor : previous?.color ?? null;
        if (previous?.icon === value?.icon && previous?.size === value?.size && previousPrimary === (value?.primaryColor ?? null) && (previous?.secondaryColor ?? null) === (value?.secondaryColor ?? null)) return;
        this.set("prop_value", value);
        this.executeMethod("CHANGE", event, {VALUE: value, PREVIOUS_VALUE: previous});
    }

    private close(focus = true): void {
        this.menu?.closeMenu();
        this.opened.set(false);
        this.resetDraft();
        if (focus) this.trigger?.focus();
    }

    call_openMenu(event?: Event): void {
        if (!this.disposed && !this.get("prop_isDisable")) this.menu?.openMenu(event);
    }

    dispose(): void {
        if (this.disposed) return;
        this.disposed = true;
        this.close(false);
        this.children.splice(0).reverse().forEach((child) => child.dispose());
        this.getScope().dispose();
        this.disposeStep();
    }
}
