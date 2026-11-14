// @vitest-environment jsdom
import {describe, expect, it} from "vitest";
import {ComponentJsonTree} from "../../src/framework/module_ui/module_components/lists/componentJsonTree/ComponentJsonTree";

describe("ComponentJsonTree lazy toolbar controls", () => {
    it("loads the search input without loading the optional menu", async () => {
        const tree = new ComponentJsonTree({
            prop_showSearch: true,
            prop_showExpandControls: false,
            prop_showCopyButton: false,
        } as any);

        try {
            await (tree as any).waitForToolbarReady();
            const runtime = (tree as any)._TOOLBAR_RUNTIME;
            expect(runtime.ComponentInputSimple).toBeDefined();
            expect(runtime.ComponentMenuMore).toBeUndefined();
            expect(tree.getElement().querySelector('input[type="search"]')).not.toBeNull();
        } finally {
            tree.dispose();
        }
    });

    it("loads the menu without loading the optional search input", async () => {
        const tree = new ComponentJsonTree({
            prop_showSearch: false,
            prop_showExpandControls: true,
            prop_showCopyButton: false,
        } as any);

        try {
            await (tree as any).waitForToolbarReady();
            const runtime = (tree as any)._TOOLBAR_RUNTIME;
            expect(runtime.ComponentMenuMore).toBeDefined();
            expect(runtime.ComponentInputSimple).toBeUndefined();
            expect(tree.getElement().querySelector('input[type="search"]')).toBeNull();
        } finally {
            tree.dispose();
        }
    });
});
