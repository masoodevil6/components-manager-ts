// @vitest-environment jsdom
import {afterEach, expect, it, vi} from "vitest";
import {ComponentMessagePosition} from "../../src/framework/module_ui/module_components/lists/componentMessagePosition/ComponentMessagePosition";
import {MessageTypes} from "../../src/framework/module_ui/module_components/lists/componentMessages/Props";
import * as UtilConst from "../../src/framework/module_util/module_consts";

const instances: ComponentMessagePosition[] = [];
afterEach(() => {
    instances.splice(0).forEach(instance => instance.dispose());
    document.body.replaceChildren();
    vi.useRealTimers();
});

it("holds for the configured duration after entry, exits, and disposes", async () => {
    vi.useFakeTimers();
    const message = new ComponentMessagePosition({prop_message: "Saved"});
    instances.push(message);
    const element = message.getElement();
    vi.advanceTimersByTime(5000);
    document.body.append(element);
    await Promise.resolve();
    expect(element.querySelector("b")?.textContent).toBe("Saved");
    const position = element.querySelector<HTMLElement>('[data-part-name="part-position"]')!;
    expect(position.style.bottom).toBe("50px");
    expect(position.style.visibility).toBe("visible");
    vi.advanceTimersByTime(200 + 1499);
    expect(element.isConnected).toBe(true);
    vi.advanceTimersByTime(1);
    expect(position.style.transform).toContain("100%");
    vi.advanceTimersByTime(200);
    expect(element.isConnected).toBe(false);
    expect(vi.getTimerCount()).toBe(0);
});

it("updates message and edge reactively and cancels pending cleanup on disposal", async () => {
    vi.useFakeTimers();
    const message = new ComponentMessagePosition({prop_position: "top", prop_duration: 3000});
    instances.push(message);
    document.body.append(message.getElement());
    await Promise.resolve();
    message.set("prop_message", "Updated");
    message.set("prop_position", "right");
    const position = message.getElement().querySelector<HTMLElement>('[data-part-name="part-position"]')!;
    expect(position.style.right).toBe("50px");
    expect(position.style.top).toBe("50%");
    expect(message.getElement().querySelector("b")?.textContent).toBe("Updated");
    message.dispose();
    expect(vi.getTimerCount()).toBe(0);
});

it("uses custom colors and an explicit icon, then reacts to a semantic message type", () => {
    const message = new ComponentMessagePosition({
        prop_type: MessageTypes.CUSTOM, prop_icon: "warning",
        prop_backgroundColor: "#123456", prop_textColor: "#ffffff", prop_borderColor: "#abcdef",
    });
    instances.push(message);
    const border = (message as any).border;
    expect(border.get("prop_contentBackgroundColor")).toBe("#123456");
    expect(border.get("prop_contentColor")).toBe("#ffffff");
    expect(border.get("prop_borderColor")).toBe("#abcdef");
    expect(message.getElement().querySelector("component-icon svg")).not.toBeNull();
    message.set("prop_type", MessageTypes.ERROR);
    expect(border.get("prop_contentBackgroundColor")).not.toBe("#123456");
    expect(border.get("prop_contentColor")).not.toBe("#ffffff");
    expect(border.get("prop_borderColor")).not.toBe("#abcdef");
});

it("keeps the configured width and reserves a fixed icon area", () => {
    const message = new ComponentMessagePosition({
        prop_message: "A message that should wrap inside the remaining space",
        prop_width: "320px", prop_iconWidth: "48px", prop_padding: UtilConst.Sizes.L,
    });
    instances.push(message);
    document.body.append(message.getElement());

    const root = message.getElement();
    const border = root.querySelector<HTMLElement>('[data-part-name="part-border"]')!;
    const content = root.querySelector<HTMLElement>("[data-message-position-content]")!;
    const text = content.querySelector<HTMLElement>("b")!;
    const iconWrapper = content.querySelector<HTMLElement>("[data-message-position-icon-wrapper]")!;

    expect(border.style.width).toBe("320px");
    expect(border.style.padding).toBe("var(--paddingLarge)");
    expect(border.style.boxSizing).toBe("border-box");
    expect(content.style.padding).toBe("");
    expect(content.style.width).toBe("100%");
    expect(content.style.boxSizing).toBe("border-box");
    expect(text.style.flex).toBe("1 1 0%");
    expect(iconWrapper.style.width).toBe("48px");
    expect(iconWrapper.style.flex).toBe("0 0 48px");
    expect(content.querySelector<SVGSVGElement>("component-icon svg")?.getAttribute("width")).toBe("48px");
    expect(content.querySelector<SVGSVGElement>("component-icon svg")?.getAttribute("height")).toBe("48px");
});
