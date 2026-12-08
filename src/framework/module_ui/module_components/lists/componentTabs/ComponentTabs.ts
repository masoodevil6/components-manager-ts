import * as CoreObservable  from "@/core_observable";
import * as CoreReactive    from "@/core_reactive";
import * as CoreEvent       from "@/core_event";
import * as CoreComponents  from "@/core_components";
import * as CoreConfig      from "@/core_configs";
import * as UtilConst        from "@/util_consts";
import * as UtilStyle        from "@/util_styles";
// --------------------------------
import {ComponentTabsBase}      from "./ComponentTabsBase";
import {Schemas}                 from "./Schemas";
import {Props, type TabType, type TabsViewType, type PropsType} from "./Props";
import {createTabsStep}         from "./Step";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {PartAttrDefault}        from "@/core_components";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import type {IconDefinition} from "../../../module_icons/basic/interface";
import {createInlineIconSvg} from "../componentIcon/InlineElement";
// --------------------------------
import type {MethodsConfigType}  from "./Methods";
// --------------------------------
import * as ComponentBorder from "../componentBorder/runtime";


/**
 * ComponentTabs â€” Ú©Ø§Ù…Ù¾ÙˆÙ†Ù†Øª ØªØ¨â€ŒÙ‡Ø§ (Plan 15.1.0 â€” Ø¨Ø§Ø²ÛŒÚ¯ÛŒØ±ÛŒ Ú©Ø§Ù…Ù„ Behavior Legacy)
 *
 * Ù…Ø¹Ù…Ø§Ø±ÛŒ Composition:
 *   ComponentTabs HAS-A ComponentBorder (Ø¨Ø±Ø§ÛŒ tab border Ùˆ body border)
 *   ComponentTabs HAS-A ComponentIcon (Ø¨Ø±Ø§ÛŒ Ø¢ÛŒÚ©ÙˆÙ† Ù‡Ø± tab)
 *
 * Constructor Ø§Ù…Ø¶Ø§: (config, methods, identity?)
 *   config  â€” Ø´Ø§Ù…Ù„ propÙ‡Ø§ÛŒ Ù¾Ø§ÛŒÙ‡ + propÙ‡Ø§ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ
 *   methods â€” methodÙ‡Ø§ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ (CLICK_TAB, CLICK_BODY)
 *   identity â€” { unique?, emit?, events? }
 *
 * Ø¨Ø§Ø²ÛŒÚ¯ÛŒØ±ÛŒ Behavior Ø§Ø² Legacy:
 *   - prop_tabsView: full_width â†’ row + col-md-N / float â†’ float-start
 *   - prop_tabSelected â†’ ØªØºÛŒÛŒØ± Ø±Ù†Ú¯ background Ùˆ color title
 *   - click Ø±ÙˆÛŒ tab border â†’ set prop_tabSelected + executeMethod CLICK_TAB
 *   - click Ø±ÙˆÛŒ body border â†’ executeMethod CLICK_BODY
 *   - body show/hide Ø¨Ø§ mapBoolean(prop_tabSelected == itemTab.id)
 */
export class ComponentTabs extends ComponentTabsBase<ReturnType<typeof createTabsStep>>{
    constructor(
        config?:  Partial<StructurePropsType & PropsType>,
        methods?: MethodsConfigType<ComponentTabs>,
        identity?: {
            unique?: any;
            emit?:   any;
            events?: Record<string, any> | null;
        },
    ) {
        const step = createTabsStep();

        super("tabs", null, identity, step);

        this.renderComponent(
            config as any,
            methods as any,
            identity?.events ?? null,
        );
    }


    dispose(): void {
        this.getScope().dispose();
        this.disposeStep();
    }


    override renderContentComponent(
        attrsDefault: PartAttrDefault,
        data:         Record<string, CoreObservable.App<any>>,
        extra?:       any,
    ): CoreReactive.App {
        return this.executeSchemaPart(Schemas.FORM.part, {});
    }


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
            case Schemas.FORM.part:
                return this.renderForm(attrsDefault, data, extra);
            case Schemas.FORM_TABS.part:
                return this.renderFormTabs(attrsDefault, data, extra);
            case Schemas.FORM_TABS_BORDER.part:
                return this.renderFormTabsBorder(attrsDefault, data, extra);
            case Schemas.FORM_TABS_BORDER_CONTENT.part:
                return this.renderFormTabsBorderContent(attrsDefault, data, extra);
            case Schemas.FORM_TABS_BORDER_CONTENT_ICON.part:
                return this.renderFormTabsBorderContentIcon(attrsDefault, data, extra);
            case Schemas.FORM_TABS_BORDER_CONTENT_TITLE.part:
                return this.renderFormTabsBorderContentTitle(attrsDefault, data, extra);
            case Schemas.FORM_BODYS.part:
                return this.renderFormBodys(attrsDefault, data, extra);
            case Schemas.FORM_BODYS_BORDER.part:
                return this.renderFormBodysBorder(attrsDefault, data, extra);
            default:
                return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }


    /* ---------------------------------------------
       renderForm â€” Ø¸Ø±Ù Ø§ØµÙ„ÛŒ: FORM_TABS + FORM_BODYS
    --------------------------------------------- */
    protected renderForm(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {
        return CoreReactive.App.section({
            attrs: { ...attrsDefault },
            children: [
                this.executeSchemaPart(Schemas.FORM_TABS.part, {}),
                this.executeSchemaPart(Schemas.FORM_BODYS.part, {}),
            ],
        });
    }


    /* ---------------------------------------------
       renderFormTabs â€” Ù„ÛŒØ³Øª tab headers
       full_width â†’ row + col-md-N (N Ø¨Ø± Ø§Ø³Ø§Ø³ ØªØ¹Ø¯Ø§Ø¯)
       float â†’ float-start
    --------------------------------------------- */
    protected renderFormTabs(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;

        const prop_tabs     = data?.["prop_tabs"]     ?? bind.prop_tabs;
        const prop_tabsView = data?.["prop_tabsView"] ?? bind.prop_tabsView;

        const tabsList = CoreObservable.App.computed(
            (tabs: TabType[]) => tabs ?? [],
            [prop_tabs],
            this.getScope(),
        );

        const containerClass = CoreObservable.App.computed(
            (view: TabsViewType) => {
                switch (view) {
                    case "full_width": return ["row", "m-0", "mb-1"];
                    case "float":      return ["pb-1"];
                    default:           return ["row", "m-0", "mb-1"];
                }
            },
            [prop_tabsView],
            this.getScope(),
        );

        const containerDisplay = CoreObservable.App.computed(
            (view: TabsViewType) => {
                if (view === "float") return "flow-root";
                return null;
            },
            [prop_tabsView],
            this.getScope(),
        );

        const childrenArr = CoreObservable.App.computed(
            (tabs: TabType[]) => {
                if (!tabs || !Array.isArray(tabs)) return [];
                return tabs.map((itemTab, i) => {
                    const tabColClass = CoreObservable.App.computed(
                        (view: TabsViewType, directionRtl: boolean) => {
                            switch (view) {
                                case "full_width":
                                    switch (tabs.length) {
                                        case 4: return "col-md-3";
                                        case 3: return "col-md-4";
                                        case 2: return "col-md-6";
                                        case 1: return "col-md-12";
                                        default: return "col-md-3";
                                    }
                                case "float":
                                    // Bootstrap's float-start/float-end utilities are physical
                                    // directions in the LTR stylesheet; choose explicitly for RTL.
                                    return directionRtl ? "float-end" : "float-start";
                                default:
                                    return "col-md-12";
                            }
                        },
                        [prop_tabsView, CoreConfig.Settings.DirectionRtl.observable()],
                        this.getScope(),
                    );

                    return CoreReactive.App.section({
                        styles: { cursor: "pointer", minWidth: "0", maxWidth: "100%" },
                        className: ["p-0"],
                        classBind: [tabColClass],
                        children: [
                            this.executeSchemaPart(
                                Schemas.FORM_TABS_BORDER.part,
                                { itemTab, tabIndex: i, tabLength: tabs.length },
                            ),
                        ],
                    });
                });
            },
            [tabsList],
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: { ...attrsDefault },
            className: ["pt-0"],
            classBind: [containerClass],
            stylesBind: CoreObservable.App.computed(
                (display: string | null) => {
                    const s: Record<string, string> = {};
                    if (display) s.display = display;
                    return s;
                },
                [containerDisplay],
                this.getScope(),
            ),
            children: childrenArr as any,
        });
    }


    /* ---------------------------------------------
       renderFormTabsBorder â€” ComponentBorder Ø¨Ø±Ø§ÛŒ Ù‡Ø± tab
       click â†’ set prop_tabSelected + executeMethod CLICK_TAB
    --------------------------------------------- */
    protected renderFormTabsBorder(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {
        if (!extra?.hasOwnProperty("itemTab")) {
            return this.renderEmptyContent(attrsDefault);
        }

        const bind = this._COMPONENT_PROPS_BIND;
        const itemTab: TabType = extra.itemTab;
        const tabIndex: number = extra.tabIndex;
        const tabLength: number = extra.tabLength;

        const prop_tabSelected             = data?.["prop_tabSelected"]             ?? bind.prop_tabSelected;
        const prop_borderBackgroundSelected   = data?.["prop_borderBackgroundSelected"]   ?? bind.prop_borderBackgroundSelected;
        const prop_borderBackgroundUnselected = data?.["prop_borderBackgroundUnselected"] ?? bind.prop_borderBackgroundUnselected;
        const prop_borderClass             = data?.["prop_borderClass"]             ?? bind.prop_borderClass;
        const prop_borderStyles            = data?.["prop_borderStyles"]            ?? bind.prop_borderStyles;
        const prop_borderColor              = data?.["prop_borderColor"]              ?? bind.prop_borderColor;
        const prop_borderWidth              = data?.["prop_borderWidth"]              ?? bind.prop_borderWidth;
        const prop_borderRadius             = data?.["prop_borderRadius"]             ?? bind.prop_borderRadius;
        const prop_borderMinWidth           = data?.["prop_borderMinWidth"]           ?? bind.prop_borderMinWidth;

        const classMargin: string[] = [];
        if (tabIndex < tabLength - 1) classMargin.push("me-1");
        if (tabIndex > 0) classMargin.push("ms-1");

        const bgColor = CoreObservable.App.computed(
            (selected: string | number | null, bgSel: string | null, bgUnsel: string | null) => {
                if (selected == itemTab.id) return bgSel;
                return bgUnsel;
            },
            [prop_tabSelected, prop_borderBackgroundSelected, prop_borderBackgroundUnselected],
            this.getScope(),
        );

        const border = new ComponentBorder.Component(
            {
                prop_contentSize: UtilConst.Sizes.S,
                prop_content: this.executeSchemaPart(
                    Schemas.FORM_TABS_BORDER_CONTENT.part,
                    { itemTab },
                ),
                prop_borderRadius: prop_borderRadius as any,
                prop_borderWidth: prop_borderWidth as any,
                prop_minWidth: prop_borderMinWidth as any,
                prop_borderClass: [...classMargin, "px-2", "py-1", "position-relative"],
                prop_contentBackgroundColor: bgColor as any,
                prop_borderColor: prop_borderColor as any,
                classList: prop_borderClass as any,
                styles: prop_borderStyles as any,
            } as any,
            {
                CLICK_BORDER: (event: any, _dataArgs: any, _componentArgs: any) => {
                    const tabId = itemTab.id;
                    if (tabId != null) {
                        this.set("prop_tabSelected", tabId);
                    }
                    this.executeMethod("CLICK_TAB", event, {});
                },
            } as any,
        );

        return border.getReactiveElement() as CoreReactive.App;
    }


    /* ---------------------------------------------
       renderFormTabsBorderContent â€” section.row + [TITLE, ICON]
    --------------------------------------------- */
    protected renderFormTabsBorderContent(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {
        if (!extra?.itemTab) {
            return this.renderEmptyContent(attrsDefault);
        }

        const bind = this._COMPONENT_PROPS_BIND;

        const prop_borderBackgroundBefore = data?.["prop_borderBackgroundBefore"] ?? bind.prop_borderBackgroundBefore;
        const prop_borderBackgroundAfter  = data?.["prop_borderBackgroundAfter"]  ?? bind.prop_borderBackgroundAfter;

        const bgBefore = prop_borderBackgroundBefore?.get?.() ?? "";
        const bgAfter  = prop_borderBackgroundAfter?.get?.()  ?? "";

        const contentMinHeight = CoreObservable.App.computed(
            (sizeName: any) => UtilStyle.Css_Height(sizeName),
            [CoreConfig.Settings.SizeName.observable()],
            this.getScope(),
        );

        const stylesCustom = `
#${attrsDefault?.id}:before{
    content:             "";
    width:               calc(100% - 10px);
    height:              100%;
    display:             block;
    position:            absolute;
    top:                 0;
    left:                5px;
    background-color:    ${bgBefore};
    clip-path:           ellipse(75% 50% at 50% 0);
    pointer-events:      none;
    z-index:             -1;
}
#${attrsDefault?.id}:after{
    background-color:    ${bgAfter} !important;
}
        `;

        return CoreReactive.App.section({
            attrs: { ...attrsDefault },
            stylesCustom,
            // Intrinsic title/icon widths must contribute to fit-content tabs.
            // Bootstrap percentage columns and row gutters cannot do that.
            styles: {
                display: "flex",
                alignItems: "center",
                gap: "0.5em",
                minWidth: "0",
                maxWidth: "100%",
                position: "relative",
                isolation: "isolate",
                overflow: "hidden",
            },
            stylesBind: {
                minHeight: contentMinHeight,
            },
            children: [
                this.executeSchemaPart(
                    Schemas.FORM_TABS_BORDER_CONTENT_TITLE.part,
                    { itemTab: extra.itemTab },
                ),
                extra.itemTab.icon == null ? null : this.executeSchemaPart(
                    Schemas.FORM_TABS_BORDER_CONTENT_ICON.part,
                    { itemTab: extra.itemTab },
                ),
            ],
        });
    }


    /* ---------------------------------------------
       renderFormTabsBorderContentIcon â€” ComponentIcon
    --------------------------------------------- */
    protected renderFormTabsBorderContentIcon(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {
        if (!extra?.itemTab) {
            return this.renderEmptyContent(attrsDefault);
        }

        const bind = this._COMPONENT_PROPS_BIND;
        const itemTab: TabType = extra.itemTab;

        const prop_iconClass  = data?.["prop_iconClass"]  ?? bind.prop_iconClass;
        const prop_iconStyles = data?.["prop_iconStyles"] ?? bind.prop_iconStyles;

        if (itemTab.icon == null) {
            return this.renderEmptyContent(attrsDefault);
        }

        const iconSvg = CoreObservable.App.computed(
            (size:any,_language:any) => createInlineIconSvg(itemTab.icon as IconDefinition,{size}),
            [CoreConfig.Settings.SizeName.observable(),CoreConfig.Settings.Language.observable()],
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: { ...attrsDefault },
            styles: {display: "flex", alignItems: "center", flex: "0 0 auto"},
            className: ["text-center", "px-0"],
            children: [CoreReactive.App.section({
                styles: {display: "block", width: "100%"},
                children: [CoreReactive.App.section({
                    styles: {display: "block", width: "100%"},
                    children: [CoreReactive.App.i({
                        attrsBind: {title: itemTab.title as any},
                         styles: {outline: "none", display: "inline-flex", verticalAlign: "middle"},
                        stylesBind: prop_iconStyles as any,
                        classBind: [prop_iconClass as any],
                        on: {
                            click: (event: Event) => event.preventDefault(),
                            mouseenter: (event: Event) => event.preventDefault(),
                            mouseleave: (event: Event) => event.preventDefault(),
                        },
                        children: [iconSvg],
                    })],
                })],
            })],
        });
    }


    /* ---------------------------------------------
       renderFormTabsBorderContentTitle â€” <b> + color bind
    --------------------------------------------- */
    protected renderFormTabsBorderContentTitle(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {
        if (!extra?.itemTab) {
            return this.renderEmptyContent(attrsDefault);
        }

        const bind = this._COMPONENT_PROPS_BIND;
        const itemTab: TabType = extra.itemTab;

        const prop_tabSelected          = data?.["prop_tabSelected"]          ?? bind.prop_tabSelected;
        const prop_titleStyles          = data?.["prop_titleStyles"]          ?? bind.prop_titleStyles;
        const prop_titleClass           = data?.["prop_titleClass"]           ?? bind.prop_titleClass;
        const prop_titleColorSelected   = data?.["prop_titleColorSelected"]   ?? bind.prop_titleColorSelected;
        const prop_titleColorUnselected = data?.["prop_titleColorUnselected"] ?? bind.prop_titleColorUnselected;

        const colorBind = CoreObservable.App.computed(
            (selected: string | number | null, colorSel: string | null, colorUnsel: string | null) => {
                if (selected == itemTab.id) return colorSel;
                return colorUnsel;
            },
            [prop_tabSelected, prop_titleColorSelected, prop_titleColorUnselected],
            this.getScope(),
        );

        const fontSize = CoreObservable.App.computed(
            (sizeName: any) => UtilStyle.Css_FontSize(sizeName),
            [CoreConfig.Settings.SizeName.observable()],
            this.getScope(),
        );

        const stylesMerged = CoreObservable.App.computed(
            (titleStyles: Record<string, string> | null, color: string | null, fs: any) => ({
                flex: "1 1 auto",
                minWidth: "0",
                overflow: "hidden",
                overflowWrap: "anywhere",
                textOverflow: "ellipsis",
                lineHeight: "1.5",
                ...(titleStyles ?? {}),
                color: color ?? undefined,
                fontSize:   fs,
            }),
            [prop_titleStyles, colorBind, fontSize],
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: { ...attrsDefault },
            stylesBind: stylesMerged,
            classBind: [prop_titleClass as any],
            className: ["text-center", "px-0"],
            children: [
                CoreReactive.App.b({
                    children: [itemTab.title as any],
                }),
            ],
        });
    }


    /* ---------------------------------------------
       renderFormBodys â€” Ù„ÛŒØ³Øª body Ù‡Ø§
    --------------------------------------------- */
    protected renderFormBodys(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;

        const prop_tabs = data?.["prop_tabs"] ?? bind.prop_tabs;

        const tabsList = CoreObservable.App.computed(
            (tabs: TabType[]) => tabs ?? [],
            [prop_tabs],
            this.getScope(),
        );

        const childrenArr = CoreObservable.App.computed(
            (tabs: TabType[]) => {
                if (!tabs || !Array.isArray(tabs)) return [];
                const activeChildren = this.beginWorkflowChildComposition();
                try {
                    return tabs.map((itemTab, i) => {
                        return CoreReactive.App.section({
                            children: [
                                this.executeSchemaPart(
                                    Schemas.FORM_BODYS_BORDER.part,
                                    { itemTab, tabIndex: i, tabLength: tabs.length },
                                ),
                            ],
                        });
                    });
                } finally {
                    this.endWorkflowChildComposition(activeChildren);
                }
            },
            [tabsList],
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: { ...attrsDefault },
            children: childrenArr as any,
        });
    }


    /* ---------------------------------------------
       renderFormBodysBorder â€” ComponentBorder Ø¨Ø±Ø§ÛŒ body
       show/hide Ø¨Ø§ prop_tabSelected == itemTab.id
       click â†’ executeMethod CLICK_BODY
    --------------------------------------------- */
    protected renderFormBodysBorder(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {
        if (!extra?.itemTab) {
            return this.renderEmptyContent(attrsDefault);
        }

        const bind = this._COMPONENT_PROPS_BIND;
        const itemTab: TabType = extra.itemTab;

        const prop_tabSelected        = data?.["prop_tabSelected"]        ?? bind.prop_tabSelected;
        const prop_bodyStyles         = data?.["prop_bodyStyles"]         ?? bind.prop_bodyStyles;
        const prop_bodyClass          = data?.["prop_bodyClass"]          ?? bind.prop_bodyClass;
        const prop_bodyBackgroundColor = data?.["prop_bodyBackgroundColor"] ?? bind.prop_bodyBackgroundColor;
        const prop_bodyBorderColor    = data?.["prop_bodyBorderColor"]    ?? bind.prop_bodyBorderColor;
        const prop_bodyBorderWidth    = data?.["prop_bodyBorderWidth"]    ?? bind.prop_bodyBorderWidth;
        const prop_bodyBorderRadius   = data?.["prop_bodyBorderRadius"]   ?? bind.prop_bodyBorderRadius;

        const showBind = CoreObservable.App.computed(
            (selected: string | number | null) => selected == itemTab.id,
            [prop_tabSelected],
            this.getScope(),
        );

        const border = new ComponentBorder.Component(
            {
                prop_show: showBind as any,
                prop_contentSize: UtilConst.Sizes.S,
                prop_content: this.renderWorkflowSlot(itemTab.body, String(itemTab.id)) as any,
                prop_borderRadius: prop_bodyBorderRadius as any,
                prop_borderWidth: prop_bodyBorderWidth as any,
                prop_borderClass: ["px-2", "py-1", "position-relative"],
                prop_contentBackgroundColor: prop_bodyBackgroundColor as any,
                prop_borderColor: prop_bodyBorderColor as any,
                classList: prop_bodyClass as any,
                styles: prop_bodyStyles as any,
            } as any,
            {
                CLICK_BORDER: (event: any, _dataArgs: any, _componentArgs: any) => {
                    this.executeMethod("CLICK_BODY", event, {});
                },
            } as any,
        );

        return border.getReactiveElement() as CoreReactive.App;
    }


    /* ---------------------------------------------
       renderEmptyContent â€” fallback Ø®Ø§Ù„ÛŒ
    --------------------------------------------- */
    public renderEmptyContent(
        attrsDefault?: PartAttrDefault,
    ): CoreReactive.App {
        return CoreReactive.App.section({
            attrs: { ...attrsDefault },
        });
    }

}
