import type {ComponentExample} from "@/core_components";
import {Keys} from "../../../../module_categories/languages/keys/components/qrCode";
import {ComponentUploadQrCodeReader} from "../ComponentUploadQrCodeReader";

export const DefaultExample: ComponentExample = {
    id: "upload_qr_code_reader_default",
    name: Keys.category.components.qrCode.examples.default.name,
    description: Keys.category.components.qrCode.examples.default.description,
    render: (): HTMLElement => new ComponentUploadQrCodeReader({prop_labelTitle: "Scan an image"}).getElement() as HTMLElement,
};
