// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";

const scannerMocks = vi.hoisted(() => ({
    cameras: [{id: "camera-1", label: "Test camera"}],
    getCameras: vi.fn(),
    start: vi.fn(),
    stop: vi.fn(),
    clear: vi.fn(),
    scanFile: vi.fn(),
    onScan: null as null | ((text: string) => void),
}));

vi.mock("html5-qrcode", () => ({
    Html5Qrcode: class Html5QrcodeMock {
        static getCameras = scannerMocks.getCameras;
        isScanning = true;
        constructor(_elementId: string, _config?: unknown) {}
        start = (cameraId: string, config: unknown, onScan: (text: string) => void) => {
            scannerMocks.onScan = onScan;
            return scannerMocks.start(cameraId, config, onScan);
        };
        stop = () => scannerMocks.stop();
        clear = () => scannerMocks.clear();
        scanFile = (file: File, showImage?: boolean) => scannerMocks.scanFile(file, showImage);
    },
}));

import "@/framework";
import * as UiCategory from "@/ui_categories";
import {ComponentQrCode} from "@/framework/module_ui/module_components/lists/componentQrCode/ComponentQrCode";
import {ComponentCameraQrCodeReader} from "@/framework/module_ui/module_components/lists/componentCameraQrCodeReader/ComponentCameraQrCodeReader";
import {ComponentUploadQrCodeReader} from "@/framework/module_ui/module_components/lists/componentUploadQrCodeReader/ComponentUploadQrCodeReader";
import {ComponentQrCodeReader} from "@/framework/module_ui/module_components/lists/componentQrCodeReader/ComponentQrCodeReader";

const instances: Array<{dispose(): void}> = [];
afterEach(() => {
    instances.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
    scannerMocks.getCameras.mockReset().mockResolvedValue(scannerMocks.cameras);
    scannerMocks.start.mockReset().mockResolvedValue(undefined);
    scannerMocks.stop.mockReset().mockResolvedValue(undefined);
    scannerMocks.clear.mockReset().mockResolvedValue(undefined);
    scannerMocks.scanFile.mockReset().mockResolvedValue("decoded from image");
    scannerMocks.onScan = null;
});

function mount<T extends {getElement(): Element; dispose(): void}>(component: T) {
    instances.push(component);
    const root = component.getElement() as HTMLElement;
    document.body.appendChild(root);
    return root;
}

describe("QR code components", () => {
    it("generates an accessible SVG QR code and reacts to value updates", async () => {
        const component = new ComponentQrCode({prop_value: "https://example.com"});
        const root = mount(component);
        await vi.waitFor(() => expect(root.querySelector("img")?.getAttribute("src")).toContain("data:image/svg+xml"));
        const initial = root.querySelector("img")!.getAttribute("src")!;
        expect(decodeURIComponent(initial.split(",")[1])).toContain("<svg");
        component.set("prop_value", "updated value");
        await vi.waitFor(() => expect(root.querySelector("img")?.getAttribute("src")).not.toBe(initial));
        expect(root.querySelector("img")?.getAttribute("alt")).toBe("Generated QR code");
    });

    it("is available below Content components → QR Code", () => {
        expect(UiCategory.UI.Contents.QrCode.QrCode.info.id).toBe("component_qr_code");
        expect(UiCategory.UI.Contents.QrCode.CameraQrCodeReader.info.id).toBe("component_camera_qr_code_reader");
        expect(UiCategory.UI.Contents.QrCode.UploadQrCodeReader.info.id).toBe("component_upload_qr_code_reader");
        expect(UiCategory.UI.Contents.QrCode.QrCodeReader.info.id).toBe("component_qr_code_reader");
    });

    it("reads camera results, reports callbacks, and stops the scanner on dispose", async () => {
        const scanSuccess = vi.fn();
        const component = new ComponentCameraQrCodeReader({}, {SCAN_SUCCESS: scanSuccess});
        await Promise.resolve();
        expect(scannerMocks.getCameras).not.toHaveBeenCalled();
        const root = mount(component);
        await vi.waitFor(() => expect(scannerMocks.start).toHaveBeenCalledOnce());
        scannerMocks.onScan?.("camera result");
        expect(component.get("prop_value")).toBe("camera result");
        expect(scanSuccess).toHaveBeenCalledOnce();
        component.dispose();
        expect(scannerMocks.stop).toHaveBeenCalledOnce();
        instances.splice(instances.indexOf(component), 1);
        expect(root.querySelector('[data-qr-reader="camera"]')).not.toBeNull();
    });

    it("decodes an uploaded image and emits the result", async () => {
        const scanSuccess = vi.fn();
        const component = new ComponentUploadQrCodeReader({}, {SCAN_SUCCESS: scanSuccess});
        const root = mount(component);
        expect(root.querySelector("component-input-file")).not.toBeNull();
        const input = root.querySelector<HTMLInputElement>('input[type="file"]')!;
        expect(input.accept).toBe("image/*");
        expect(input.multiple).toBe(false);
        const file = new File(["image"], "qr.png", {type: "image/png"});
        Object.defineProperty(input, "files", {configurable: true, value: [file]});
        input.dispatchEvent(new Event("change", {bubbles: true}));
        await vi.waitFor(() => expect(component.get("prop_value")).toBe("decoded from image"));
        expect(scannerMocks.scanFile).toHaveBeenCalledWith(file, true);
        expect(scanSuccess).toHaveBeenCalledOnce();
    });

    it("switches between camera, image upload, and manual input", async () => {
        const scanSuccess = vi.fn();
        const component = new ComponentQrCodeReader({}, {SCAN_SUCCESS: scanSuccess});
        const root = mount(component);
        await vi.waitFor(() => expect(scannerMocks.getCameras).toHaveBeenCalled());
        expect(root.querySelector("component-tabs")).not.toBeNull();
        const tabs = Array.from(root.querySelectorAll<HTMLElement>('[data-part-name="part-form-tabs-border-content-title"]'));
        tabs.find((tab) => tab.textContent?.includes("Choose an image"))!.click();
        await vi.waitFor(() => expect(scannerMocks.stop).toHaveBeenCalled());
        expect(root.querySelector('[data-qr-reader="composite"] input[type="file"]')).not.toBeNull();
        tabs.find((tab) => tab.textContent?.includes("Manual input"))!.click();
        const input = root.querySelector<HTMLInputElement>('[data-qr-result] input')!;
        input.value = "manual result";
        input.dispatchEvent(new Event("input", {bubbles: true}));
        input.dispatchEvent(new Event("blur"));
        expect(component.get("prop_value")).toBe("manual result");
        expect(scanSuccess).toHaveBeenCalledOnce();
    });
});
