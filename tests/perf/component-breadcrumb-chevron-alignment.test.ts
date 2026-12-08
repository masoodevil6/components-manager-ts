// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as CoreConfig from "@/core_configs";
import * as UtilConst from "@/util_consts";
import {ComponentBreadcrumb} from "../../src/framework/module_ui/module_components/lists/componentBreadcrumb/ComponentBreadcrumb";
import {ComponentBreadcrumbShadow} from "../../src/framework/module_ui/module_components/lists/componentBreadcrumbShadow/ComponentBreadcrumbShadow";

const mounted: Array<{dispose(): void}> = [];
const originalDirection = CoreConfig.Settings.DirectionRtl.get();
const originalSize = CoreConfig.Settings.SizeName.get();

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
    CoreConfig.Settings.DirectionRtl.set(originalDirection);
    CoreConfig.Settings.SizeName.set(originalSize);
});

function chevronRules(root: HTMLElement) {
    const rules = Array.from(root.querySelectorAll("style")).flatMap((node) => Array.from(node.sheet?.cssRules ?? []));
    const before = rules.find((rule) => (rule as CSSStyleRule).selectorText?.endsWith("::before")) as CSSStyleRule;
    const after = rules.find((rule) => (rule as CSSStyleRule).selectorText?.endsWith("::after")) as CSSStyleRule;
    expect(before).toBeDefined();
    expect(after).toBeDefined();
    return {before: before.style, after: after.style};
}

function expectAligned(root: HTMLElement, rtl: boolean, topAnchored = false) {
    const {before, after} = chevronRules(root);
    expect(before.getPropertyValue("border-width")).not.toBe("");
    if (topAnchored) {
        expect(before.getPropertyValue("border-width")).not.toBe(after.getPropertyValue("border-width"));
    } else {
        expect(before.getPropertyValue("border-width")).toBe(after.getPropertyValue("border-width"));
    }
    expect(before.top).toBe(topAnchored ? "0" : "50%");
    expect(after.top).toBe(before.top);
    expect(before.transform).toBe(topAnchored ? "none" : "translateY(-50%)");
    expect(after.transform).toBe(before.transform);
    const side = rtl ? "left" : "right";
    const opposite = rtl ? "right" : "left";
    expect(before.getPropertyValue(side)).not.toBe(after.getPropertyValue(side));
    expect(after.getPropertyValue(side)).not.toBe("");
    if (topAnchored) {
        expect(before.getPropertyValue(side)).toMatch(/^calc\(1px - /);
        expect(after.getPropertyValue(side)).toMatch(/^calc\(1px - /);
    }
    expect(before.getPropertyValue(opposite)).toBe("");
    expect(after.getPropertyValue(opposite)).toBe("");
}

describe.each([false, true])("breadcrumb chevron alignment (RTL: %s)", (rtl) => {
    it("keeps Breadcrumb layers centered at every size and updates the selected fill", () => {
        CoreConfig.Settings.DirectionRtl.set(rtl);
        const component = new ComponentBreadcrumb({
            prop_showBtn: false,
            prop_breadcrumbs: [{id: "home", title: "Home"}, {id: "details", title: "Details"}],
            prop_stepSelected: "details",
            prop_activeBreadcrumb: "#123456",
            prop_unactiveBreadcrumb: "#abcdef",
        });
        mounted.push(component);
        const root = component.getElement();
        document.body.append(root);

        for (const size of [UtilConst.Sizes.XS, UtilConst.Sizes.S, UtilConst.Sizes.M, UtilConst.Sizes.L, UtilConst.Sizes.XL, UtilConst.Sizes.XXL]) {
            CoreConfig.Settings.SizeName.set(size);
            expectAligned(root, rtl, true);
            const item = root.querySelector<HTMLElement>('[role="listitem"]')!;
            expect(item.style.lineHeight).toBe(item.style.height);
            expect(item.style.paddingTop).toBe("0px");
            expect(item.style.paddingBottom).toBe("0px");
        }
        expect(chevronRules(root).after.getPropertyValue("border-color")).toContain("#abcdef");
        component.set("prop_stepSelected", "home");
        expect(chevronRules(root).after.getPropertyValue("border-color")).toContain("#123456");
    });

    it("keeps Shadow edges parallel and follows custom navigation and root colors", () => {
        CoreConfig.Settings.DirectionRtl.set(rtl);
        const component = new ComponentBreadcrumbShadow({
            prop_hasBtnBack: false,
            prop_hideNavigationBelow: 0,
            prop_pageNav: [{name: "home", title: "Home"}, {name: "details", title: "Details"}],
            prop_backgroundColorNav: "#abcdef",
            prop_backgroundColorRoot: "#123456",
        });
        mounted.push(component);
        const root = component.getElement();
        document.body.append(root);

        for (const size of [UtilConst.Sizes.XS, UtilConst.Sizes.S, UtilConst.Sizes.M, UtilConst.Sizes.L, UtilConst.Sizes.XL, UtilConst.Sizes.XXL]) {
            component.set("prop_size", size);
            expectAligned(root, rtl);
        }
        expect(chevronRules(root).before.getPropertyValue("border-color")).toContain("#123456");
        expect(chevronRules(root).after.getPropertyValue("border-color")).toContain("#abcdef");
        component.set("prop_backgroundColorNav", "#fedcba");
        component.set("prop_backgroundColorRoot", "#654321");
        expect(chevronRules(root).before.getPropertyValue("border-color")).toContain("#654321");
        expect(chevronRules(root).after.getPropertyValue("border-color")).toContain("#fedcba");
    });
});
