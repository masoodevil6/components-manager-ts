import {describe, expect, it} from "vitest";
import "./setup";
import {MtCreateIcon} from "../../src/framework/module_ui/module_icons/basic/methods/MtCreateIcon";
import {Framework} from "../../src/generated/lazy-icons/framework";

describe("lazy icon accessibility fallback", () => {
    it("uses the generated stable label when its translation key is not registered", async () => {
        const loaded = await Framework.Icons.Src.FileApplication.load();
        const icon = MtCreateIcon({...loaded, title: Symbol("unregistered-language-key") as any});

        try {
            document.body.appendChild(icon.getElement());
            expect(icon.getElement().getAttribute("aria-label")).toBe("File Application");
        } finally {
            icon.dispose?.();
        }
    });
});
