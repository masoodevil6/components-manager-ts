import type {ComponentExample} from "@/core_components";
import {Keys} from "../../../../module_categories/languages/keys/components/qrCode";
import {ComponentQrCode} from "../ComponentQrCode";

export const DefaultExample: ComponentExample = {
    id: "qr_code_default",
    name: Keys.category.components.qrCode.examples.default.name,
    description: Keys.category.components.qrCode.examples.default.description,
    render: (): HTMLElement => new ComponentQrCode({prop_labelTitle: "QR code", prop_value: "https://example.com"}).getElement() as HTMLElement,
};
