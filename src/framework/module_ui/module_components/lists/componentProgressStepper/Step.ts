import * as CoreComponents from "@/core_components";
import * as CoreEvent from "@/core_event";

export function createProgressStepperStep() {
    return CoreComponents.DefineWorkflow({
        children: {
            start: CoreComponents.DefineWorkflow({
                request: CoreEvent.Request(),
                response: CoreEvent.Response({count: 0}),
            }),
            stepStart: CoreComponents.DefineWorkflow({
                request: CoreEvent.Request(),
                response: CoreEvent.Response({name: "", attempt: 0}),
            }),
            stepSuccess: CoreComponents.DefineWorkflow({
                request: CoreEvent.Request(),
                response: CoreEvent.Response({name: "", index: 0}),
            }),
            stepFailure: CoreComponents.DefineWorkflow({
                request: CoreEvent.Request(),
                response: CoreEvent.Response({name: "", index: 0}),
            }),
            complete: CoreComponents.DefineWorkflow({
                request: CoreEvent.Request(),
                response: CoreEvent.Response({status: false, failedSteps: [] as string[]}),
            }),
        },
    });
}
