import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreLanguage from "@/core_languages";
import {Html5Qrcode} from "html5-qrcode";
import type {PartAttrDefault} from "@/core_components";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import {Component as Label} from "../componentLabel/runtime";
import type {PropsType} from "./Props";
import type {MethodsConfigType} from "./Methods";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Schemas} from "./Schemas";
import {createCameraQrCodeReaderStep} from "./Step";
import {ComponentCameraQrCodeReaderBase} from "./ComponentCameraQrCodeReaderBase";
import {Keys} from "../../../module_categories/languages/keys/components/qrCode";

const texts = Keys.category.components.qrCode.texts;
let cameraIdCounter = 0;

export class ComponentCameraQrCodeReader extends ComponentCameraQrCodeReaderBase<ReturnType<typeof createCameraQrCodeReaderStep>> {
    private readonly readerId = `qr-camera-reader-${++cameraIdCounter}`;
    private readonly status = new CoreObservable.App("");
    private scanner: Html5Qrcode | null = null;
    private label: InstanceType<typeof Label> | null = null;
    private mountObserver: MutationObserver | null = null;
    private mountTimer: ReturnType<typeof setTimeout> | null = null;
    private disposed = false;
    private generation = 0;

    constructor(config?: Partial<PropsType>, methods?: MethodsConfigType<ComponentCameraQrCodeReader>, identity?: {unique?: any; emit?: any; events?: Record<string, any> | null}) {
        super(identity, createCameraQrCodeReaderStep());
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
        this.startWhenMounted();
    }

    dispose(): void {
        if (this.disposed) return;
        this.disposed = true;
        this.generation++;
        this.mountObserver?.disconnect();
        this.mountObserver = null;
        if (this.mountTimer != null) clearTimeout(this.mountTimer);
        this.mountTimer = null;
        void this.stopCamera();
        this.label?.dispose();
        this.label = null;
        this.getScope().dispose();
        this.disposeStep();
    }

    override renderContentComponent(): CoreReactive.App {
        return CoreReactive.App.section({children: [this.executeSchemaPart(Schemas.LABEL.part, {}), this.executeSchemaPart(Schemas.READER.part, {}), this.executeSchemaPart(Schemas.RESULT.part, {})]});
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
        if (part === Schemas.READER.part) return this.renderReader(attrs, data);
        if (part === Schemas.RESULT.part) return this.renderResult(attrs, data);
        return super.renderManagerComponent(part, attrs, data, extra);
    }

    private renderReader(attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const minHeight = data?.["prop_formMinHeight"] ?? bind.prop_formMinHeight;
        const retryTitle = data?.["prop_titleBtnRetry"] ?? bind.prop_titleBtnRetry;
        const retryLabel = CoreObservable.App.computed((value) => value || CoreLanguage.App.translate(texts.scanCamera).get(), [retryTitle], this.getScope());
        return CoreReactive.App.section({attrs: {...attrs, "data-qr-reader": "camera"}, styles: {position: "relative", minHeight: "150px", border: "1px solid var(--darkColor1)", borderRadius: "8px", overflow: "hidden"}, stylesBind: {minHeight}, children: [
            CoreReactive.App.section({attrs: {id: this.readerId, "aria-label": CoreLanguage.App.translate(texts.scanCamera).get()}}),
            CoreReactive.App.section({attrs: {role: "status", "aria-live": "polite"}, styles: {padding: "8px", textAlign: "center"}, children: [this.status]}),
            CoreObservable.App.conditionWhen([this.status], (message) => !!message, () => CoreReactive.App.button({attrs: {type: "button"}, children: [retryLabel], on: {click: () => void this.startCamera()}}), () => null, this.getScope()),
        ]});
    }

    private renderResult(attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const showInput = data?.["prop_showInput"] ?? bind.prop_showInput;
        const value = data?.["prop_value"] ?? bind.prop_value;
        return CoreObservable.App.conditionWhen([showInput], (show) => show, () => CoreReactive.App.input({
            attrs: {...attrs, type: "text", readOnly: true, "aria-label": CoreLanguage.App.translate(texts.scanResult).get()},
            attrsBind: {name: data?.["prop_name"] ?? bind.prop_name, placeholder: data?.["prop_placeholder"] ?? bind.prop_placeholder},
            propsBind: {value},
            styles: {width: "100%", marginBlockStart: "8px"},
        }), () => null, this.getScope()) as any;
    }

    private async startCamera(): Promise<void> {
        if (this.disposed) return;
        const version = ++this.generation;
        await this.stopCamera();
        this.status.set("");
        try {
            const devices = await Html5Qrcode.getCameras();
            if (this.disposed || version !== this.generation) return;
            if (!devices.length) {
                this.setCameraError(CoreLanguage.App.translate(texts.noCamera).get());
                this.executeMethod("SCAN_ERROR", new Event("error"), {MESSAGE: "No camera found"});
                return;
            }
            const fps = Math.max(1, Number(this.get("prop_fps")) || 10);
            const qrbox = Math.max(80, Number(this.get("prop_qrbox")) || 250);
            const scanner = new Html5Qrcode(this.readerId, {verbose: false});
            this.scanner = scanner;
            await scanner.start(devices[0].id, {fps, qrbox}, (text) => {
                if (this.disposed || version !== this.generation) return;
                this.set("prop_value", text);
                this.executeMethod("SCAN_SUCCESS", new Event("scan"), {TEXT: text});
                void this.stopCamera();
            }, () => undefined);
            if (this.disposed || version !== this.generation) await this.stopScanner(scanner);
        } catch (error) {
            if (this.disposed || version !== this.generation) return;
            const errorMessage = error instanceof Error ? error.message : String(error);
            const permissionDenied = (error instanceof DOMException && (error.name === "NotAllowedError" || error.name === "PermissionDeniedError")) || /permission|denied|notallowed|secure context/i.test(errorMessage);
            const custom = permissionDenied ? this.get("prop_titleErrorCameraPermission") : this.get("prop_titleErrorNoCamera");
            this.setCameraError(custom || CoreLanguage.App.translate(permissionDenied ? texts.cameraPermission : texts.noCamera).get());
            this.executeMethod("SCAN_ERROR", new Event("error"), {MESSAGE: errorMessage});
        }
    }

    private setCameraError(message: string): void { this.status.set(message); }

    private startWhenMounted(): void {
        const element = this.getElement() as HTMLElement;
        if (element.isConnected) { void this.startCamera(); return; }
        if (typeof MutationObserver !== "undefined" && document.documentElement) {
            this.mountObserver = new MutationObserver(() => {
                if (!element.isConnected || this.disposed) return;
                this.mountObserver?.disconnect();
                this.mountObserver = null;
                void this.startCamera();
            });
            this.mountObserver.observe(document.documentElement, {childList: true, subtree: true});
            return;
        }
        const waitForMount = () => {
            if (this.disposed) return;
            if (element.isConnected) { void this.startCamera(); return; }
            this.mountTimer = setTimeout(waitForMount, 50);
        };
        waitForMount();
    }

    private async stopCamera(): Promise<void> {
        const scanner = this.scanner;
        if (!scanner) return;
        await this.stopScanner(scanner);
    }

    private async stopScanner(scanner: Html5Qrcode): Promise<void> {
        if (this.scanner === scanner) this.scanner = null;
        try { if (scanner.isScanning) await scanner.stop(); } catch { /* Scanner may already be stopped during unmount or retry. */ }
        try { scanner.clear(); } catch { /* clear is best-effort after camera shutdown. */ }
    }
}
