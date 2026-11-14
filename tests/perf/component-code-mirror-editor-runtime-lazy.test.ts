// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as ComponentCodeMirror from "@/ui_components/lists/componentCodeMirror/runtime";

const mounted: ComponentCodeMirror.Component[] = [];

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
});

describe("ComponentCodeMirror editor runtime loading", () => {
    it("renders its language and fold glyphs as direct SVGs", async () => {
        const component = new ComponentCodeMirror.Component({prop_value: "function run() {\n  return true;\n}"} as any) as any;
        mounted.push(component);

        const iconHost = component.getElement().querySelector('[data-part-name="part-code-mirror-header-title-section"] span');
        expect(iconHost).not.toBeNull();
        expect(iconHost?.querySelector(":scope > svg")).not.toBeNull();
        expect(iconHost?.querySelector(":scope > svg text")?.textContent).toBe("</>");

        component.set("prop_language", ComponentCodeMirror.CodeMirrorLanguage.JAVASCRIPT);
        expect(iconHost?.querySelector(":scope > svg text")?.textContent).toBe("JS");

        document.body.appendChild(component.getElement());
        await component._EDITOR_RUNTIME_PROMISE;
        for (let attempt = 0; attempt < 200 && !component._EDITOR; attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 5));
        }

        const foldMarker = component.createFoldMarkerDOM(true) as HTMLElement;
        expect(foldMarker.classList.contains("component-code-mirror-fold-marker")).toBe(true);
        expect(foldMarker.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
        expect(foldMarker.querySelector("svg")?.style.width).toBe("14px");
    });

    it("defers the CodeMirror engine until the editor component is instantiated", async () => {
        const component = new ComponentCodeMirror.Component({prop_value: "initial"} as any) as any;
        mounted.push(component);

        expect(component._EDITOR_RUNTIME).toBeNull();
        expect(component._EDITOR_COPY_BUTTON_RUNTIME_PROMISE).toBeNull();
        expect(component._EDITOR).toBeNull();
        expect(component._EDITOR_RUNTIME_PROMISE).toBeInstanceOf(Promise);
        expect(component.getElement().querySelector(".component-code-mirror-editor")).not.toBeNull();

        component.set("prop_value", "latest before editor mount");
        document.body.appendChild(component.getElement());

        await component._EDITOR_RUNTIME_PROMISE;
        for (let attempt = 0; attempt < 200 && !component._EDITOR; attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 5));
        }

        expect(component._EDITOR).not.toBeNull();
        expect(component._EDITOR.state.doc.toString()).toBe("latest before editor mount");
    });

    it("loads and mounts the copy button after the editor runtime is ready", async () => {
        const component = new ComponentCodeMirror.Component({prop_value: "copy me"} as any) as any;
        mounted.push(component);
        document.body.appendChild(component.getElement());

        for (let attempt = 0; attempt < 200 && !component._EDITOR_COPY_BUTTON; attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 5));
        }

        expect(component._EDITOR_COPY_BUTTON).not.toBeNull();
        expect(component._EDITOR_COPY_BUTTON.getElement().querySelector("button")).not.toBeNull();
        expect(component._EDITOR_COPY_BUTTON_HOST.contains(component._EDITOR_COPY_BUTTON.getElement())).toBe(true);
    });

    it("does not mount an editor if disposed while its runtime is loading", async () => {
        const component = new ComponentCodeMirror.Component({prop_value: ""} as any) as any;
        const runtimePromise = component._EDITOR_RUNTIME_PROMISE as Promise<unknown>;
        component.dispose();

        await runtimePromise;
        await Promise.resolve();

        expect(component._EDITOR).toBeNull();
        expect(component._EDITOR_RUNTIME).not.toBeNull();
    });
});
