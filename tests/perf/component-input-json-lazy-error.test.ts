import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputJson from "@/ui_components/lists/componentInputJson/runtime";

describe("ComponentInputJson lazy parse-error display", () => {
    it("loads error UI only after the JSON becomes invalid", async () => {
        const component = new ComponentInputJson.Component({
            prop_value: '{"ready":true}',
        } as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._JSON_ERROR_RUNTIME).toBeNull();
            expect((component as any)._JSON_ERROR_RUNTIME_PROMISE).toBeNull();

            component.set("prop_value", "{");
            await new Promise<void>((resolve) => setTimeout(resolve, 0));
            const runtimePromise = (component as any)._JSON_ERROR_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._JSON_ERROR_RUNTIME).not.toBeNull();
            expect((component as any)._JSON_ERROR).not.toBeNull();
        } finally {
            component.dispose();
        }
    });
});
