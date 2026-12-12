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
import {TITLE_BAR_SHAPES} from "./Geometry";

export class ComponentTitleBar extends CoreComponents.App<PropsType & Record<string, any>, SchemasType, any, MethodsType, CoreComponents.ComponentWorkflow> {
    protected _COMPONENT_DEFINITION = Definition;
    protected _COMPONENT_PATTERN = CoreComponents.DefineProp<PropsType & Record<string, any>>({...ComponentStructureTrait.props, ...Props});
    protected _COMPONENT_SCHEMA = CoreComponents.DefineSchema<SchemasType, PropsType & Record<string, any>>(Schemas);
    protected _COMPONENT_METHODS = CoreComponents.DefineMethod<MethodsType, PropsType & Record<string, any>>(Methods);

    constructor(config?: Partial<StructurePropsType & PropsConfigType>, methods?: MethodsConfigType<ComponentTitleBar>, identity?: {unique?: any; emit?: any; events?: Record<string, any> | null}) {
        super("title-bar", null);
        this.renderComponent(config as any, methods as any, identity?.events ?? null, identity?.unique, identity?.emit);
    }

    override renderContentComponent(): Reactive.App {
        return this.executeSchemaPart(Schemas.BAR.part, {});
    }

    override renderManagerComponent(partName: string, attrs: CoreComponents.PartAttrDefault, data: Record<string, Observable.App<any>>, extra?: any): Reactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const scope = this.getScope();
        if (partName === ComponentStructureTrait.schemas.COMPONENT.part) {
            // Preserve the containing element's direction instead of forcing the global setting.
            return Reactive.App.component("title-bar", {
                attrs: {...attrs},
                styles: {display: "block", width: "100%", direction: "inherit"},
                classBind: [bind.classList],
                stylesBind: {styles: bind.styles},
                children: [this.executeSchemaPart(ComponentStructureTrait.schemas.STRUCTURE.part)],
            });
        }
        if (partName === ComponentStructureTrait.schemas.STRUCTURE.part) return ComponentStructureTrait.renderStructureSchema(this, attrs, data);
        if (partName !== Schemas.BAR.part) return super.renderManagerComponent(partName, attrs, data, extra);

        const icon = Observable.App.computed((definition: IconDefinition | null) => definition
            ? createInlineIconSvg(definition, {size: "100%", primaryColor: "currentColor", secondaryColor: "currentColor"}) : null,
        [bind.prop_icon], scope);

        return Reactive.App.div({
            attrs: {...attrs, "data-title-bar": ""},
            attrsBind: {dir: bind.prop_dir},
            styles: {
                width: "100%", minWidth: "0", position: "relative", containerType: "inline-size",
                "--title-bar-effective-height": "max(var(--title-bar-height), calc(var(--title-bar-icon-size) + 24px))",
                "--title-bar-slant": "calc(var(--title-bar-effective-height) * 0.4)",
                "--title-bar-gutter": "calc(var(--title-bar-effective-height) * 0.12)",
                "--title-bar-icon-panel": "calc(var(--title-bar-padding) * 2 + var(--title-bar-icon-size) + var(--title-bar-slant))",
                "--title-bar-title-start": "calc(var(--title-bar-icon-panel) + var(--title-bar-gutter))",
                "--title-bar-offset": "calc(var(--title-bar-title-start) + var(--title-bar-slant) * 0.5 + var(--title-bar-gap))",
                "--title-bar-stripe-width": "calc(var(--title-bar-effective-height) * 0.16)",
                "--title-bar-stripe-step": "calc(var(--title-bar-effective-height) * 0.26)",
                "--title-bar-tail": "calc(var(--title-bar-effective-height) * 1.06 + var(--title-bar-slant))",
            },
            stylesBind: {
                color: bind.prop_color,
                "--title-bar-height": bind.prop_height,
                "--title-bar-icon-size": bind.prop_iconSize,
                "--title-bar-gap": bind.prop_gap,
                "--title-bar-padding": bind.prop_paddingInline,
            },
            children: [
                Reactive.App.create("style", {props: {textContent: `
                    [data-title-bar]:dir(rtl) .title-bar-background {
                        transform-box: view-box;
                        transform-origin: center;
                        transform: scaleX(-1);
                    }
                    [data-title-bar] .title-bar-icon-position {
                        transform-box: view-box;
                        transform: translate(calc(var(--title-bar-padding) + var(--title-bar-slant) * 0.5), calc((100% - var(--title-bar-icon-size)) / 2));
                    }
                    [data-title-bar] .title-bar-text-position {
                        position: absolute;
                        inset-inline-start: var(--title-bar-offset);
                        inset-inline-end: calc(var(--title-bar-tail) + var(--title-bar-gap));
                        top: 0;
                        bottom: 0;
                        display: flex;
                        align-items: center;
                        overflow: hidden;
                    }
                    [data-title-bar]:dir(rtl) .title-bar-icon-position {
                        transform: translate(calc(100% - var(--title-bar-padding) - var(--title-bar-slant) * 0.5 - var(--title-bar-icon-size)), calc((100% - var(--title-bar-icon-size)) / 2));
                    }
                    @container (max-width: 600px) {
                        [data-title-bar-svg], .title-bar-text-position {
                            --title-bar-tail: calc(var(--title-bar-stripe-width) + var(--title-bar-slant));
                        }
                        [data-title-bar-shape="stripe-2"],
                        [data-title-bar-shape="stripe-3"],
                        [data-title-bar-shape="stripe-4"] { display: none; }
                    }
                `}}),
                Reactive.App.svg({
                    attrs: {xmlns: "http://www.w3.org/2000/svg", width: "100%", role: "heading", "aria-level": "2", "data-title-bar-svg": ""},
                    attrsBind: {"aria-label": bind.prop_title},
                    styles: {display: "block", width: "100%", height: "var(--title-bar-effective-height)", overflow: "hidden"},
                    children: [
                        Reactive.App.svg({
                            attrs: {x: "0", y: "0", width: "100%", height: "100%", "aria-hidden": "true", "data-title-bar-background": ""},
                            children: [Reactive.App.svgG({
                                attrs: {class: "title-bar-background"},
                                attrsBind: {fill: bind.prop_backgroundColor},
                                children: TITLE_BAR_SHAPES.map(shape => Reactive.App.svgRect({
                                    attrs: {y: "0", height: "100%", opacity: shape.opacity, "data-title-bar-shape": shape.part},
                                    styles: {x: shape.x, width: shape.width, clipPath: shape.clipPath, transformBox: "fill-box"},
                                })),
                            })],
                        }),
                        Reactive.App.svgG({
                            attrs: {class: "title-bar-icon-position", "aria-hidden": "true", "data-title-bar-icon": ""},
                            stylesBind: {
                                display: bind.prop_icon.map(value => value ? "inline" : "none", scope),
                                color: bind.prop_iconColor,
                            },
                            children: [Reactive.App.svg({
                                attrs: {viewBox: "0 0 100 100", x: "0", y: "0"},
                                attrsBind: {width: bind.prop_iconSize, height: bind.prop_iconSize},
                                children: [icon],
                            })],
                        }),
                    ],
                }),
                Reactive.App.div({
                    attrs: {class: "title-bar-text-position", "aria-hidden": "true"},
                    children: [Reactive.App.create("span", {
                        attrs: {"data-title-bar-title": ""},
                        styles: {display: "block", minWidth: "0", overflow: "hidden", textOverflow: "ellipsis", fontFamily: "Tahoma, sans-serif", fontWeight: "400", whiteSpace: "pre"},
                        stylesBind: {fontSize: bind.prop_fontSize},
                        propsBind: {textContent: bind.prop_title},
                    })],
                }),
            ],
        });
    }

    dispose(): void {
        this.getScope().dispose();
        this.getElement().remove();
    }
}
