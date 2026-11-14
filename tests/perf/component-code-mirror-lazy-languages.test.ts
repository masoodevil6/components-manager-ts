// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as ComponentCodeMirror from "@/ui_components/lists/componentCodeMirror/runtime";

const mounted: ComponentCodeMirror.Component[] = [];

async function waitUntil(predicate: () => boolean): Promise<void> {
    for (let attempt = 0; attempt < 200; attempt++) {
        if (predicate()) return;
        await new Promise((resolve) => setTimeout(resolve, 5));
    }
    expect(predicate()).toBe(true);
}

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.innerHTML = "";
});

describe("ComponentCodeMirror language loading", () => {
    it("loads selected language support on demand and ignores stale language loads", async () => {
        const component = new ComponentCodeMirror.Component({
            prop_language: ComponentCodeMirror.CodeMirrorLanguage.HTML,
            prop_value: "",
        } as any) as any;
        mounted.push(component);
        document.body.appendChild(component.getElement());

        await waitUntil(() => component._EDITOR !== null);
        expect(
            component._LANGUAGE_EXTENSION_CACHE.has(ComponentCodeMirror.CodeMirrorLanguage.HTML) ||
            component._LANGUAGE_EXTENSION_PROMISES.has(ComponentCodeMirror.CodeMirrorLanguage.HTML),
        ).toBe(true);
        expect(component._LANGUAGE_EXTENSION_CACHE.has(ComponentCodeMirror.CodeMirrorLanguage.JAVASCRIPT)).toBe(false);
        expect(component._LANGUAGE_EXTENSION_CACHE.has(ComponentCodeMirror.CodeMirrorLanguage.JSON)).toBe(false);
        await waitUntil(() => component._LANGUAGE_EXTENSION_CACHE.has(ComponentCodeMirror.CodeMirrorLanguage.HTML));
        expect(component._LANGUAGE_COMPARTMENT.get(component._EDITOR.state)).toBe(
            component._LANGUAGE_EXTENSION_CACHE.get(ComponentCodeMirror.CodeMirrorLanguage.HTML),
        );

        component.set("prop_language", ComponentCodeMirror.CodeMirrorLanguage.JAVASCRIPT);
        const javascriptLoad = component._LANGUAGE_EXTENSION_PROMISES.get(ComponentCodeMirror.CodeMirrorLanguage.JAVASCRIPT);
        expect(javascriptLoad).toBeInstanceOf(Promise);
        await javascriptLoad;
        await waitUntil(() => component._LANGUAGE_EXTENSION_CACHE.has(ComponentCodeMirror.CodeMirrorLanguage.JAVASCRIPT));
        expect(component._LANGUAGE_COMPARTMENT.get(component._EDITOR.state)).toBe(
            component._LANGUAGE_EXTENSION_CACHE.get(ComponentCodeMirror.CodeMirrorLanguage.JAVASCRIPT),
        );

        component.set("prop_language", ComponentCodeMirror.CodeMirrorLanguage.JSON);
        const jsonLoad = component._LANGUAGE_EXTENSION_PROMISES.get(ComponentCodeMirror.CodeMirrorLanguage.JSON);
        expect(jsonLoad).toBeInstanceOf(Promise);
        component.set("prop_language", ComponentCodeMirror.CodeMirrorLanguage.HTML);
        await jsonLoad;
        await waitUntil(() => component._LANGUAGE_EXTENSION_CACHE.has(ComponentCodeMirror.CodeMirrorLanguage.JSON));
        await waitUntil(() => component._LANGUAGE_COMPARTMENT.get(component._EDITOR.state) === component._LANGUAGE_EXTENSION_CACHE.get(ComponentCodeMirror.CodeMirrorLanguage.HTML));
    });

    it("loads configured language support when the editor mounts", async () => {
        const component = new ComponentCodeMirror.Component({
            prop_language: ComponentCodeMirror.CodeMirrorLanguage.JSON,
            prop_value: "{}",
        } as any) as any;
        mounted.push(component);
        document.body.appendChild(component.getElement());

        await waitUntil(() => component._EDITOR !== null);
        await waitUntil(() => component._LANGUAGE_EXTENSION_CACHE.has(ComponentCodeMirror.CodeMirrorLanguage.JSON));
        expect(component._LANGUAGE_COMPARTMENT.get(component._EDITOR.state)).toBe(
            component._LANGUAGE_EXTENSION_CACHE.get(ComponentCodeMirror.CodeMirrorLanguage.JSON),
        );
    });
});
