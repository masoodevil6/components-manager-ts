// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import {ComponentInputListSelector} from "../../src/framework/module_ui/module_components/lists/componentInputListSelector/ComponentInputListSelector";
import {ComponentPositionMenu} from "../../src/framework/module_ui/module_components/lists/componentPositionMenu/ComponentPositionMenu";
import {ComponentFloatMenu} from "../../src/framework/module_ui/module_components/lists/componentFloatMenu/ComponentFloatMenu";
import {ComponentButton} from "../../src/framework/module_ui/module_components/lists/componentButton/ComponentButton";
import {ComponentBorder} from "../../src/framework/module_ui/module_components/lists/componentBorder/ComponentBorder";
import {ComponentListSelectedScroller} from "../../src/framework/module_ui/module_components/lists/componentListSelectedScroller/ComponentListSelectedScroller";
import {ComponentTable} from "../../src/framework/module_ui/module_components/lists/componentTable/ComponentTable";
import * as CoreConfig from "@/core_configs";
import * as UiIcons from "@/ui_icons";
import * as UtilStyle from "@/util_styles";
import * as UtilConst from "@/util_consts";

const categories = vi.hoisted(() => ({
    InputListSelector: null as any,
    PositionMenu: null as any,
    FloatMenu: null as any,
    Button: null as any,
    Border: null as any,
}));

vi.mock("@/ui_categories", () => {
    const asFactory = (key: keyof typeof categories) => (config: any, methods?: any) => new categories[key](config, methods);
    return {
        UI: {
            Inputs: {InputListSelector: asFactory("InputListSelector")},
            Positions: {
                PositionMenu: asFactory("PositionMenu"),
                FloatMenu: asFactory("FloatMenu"),
            },
            Simples: {Button: asFactory("Button")},
            Contents: {Border: asFactory("Border")},
        },
    };
});

Object.assign(categories, {
    InputListSelector: ComponentInputListSelector,
    PositionMenu: ComponentPositionMenu,
    FloatMenu: ComponentFloatMenu,
    Button: ComponentButton,
    Border: ComponentBorder,
});

const mounted: ComponentTable[] = [];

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
    vi.restoreAllMocks();
});

describe("ComponentTable column selector workflow", () => {
    it("renders header and row-option icons directly and updates direction-aware arrows", () => {
        const initialDirection = CoreConfig.Settings.DirectionRtl.get();
        const table = new ComponentTable({
            prop_hasColNumber: false,
            prop_hasColSelector: false,
            prop_header: [{id: "email", content: "Email", icon: UiIcons.Src.UserEmail1.Definition}],
            prop_order: ["email"],
            prop_data: [{email: "ava@example.com"}],
            prop_rowOptions: [{
                id: "send-email",
                title: "Send email",
                action: "send-email",
                valueKey: "email",
                icon: UiIcons.Src.FilesEdit.Definition,
            }],
            prop_headerIconSize: 20,
        } as any);
        mounted.push(table);

        try {
            document.body.appendChild(table.getElement());
            const root = table.getElement();
            const headerSvg = root.querySelector("thead svg");
            expect(headerSvg).not.toBeNull();
            expect(root.querySelector("tbody [title='Send email'] svg")).not.toBeNull();
            expect(root.querySelectorAll("tbody svg").length).toBeGreaterThanOrEqual(2);
            expect(root.querySelector("component-icon")).toBeNull();

            const initialHeaderWidth = headerSvg?.getAttribute("width");
            table.set("prop_headerIconSize", 32);
            expect(root.querySelector("thead svg")?.getAttribute("width")).not.toBe(initialHeaderWidth);

            const initialArrow = root.querySelector("tbody svg")?.outerHTML;
            CoreConfig.Settings.DirectionRtl.set(!initialDirection);
            expect(root.querySelector("tbody svg")?.outerHTML).not.toBe(initialArrow);
        } finally {
            CoreConfig.Settings.DirectionRtl.set(initialDirection);
        }
    });

    it("keeps the optional label runtime unloaded until a tooltip is configured", async () => {
        const withoutLabel = new ComponentInputListSelector({prop_columns: [{id: "name", title: "Name", selected: true}]} as any);
        expect((withoutLabel as any)._LABEL_RUNTIME).toBeNull();
        withoutLabel.dispose();

        const withLabel = new ComponentInputListSelector({
            prop_columns: [{id: "name", title: "Name", selected: true}],
            prop_labelTitle: "Columns",
            prop_labelTooltipDescription: "Choose visible columns",
        } as any);
        try {
            document.body.appendChild(withLabel.getElement());
            await waitUntil(() => (withLabel as any)._LABEL_RUNTIME !== null);
            expect(withLabel.getElement().querySelector("component-label")).not.toBeNull();
        } finally {
            withLabel.dispose();
        }
    });

    it("loads the selected-list scroller only when that section is shown", async () => {
        const hidden = new ComponentInputListSelector({
            prop_showListSelected: false,
            prop_columns: [{id: "name", title: "Name", selected: true}],
        } as any);
        try {
            hidden.getElement();
            expect((hidden as any)._LIST_SELECTED_SCROLLER_RUNTIME).toBeNull();
        } finally {
            hidden.dispose();
        }

        const visible = new ComponentInputListSelector({
            prop_showListSelected: true,
            prop_columns: [{id: "name", title: "Name", selected: true}],
        } as any);
        try {
            document.body.appendChild(visible.getElement());
            expect((visible as any)._LIST_SELECTED_SCROLLER_RUNTIME).toBeNull();
            await waitUntil(() => (visible as any)._LIST_SELECTED_SCROLLER_RUNTIME !== null);
            const scroller = [...(visible as any)._workflowChildComponents.values()]
                .map((entry: any) => entry.component)
                .find((component: unknown) => component instanceof ComponentListSelectedScroller);
            expect(scroller).toBeDefined();
            expect(visible.getElement().contains(scroller.getElement())).toBe(true);
        } finally {
            visible.dispose();
        }
    });

    it("does not load column selector support when the feature is disabled", () => {
        const table = new ComponentTable({
            prop_header: [{id: "name", content: "Name"}],
            prop_order: ["name"],
            prop_data: [{name: "Ava"}],
            prop_hasColSelector: false,
        } as any);
        mounted.push(table);

        expect((table as any)._INPUT_LIST_SELECTOR_RUNTIME).toBeNull();
        expect(table.getElement().querySelector("component-input-list-selector")).toBeNull();
    });

    it("keeps the portalled column menu open and its child workflow stable across clicks", async () => {
        const openSelector = vi.spyOn(ComponentInputListSelector.prototype as any, "fn_onClickIcon");
        const table = new ComponentTable({
            prop_header: [{id: "name", content: "Name"}, {id: "email", content: "Email"}],
            prop_order: ["name", "email"],
            prop_data: [{name: "Ava", email: "ava@example.com"}],
            prop_hasColSelector: true,
        } as any);
        mounted.push(table);

        const root = table.getElement() as HTMLElement;
        document.body.appendChild(root);
        await waitUntil(() => (table as any)._INPUT_LIST_SELECTOR_RUNTIME !== null);
        const selector = [...(table as any)._workflowChildComponents.values()]
            .map((entry: any) => entry.component)
            .find((component: unknown) => component instanceof ComponentInputListSelector);
        let selectorIcon = root.querySelector<HTMLElement>('[data-part-name="part-main-form-float-menu"] i');

        expect((selector as any)._POSITION_MENU_RUNTIME).toBeNull();
        expect((selector as any)._POSITION_MENU_INSTANCE).toBeNull();
        expect((selector as any)._LIST_SELECTED_SCROLLER_RUNTIME).toBeNull();
        expect(selectorIcon).not.toBeNull();
        const iconSlot = root.querySelector<HTMLElement>('[data-part-name="part-main-form-float-menu"]');
        expect(iconSlot?.style.flexShrink).toBe("0");
        selectorIcon!.click();

        await waitUntil(() => (selector as any)._POSITION_MENU_INSTANCE !== null);
        const positionMenu = (selector as any)._POSITION_MENU_INSTANCE as ComponentPositionMenu;
        const workflowPositionMenu = [...(selector as any)._workflowChildComponents.values()]
            .map((entry: any) => entry.component)
            .find((component: unknown) => component instanceof ComponentPositionMenu);
        expect(workflowPositionMenu).toBe(positionMenu);
        expect(root.querySelector('[data-part-name="part-main-form-float-menu"]')).toBe(iconSlot);
        expect(iconSlot?.querySelector("i")).not.toBeNull();
        const menuElement = positionMenu.getElement() as HTMLElement;
        const iconSize = UtilStyle.Css_IconSize(CoreConfig.Settings.SizeName.observable().get());
        expect(menuElement.style.width).toBe(iconSize);
        expect(menuElement.style.height).toBe(iconSize);

        for (let attempt = 0; attempt < 100 && !((positionMenu as any)._FLOAT_MENU_INSTANCE?._IS_SHOW); attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 0));
        }
        selectorIcon = positionMenu.getElement().querySelector<HTMLElement>('[data-part-name="part-formFloatMenu-selector"] i');
        expect(selectorIcon).not.toBeNull();
        expect((positionMenu as any).get("prop_menuIsOpen")).toBe(true);
        for (let attempt = 0; attempt < 100 && !(selector as any)._checkBoxInstance; attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 0));
        }
        expect((selector as any)._checkBoxInstance).toBeDefined();

        const floatMenu = (positionMenu as any)._FLOAT_MENU_INSTANCE as ComponentFloatMenu;
        expect(floatMenu.get("prop_floatUsePortal")).toBe(true);
        await new Promise((resolve) => setTimeout(resolve, 50));
        const popup = (floatMenu as any)._PORTALLED_POPUP as HTMLElement | null;
        for (let attempt = 0; attempt < 100 && !popup?.querySelector("[data-float-menu-scroll-region]"); attempt++) {
            await new Promise((resolve) => setTimeout(resolve, 0));
        }
        expect((floatMenu as any)._IS_SHOW).toBe(true);
        expect((floatMenu as any)._BORDER_INSTANCE).not.toBeNull();
        expect(popup?.querySelector("[data-float-menu-scroll-region]")).not.toBeNull();
        // jsdom does not consistently flush nested animation frames; invoke the
        // same positioning pass directly after the click has opened the menu.
        (floatMenu as any).adjustPopupToViewport();
        expect(popup).not.toBeNull();
        expect(popup!.parentElement).toBe(document.body);
        expect(popup!.style.overflowY).toBe("visible");
        expect(popup!.querySelector("[data-float-menu-scroll-content]")).not.toBeNull();
        const scrollRegion = popup!.querySelector<HTMLElement>("[data-float-menu-scroll-region]")!;
        const menuBody = popup!.querySelector<HTMLElement>('[data-part-name="part-formFloatMenu-body"]')!;
        const menuBodyContent = popup!.querySelector<HTMLElement>('[data-part-name="part-formFloatMenu-body-content"]')!;
        const buttons = popup!.querySelector<HTMLElement>('[data-part-name="part-formFloatMenu-body-buttons"]')!;
        expect(scrollRegion.style.overflowY).toBe("auto");
        expect(scrollRegion.contains(buttons)).toBe(false);
        expect(menuBody.style.isolation).toBe("isolate");
        expect(menuBodyContent.style.zIndex).toBe("0");
        expect(buttons.style.position).toBe("relative");
        expect(Number(buttons.style.zIndex)).toBeGreaterThan(Number(menuBodyContent.style.zIndex));
        expect(Number(buttons.style.zIndex)).toBe(UtilStyle.Css_ZIndex(UtilConst.ZIndex.page_setting) + 1);
        vi.spyOn(popup!, "getBoundingClientRect").mockReturnValue({height: 400} as DOMRect);
        vi.spyOn(scrollRegion, "getBoundingClientRect").mockReturnValue({height: 300} as DOMRect);
        (floatMenu as any).constrainPortalContentHeight(popup, 250);
        expect(scrollRegion.style.maxHeight).toBe("150px");
        expect(popup!.querySelector<HTMLElement>("[data-float-menu-scroll-content]")!.style.overflowY).toBe("visible");

        popup!.dispatchEvent(new MouseEvent("click", {bubbles: true}));
        expect((positionMenu as any).get("prop_menuIsOpen")).toBe(true);
        selectorIcon!.click();
        expect((positionMenu as any).get("prop_menuIsOpen")).toBe(false);
        selectorIcon!.click();
        expect((positionMenu as any).get("prop_menuIsOpen")).toBe(true);
        expect(openSelector).toHaveBeenCalled();

        const cancel = popup!.querySelector<HTMLButtonElement>('button[type="button"]');
        const confirm = popup!.querySelector<HTMLButtonElement>('button[type="submit"]');
        expect(cancel).not.toBeNull();
        expect(confirm).not.toBeNull();
        cancel!.click();
        expect((positionMenu as any).get("prop_menuIsOpen")).toBe(false);
        expect(floatMenu.get("prop_floatIsShow")).toBe(false);

        selectorIcon!.click();
        expect((positionMenu as any).get("prop_menuIsOpen")).toBe(true);
        confirm!.click();
        expect((positionMenu as any).get("prop_menuIsOpen")).toBe(false);
        expect(floatMenu.get("prop_floatIsShow")).toBe(false);
    });
});
