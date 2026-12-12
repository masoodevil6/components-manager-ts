import * as CoreComponents from "@/core_components";
import * as Reactive from "@/core_reactive";
import * as Observable from "@/core_observable";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import {createInlineIconSvg} from "../componentIcon/InlineElement";
import type {IconDefinition} from "../../../module_icons/basic/interface";
import {Definition} from "./Definition";
import {Props, type PropsType, type PropsConfigType} from "./Props";
import {Schemas, type SchemasType} from "./Schemas";
import {Methods, type MethodsType, type MethodsConfigType} from "./Methods";

// Randomize within bounded slots to keep decorations away from the text and action.
const SLOTS = [[19, 15], [10, 34], [15, 53], [79, 58], [8, 72], [15, 91], [87, 90]];

export class ComponentSelectionCard extends CoreComponents.App<PropsType & Record<string, any>, SchemasType, any, MethodsType, CoreComponents.ComponentWorkflow> {
    private readonly decorationSeed = Math.floor(Math.random() * 4294967296);
    protected _COMPONENT_DEFINITION = Definition;
    protected _COMPONENT_PATTERN = CoreComponents.DefineProp<PropsType & Record<string, any>>({...ComponentStructureTrait.props, ...Props});
    protected _COMPONENT_SCHEMA = CoreComponents.DefineSchema<SchemasType, PropsType & Record<string, any>>(Schemas);
    protected _COMPONENT_METHODS = CoreComponents.DefineMethod<MethodsType, PropsType & Record<string, any>>(Methods as any);

    constructor(config?: Partial<StructurePropsType & PropsConfigType>, methods?: MethodsConfigType<ComponentSelectionCard>, identity?: {unique?: any; emit?: any; events?: Record<string, any> | null}) {
        super("selection-card", null);
        this.renderComponent(config as any, methods as any, identity?.events ?? null, identity?.unique, identity?.emit);
    }

    override renderContentComponent(): Reactive.App {
        return this.executeSchemaPart(Schemas.CARD.part, {});
    }

    override renderManagerComponent(partName: string, attrs: CoreComponents.PartAttrDefault, data: Record<string, Observable.App<any>>, extra?: any): Reactive.App {
        if (partName === ComponentStructureTrait.schemas.COMPONENT.part) return ComponentStructureTrait.renderComponentSchema(this, attrs, data);
        if (partName === ComponentStructureTrait.schemas.STRUCTURE.part) return ComponentStructureTrait.renderStructureSchema(this, attrs, data);
        if (partName !== Schemas.CARD.part) return super.renderManagerComponent(partName, attrs, data, extra);
        const bind = this._COMPONENT_PROPS_BIND;
        const scope = this.getScope();
        const icon = Observable.App.computed((definition: IconDefinition | null) => definition
            ? createInlineIconSvg(definition, {size: "100%", primaryColor: "currentColor", secondaryColor: "transparent"}) : null,
        [bind.prop_icon], scope);
        const decorations = Observable.App.computed((definitions: IconDefinition[], seed: number | null) => {
            let state = (seed !== null && Number.isFinite(seed) ? seed : this.decorationSeed) >>> 0;
            const random = () => ((state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296);
            return SLOTS.map(([left, top], index) => {
                const definition = definitions[index % definitions.length];
                if (!definition) return null;
                const angle = Math.round(random() * 70 - 35);
                const size = 9 + random() * 4;
                const x = left + random() * 4 - 2;
                const y = top + random() * 4 - 2;
                return Reactive.App.div({
                    attrs: {"data-selection-decoration": ""},
                    styles: {position: "absolute", left: `${x}%`, top: `${y}%`, width: `${size}%`, aspectRatio: "1", transform: `translate(-50%, -50%) rotate(${angle}deg)`},
                    children: [createInlineIconSvg(definition, {size: "100%", primaryColor: "currentColor", secondaryColor: "transparent"})],
                });
            }).filter(Boolean);
        }, [bind.prop_decorationIcons, bind.prop_decorationSeed], scope);

        return Reactive.App.create("button", {
            attrs: {...attrs, type: "button", "data-selection-card": ""},
            propsBind: {disabled: bind.prop_disabled},
            styles: {
                position: "relative", isolation: "isolate", display: "flex", flexDirection: "column", alignItems: "center",
                width: "100%", minWidth: "0", minHeight: "420px", aspectRatio: "0.82", padding: "0 9% 10%",
                border: "2px solid currentColor", borderRadius: "24px", overflow: "hidden", font: "inherit", textAlign: "center",
                boxSizing: "border-box", outlineOffset: "4px",
            },
            stylesBind: {
                color: bind.prop_color, backgroundColor: bind.prop_backgroundColor,
                opacity: bind.prop_disabled.map(value => value ? "0.5" : "1", scope),
                cursor: bind.prop_disabled.map(value => value ? "not-allowed" : "pointer", scope),
            },
            on: {click: (event: Event) => {
                if (this.get("prop_disabled")) return;
                this.executeMethod("SELECT", event, {});
            }},
            children: [
                Reactive.App.div({
                    attrs: {"aria-hidden": "true", "data-selection-backdrop": ""},
                    styles: {position: "absolute", zIndex: "-1", top: "5%", right: "7%", width: "54%", height: "42%", borderRadius: "0 0 0 75%", background: "repeating-linear-gradient(28deg, transparent 0 36px, color-mix(in srgb, white 27%, transparent) 36px 64px)"},
                    stylesBind: {backgroundColor: bind.prop_color},
                }),
                Reactive.App.div({
                    attrs: {"aria-hidden": "true"},
                    styles: {position: "absolute", inset: "0", opacity: "0.13", pointerEvents: "none", zIndex: "-1"},
                    children: [decorations],
                }),
                Reactive.App.div({
                    attrs: {"aria-hidden": "true", "data-selection-main-icon": ""},
                    styles: {width: "42%", aspectRatio: "1", marginTop: "26%", marginBottom: "9%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: "0"},
                    stylesBind: {color: bind.prop_iconColor}, children: [icon],
                }),
                Reactive.App.create("span", {attrs: {"data-selection-title": ""}, styles: {display: "block", fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: "700", lineHeight: "1.3", overflowWrap: "anywhere"}, children: [bind.prop_title]}),
                Reactive.App.create("span", {styles: {display: "block", marginTop: "8px", marginBottom: "28px", opacity: "0.58", fontSize: "1rem", lineHeight: "1.7", overflowWrap: "anywhere"}, children: [bind.prop_description]}),
                Reactive.App.create("span", {
                    attrs: {"data-selection-action": ""},
                    styles: {display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", marginTop: "auto", width: "85%", padding: "5px 5px 5px 18px", border: "2px solid currentColor", borderRadius: "999px", boxSizing: "border-box", fontWeight: "600", lineHeight: "1.4"},
                    children: [
                        Reactive.App.create("span", {styles: {flex: "1", overflowWrap: "anywhere"}, children: [bind.prop_buttonTitle]}),
                        Reactive.App.create("span", {
                            attrs: {"aria-hidden": "true", "data-selection-indicator": ""},
                            styles: {width: "38px", height: "38px", flexShrink: "0", borderRadius: "50%", display: "grid", placeItems: "center", border: "1px solid currentColor", fontSize: "24px"},
                            stylesBind: {
                                backgroundColor: bind.prop_color,
                                color: bind.prop_backgroundColor,
                            },
                            children: ["✓"],
                        }),
                    ],
                }),
            ],
        });
    }

    dispose(): void {
        this.getScope().dispose();
        this.getElement().remove();
    }
}
