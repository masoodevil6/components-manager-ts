import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputColor from "@/ui_components/lists/componentInputColor/runtime";
import {colorSelector} from "@/ui_components/lists/componentInputColor/Props";

describe("ComponentInputColor lazy runtime", () => {
    it("does not request picker controls until the color control is opened", async () => {
        const previousCancelAnimationFrame = (globalThis as any).cancelAnimationFrame;
        (globalThis as any).cancelAnimationFrame = (handle: number) => clearTimeout(handle as any);
        const component = new ComponentInputColor.Component({
            prop_colorSelector: colorSelector.COLOR,
            prop_value: "#336699",
        } as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._LABEL_RUNTIME).toBeNull();
            expect((component as any)._LABEL_RUNTIME_PROMISE).toBeNull();
            expect((component as any)._PICKER_RUNTIME).toBeNull();
            expect((component as any)._PICKER_RUNTIME_PROMISE).toBeNull();

            (component as any).ensurePickerRuntime();
            const runtimePromise = (component as any)._PICKER_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._PICKER_RUNTIME).not.toBeNull();
            expect((component as any)._PICKER_RUNTIME.FloatMenu.Component).toBeTypeOf("function");
            expect((component as any)._PICKER_RUNTIME.Button.Component).toBeTypeOf("function");
        } finally {
            try {
                component.dispose();
            } finally {
                if (previousCancelAnimationFrame === undefined) delete (globalThis as any).cancelAnimationFrame;
                else (globalThis as any).cancelAnimationFrame = previousCancelAnimationFrame;
            }
        }
    });

    it("loads the label runtime only when a label is configured", async () => {
        const component = new ComponentInputColor.Component({
            prop_colorSelector: colorSelector.COLOR,
            prop_labelTitle: "Accent color",
            prop_value: "#336699",
        } as any);

        try {
            document.body.appendChild(component.getElement());
            expect((component as any)._LABEL_RUNTIME).toBeNull();
            const runtimePromise = (component as any)._LABEL_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((component as any)._LABEL_RUNTIME).not.toBeNull();
            expect(component.getElement().querySelector("component-label")).not.toBeNull();
        } finally {
            component.dispose();
        }
    });
});
