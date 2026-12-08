import {DefineWorkflow} from "@/core_components";
import * as CoreEvent from "@/core_event";

export function createStepperStep() {
    return DefineWorkflow({
        children: {
            click: DefineWorkflow({
                request: CoreEvent.Request(),
                response: CoreEvent.Response({current: 1}),
            }),
            change: DefineWorkflow({
                request: CoreEvent.Request(),
                response: CoreEvent.Response({current: 1}),
            }),
        },
    });
}
