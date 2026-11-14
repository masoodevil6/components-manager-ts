import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputFile from "@/ui_components/lists/componentInputFile";

describe("ComponentInputFile lazy delete runtime", () => {
    it("does not request the confirmation window until a delete is requested", async () => {
        const component = new ComponentInputFile.Component({prop_showListFiles: true} as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._DELETE_RUNTIME).toBeNull();
            expect((component as any)._DELETE_RUNTIME_PROMISE).toBeNull();
            expect((component as any)._WINDOW_CONFIRM).toBeNull();

            (component as any).ensureDeleteConfirmRuntime();
            const runtimePromise = (component as any)._DELETE_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._DELETE_RUNTIME).not.toBeNull();
            expect((component as any)._DELETE_RUNTIME.WindowConfirm.Component).toBeTypeOf("function");
            expect((component as any)._WINDOW_CONFIRM).not.toBeNull();
        } finally {
            component.dispose();
        }
    });
});
