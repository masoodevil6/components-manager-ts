// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import "@/framework";
import "@/ui_components/lists";
import {ComponentWindow} from "../../src/framework/module_ui/module_components/lists/componentWindow/ComponentWindow";
import {ComponentWindowConfirm} from "../../src/framework/module_ui/module_components/lists/componentWindowConfirm/ComponentWindowConfirm";

const popups: Array<ComponentWindow | ComponentWindowConfirm> = [];
function mount<T extends ComponentWindow | ComponentWindowConfirm>(popup: T): T {
    popups.push(popup);
    document.body.appendChild(popup.getElement());
    popup.call_open();
    return popup;
}
function press(key: string, target: EventTarget = document, options: KeyboardEventInit = {}) {
    const event = new KeyboardEvent("keydown", {key, bubbles: true, cancelable: true, ...options});
    target.dispatchEvent(event);
    return event;
}
afterEach(() => {
    for (const popup of popups.splice(0)) {
        popup.dispose();
        popup.getScope().dispose();
        popup.getElement().remove();
    }
});

describe("Window keyboard actions", () => {
    it.each([["Enter", "CONFIRM"], ["Escape", "CANCEL"]] as const)("maps %s to confirmation %s", (key, method) => {
        const confirm = vi.fn();
        const cancel = vi.fn();
        mount(new ComponentWindowConfirm({}, {CONFIRM: confirm, CANCEL: cancel}));
        expect(press(key).defaultPrevented).toBe(true);
        expect(method === "CONFIRM" ? confirm : cancel).toHaveBeenCalledTimes(1);
        expect(method === "CONFIRM" ? cancel : confirm).not.toHaveBeenCalled();
    });

    it("only handles the most recently opened window and ignores closed windows", () => {
        const first = vi.fn();
        const second = vi.fn();
        const lower = mount(new ComponentWindow({prop_isVisible: true, prop_showAccept: true}, {ACCEPT: first}));
        mount(new ComponentWindow({prop_isVisible: true, prop_showAccept: true}, {ACCEPT: second}));
        press("Enter");
        expect(second).toHaveBeenCalledTimes(1);
        expect(first).not.toHaveBeenCalled();
        press("Enter");
        expect(first).toHaveBeenCalledTimes(1);
        press("Enter");
        expect(first).toHaveBeenCalledTimes(1);
        lower.call_open();
        press("Enter");
        expect(first).toHaveBeenCalledTimes(2);
    });

    it("respects reactive footer button visibility and custom footers", () => {
        const accept = vi.fn();
        const cancel = vi.fn();
        const popup = mount(new ComponentWindow({prop_isVisible: true, prop_showAccept: false, prop_showCancel: false}, {ACCEPT: accept, CANCEL: cancel}));
        expect(press("Enter").defaultPrevented).toBe(false);
        expect(press("Escape").defaultPrevented).toBe(false);
        popup.set("prop_showAccept", true);
        press("Enter");
        expect(accept).toHaveBeenCalledTimes(1);
        popup.call_open();
        popup.set("prop_showCancel", true);
        popup.set("prop_showAccept", false);
        expect(press("Enter").defaultPrevented).toBe(false);
        press("Escape");
        expect(cancel).toHaveBeenCalledTimes(1);
        mount(new ComponentWindow({prop_isVisible: true, prop_showAccept: true, prop_showCancel: true, prop_footer: "Custom footer"}, {ACCEPT: accept, CANCEL: cancel}));
        expect(press("Enter").defaultPrevented).toBe(false);
        expect(press("Escape").defaultPrevented).toBe(false);
        expect(accept).toHaveBeenCalledTimes(1);
        expect(cancel).toHaveBeenCalledTimes(1);
    });

    it("preserves multiline input and ignores held keys, modifiers, and composition", () => {
        const accept = vi.fn();
        const popup = mount(new ComponentWindow({prop_isVisible: true, prop_showAccept: true}, {ACCEPT: accept}));
        const textarea = document.createElement("textarea");
        popup.getElement().appendChild(textarea);
        expect(press("Enter", textarea).defaultPrevented).toBe(false);
        press("Enter", document, {repeat: true});
        press("Enter", document, {isComposing: true});
        press("Enter", document, {ctrlKey: true});
        expect(accept).not.toHaveBeenCalled();
        const input = document.createElement("input");
        popup.getElement().appendChild(input);
        press("Enter", input);
        expect(accept).toHaveBeenCalledTimes(1);
    });

    it("removes keyboard actions when disposed or hidden", () => {
        const accept = vi.fn();
        const popup = mount(new ComponentWindowConfirm({}, {CONFIRM: accept}));
        popup.dispose();
        expect(press("Enter").defaultPrevented).toBe(false);
        expect(accept).not.toHaveBeenCalled();
        const hidden = mount(new ComponentWindow({prop_isVisible: true, prop_showAccept: true}, {ACCEPT: accept}));
        hidden.set("prop_isVisible", false);
        expect(press("Enter").defaultPrevented).toBe(false);
        expect(accept).not.toHaveBeenCalled();
    });
});
