import type {ComponentExample} from "@/core_components";
import {Keys} from "../../../../module_categories/languages/keys/components/qrCode";
import {ComponentCameraQrCodeReader} from "../ComponentCameraQrCodeReader";

export const DefaultExample: ComponentExample = {
    id: "camera_qr_code_reader_default",
    name: Keys.category.components.qrCode.examples.default.name,
    description: Keys.category.components.qrCode.examples.default.description,
    render: (): HTMLElement => new ComponentCameraQrCodeReader({prop_labelTitle: "Scan with camera"}).getElement() as HTMLElement,
};
