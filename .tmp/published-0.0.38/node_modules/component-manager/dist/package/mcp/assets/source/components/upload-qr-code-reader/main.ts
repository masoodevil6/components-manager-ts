import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreLanguage from "@/core_languages";
import {Html5Qrcode} from "html5-qrcode";
import type {PartAttrDefault} from "@/core_components";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import {Component as Label} from "../componentLabel/runtime";
import {ComponentInputFile as InputFile} from "../componentInputFile/ComponentInputFile";
import type {PropsType} from "./Props";
import type {MethodsConfigType} from "./Methods";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Schemas} from "./Schemas";
import {createUploadQrCodeReaderStep} from "./Step";
import {ComponentUploadQrCodeReaderBase} from "./ComponentUploadQrCodeReaderBase";
import {Keys} from "../../../module_categories/languages/keys/components/qrCode";

const texts = Keys.category.components.qrCode.texts;
let uploadIdCounter = 0;

export class ComponentUploadQrCodeReader extends ComponentUploadQrCodeReaderBase<ReturnType<typeof createUploadQrCodeReaderStep>> {
    private readonly scannerId = `qr-upload-reader-${++uploadIdCounter}`;
    private readonly status = new CoreObservable.App("");
    private label: InstanceType<typeof Label> | null = null;
    private inputFile: InstanceType<typeof InputFile> | null = null;
    private disposed = false;
    private generation = 0;

    constructor(config?: Partial<PropsType>, methods?: MethodsConfigType<ComponentUploadQrCodeReader>, identity?: {unique?: any; emit?: any; events?: Record<string, any> | null}) {
        super(identity, createUploadQrCodeReaderStep());
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
    }

    dispose(): void {
        if (this.disposed) return;
        this.disposed = true;
        this.generation++;
        this.label?.dispose();
        this.label = null;
        this.inputFile?.dispose();
        this.inputFile = null;
        this.getScope().dispose();
        this.disposeStep();
    }

    override renderContentComponent(): CoreReactive.App {
        return CoreReactive.App.section({children: [this.executeSchemaPart(Schemas.LABEL.part, {}), this.executeSchemaPart(Schemas.UPLOAD.part, {}), this.executeSchemaPart(Schemas.RESULT.part, {})]});
    }

    override renderManagerComponent(part: string, attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>, extra?: any): CoreReactive.App {
        if (part === ComponentStructureTrait.schemas.COMPONENT.part) return ComponentStructureTrait.renderComponentSchema(this, attrs, data);
        if (part === ComponentStructureTrait.schemas.STRUCTURE.part) return ComponentStructureTrait.renderStructureSchema(this, attrs, data);
        if (part === Schemas.LABEL.part) {
            const props: Record<string, unknown> = {};
            for (const key of Object.keys(ComponentLabelTraitDefinition.props)) props[key] = this._COMPONENT_PROPS_BIND[key];
            this.label = new Label(props as any);
            return this.label.getReactiveElement();
        }
        if (part === Schemas.UPLOAD.part) return this.renderUpload(attrs, data);
        if (part === Schemas.RESULT.part) return this.renderResult(attrs, data);
        return super.renderManagerComponent(part, attrs, data, extra);
    }

    private renderUpload(attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const height = data?.["prop_formHeight"] ?? bind.prop_formHeight;
        const uploadTitle = CoreObservable.App.computed((value) => value || CoreLanguage.App.translate(texts.uploadImage).get(), [data?.["prop_titleUpload"] ?? bind.prop_titleUpload], this.getScope());
        this.inputFile = new InputFile({
            prop_name: null,
            prop_accept: "image/*",
            prop_maxCount: 1,
            prop_labelShow: false,
            prop_labelTitle: uploadTitle as any,
            prop_text: uploadTitle as any,
            prop_showListFiles: false,
            prop_borderHeight: CoreObservable.App.computed((pixels) => `${Math.max(80, Number(pixels) || 150)}px`, [height], this.getScope()) as any,
        }, {
            CHANGE_FILES: (event, dataArgs) => {
                if (event.currentTarget instanceof HTMLInputElement) event.currentTarget.value = "";
                const file = dataArgs.FILES[0];
                if (file) void this.scanFile(file);
            },
        });
        return CoreReactive.App.section({attrs: {...attrs, "data-qr-reader": "upload"}, styles: {display: "flex", flexDirection: "column", gap: "8px"}, children: [
            this.inputFile.getReactiveElement(),
            CoreReactive.App.section({attrs: {id: this.scannerId, "aria-hidden": "true"}, styles: {position: "absolute", width: "1px", height: "1px", overflow: "hidden", clipPath: "inset(50%)"}}),
            CoreReactive.App.section({attrs: {role: "status", "aria-live": "polite"}, children: [this.status]}),
        ]});
    }

    private renderResult(attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const show = data?.["prop_showInput"] ?? bind.prop_showInput;
        const value = data?.["prop_value"] ?? bind.prop_value;
        return CoreObservable.App.conditionWhen([show], (visible) => visible, () => CoreReactive.App.input({
            attrs: {...attrs, type: "text", readOnly: true, "aria-label": CoreLanguage.App.translate(texts.scanResult).get()},
            attrsBind: {name: data?.["prop_name"] ?? bind.prop_name, placeholder: data?.["prop_placeholder"] ?? bind.prop_placeholder},
            propsBind: {value}, styles: {width: "100%", marginBlockStart: "8px"},
        }), () => null, this.getScope()) as any;
    }

    private async scanFile(file: File): Promise<void> {
        const request = ++this.generation;
        this.status.set("");
        const scanner = new Html5Qrcode(this.scannerId, {verbose: false});
        try {
            const text = await scanner.scanFile(file, true);
            if (this.disposed || request !== this.generation) return;
            this.set("prop_value", text);
            this.executeMethod("SCAN_SUCCESS", new Event("scan"), {TEXT: text});
        } catch (error) {
            if (this.disposed || request !== this.generation) return;
            const message = this.get("prop_titleErrorScan") || CoreLanguage.App.translate(texts.scanFailed).get();
            this.status.set(message);
            this.executeMethod("SCAN_ERROR", new Event("error"), {MESSAGE: error instanceof Error ? error.message : String(error)});
        } finally {
            try { await scanner.clear(); } catch { /* Html5Qrcode clears some scanFile DOM nodes itself. */ }
        }
    }
}
