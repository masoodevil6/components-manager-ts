import {afterEach, describe, expect, it, vi} from "vitest";
import "./setup";
import {ClReactiveElement} from "../../src/framework/module_core/module_reactive/class/ClReactiveElement";

describe("ClReactiveElement interaction states", () => {
    afterEach(() => {
        vi.restoreAllMocks();
        document.body.replaceChildren();
    });

    it("does not allocate Observable state for 1000 display-only elements", () => {
        const elements = Array.from({length: 1000}, () => ClReactiveElement.div({children: "display"}));

        elements.forEach(element => {
            expect((element as any)._hoverState).toBeUndefined();
            expect((element as any)._focusState).toBeUndefined();
            expect((element as any)._activeState).toBeUndefined();
        });
        elements.forEach(element => element.remove());
    });

    it("keeps stable state identities without adding listeners on access", () => {
        const add = vi.spyOn(Element.prototype, "addEventListener");
        const element = ClReactiveElement.div();

        expect(add).toHaveBeenCalledTimes(7);
        expect(new Set(add.mock.calls.map(call => call[1])).size).toBe(3);
        add.mockClear();
        const hover = element.hover;
        const focus = element.focus;
        const active = element.active;
        expect(hover).toBe(element.hover);
        expect(focus).toBe(element.focus);
        expect(active).toBe(element.active);
        expect(add).not.toHaveBeenCalled();
    });

    it("preserves hover, focus, active and SVG focus behavior after lazy initialization", () => {
        const element = ClReactiveElement.input();
        const hoverValues: boolean[] = [], focusValues: boolean[] = [], activeValues: boolean[] = [];
        element.hover.subscribe(value => hoverValues.push(value));
        element.focus.subscribe(value => focusValues.push(value));
        element.active.subscribe(value => activeValues.push(value));
        document.body.append(element.element);

        element.element.dispatchEvent(new MouseEvent("mouseenter"));
        element.element.dispatchEvent(new MouseEvent("mousedown"));
        element.element.dispatchEvent(new MouseEvent("mouseup"));
        element.element.dispatchEvent(new MouseEvent("mouseleave"));
        element.element.dispatchEvent(new window.FocusEvent("focus"));
        element.element.dispatchEvent(new window.FocusEvent("blur"));

        expect(hoverValues).toEqual([true, false]);
        expect(focusValues).toEqual([true, false]);
        expect(activeValues).toEqual([true, false]);

        const svg = ClReactiveElement.svg();
        const svgFocus = svg.focus;
        svg.element.dispatchEvent(new window.FocusEvent("focus"));
        expect(svgFocus.get()).toBe(false);
    });

    it("initializes late state reads from prior events and supports assignment", () => {
        const element = ClReactiveElement.div();
        element.element.dispatchEvent(new MouseEvent("mouseenter"));
        element.element.dispatchEvent(new MouseEvent("mousedown"));
        expect(element.hover.get()).toBe(true);
        expect(element.active.get()).toBe(true);
        element.element.dispatchEvent(new MouseEvent("mouseleave"));
        expect(element.hover.get()).toBe(false);
        expect(element.active.get()).toBe(false);
        const other = ClReactiveElement.div();
        element.hover = other.hover;
        element.element.dispatchEvent(new MouseEvent("mouseenter"));
        expect(other.hover.get()).toBe(true);
    });

    it("updates state before the first declarative or imperative event callback", () => {
        let element: ClReactiveElement;
        const values: boolean[] = [];
        element = ClReactiveElement.div({on: {mouseenter: () => values.push(element.hover.get())}});
        element.element.dispatchEvent(new MouseEvent("mouseenter"));
        const other = ClReactiveElement.div();
        other.on("mousedown", () => values.push(other.active.get()));
        other.element.dispatchEvent(new MouseEvent("mousedown"));
        expect(values).toEqual([true, true]);
    });

    it("keeps capture focus tracking and repeatable DOM removal", () => {
        const element = ClReactiveElement.div();
        const focus = element.focus;
        element.remove(); element.remove();
        element.element.dispatchEvent(new window.FocusEvent("focus"));
        expect(focus.get()).toBe(true);
    });

    it("captures descendant focus before a late state read in the target callback", () => {
        const parent = ClReactiveElement.div();
        const input = ClReactiveElement.input();
        parent.element.append(input.element);
        document.body.append(parent.element);
        const seen: boolean[] = [];
        input.on("focus", () => seen.push(parent.focus.get()));
        input.on("blur", () => seen.push(parent.focus.get()));

        (input.element as HTMLInputElement).focus();
        (input.element as HTMLInputElement).blur();

        expect(seen).toEqual([true, false]);
        expect(parent.focus.get()).toBe(false);
    });

    it("only allocates the requested state and initializes focus after a prior event", () => {
        const element = ClReactiveElement.input();
        document.body.append(element.element);
        (element.element as HTMLInputElement).focus();
        expect((element as any)._focusState).toBeUndefined();
        expect(element.focus.get()).toBe(true);
        expect((element as any)._hoverState).toBeUndefined();
        expect((element as any)._activeState).toBeUndefined();
        (element.element as HTMLInputElement).blur();
        expect(element.focus.get()).toBe(false);
    });

    it("keeps mouseleave notification order and disabled callback behavior", () => {
        const seen: boolean[] = [];
        const click = vi.fn();
        const element = ClReactiveElement.div({on: {click}});
        element.element.dispatchEvent(new MouseEvent("mouseenter"));
        element.element.dispatchEvent(new MouseEvent("mousedown"));
        element.hover.subscribe(value => { if (!value) seen.push(element.active.get()); });
        element.element.dispatchEvent(new MouseEvent("mouseleave"));
        expect(seen).toEqual([true]);
        expect(element.active.get()).toBe(false);
        (element as any)._states.add("disabled");
        const event = new MouseEvent("click", {cancelable: true});
        element.element.dispatchEvent(event);
        expect(click).not.toHaveBeenCalled();
        expect(event.defaultPrevented).toBe(true);
        element.element.dispatchEvent(new MouseEvent("mousedown"));
        expect(element.active.get()).toBe(true);
    });
});
