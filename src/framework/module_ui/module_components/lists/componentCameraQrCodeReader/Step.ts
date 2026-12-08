import {DefineWorkflow} from "@/core_components";
import * as CoreEvent from "@/core_event";

export function createCameraQrCodeReaderStep() {
    return DefineWorkflow({children: {
        scanSuccess: DefineWorkflow({request: CoreEvent.Request(), response: CoreEvent.Response({value: ""})}),
        scanError: DefineWorkflow({request: CoreEvent.Request(), response: CoreEvent.Response({value: ""})}),
    }});
}
