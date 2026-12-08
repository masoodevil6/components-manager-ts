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
import {PropsConfigType as TitleMagnificPropsConfigType, TitleMagnificDirection} from "./Props";
import {ComponentTitleMagnificBase} from "./ComponentTitleMagnificBase";
import {Schemas} from "./Schemas";
import {MethodsConfigType} from "./Methods";
import {createTitleMagnificStep} from "./Step";

type TitleMagnificIconRuntime = typeof import("./IconRuntime");
type SvgRenderSize = {width: number; height: number};

export class ComponentTitleMagnific extends ComponentTitleMagnificBase<ReturnType<typeof createTitleMagnificStep>> {
    private _ICON_RUNTIME: TitleMagnificIconRuntime | null = null;
    private _ICON_RUNTIME_PROMISE: Promise<TitleMagnificIconRuntime> | null = null;
    private readonly _ICON_RUNTIME_READY = new CoreObservable.App(0);
    private _ICON_COMPONENT: any = null;
    private _DISPOSED = false;
    private readonly _BANNER_SVG_SIZE = new CoreObservable.App<SvgRenderSize>({width: 576, height: 145});
    private readonly _DESCRIPTION_SVG_SIZE = new CoreObservable.App<SvgRenderSize>({width: 600, height: 48});
    private _SVG_SIZE_OBSERVERS: ResizeObserver[] = [];

    constructor(
        config?: Partial<StructurePropsType & TitleMagnificPropsConfigType>,
        methods?: MethodsConfigType<ComponentTitleMagnific>,
        identity?: {unique?: any; emit?: any; events?: Record<string, any> | null},
    ) {
        super(identity, createTitleMagnificStep());
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
        this.observeSvgRenderSizes();
    }

    dispose(): void {
        if (this._DISPOSED) return;
        this._DISPOSED = true;
        this._ICON_RUNTIME_PROMISE = null;
        this._SVG_SIZE_OBSERVERS.forEach((observer) => observer.disconnect());
        this._SVG_SIZE_OBSERVERS = [];
        this.clearWorkflowChildSlot("logoIcon");
        this._ICON_COMPONENT = null;
        this.disposeStep();
    }

    override renderContentComponent(
        _attrsDefault: PartAttrDefault,
        _data: Record<string, CoreObservable.App<any>>,
        _extra?: any,
    ): CoreReactive.App {
        return this.executeSchemaPart(Schemas.BANNER.part);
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
            case Schemas.BANNER.part:
                return this.renderBanner(attrsDefault, data);
            case Schemas.SVG.part:
                return this.renderSvg(data);
            case Schemas.DESCRIPTION.part:
                return this.renderDescription(attrsDefault, data);
            case Schemas.LOGO.part:
                return this.renderLogo(attrsDefault, data);
            case Schemas.TITLE.part:
                return this.renderTitle(attrsDefault, data);
            default:
                return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }

    private resolveDirection(direction: CoreObservable.App<TitleMagnificDirection>): CoreObservable.App<boolean> {
        return CoreObservable.App.computed(
            (configured: TitleMagnificDirection, globalRtl: boolean) => configured === TitleMagnificDirection.RTL
                ? true
                : configured === TitleMagnificDirection.LTR
                    ? false
                    : globalRtl,
            [direction, CoreConfig.Settings.DirectionRtl.observable()],
            this.getScope(),
        );
    }

    private createSlantedRectPath(
        x: number,
        y: number,
        width: number,
        height: number,
        angleValue: string,
        offsetX = 0,
        offsetY = 0,
        scaleRatio = 1,
    ): string {
        const shear = this.getSlantShear(angleValue, height, scaleRatio);
        const coordinate = (value: number) => Number(value.toFixed(2)).toString();
        const left = coordinate(x + offsetX);
        const top = coordinate(y + offsetY);
        const upperLeft = coordinate(x + shear + offsetX);
        const upperRight = coordinate(x + width + shear + offsetX);
        const lowerRight = coordinate(x + width + offsetX);
        const lowerLeft = coordinate(x + offsetX);
        const lower = coordinate(y + height + offsetY);
        return `M${upperLeft} ${top} L${upperRight} ${top} L${lowerRight} ${lower} L${lowerLeft} ${lower} Z`;
    }

    private getSlantShear(angleValue: string, height: number, scaleRatio = 1): number {
        const parsedAngle = Number.parseFloat(angleValue);
        const degrees = Number.isFinite(parsedAngle) ? Math.max(0, Math.min(45, parsedAngle)) : 15;
        return Math.tan(degrees * Math.PI / 180) * height * scaleRatio;
    }

    private getSvgScaleRatio(size: SvgRenderSize, viewBoxWidth: number, viewBoxHeight: number): number {
        if (!(size.width > 0) || !(size.height > 0)) return 1;
        return (size.height / viewBoxHeight) / (size.width / viewBoxWidth);
    }

    private observeSvgRenderSizes(): void {
        if (typeof ResizeObserver === "undefined") return;
        const root = this.getElement() as HTMLElement;
        if (!root) return;
        const observe = (partName: string, targetSize: CoreObservable.App<SvgRenderSize>) => {
            const element = root.querySelector<HTMLElement>(`[data-part-name="${partName}"]`);
            if (!element) return;
            const update = (width: number, height: number) => {
                if (width > 0 && height > 0) targetSize.set({width, height});
            };
            const initial = element.getBoundingClientRect();
            update(initial.width, initial.height);
            const observer = new ResizeObserver((entries) => {
                const rect = entries[0]?.contentRect;
                if (rect) update(rect.width, rect.height);
            });
            observer.observe(element);
            this._SVG_SIZE_OBSERVERS.push(observer);
        };
        observe("part-title-magnific-heading", this._BANNER_SVG_SIZE);
        observe("part-title-magnific-description", this._DESCRIPTION_SVG_SIZE);
    }

    private renderBanner(attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const direction = data?.prop_direction ?? bind.prop_direction;
        const paddingHeight = data?.prop_paddingHeight ?? bind.prop_paddingHeight;
        const description = data?.prop_description ?? bind.prop_description;
        const isRtl = this.resolveDirection(direction);
        const sizeName = CoreConfig.Settings.SizeName.observable();
        const rootStyles = CoreObservable.App.computed(
            (rtl: boolean) => ({
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "stretch",
                width: "100%",
                minWidth: "0",
                containerType: "inline-size",
                overflow: "visible",
                direction: rtl ? "rtl" : "ltr",
                boxSizing: "border-box",
            }),
            [isRtl],
            this.getScope(),
        );
        const contentStyles = CoreObservable.App.computed(
            (rtl: boolean, size: string, verticalPadding: UtilStyle.TSizeExp, descriptionValue: string) => {
                const resolvedPadding = Object.values(UtilConst.Sizes).includes(verticalPadding as any)
                    ? UtilStyle.Css_Padding(verticalPadding as any)
                    : verticalPadding;
                const descriptionHeight = typeof descriptionValue === "string" && descriptionValue.trim().length > 0
                    ? UtilStyle.Css_Height(UtilConst.Sizes.S)
                    : "0px";
                return {
                    position: "relative",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "stretch",
                    width: "100%",
                    minWidth: "0",
                    direction: rtl ? "rtl" : "ltr",
                    boxSizing: "border-box",
                    paddingInline: "9%",
                    paddingTop: resolvedPadding,
                    paddingBottom: resolvedPadding,
                    transform: "translateY(-4.83%)",
                    minHeight: "calc(max(" + UtilStyle.Css_Height(size as any) + ", " + UtilStyle.Css_IconSize(size as any) + ") + " + resolvedPadding + " + " + resolvedPadding + " + " + descriptionHeight + ")",
                };
            },
            [isRtl, sizeName, paddingHeight, description],
            this.getScope(),
        );
        const headingStyles = {
            position: "relative",
            display: "block",
            width: "100%",
            minWidth: "0",
            overflow: "visible",
        };

        return CoreReactive.App.section({
            attrs: {...attrsDefault},
            className: ["component-title-magnific"],
            stylesBind: rootStyles,
            children: [
                CoreReactive.App.div({
                    attrs: {"data-part-name": "part-title-magnific-heading"},
                    styles: headingStyles,
                    children: [
                        this.executeSchemaPart(Schemas.SVG.part),
                        CoreReactive.App.div({
                            attrs: {"data-part-name": "part-title-magnific-content"},
                            stylesBind: contentStyles,
                            children: [
                                this.executeSchemaPart(Schemas.LOGO.part),
                                this.executeSchemaPart(Schemas.TITLE.part),
                            ],
                        }),
                        this.executeSchemaPart(Schemas.DESCRIPTION.part),
                    ],
                }),
            ],
        });
    }

    private renderSvg(data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const logoBackground = data?.prop_logoBackgroundColor ?? bind.prop_logoBackgroundColor;
        const titleBackground = data?.prop_titleBackgroundColor ?? bind.prop_titleBackgroundColor;
        const svgAngle = data?.prop_svgAngle ?? bind.prop_svgAngle;
        const isRtl = this.resolveDirection(data?.prop_direction ?? bind.prop_direction);
        const paths = CoreObservable.App.computed(
            (angleValue: string, size: SvgRenderSize) => {
                const scaleRatio = this.getSvgScaleRatio(size, 576, 145);
                const mainShear = (height: number) => this.getSlantShear(angleValue, height, scaleRatio);
                const rect = (x: number, y: number, width: number, height: number, offsetX = 0, offsetY = 0) =>
                    this.createSlantedRectPath(x, y, width, height, angleValue, offsetX, offsetY, scaleRatio);
                const shadowRect = (x: number, y: number, width: number, height: number) =>
                    this.createSlantedRectPath(x, y, width, height, angleValue, 3, 3, scaleRatio);
                const logoPanel = {x: 57, y: 34, width: 149, height: 63};
                const titlePanel = {x: 208, y: 34, width: 316, height: 63};
                const logoAccent = {width: 12, height: 5, gap: 3.5, verticalGap: 2};
                const titleAccent = {width: 7, height: 5, gap: 3.5, bottomGap: 2};
                const titleLightAccent = {width: 14, height: 5, gap: 4, topOffset: 2};
                const logoPanelRightTop = logoPanel.x + logoPanel.width + mainShear(logoPanel.height);
                const logoAccentY = logoPanel.y - logoAccent.height - logoAccent.verticalGap;
                const logoAccentX = logoPanelRightTop + logoAccent.gap - logoAccent.width;
                const titleAccentY = titlePanel.y + titlePanel.height - titleAccent.height - titleAccent.bottomGap;
                const titleAccentProgress = (titleAccentY - titlePanel.y) / titlePanel.height;
                const titlePanelRightAtAccent = titlePanel.x + titlePanel.width + mainShear(titlePanel.height) * (1 - titleAccentProgress);
                const titleAccentX = titlePanelRightAtAccent - titleAccent.gap - titleAccent.width - mainShear(titleAccent.height);
                const titleLightAccentY = titlePanel.y + titleLightAccent.topOffset;
                const titleLightAccentProgress = (titleLightAccentY - titlePanel.y) / titlePanel.height;
                const titlePanelLeftAtAccent = titlePanel.x + mainShear(titlePanel.height) * (1 - titleLightAccentProgress);
                const titleLightAccentX = titlePanelLeftAtAccent - titleLightAccent.gap - titleLightAccent.width - mainShear(titleLightAccent.height);
                return {
                    logoShadow: shadowRect(57, 34, 149, 63),
                    logoPanel: rect(57, 34, 149, 63),
                    slashShadow: shadowRect(25, 8, 33, 105),
                    slash: rect(25, 8, 33, 105),
                    smallSlashShadow: shadowRect(6, 32, 16, 55),
                    smallSlash: rect(6, 32, 16, 55),
                    titleShadow: shadowRect(208, 34, 316, 63),
                    titlePanel: rect(208, 34, 316, 63),
                    logoAccent: rect(logoAccentX, logoAccentY, logoAccent.width, logoAccent.height),
                    titleAccent: rect(titleAccentX, titleAccentY, titleAccent.width, titleAccent.height),
                    titleLightAccent: rect(titleLightAccentX, titleLightAccentY, titleLightAccent.width, titleLightAccent.height),
                };
            },
            [svgAngle, this._BANNER_SVG_SIZE],
            this.getScope(),
        );
        const transform = CoreObservable.App.computed(
            (rtl: boolean) => rtl ? "translate(576 0) scale(-1 1)" : "translate(0 0)",
            [isRtl],
            this.getScope(),
        );

        return CoreReactive.App.svg({
            attrs: {
                "data-part-name": "part-title-magnific-svg",
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 576 145",
                preserveAspectRatio: "none",
                "aria-hidden": "true",
                focusable: "false",
            },
            styles: {
                position: "absolute",
                inset: "0",
                display: "block",
                width: "100%",
                height: "100%",
                overflow: "visible",
                pointerEvents: "none",
            },
            children: [CoreReactive.App.svgG({
                attrsBind: {transform},
                children: [
                    CoreReactive.App.svgPath({
                        attrs: {fill: "rgba(0, 0, 0, 0.15)"},
                        attrsBind: {d: paths.map((value) => value.logoShadow, this.getScope())},
                        styles: {filter: "drop-shadow(0px 2px 2px rgba(0, 0, 0, 0.18))"},
                    }),
                    CoreReactive.App.svgPath({
                        attrsBind: {d: paths.map((value) => value.logoPanel, this.getScope()), fill: logoBackground},
                    }),
                    CoreReactive.App.svgPath({
                        attrs: {fill: "rgba(0, 0, 0, 0.2)"},
                        attrsBind: {d: paths.map((value) => value.slashShadow, this.getScope())},
                    }),
                    CoreReactive.App.svgPath({
                        attrsBind: {d: paths.map((value) => value.slash, this.getScope()), fill: logoBackground},
                        styles: {filter: "drop-shadow(2px 3px 4px rgba(0, 0, 0, 0.32))"},
                    }),
                    CoreReactive.App.svgPath({
                        attrs: {fill: "rgba(0, 0, 0, 0.2)"},
                        attrsBind: {d: paths.map((value) => value.smallSlashShadow, this.getScope())},
                    }),
                    CoreReactive.App.svgPath({
                        attrsBind: {d: paths.map((value) => value.smallSlash, this.getScope()), fill: logoBackground},
                        styles: {filter: "drop-shadow(1px 2px 2px rgba(0, 0, 0, 0.28))"},
                    }),
                    CoreReactive.App.svgPath({
                        attrs: {fill: "rgba(0, 0, 0, 0.18)"},
                        attrsBind: {d: paths.map((value) => value.titleShadow, this.getScope())},
                        styles: {filter: "drop-shadow(0px 2px 3px rgba(0, 0, 0, 0.16))"},
                    }),
                    CoreReactive.App.svgPath({
                        attrsBind: {d: paths.map((value) => value.titlePanel, this.getScope()), fill: titleBackground},
                    }),
                    CoreReactive.App.svgPath({
                        attrsBind: {d: paths.map((value) => value.logoAccent, this.getScope()), fill: logoBackground},
                    }),
                    CoreReactive.App.svgPath({
                        attrsBind: {d: paths.map((value) => value.titleAccent, this.getScope()), fill: logoBackground},
                    }),
                    CoreReactive.App.svgPath({
                        attrsBind: {d: paths.map((value) => value.titleLightAccent, this.getScope()), fill: titleBackground},
                    }),
                ],
            })],
        });
    }

    private renderDescription(attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const description = data?.prop_description ?? bind.prop_description;
        const backgroundColor = data?.prop_descriptionBackgroundColor ?? bind.prop_descriptionBackgroundColor;
        const textColor = data?.prop_descriptionColor ?? bind.prop_descriptionColor;
        const descriptionWidth = data?.prop_descriptionWidth ?? bind.prop_descriptionWidth;
        const svgAngle = data?.prop_svgAngle ?? bind.prop_svgAngle;
        const isRtl = this.resolveDirection(data?.prop_direction ?? bind.prop_direction);
        const descriptionHeight = UtilStyle.Css_Height(UtilConst.Sizes.S);
        const panelStyles = CoreObservable.App.computed(
            (value: string, rtl: boolean, width: UtilStyle.TSizeExp) => {
                const hasDescription = typeof value === "string" && value.trim().length > 0;
                return {
                    position: "absolute",
                    display: hasDescription ? "flex" : "none",
                    alignItems: "center",
                    justifyContent: "center",
                    top: `calc(100% - ${descriptionHeight})`,
                    insetInlineStart: "10.6%",
                    width,
                    maxWidth: "calc(100% - 10%)",
                    minWidth: "0",
                    height: descriptionHeight,
                    boxSizing: "border-box",
                    overflow: "visible",
                    direction: rtl ? "rtl" : "ltr",
                };
            },
            [description, isRtl, descriptionWidth],
            this.getScope(),
        );
        const textStyles = CoreObservable.App.computed(
            (color: string | null) => ({
                position: "relative",
                zIndex: "1",
                display: "block",
                width: "100%",
                minWidth: "0",
                color: color ?? UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                fontSize: UtilStyle.Css_FontSize(UtilConst.Sizes.S),
                lineHeight: UtilStyle.Css_Height(UtilConst.Sizes.S),
                textAlign: "center",
                overflowWrap: "anywhere",
            }),
            [textColor],
            this.getScope(),
        );
        const paths = CoreObservable.App.computed(
            (angleValue: string, size: SvgRenderSize) => {
                const scaleRatio = this.getSvgScaleRatio(size, 600, 48);
                const rect = (x: number, y: number, width: number, height: number, offsetX = 0, offsetY = 0) =>
                    this.createSlantedRectPath(x, y, width, height, angleValue, offsetX, offsetY, scaleRatio);
                return {
                    shadow: this.createSlantedRectPath(0, 0, 576, 40, angleValue, 3, 3, scaleRatio),
                    panel: rect(0, 0, 576, 40),
                };
            },
            [svgAngle, this._DESCRIPTION_SVG_SIZE],
            this.getScope(),
        );
        const transform = CoreObservable.App.computed(
            (rtl: boolean) => rtl ? "translate(600 0) scale(-1 1)" : "translate(0 0)",
            [isRtl],
            this.getScope(),
        );

        return CoreReactive.App.div({
            attrs: {...attrsDefault, "data-part-name": "part-title-magnific-description"},
            stylesBind: panelStyles,
            children: [
                CoreReactive.App.svg({
                    attrs: {
                        "data-part-name": "part-title-magnific-description-shape",
                        xmlns: "http://www.w3.org/2000/svg",
                        viewBox: "0 0 600 48",
                        preserveAspectRatio: "none",
                        "aria-hidden": "true",
                        focusable: "false",
                    },
                    styles: {position: "absolute", inset: "0", display: "block", width: "100%", height: "100%", overflow: "visible", pointerEvents: "none"},
                    children: [CoreReactive.App.svgG({
                        attrsBind: {transform},
                        children: [
                            CoreReactive.App.svgPath({
                                attrs: {fill: "rgba(0, 0, 0, 0.18)"},
                                attrsBind: {d: paths.map((value) => value.shadow, this.getScope())},
                                styles: {filter: "drop-shadow(0px 2px 3px rgba(0, 0, 0, 0.16))"},
                            }),
                            CoreReactive.App.svgPath({
                                attrsBind: {d: paths.map((value) => value.panel, this.getScope()), fill: backgroundColor},
                            }),
                        ],
                    })],
                }),
                CoreReactive.App.div({
                    attrs: {"data-part-name": "part-title-magnific-description-text"},
                    stylesBind: textStyles,
                    children: [description],
                }),
            ],
        });
    }

    private renderLogo(attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const icon = data?.prop_icon ?? bind.prop_icon;
        const isRtl = this.resolveDirection(data?.prop_direction ?? bind.prop_direction);
        const logoStyles = CoreObservable.App.computed(
            (_rtl: boolean) => ({
                position: "relative",
                zIndex: "1",
                display: "flex",
                flex: "0 0 31%",
                width: "31%",
                minWidth: "0",
                alignItems: "center",
                justifyContent: "center",
            }),
            [isRtl],
            this.getScope(),
        );
        return CoreObservable.App.conditionWhen(
            [this._ICON_RUNTIME_READY, icon],
            (ready: number) => ready > 0,
            () => {
                const child = this.ensureIconComponent();
                return CoreReactive.App.span({
                    attrs: {...attrsDefault, "aria-hidden": "true"},
                    stylesBind: logoStyles,
                    children: [this.renderWorkflowSlot(child, "logoIcon")],
                });
            },
            () => {
                if (icon.get()) {
                    void this.loadIconRuntime().catch((error) => {
                        if (!this._DISPOSED) console.error("ComponentTitleMagnific could not load its icon runtime", error);
                    });
                }
                return CoreReactive.App.span({
                    attrs: {...attrsDefault, "aria-hidden": "true"},
                    styles: {display: "flex", flex: "0 0 31%", width: "31%", minWidth: "0"},
                });
            },
            this.getScope(),
        );
    }

    private renderTitle(attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const title = data?.prop_title ?? bind.prop_title;
        const titleColor = data?.prop_titleColor ?? bind.prop_titleColor;
        const titleClass = data?.prop_titleClass ?? bind.prop_titleClass;
        const titleStyles = data?.prop_titleStyles ?? bind.prop_titleStyles;
        const direction = this.resolveDirection(data?.prop_direction ?? bind.prop_direction);
        const sizeName = CoreConfig.Settings.SizeName.observable();
        const styles = CoreObservable.App.computed(
            (size: string, color: string | null, rtl: boolean, custom: Record<string, string>) => ({
                position: "relative",
                zIndex: "1",
                display: "flex",
                flex: "1 1 69%",
                minWidth: "0",
                alignItems: "center",
                justifyContent: "center",
                insetInlineStart: "4%",
                paddingInline: UtilStyle.Css_Padding(size as any),
                direction: rtl ? "rtl" : "ltr",
                textAlign: "center",
                fontSize: UtilStyle.Css_FontSize(size as any),
                lineHeight: UtilStyle.Css_Height(size as any),
                color: color ?? UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
                overflowWrap: "anywhere",
                ...(custom ?? {}),
            }),
            [sizeName, titleColor, direction, titleStyles],
            this.getScope(),
        );

        return CoreObservable.App.conditionWhen(
            [title],
            (value: string) => value != null && value !== "",
            () => CoreReactive.App.b({attrs: {...attrsDefault}, classBind: [titleClass], stylesBind: styles, children: [title]}),
            () => CoreReactive.App.b({attrs: {...attrsDefault, "aria-hidden": "true"}, classBind: [titleClass], stylesBind: styles}),
            this.getScope(),
        );
    }

    private ensureIconComponent(): any {
        if (this._ICON_COMPONENT) return this._ICON_COMPONENT;
        const runtime = this._ICON_RUNTIME;
        if (!runtime) return null;
        const bind = this._COMPONENT_PROPS_BIND;
        const iconDefinition = bind.prop_icon;
        const iconColor = bind.prop_iconColor;
        const iconStyles = bind.prop_iconStyles;
        const iconClass = bind.prop_iconClass;
        const sizeName = CoreConfig.Settings.SizeName.observable();
        const dispatcher = CoreEvent.getDispatcherFor(this.getComponentWorkflow());

        this._ICON_COMPONENT = CoreEvent.withDispatcher(dispatcher, () => new runtime.ComponentIcon({
            prop_icon: CoreObservable.App.computed(
                (definition: UiIcons.IIconDefinition | null, color: string | null, size: string) => definition
                    ? runtime.CreateIcon(definition, {
                        primaryColor: color ?? UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
                        size,
                    })
                    : null,
                [iconDefinition, iconColor, sizeName],
                this.getScope(),
            ) as any,
            prop_iconTitle: "",
            prop_iconClass: iconClass,
            prop_iconStyles: CoreObservable.App.computed(
                (custom: Record<string, string>) => ({
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%",
                    height: "100%",
                    ...(custom ?? {}),
                }),
                [iconStyles],
                this.getScope(),
            ),
            classList: [],
            styles: {width: "100%", height: "100%"},
            prop_structureStyles: {width: "100%", height: "100%"},
        }));
        return this._ICON_COMPONENT;
    }

    private loadIconRuntime(): Promise<TitleMagnificIconRuntime> {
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
