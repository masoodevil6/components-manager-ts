// @vitest-environment jsdom
import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentCodeMirror from "@/ui_components/lists/componentCodeMirror/runtime";

describe("ComponentCodeMirror console loading", () => {
    it("keeps the optional console runtime unloaded until the console is shown", async () => {
        const component = new ComponentCodeMirror.Component({prop_canRun: true, prop_value: ""} as any);
        document.body.appendChild(component.getElement());

        try {
            expect((component as any)._CONSOLE_RUNTIME).toBeNull();
            expect((component as any)._CONSOLE_COMPONENT).toBeNull();

            (component as any)._SHOW_CONSOLE.set(true);
            const runtimePromise = (component as any)._CONSOLE_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;
            await Promise.resolve();

            expect((component as any)._CONSOLE_RUNTIME).not.toBeNull();
            expect((component as any)._CONSOLE_COMPONENT).not.toBeNull();
        } finally {
            component.dispose();
        }
    });
});
