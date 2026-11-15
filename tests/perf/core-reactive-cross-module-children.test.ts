import {describe, expect, it} from "vitest";
import "./setup";
import * as CoreObservable from "@/core_observable";
import {ClReactiveElement} from "../../src/framework/module_core/module_reactive/class/ClReactiveElement";

function foreignReactiveElement(tagName: string) {
    const element = document.createElement(tagName);
    return {getElement: () => element};
}

describe("ClReactiveElement cross-module children", () => {
    it("appends reactive element objects through their DOM element contract", () => {
        const child = foreignReactiveElement("span");
        const parent = new ClReactiveElement("div", {children: [child]});

        expect(parent.element.firstElementChild).toBe(child.getElement());
        expect(parent.element.textContent).toBe("");
    });

    it("updates observable children that come from another module instance", () => {
        const firstChild = foreignReactiveElement("path");
        const nextChild = foreignReactiveElement("circle");
        const children = new CoreObservable.App([firstChild]);
        const parent = new ClReactiveElement("svg", {children});

        expect(parent.element.querySelector("path")).toBe(firstChild.getElement());

        children.set([nextChild]);

        expect(parent.element.querySelector("path")).toBeNull();
        expect(parent.element.querySelector("circle")).toBe(nextChild.getElement());
    });
});
