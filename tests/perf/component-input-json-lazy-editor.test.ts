import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputJson from "@/ui_components/lists/componentInputJson/runtime";

describe("ComponentInputJson lazy editor", () => {
    it("keeps the native editor until focus, then upgrades to CodeMirror", async () => {
        const component = new ComponentInputJson.Component({
            prop_value: '{"ready":true}',
        } as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._EDITOR).toBeNull();
            expect(component.getElement().querySelector("textarea")?.value).toBe('{"ready":true}');

            await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
            expect((component as any)._EDITOR_RUNTIME_PROMISE).toBeNull();
            expect(component.getElement().querySelector("textarea")).not.toBeNull();

            component.getElement().querySelector("textarea")?.focus();
            const runtimePromise = (component as any)._EDITOR_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._EDITOR).not.toBeNull();
            expect((component as any).createFoldMarkerDOM(true).querySelector("path")?.getAttribute("d")).toBe("M6 9l6 6 6-6");
            expect((component as any).createFoldMarkerDOM(false).querySelector("path")?.getAttribute("d")).toBe("M9 6l6 6-6 6");
            expect(component.getElement().querySelector("textarea")).toBeNull();
            expect(component.getElement().querySelector(".cm-editor")).not.toBeNull();
        } finally {
            component.dispose();
        }
    });
});
