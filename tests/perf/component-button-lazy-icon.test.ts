import {describe, expect, it} from "vitest";
import "./setup";
import * as UiIcons from "@/ui_icons";
import * as ComponentButton from "../../src/framework/module_ui/module_components/lists/componentButton/runtime";

describe("ComponentButton lazy icon", () => {
    it("does not request icon code when no icon is configured", () => {
        const button = new ComponentButton.Component({
            prop_btnTitle: "Save",
        } as any);

        try {
            document.body.appendChild(button.getElement());
            expect((button as any)._BUTTON_ICON_RUNTIME_PROMISE).toBeNull();
            expect(button.getElement().querySelector("svg")).toBeNull();
        } finally {
            button.dispose();
        }
    });

    it("loads and renders the icon runtime when an icon is configured", async () => {
        const button = new ComponentButton.Component({
            prop_btnTitle: "Save",
            prop_btnIcon: UiIcons.Src.ArrowUp.Definition,
        } as any);

        try {
            document.body.appendChild(button.getElement());
            const runtimePromise = (button as any)._BUTTON_ICON_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;

            expect((button as any)._BUTTON_ICON_RUNTIME).not.toBeNull();
            expect(button.getElement().querySelector("svg")).not.toBeNull();
        } finally {
            button.dispose();
        }
    });
});
