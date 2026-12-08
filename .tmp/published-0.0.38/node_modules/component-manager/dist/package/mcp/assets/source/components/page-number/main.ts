import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import * as CoreConfig from "@/core_configs";
import * as UtilStyle from "@/util_styles";
import * as UtilConst from "@/util_consts";
import * as UiIcons from "@/ui_icons";
import type {PartAttrDefault} from "@/core_components";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {createInlineIconSvg} from "../componentIcon/InlineElement";
import {ComponentPageNumberBase} from "./ComponentPageNumberBase";
import {Schemas} from "./Schemas";
import type {PropsConfigType} from "./Props";
import type {MethodsConfigType} from "./Methods";

/**
 * ComponentPageNumber — نوار شماره‌گذاری صفحه
 *
 * رفتار بازآفرینی‌شده از Legacy:
 *   - نمایش بازه‌ی صفحه‌ها بر اساس prop_pageSelected ± prop_pageGap
 *   - دکمه‌ی قبلی/بعدی با آیکون جهت‌دار و مخفی‌شدن در مرزها
 *   - کلیک روی شماره یا آیکون، prop_pageSelected را تغییر می‌دهد و Method CHANGE_PAGE را صدا می‌زند
 *   - RTL/LTR از تنظیمات جهت صفحه پیروی می‌کند
 */
export class ComponentPageNumber extends ComponentPageNumberBase {
    private disposed = false;

    constructor(
        config?: Partial<Omit<StructurePropsType, "prop_show"> & {prop_show: CoreObservable.TObservableValue<boolean>} & PropsConfigType>,
        methods?: MethodsConfigType<ComponentPageNumber>,
        identity?: {unique?: any; emit?: any; events?: Record<string, any> | null},
    ) {
        super(identity);
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
    }

    override getElement(): HTMLElement { return super.getElement() as HTMLElement; }

    dispose(): void {
        if (this.disposed) return;
        this.disposed = true;
        this.getScope().dispose();
    }

    override renderContentComponent(): CoreReactive.App {
        return this.executeSchemaPart(Schemas.ROOT.part, {});
    }

    override renderManagerComponent(part: string, attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>, extra?: any): CoreReactive.App {
        switch (part) {
            case ComponentStructureTrait.schemas.COMPONENT.part: return ComponentStructureTrait.renderComponentSchema(this, attrs, data);
            case ComponentStructureTrait.schemas.STRUCTURE.part: return ComponentStructureTrait.renderStructureSchema(this, attrs, data);
            case Schemas.ROOT.part: return this.renderRoot(attrs);
            case Schemas.FORM.part: return this.renderForm(attrs);
            case Schemas.PREV.part: return this.renderArrow(attrs, "prev");
            case Schemas.NUMBERS.part: return this.renderNumbers(attrs);
            case Schemas.NEXT.part: return this.renderArrow(attrs, "next");
            default: return super.renderManagerComponent(part, attrs, data, extra);
        }
    }

    /** بازه‌ی صفحه‌های قابل نمایش: [min..max] */
    private visiblePages(): CoreObservable.App<number[]> {
        const p = this._COMPONENT_PROPS_BIND;
        return CoreObservable.App.computed((selected: number, total: number, gap: number) => {
            const totalN = Math.max(0, Math.floor(Number(total) || 0));
            if (totalN <= 0) return [];
            const sel = Math.min(totalN, Math.max(1, Math.floor(Number(selected) || 1)));
            const g = Math.max(0, Math.floor(Number(gap) || 0));
            const min = Math.max(1, sel - g);
            const max = Math.min(totalN, sel + g);
            const out: number[] = [];
            for (let i = min; i <= max; i++) out.push(i);
            return out;
        }, [p.prop_pageSelected, p.prop_pageTotal, p.prop_pageGap], this.getScope());
    }

    private goToPage(event: Event, page: number): void {
        event.preventDefault();
        const p = this._COMPONENT_PROPS_BIND;
        const total = Math.floor(Number(p.prop_pageTotal.get?.() ?? 0));
        const target = Math.floor(Number(page));
        if (!Number.isFinite(target) || target < 1 || target > total) return;
        this.set("prop_pageSelected", target);
        this.executeMethod("CHANGE_PAGE", event, {PAGE: target});
    }

    private renderRoot(attrs: PartAttrDefault): CoreReactive.App {
        return CoreReactive.App.section({
            attrs: {...attrs},
            children: [this.executeSchemaPart(Schemas.FORM.part, {})],
        });
    }

    private renderForm(attrs: PartAttrDefault): CoreReactive.App {
        const p = this._COMPONENT_PROPS_BIND;
        const styles = CoreObservable.App.computed(
            (size: any, bg: string) => ({
                display: "flex",
                flexDirection: "row",
                alignItems: "stretch",
                width: "fit-content",
                marginInline: "auto",
                overflow: "hidden",
                height: UtilStyle.Css_Height(size),
                backgroundColor: bg,
                borderRadius: UtilStyle.Css_BorderRadius(UtilConst.Sizes.M),
            }),
            [p.prop_size, p.prop_backgroundColorForm],
            this.getScope(),
        );
        return CoreReactive.App.section({
            attrs: {...attrs},
            stylesBind: styles,
            children: [
                this.executeSchemaPart(Schemas.PREV.part, {}),
                this.executeSchemaPart(Schemas.NUMBERS.part, {}),
                this.executeSchemaPart(Schemas.NEXT.part, {}),
            ],
        });
    }

    private renderArrow(attrs: PartAttrDefault, kind: "prev" | "next"): CoreReactive.App {
        const p = this._COMPONENT_PROPS_BIND;
        const rtl = CoreConfig.Settings.DirectionRtl.observable();

        const visible = CoreObservable.App.computed(
            (selected: number, total: number) => {
                const sel = Number(selected) || 0;
                const tot = Number(total) || 0;
                return kind === "prev" ? sel > 1 && tot > 1 : sel < tot;
            },
            [p.prop_pageSelected, p.prop_pageTotal],
            this.getScope(),
        );

        const icon = CoreObservable.App.computed(
            (size: any, color: string, isRtl: boolean) => {
                const def = kind === "prev"
                    ? (isRtl ? UiIcons.Src.ArrowChevronRight.Definition : UiIcons.Src.ArrowChevronLeft.Definition)
                    : (isRtl ? UiIcons.Src.ArrowChevronLeft.Definition : UiIcons.Src.ArrowChevronRight.Definition);
                return createInlineIconSvg(def, {size, primaryColor: color});
            },
            [p.prop_size, p.prop_colorIcon, rtl],
            this.getScope(),
        );

        const styles = CoreObservable.App.computed(
            (size: any, bg1: string, bg2: string, show: boolean) => ({
                display: show ? "flex" : "none",
                alignItems: "center",
                justifyContent: "center",
                flex: "0 0 auto",
                width: UtilStyle.Css_Height(size),
                height: UtilStyle.Css_Height(size),
                padding: "0",
                border: "none",
                cursor: "pointer",
                backgroundImage: `linear-gradient(to bottom, ${bg1}, ${bg2})`,
            }),
            [p.prop_size, p.prop_backgroundColorIcon, p.prop_backgroundColorIcon2, visible],
            this.getScope(),
        );

        return CoreReactive.App.button({
            attrs: {...attrs, type: "button", "aria-label": kind === "prev" ? "Previous page" : "Next page"},
            stylesBind: styles,
            children: [icon],
            on: {
                click: (event: Event) => {
                    const sel = Number(p.prop_pageSelected.get?.() ?? 0);
                    this.goToPage(event, kind === "prev" ? sel - 1 : sel + 1);
                },
            },
        });
    }

    private renderNumbers(attrs: PartAttrDefault): CoreReactive.App {
        const p = this._COMPONENT_PROPS_BIND;
        const pages = this.visiblePages();

        const containerStyles = CoreObservable.App.computed((size: any) => ({
            display: "flex",
            flexDirection: "row",
            flex: "1 1 auto",
            height: UtilStyle.Css_Height(size),
        }), [p.prop_size], this.getScope());

        const children = CoreObservable.App.computed((list: number[]) => {
            if (!Array.isArray(list)) return [];
            return list.map((page) => {
                const styles = CoreObservable.App.computed(
                    (size: any, selected: number, bgUn: string, bgUn2: string, bgSel: string, bgSel2: string, cUn: string, cSel: string) => {
                        const isSel = Number(selected) === page;
                        return {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flex: "0 0 auto",
                            width: UtilStyle.Css_Height(size),
                            height: UtilStyle.Css_Height(size),
                            padding: "0",
                            border: "none",
                            borderInlineStart: `1px solid ${UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1)}`,
                            cursor: "pointer",
                            fontSize: UtilStyle.Css_FontSize(size),
                            backgroundImage: isSel
                                ? `linear-gradient(to bottom, ${bgSel}, ${bgSel2})`
                                : `linear-gradient(to bottom, ${bgUn}, ${bgUn2})`,
                            color: isSel ? cSel : cUn,
                        };
                    },
                    [p.prop_size, p.prop_pageSelected, p.prop_backgroundColorUnSelected, p.prop_backgroundColorUnSelected2,
                        p.prop_backgroundColorSelected, p.prop_backgroundColorSelected2,
                        p.prop_colorUnSelected, p.prop_colorSelected],
                    this.getScope(),
                );
                return CoreReactive.App.button({
                    attrs: {type: "button", "aria-label": `Page ${page}`, "aria-current": "false"},
                    stylesBind: styles,
                    children: [String(page)],
                    on: {click: (event: Event) => this.goToPage(event, page)},
                });
            });
        }, [pages], this.getScope());

        return CoreReactive.App.section({
            attrs: {...attrs},
            stylesBind: containerStyles,
            children: children as any,
        });
    }
}
