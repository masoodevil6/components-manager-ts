import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import * as CoreConfig from "@/core_configs";
import * as UtilStyle from "@/util_styles";
import type {PartAttrDefault} from "@/core_components";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {ComponentPageDataBase} from "./ComponentPageDataBase";
import {Schemas} from "./Schemas";
import type {PropsConfigType, PageDataLangLabels} from "./Props";
import type {MethodsConfigType} from "./Methods";

/**
 * ComponentPageData — خلاصه‌ی متنی صفحه‌بندی
 *
 * خروجی Legacy: "from X to Y" و "of Z" (یا معادل فارسی: "X تا Y" و "از Z")
 * زبان پیش‌فرض از جهت صفحه استخراج می‌شود (RTL → fa، LTR → en).
 */
export class ComponentPageData extends ComponentPageDataBase {
    private disposed = false;

    constructor(
        config?: Partial<Omit<StructurePropsType, "prop_show"> & {prop_show: CoreObservable.TObservableValue<boolean>} & PropsConfigType>,
        methods?: MethodsConfigType<ComponentPageData>,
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
            case Schemas.RANGE.part: return this.renderRange(attrs);
            case Schemas.TOTAL.part: return this.renderTotal(attrs);
            default: return super.renderManagerComponent(part, attrs, data, extra);
        }
    }

    /** برچسب‌های زبان انتخاب‌شده؛ در صورت null از جهت صفحه استفاده می‌شود. */
    private labels(): CoreObservable.App<PageDataLangLabels> {
        const p = this._COMPONENT_PROPS_BIND;
        return CoreObservable.App.computed(
            (langSelected: string | null, langs: any, rtl: boolean) => {
                const fallback = rtl ? "fa" : "en";
                const key = langSelected || fallback;
                const source = langs && typeof langs === "object" ? langs : {};
                return source[key] ?? source[fallback] ?? source.en ?? {fromPage: "", toPage: "To ", totalPage: "of "};
            },
            [p.prop_langSelected, p.prop_langs, CoreConfig.Settings.DirectionRtl.observable()],
            this.getScope(),
        );
    }

    private renderRoot(attrs: PartAttrDefault): CoreReactive.App {
        return CoreReactive.App.section({
            attrs: {...attrs},
            className: ["row", "p-0", "m-0"],
            children: [
                this.executeSchemaPart(Schemas.RANGE.part, {}),
                this.executeSchemaPart(Schemas.TOTAL.part, {}),
            ],
        });
    }

    private cellStyles(alignRtl: "left" | "right", alignLtr: "left" | "right", withBorder: boolean): CoreObservable.App<Record<string, string>> {
        const p = this._COMPONENT_PROPS_BIND;
        return CoreObservable.App.computed(
            (size: any, color: string, rtl: boolean) => {
                const styles: Record<string, string> = {
                    height: UtilStyle.Css_Height(size),
                    lineHeight: UtilStyle.Css_Height(size),
                    fontSize: UtilStyle.Css_FontSize(size),
                    textAlign: rtl ? alignRtl : alignLtr,
                    color,
                };
                if (withBorder) styles[rtl ? "borderRight" : "borderLeft"] = `1px solid ${color}`;
                return styles;
            },
            [p.prop_size, p.prop_colorDescription, CoreConfig.Settings.DirectionRtl.observable()],
            this.getScope(),
        );
    }

    private renderRange(attrs: PartAttrDefault): CoreReactive.App {
        const p = this._COMPONENT_PROPS_BIND;
        const content = CoreObservable.App.computed(
            (from: number, to: number, labels: PageDataLangLabels) => [
                labels?.fromPage ?? "",
                String(from ?? 0),
                labels?.toPage ?? "",
                String(to ?? 0),
            ].join(" "),
            [p.prop_fromData, p.prop_toData, this.labels()],
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: {...attrs},
            className: ["col-6"],
            stylesBind: this.cellStyles("left", "right", false),
            children: [content],
        });
    }

    private renderTotal(attrs: PartAttrDefault): CoreReactive.App {
        const p = this._COMPONENT_PROPS_BIND;
        const content = CoreObservable.App.computed(
            (total: number, labels: PageDataLangLabels) => `${labels?.totalPage ?? ""}${total ?? 0}`,
            [p.prop_totalData, this.labels()],
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: {...attrs},
            className: ["col-6"],
            stylesBind: this.cellStyles("right", "left", true),
            children: [content],
        });
    }
}
