import type {ComponentExample} from "@/core_components";
import {Keys} from "../../../../module_categories/languages/keys/components/qrCode";
import {ComponentQrCodeReader} from "../ComponentQrCodeReader";

export const DefaultExample: ComponentExample = {
    id: "qr_code_reader_default",
    name: Keys.category.components.qrCode.examples.default.name,
    description: Keys.category.components.qrCode.examples.default.description,
    render: (): HTMLElement => new ComponentQrCodeReader({prop_labelTitle: "Read a QR code"}).getElement() as HTMLElement,
};
