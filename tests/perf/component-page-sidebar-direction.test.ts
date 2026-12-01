import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as CoreConfig from "../../src/framework/module_core/module_configs";
import {ComponentPage} from "../../src/framework/module_ui/module_components/lists/componentPage/ComponentPage";

const mounted: ComponentPage[] = [];
let originalDirection = false;

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
    CoreConfig.Settings.DirectionRtl.set(originalDirection);
});

describe("ComponentPage sidebar direction", () => {
    it("keeps the sidebar on the right in RTL and on the left in LTR", async () => {
        originalDirection = CoreConfig.Settings.DirectionRtl.get();
        CoreConfig.Settings.DirectionRtl.set(false);

        const component = new ComponentPage({
            prop_content: "Page content",
            prop_aside: "Sidebar content",
        } as any);
        mounted.push(component);
        const root = component.getElement();
        document.body.append(root);

        const body = root.querySelector<HTMLElement>('[data-part-name="part-page-body"]');
        const content = root.querySelector<HTMLElement>('[data-part-name="part-page-content"]');
        const aside = root.querySelector<HTMLElement>('[data-part-name="part-page-aside"]');
        const sidebar = root.querySelector<HTMLElement>('[data-part-name="part-content-sidebar"]');

        await vi.waitFor(() => expect(sidebar?.style.left).toBe("0px"));
        expect(body?.style.direction).toBe("rtl");
        expect(content?.style.direction).toBe("ltr");
        expect(aside?.style.direction).toBe("ltr");
        expect(sidebar?.style.left).toBe("0px");

        CoreConfig.Settings.DirectionRtl.set(true);
        await vi.waitFor(() => {
            expect(body?.style.direction).toBe("ltr");
            expect(sidebar?.style.right).toBe("0px");
        });
        expect(content?.style.direction).toBe("rtl");
        expect(aside?.style.direction).toBe("rtl");
    });
});
