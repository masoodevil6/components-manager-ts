// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import {ComponentFloatMenu} from "../../src/framework/module_ui/module_components/lists/componentFloatMenu/ComponentFloatMenu";

const mounted: ComponentFloatMenu[] = [];

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
});

describe("ComponentFloatMenu portal scroll positioning", () => {
    it("keeps internal popup scrolling from rerunning viewport placement", () => {
        const component = new ComponentFloatMenu({
            prop_selectorContent: "Open menu",
            prop_floatUsePortal: true,
        } as any);
        mounted.push(component);
        document.body.appendChild(component.getElement());

        const popup = document.createElement("div");
        const scrollableList = document.createElement("div");
        popup.appendChild(scrollableList);
        document.body.appendChild(popup);
        (component as any)._PORTALLED_POPUP = popup;

        const adjust = vi.spyOn(component as any, "schedulePopupAdjustment");
        scrollableList.dispatchEvent(new Event("scroll"));
        expect(adjust).not.toHaveBeenCalled();

        const pageScroller = document.createElement("div");
        document.body.appendChild(pageScroller);
        pageScroller.dispatchEvent(new Event("scroll"));
        expect(adjust).toHaveBeenCalledOnce();
    });
});
