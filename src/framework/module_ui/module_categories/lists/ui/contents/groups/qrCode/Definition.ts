import * as UICategories from "@/ui_categories";
import {Keys} from "../../../../../languages";
import {QrCode} from "../../qrCode";
import {CameraQrCodeReader} from "../../cameraQrCodeReader";
import {UploadQrCodeReader} from "../../uploadQrCodeReader";
import {QrCodeReader} from "../../qrCodeReader";

export const Definition: UICategories.TCategoryComponentDefinition = {
    id: "qrCode",
    name: Keys.category.components.contents.qrCode.name,
    description: Keys.category.components.contents.qrCode.description,
    components: [QrCode, CameraQrCodeReader, UploadQrCodeReader, QrCodeReader],
};
