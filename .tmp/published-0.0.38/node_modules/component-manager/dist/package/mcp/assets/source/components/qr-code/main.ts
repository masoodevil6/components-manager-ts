import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreLanguage from "@/core_languages";
import QRCode from "qrcode";
import type {PartAttrDefault} from "@/core_components";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import {Component as Label} from "../componentLabel/runtime";
import type {PropsConfigType, PropsType} from "./Props";
import type {MethodsConfigType} from "./Methods";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Schemas} from "./Schemas";
import {createQrCodeStep} from "./Step";
import {ComponentQrCodeBase} from "./ComponentQrCodeBase";
import {Keys} from "../../../module_categories/languages/keys/components/qrCode";

const texts = Keys.category.components.qrCode.texts;

export class ComponentQrCode extends ComponentQrCodeBase<ReturnType<typeof createQrCodeStep>> {
    private label: InstanceType<typeof Label> | null = null;
    private disposed = false;

    constructor(config?: Partial<PropsType & PropsConfigType>, methods?: MethodsConfigType<ComponentQrCode>, identity?: {unique?: any; emit?: any; events?: Record<string, any> | null}) {
        super(identity, createQrCodeStep());
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
    }

    dispose(): void {
        if (this.disposed) return;
        this.disposed = true;
        this.label?.dispose();
        this.label = null;
        this.getScope().dispose();
        this.disposeStep();
    }

    override renderContentComponent(): CoreReactive.App {
        return CoreReactive.App.section({children: [this.executeSchemaPart(Schemas.LABEL.part, {}), this.executeSchemaPart(Schemas.CODE.part, {})]});
    }

    override renderManagerComponent(part: string, attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>, extra?: any): CoreReactive.App {
        if (part === ComponentStructureTrait.schemas.COMPONENT.part) return ComponentStructureTrait.renderComponentSchema(this, attrs, data);
        if (part === ComponentStructureTrait.schemas.STRUCTURE.part) return ComponentStructureTrait.renderStructureSchema(this, attrs, data);
        if (part === Schemas.LABEL.part) {
            const labelProps: Record<string, unknown> = {};
            for (const key of Object.keys(ComponentLabelTraitDefinition.props)) labelProps[key] = this._COMPONENT_PROPS_BIND[key];
            this.label = new Label(labelProps as any);
            return this.label.getReactiveElement();
        }
        if (part === Schemas.CODE.part) return this.renderCode(attrs, data);
        return super.renderManagerComponent(part, attrs, data, extra);
    }

    private renderCode(attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const value = data?.["prop_value"] ?? bind.prop_value;
        const size = data?.["prop_size"] ?? bind.prop_size;
        const version = data?.["prop_version"] ?? bind.prop_version;
        const classes = data?.["prop_formClass"] ?? bind.prop_formClass;
        const customStyles = data?.["prop_formStyles"] ?? bind.prop_formStyles;
        const imageSource = new CoreObservable.App("");
        const status = new CoreObservable.App("");
        let request = 0;
        const update = () => {
            const current = ++request;
            const content = String(value.get() ?? "");
            if (!content) { imageSource.set(""); status.set(CoreLanguage.App.translate(texts.emptyCode).get()); return; }
            const scale = Number(size.get());
            const qrVersion = Number(version.get());
            if (!Number.isFinite(scale) || scale <= 0 || !Number.isInteger(qrVersion) || qrVersion < 1 || qrVersion > 40) {
                imageSource.set("");
                status.set(CoreLanguage.App.translate(texts.scanFailed).get());
                return;
            }
            status.set("");
            void QRCode.toString(content, {type: "svg", version: qrVersion, errorCorrectionLevel: "L", margin: 1, width: Math.max(64, Math.round((17 + 4 * qrVersion + 2) * scale))})
                .then((svg) => { if (!this.disposed && current === request) imageSource.set(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`); })
                .catch(() => { if (!this.disposed && current === request) { imageSource.set(""); status.set(CoreLanguage.App.translate(texts.scanFailed).get()); } });
        };
        value.subscribe(update, this.getScope()); size.subscribe(update, this.getScope()); version.subscribe(update, this.getScope());
        const classList = CoreObservable.App.computed((items) => items ?? [], [classes], this.getScope());
        const styleMap = CoreObservable.App.computed((styles) => styles ?? {}, [customStyles], this.getScope());
        queueMicrotask(update);
        return CoreReactive.App.section({attrs: {...attrs, "data-qr-code": "true"}, classBind: [classList], stylesBind: styleMap, children: [
            CoreObservable.App.conditionWhen([imageSource], (src) => !!src, () => CoreReactive.App.img({attrsBind: {src: imageSource}, attrs: {alt: CoreLanguage.App.translate(texts.generatedCode).get()}, styles: {display: "block", width: "min(100%, 320px)", height: "auto", marginInline: "auto"}}), () => null, this.getScope()),
            CoreReactive.App.section({attrs: {role: "status", "aria-live": "polite"}, styles: {padding: "8px"}, children: [status]}),
        ]});
    }
}
