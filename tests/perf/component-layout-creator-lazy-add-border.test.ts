import {describe, expect, it} from "vitest";
import "./setup";
import * as ComponentLayoutCreator from "../../src/framework/module_ui/module_components/lists/componentLayoutCreator/runtime";
import * as ComponentLayout from "../../src/framework/module_ui/module_components/lists/componentLayout/runtime";

describe("ComponentLayoutCreator lazy add-column controls", () => {
    it("loads the add-column border and icon only in edit mode", async () => {
        const creator = new ComponentLayoutCreator.Component({
            prop_mode: ComponentLayoutCreator.LayoutCreatorMode.RENDER,
            prop_initialLayoutContent: [],
        } as any);

        try {
            document.body.appendChild(creator.getElement());

            expect((creator as any)._MAIN_RENDER_LAYOUT).not.toBeNull();
            expect((creator as any)._MAIN_ELEMENT_CREATOR).toBeNull();
            expect((creator as any)._ELEMENT_CREATOR_RUNTIME_PROMISE).toBeNull();
            expect(creator.getElement().querySelector(".row")).not.toBeNull();
            expect((creator as any)._ADD_COLUMN_BORDER).toBeNull();
            expect((creator as any)._ADD_COLUMN_ICON).toBeNull();
            expect((creator as any)._ADD_COLUMN_BORDER_LOAD).toBeNull();

            creator.set("prop_mode", ComponentLayoutCreator.LayoutCreatorMode.EDIT);
            const elementCreatorLoad = (creator as any)._ELEMENT_CREATOR_RUNTIME_PROMISE as Promise<unknown>;
            expect(elementCreatorLoad).toBeInstanceOf(Promise);
            await elementCreatorLoad;

            const load = (creator as any)._ADD_COLUMN_BORDER_LOAD as Promise<void>;
            if (load) await load;

            expect((creator as any)._MAIN_ELEMENT_CREATOR).not.toBeNull();
            expect((creator as any)._ADD_COLUMN_BORDER).not.toBeNull();
            expect((creator as any)._ADD_COLUMN_ICON).not.toBeNull();
            const layoutContent = (creator as any)._LAYOUT_CONTENT.get() as Array<{content: unknown}>;
            expect(layoutContent.some((item) => item.content === (creator as any)._ADD_COLUMN_BORDER)).toBe(true);
            expect((creator as any)._RENDER_LAYOUT_CONTENT.get()).toEqual([]);
        } finally {
            creator.dispose();
        }
    });

    it("moves configured workflow content out of the render layout before creating edit controls", async () => {
        const child = new ComponentLayout.Component({prop_layoutContent: []} as any);
        const creator = new ComponentLayoutCreator.Component({
            prop_mode: ComponentLayoutCreator.LayoutCreatorMode.RENDER,
            prop_initialLayoutContent: [{content: child}],
        } as any);

        try {
            document.body.appendChild(creator.getElement());
            expect(creator.getElement().querySelector("component-layout component-layout")).not.toBeNull();

            creator.set("prop_mode", ComponentLayoutCreator.LayoutCreatorMode.EDIT);
            expect((creator as any)._RENDER_LAYOUT_CONTENT.get()).toHaveLength(1);
            const elementCreatorLoad = (creator as any)._ELEMENT_CREATOR_RUNTIME_PROMISE as Promise<unknown>;
            expect(elementCreatorLoad).toBeInstanceOf(Promise);
            await elementCreatorLoad;

            expect((creator as any)._MAIN_ELEMENT_CREATOR).not.toBeNull();
            expect((creator as any)._RENDER_LAYOUT_CONTENT.get()).toEqual([]);
            expect((creator as any)._LAYOUT_CONTENT.get().length).toBeGreaterThan(0);
        } finally {
            creator.dispose();
            child.dispose();
        }
    });
});
