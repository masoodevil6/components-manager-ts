import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreLanguage from "@/core_languages";
import {Html5Qrcode} from "html5-qrcode";
import type {PartAttrDefault} from "@/core_components";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import {Component as Label} from "../componentLabel/runtime";
import {Component as Tabs} from "../componentTabs/runtime";
import type {PropsType} from "./Props";
import type {MethodsConfigType} from "./Methods";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Schemas} from "./Schemas";
import {createQrCodeReaderStep} from "./Step";
import {ComponentQrCodeReaderBase} from "./ComponentQrCodeReaderBase";
import {Keys} from "../../../module_categories/languages/keys/components/qrCode";

const texts = Keys.category.components.qrCode.texts;
type ScanMode = "camera" | "file" | "input";
let readerIdCounter = 0;

export class ComponentQrCodeReader extends ComponentQrCodeReaderBase<ReturnType<typeof createQrCodeReaderStep>> {
    private readonly readerId = `qr-reader-camera-${++readerIdCounter}`;
    private readonly fileScanId = `qr-reader-file-${readerIdCounter}`;
    private readonly mode = new CoreObservable.App<ScanMode>("camera");
    private readonly status = new CoreObservable.App("");
    private scanner: Html5Qrcode | null = null;
    private label: InstanceType<typeof Label> | null = null;
    private tabs: InstanceType<typeof Tabs> | null = null;
    private mountObserver: MutationObserver | null = null;
    private mountTimer: ReturnType<typeof setTimeout> | null = null;
    private disposed = false;
    private generation = 0;

    constructor(config?: Partial<PropsType>, methods?: MethodsConfigType<ComponentQrCodeReader>, identity?: {unique?: any; emit?: any; events?: Record<string, any> | null}) {
        super(identity, createQrCodeReaderStep());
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
        this.tabs?.dispose();
        this.tabs = null;
        this.getScope().dispose();
        this.disposeStep();
    }

    override renderContentComponent(): CoreReactive.App {
        return CoreReactive.App.section({children: [this.executeSchemaPart(Schemas.LABEL.part, {}), this.executeSchemaPart(Schemas.TABS.part, {}), this.executeSchemaPart(Schemas.READER.part, {}), this.executeSchemaPart(Schemas.RESULT.part, {})]});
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
        if (part === Schemas.TABS.part) return this.renderTabs(attrs, data);
        if (part === Schemas.READER.part) return this.renderReader(attrs, data);
        if (part === Schemas.RESULT.part) return this.renderResult(attrs, data);
        return super.renderManagerComponent(part, attrs, data, extra);
    }

    private renderTabs(attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const labels = [
            ["camera", data?.["prop_titleTabCamera"] ?? bind.prop_titleTabCamera, texts.scanCamera],
            ["file", data?.["prop_titleTabFile"] ?? bind.prop_titleTabFile, texts.uploadImage],
            ["input", data?.["prop_titleTabInput"] ?? bind.prop_titleTabInput, texts.manualInput],
        ] as const;
        this.tabs = new Tabs({
            prop_tabsView: "full_width",
            prop_tabSelected: this.mode.get(),
            prop_bodyStyles: {display: "none"},
            prop_tabs: labels.map(([mode, title, fallback]) => ({
                id: mode,
                title: CoreObservable.App.computed((value, translated) => value || translated, [title, CoreLanguage.App.translate(fallback)], this.getScope()) as any,
            })),
        }, {
            CLICK_TAB: (_event, _dataArgs, componentArgs) => {
                const mode = componentArgs.TAB_SELECTED;
                if (mode === "camera" || mode === "file" || mode === "input") void this.selectMode(mode);
            },
        });
        return CoreReactive.App.section({attrs: {...attrs}, styles: {marginBlock: "8px"}, children: [this.tabs.getReactiveElement()]});
    }

    private renderReader(attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const height = data?.["prop_formMinHeight"] ?? bind.prop_formMinHeight;
        const display = (mode: ScanMode) => CoreObservable.App.computed((selected) => selected === mode ? "block" : "none", [this.mode], this.getScope());
        return CoreReactive.App.section({attrs: {...attrs, "data-qr-reader": "composite"}, children: [
            CoreReactive.App.section({attrs: {id: this.readerId, "aria-label": CoreLanguage.App.translate(texts.scanCamera).get()}, styles: {minHeight: "180px", overflow: "hidden", borderRadius: "8px"}, stylesBind: {display: display("camera"), minHeight: height}}),
            CoreReactive.App.section({styles: {display: "none"}, stylesBind: {display: display("file")}, children: [
                CoreReactive.App.input({attrs: {type: "file", accept: "image/*", "aria-label": CoreLanguage.App.translate(texts.uploadImage).get()}, on: {change: (event) => {
                    const input = event.currentTarget as HTMLInputElement;
                    const file = input.files?.[0];
                    input.value = "";
                    if (file) void this.scanFile(file);
                }}}),
            ]}),
            CoreReactive.App.section({attrs: {id: this.fileScanId, "aria-hidden": "true"}, styles: {position: "absolute", width: "1px", height: "1px", overflow: "hidden", clipPath: "inset(50%)"}}),
            CoreObservable.App.conditionWhen([this.status, this.mode], (message, mode) => !!message && mode === "camera", () => CoreReactive.App.button({attrs: {type: "button"}, children: [CoreLanguage.App.translate(texts.scanCamera)], on: {click: () => void this.startCamera()}}), () => null, this.getScope()),
            CoreReactive.App.section({attrs: {role: "status", "aria-live": "polite"}, styles: {paddingBlock: "6px"}, children: [this.status]}),
        ]});
    }

    private renderResult(attrs: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const value = data?.["prop_value"] ?? bind.prop_value;
        const name = data?.["prop_name"] ?? bind.prop_name;
        const placeholder = data?.["prop_placeholder"] ?? bind.prop_placeholder;
        return CoreReactive.App.section({attrs: {...attrs, "data-qr-result": "true"}, children: [
            CoreObservable.App.conditionWhen([this.mode], (mode) => mode === "input", () => CoreReactive.App.input({
                attrs: {type: "text", "aria-label": CoreLanguage.App.translate(texts.scanResult).get()},
                attrsBind: {name, placeholder}, propsBind: {value}, styles: {width: "100%"},
                on: {input: (event) => this.set("prop_value", (event.currentTarget as HTMLInputElement).value), blur: () => this.reportSuccess(this.get("prop_value"))},
            }), () => CoreReactive.App.input({
                attrs: {type: "text", readOnly: true, "aria-label": CoreLanguage.App.translate(texts.scanResult).get()},
                attrsBind: {name, placeholder}, propsBind: {value}, styles: {width: "100%"},
            }), this.getScope()),
        ]});
    }

    private async selectMode(mode: ScanMode): Promise<void> {
        if (this.disposed || this.mode.get() === mode) return;
        this.mode.set(mode);
        this.status.set("");
        this.generation++;
        await this.stopCamera();
        if (mode === "camera") await this.startCamera();
    }

    private async startCamera(): Promise<void> {
        if (this.disposed || this.mode.get() !== "camera") return;
        const request = ++this.generation;
        await this.stopCamera();
        this.status.set("");
        try {
            const devices = await Html5Qrcode.getCameras();
            if (this.disposed || request !== this.generation) return;
            if (!devices.length) { this.setCameraError(CoreLanguage.App.translate(texts.noCamera).get()); return; }
            const fps = Math.max(1, Number(this.get("prop_fps")) || 10);
            const qrbox = Math.max(80, Number(this.get("prop_qrbox")) || 250);
            const scanner = new Html5Qrcode(this.readerId, {verbose: false});
            this.scanner = scanner;
            await scanner.start(devices[0].id, {fps, qrbox}, (text) => {
                if (this.disposed || request !== this.generation) return;
                this.reportSuccess(text);
                void this.stopCamera();
            }, () => undefined);
            if (this.disposed || request !== this.generation) await this.stopScanner(scanner);
        } catch (error) {
            if (this.disposed || request !== this.generation) return;
            const denied = error instanceof DOMException && (error.name === "NotAllowedError" || error.name === "PermissionDeniedError");
            this.setCameraError(CoreLanguage.App.translate(denied ? texts.cameraPermission : texts.noCamera).get());
            this.executeMethod("SCAN_ERROR", new Event("error"), {MESSAGE: error instanceof Error ? error.message : String(error)});
        }
    }

    private async scanFile(file: File): Promise<void> {
        if (this.disposed || this.mode.get() !== "file") return;
        const request = ++this.generation;
        this.status.set("");
        const scanner = new Html5Qrcode(this.fileScanId, {verbose: false});
        try {
            const text = await scanner.scanFile(file, true);
            if (!this.disposed && request === this.generation) this.reportSuccess(text);
        } catch (error) {
            if (this.disposed || request !== this.generation) return;
            this.status.set(CoreLanguage.App.translate(texts.scanFailed).get());
            this.executeMethod("SCAN_ERROR", new Event("error"), {MESSAGE: error instanceof Error ? error.message : String(error)});
        } finally { try { await scanner.clear(); } catch { /* best-effort cleanup */ } }
    }

    private reportSuccess(text: string): void {
        if (!text || this.disposed) return;
        this.set("prop_value", text);
        this.status.set("");
        this.executeMethod("SCAN_SUCCESS", new Event("scan"), {TEXT: text});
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
        try { if (scanner.isScanning) await scanner.stop(); } catch { /* already stopped */ }
        try { await scanner.clear(); } catch { /* best-effort cleanup */ }
    }
}
