import {describe, expect, it} from "vitest";
import "./setup";
import * as CoreObservable from "@/core_observable";
import {ClReactiveElement} from "../../src/framework/module_core/module_reactive/class/ClReactiveElement";

describe("ClReactiveElement reactive text children", () => {
    it("keeps one Text node across 200 string and number updates without childList mutations", () => {
        const value = new CoreObservable.App<any>("initial");
        const parent = ClReactiveElement.div({children: value});
        const text = parent.element.childNodes[1];
        const mutations = new window.MutationObserver(() => {});
        mutations.observe(parent.element, {childList: true});

        for (let index = 0; index < 200; index++) {
            const next = index % 2 ? `value ${index}` : index;
            value.set(next);
            expect(parent.element.childNodes[1]).toBe(text);
            expect(text.nodeValue).toBe(String(next));
        }
        value.set("");
        expect(parent.element.childNodes[1]).toBe(text);
        expect(text.nodeValue).toBe("");
        expect(mutations.takeRecords()).toHaveLength(0);
        mutations.disconnect();
    });

    it("preserves empty, array, HTML, native element and component transitions", () => {
        const value = new CoreObservable.App<any>("initial");
        const parent = ClReactiveElement.div({children: value});
        const native = document.createElement("input");
        const reactive = ClReactiveElement.b({children: "component"});
        const workflow = {getComponentWorkflow: () => ({}), getReactiveElement: () => reactive};
        const cases: [any, string][] = [
            [null, ""], [undefined, ""], [false, ""], [true, ""],
            ["plain", "plain"], ["  <b>markup</b>", "  markup"],
            ["after html", "after html"], [["a", [2, null], reactive], "a2component"],
            ["after array", "after array"], [native, ""], ["after native", "after native"],
            [reactive, "component"], ["after component", "after component"],
            [workflow, "component"], ["after workflow", "after workflow"],
            [{toString: () => "object"}, "object"], ["after object", "after object"],
        ];
        for (const [next, expected] of cases) {
            value.set(next);
            expect(parent.element.textContent).toBe(expected);
            expect(parent.element.firstChild?.nodeType).toBe(8);
            expect(parent.element.lastChild?.nodeType).toBe(8);
            if (next === native) expect(parent.element.childNodes[1]).toBe(native);
        }
    });

    it("keeps markup-like SVG text literal and preserves its Text node", () => {
        const value = new CoreObservable.App<any>("</>");
        const parent = ClReactiveElement.svgText({children: value});
        const text = parent.element.childNodes[1];
        for (const next of ["<b>literal</b>", "  <path />", 42, ""]) {
            value.set(next);
            expect(parent.element.childNodes[1]).toBe(text);
            expect(text.nodeValue).toBe(String(next));
            expect(parent.element.children).toHaveLength(0);
        }
    });

    it("limits updates to their observable range and preserves adjacent focus", () => {
        const first = new CoreObservable.App("first");
        const second = new CoreObservable.App("second");
        const input = document.createElement("input");
        const parent = ClReactiveElement.div({children: [first, input, second, "suffix"]});
        document.body.append(parent.element);
        input.value = "selection";
        input.focus();
        input.setSelectionRange(1, 4);
        const firstText = parent.element.childNodes[1];
        const secondText = parent.element.childNodes[5];
        first.set("changed first");
        second.set("changed second");
        expect(parent.element.childNodes[1]).toBe(firstText);
        expect(parent.element.childNodes[5]).toBe(secondText);
        expect(parent.element.textContent).toBe("changed firstchanged secondsuffix");
        expect(document.activeElement).toBe(input);
        expect([input.selectionStart, input.selectionEnd]).toEqual([1, 4]);
        parent.element.remove();
    });

    it("does not reuse a Text node moved outside its observable range", () => {
        const value = new CoreObservable.App("initial");
        const parent = ClReactiveElement.div({children: value});
        const moved = parent.element.childNodes[1];
        const other = document.createElement("div");
        other.append(moved);
        value.set("next");
        expect(other.textContent).toBe("initial");
        expect(parent.element.textContent).toBe("next");
        expect(parent.element.childNodes[1]).not.toBe(moved);
    });
});
