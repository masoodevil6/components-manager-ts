// @vitest-environment jsdom
import {afterEach, expect, it} from "vitest";
import {ComponentTitleBar} from "../../src/framework/module_ui/module_components/lists/componentTitleBar/ComponentTitleBar";
import {Definition as HomeIcon} from "../../src/framework/module_ui/module_icons/src/panelHome/Definition";
import {loadDefinition} from "../../src/framework/module_ui/module_categories/lists/ui/contents/RegistryLoader";

const instances: ComponentTitleBar[] = [];
const create = (config: ConstructorParameters<typeof ComponentTitleBar>[0] = {}) => {
    const component = new ComponentTitleBar(config);
    instances.push(component);
    document.body.append(component.getElement());
    return {component, bar: component.getElement().querySelector<HTMLElement>("[data-title-bar]")!};
};
afterEach(() => {
    instances.splice(0).forEach(component => component.dispose());
    document.body.replaceChildren();
});

it("renders safe heading text and a decorative icon, updating content in place", () => {
    const {component, bar} = create({prop_title: "<em>عنوان</em>", prop_icon: HomeIcon, prop_dir: "rtl"});
    const heading = bar.querySelector("[data-title-bar-title]")!;
    expect(bar.querySelector("[data-title-bar-svg]")!.getAttribute("role")).toBe("heading");
    expect(heading.textContent).toBe("<em>عنوان</em>");
    expect(heading.querySelector("em")).toBeNull();
    const icon = bar.querySelector<HTMLElement>("[data-title-bar-icon]")!;
    expect(icon.getAttribute("aria-hidden")).toBe("true");
    expect(icon.querySelector("svg")).not.toBeNull();
    component.set("prop_title", "Updated title");
    expect(bar.querySelector("[data-title-bar-title]")).toBe(heading);
    expect(heading.textContent).toBe("Updated title");
    expect(bar.querySelector("[data-title-bar-svg]")!.getAttribute("aria-label")).toBe("Updated title");
    component.set("prop_icon", null);
    expect(icon.style.display).toBe("none");
    expect(icon.querySelectorAll("svg").length).toBe(1);
    component.set("prop_icon", HomeIcon);
    expect(icon.style.display).toBe("inline");
    expect(icon.querySelector("svg")).not.toBeNull();
});

it("supports local direction overrides and restores inheritance without reversing the DOM", () => {
    const {component, bar} = create({prop_title: "Title", prop_icon: HomeIcon});
    const root = component.getElement();
    const parent = document.createElement("section");
    parent.dir = "rtl";
    document.body.append(parent);
    parent.append(root);
    expect(root.style.direction).toBe("inherit");
    expect(bar.hasAttribute("dir")).toBe(false);
    const first = bar.firstElementChild;
    component.set("prop_dir", "ltr");
    expect(bar.dir).toBe("ltr");
    component.set("prop_dir", "rtl");
    expect(bar.dir).toBe("rtl");
    expect(bar.firstElementChild).toBe(first);
    component.set("prop_dir", null);
    expect(bar.hasAttribute("dir")).toBe(false);
});

it("reacts to visual configuration and removes the element on disposal", () => {
    const {component, bar} = create({prop_height: "64px", prop_iconSize: "40px", prop_gap: "16px", prop_paddingInline: "24px"});
    expect(bar.style.getPropertyValue("--title-bar-height")).toBe("64px");
    expect(bar.style.getPropertyValue("--title-bar-gap")).toBe("16px");
    expect(bar.style.getPropertyValue("--title-bar-padding")).toBe("24px");
    expect(bar.querySelector("[data-title-bar-icon] > svg")!.getAttribute("width")).toBe("40px");
    component.set("prop_color", "#ff0000");
    component.set("prop_backgroundColor", "#000000");
    component.set("prop_fontSize", "24px");
    expect(bar.style.color).toBe("rgb(255, 0, 0)");
    expect(bar.querySelector(".title-bar-background")!.getAttribute("fill")).toBe("#000000");
    expect(bar.querySelector<HTMLElement>("[data-title-bar-title]")!.style.fontSize).toBe("24px");
    component.dispose();
    expect(component.getElement().isConnected).toBe(false);
});

it("is discoverable in Content Components → Titles", async () => {
    const definition = await loadDefinition("contents/titles");
    const titles = definition.children!.find(child => child.id === "titles")!;
    expect(titles.components!.some(component => component.info.name === "componentTitleBar")).toBe(true);
});

it("keeps height-based panels and fading stripes independent of the container width", () => {
    const {bar} = create();
    const background = bar.querySelector("[data-title-bar-background]")!;
    expect(background.hasAttribute("viewBox")).toBe(false);
    const shapes = [...background.querySelectorAll("rect")];
    expect(shapes.map(shape => shape.getAttribute("data-title-bar-shape"))).toEqual([
        "icon-panel", "title-panel", "stripe-1", "stripe-2", "stripe-3", "stripe-4",
    ]);
    expect(shapes.map(shape => shape.getAttribute("opacity"))).toEqual(["1", "1", "1", "0.8", "0.6", "0.4"]);
    expect(shapes.every(shape => shape.namespaceURI === "http://www.w3.org/2000/svg")).toBe(true);
    expect(shapes[0].style.width).toBe("var(--title-bar-icon-panel)");
    expect(bar.querySelector(".title-bar-text-position")!.getAttribute("aria-hidden")).toBe("true");
});
