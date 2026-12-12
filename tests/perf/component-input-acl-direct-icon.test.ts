import {afterEach, describe, expect, it, vi} from "vitest";
import "./setup";
import * as CoreConfig from "@/core_configs";
import * as UiIcons from "@/ui_icons";
import * as UtilConst from "@/util_consts";
import * as ComponentInputAcl from "@/ui_components/lists/componentInputAcl";

let originalSize: any;

afterEach(() => {
    if (originalSize !== undefined) {
        CoreConfig.Settings.SizeName.set(originalSize);
        originalSize = undefined;
    }
    document.body.replaceChildren();
});

describe("ComponentInputAcl control icon", () => {
    it("loads the icon independently and opens the lazy selector when clicked", async () => {
        const component = new ComponentInputAcl.Component({prop_value: []} as any);

        try {
            document.body.appendChild(component.getElement());

            await vi.waitFor(() => expect(component.getElement().querySelector("component-icon svg")).not.toBeNull());
            const glyph = component.getElement().querySelector("component-icon > component-structure > i[data-part-name='part-icon']") as HTMLElement | null;
            expect(glyph).not.toBeNull();
            expect(glyph?.querySelector("svg")).not.toBeNull();
            expect((component as any)._MENU_RUNTIME).toBeNull();

            const event = new MouseEvent("click", {bubbles: true, cancelable: true});
            glyph!.dispatchEvent(event);
            const runtimePromise = (component as any)._MENU_RUNTIME_PROMISE as Promise<unknown>;
            expect(runtimePromise).toBeInstanceOf(Promise);
            await runtimePromise;
            await vi.waitFor(() => expect(component.getElement().querySelector("component-position-menu")).not.toBeNull());

            expect((component as any)._MENU_RUNTIME).not.toBeNull();
            await vi.waitFor(() => expect(component.getElement().querySelector("component-icon svg")).not.toBeNull());
        } finally {
            component.dispose();
        }
    });

    it("keeps icon props and global size reactive after loading", async () => {
        originalSize = CoreConfig.Settings.SizeName.get();
        const component = new ComponentInputAcl.Component({prop_value: []} as any);

        try {
            document.body.appendChild(component.getElement());
            await vi.waitFor(() => expect(component.getElement().querySelector("component-icon svg")).not.toBeNull());
            let svg = component.getElement().querySelector("component-icon svg") as SVGSVGElement | null;
            expect(svg).not.toBeNull();
            expect(svg?.getAttribute("viewBox")).toBe("0 0 24 24");

            const initialWidth = svg?.getAttribute("width");
            CoreConfig.Settings.SizeName.set(UtilConst.Sizes.L);
            svg = component.getElement().querySelector("component-icon svg");
            expect(svg?.getAttribute("width")).not.toBe(initialWidth);

            component.set("prop_icon", UiIcons.Src.UserAccount.Definition);
            svg = component.getElement().querySelector("component-icon svg");
            expect(svg?.getAttribute("viewBox")).not.toBe("0 0 24 24");
        } finally {
            component.dispose();
        }
    });
});
