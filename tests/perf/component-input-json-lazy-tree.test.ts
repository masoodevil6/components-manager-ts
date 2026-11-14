import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputJson from "@/ui_components/lists/componentInputJson/runtime";

describe("ComponentInputJson lazy preview", () => {
    it("loads the JSON tree preview after the initial editor render", async () => {
        const component = new ComponentInputJson.Component({
            prop_value: '{"ready":true}',
        } as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._JSON_TREE_RUNTIME).toBeNull();

            await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
            const runtimePromise = (component as any)._JSON_TREE_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._JSON_TREE_RUNTIME).not.toBeNull();
            expect((component as any)._JSON_TREE).not.toBeNull();
        } finally {
            component.dispose();
        }
    });
});
