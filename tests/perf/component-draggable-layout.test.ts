// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import {ComponentDraggableOrdersY} from "../../src/framework/module_ui/module_components/lists/componentDraggableOrdersY/ComponentDraggableOrdersY";

afterEach(() => { document.body.replaceChildren(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe("drag preview layout phases", () => {
    it("measures final positions together and commits inverse transforms in one flush", () => {
        let frame!: FrameRequestCallback;
        vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { frame = callback; return 1; });
        const container = document.createElement("div");
        document.body.append(container);
        const nodes = Array.from({length: 4}, (_, i) => {
            const node = document.createElement("div");
            node.dataset.order = String(i);
            container.append(node);
            return node;
        });
        let after = false;
        nodes.forEach((node, index) => vi.spyOn(node, "getBoundingClientRect").mockImplementation(() => {
            // No node may have received inverse transforms while final positions are read.
            expect(nodes.every(item => item.style.transform === "")).toBe(true);
            return {top: after ? [20, 0, 40, 70][index] : [0, 20, 40, 70][index]} as DOMRect;
        }));
        const flush = vi.spyOn(container, "getBoundingClientRect").mockImplementation(() => {
            expect(nodes.map(node => node.style.transform)).toEqual(["translateY(-20px)", "translateY(20px)", "", ""]);
            expect(nodes[0].style.transition).toBe("none");
            return {} as DOMRect;
        });
        const component = Object.create(ComponentDraggableOrdersY.prototype) as any;
        component.pr_animateReorderPreview(container);
        after = true;
        frame(16);
        expect(flush).toHaveBeenCalledOnce();
        expect(nodes.every(node => node.style.transform === "")).toBe(true);
        expect(nodes[0].style.transition).toBe("transform 180ms ease");
        expect(nodes[1].style.transition).toBe("transform 180ms ease");
        expect(nodes[2].style.transition).toBe("");
        nodes.forEach(node => expect(node.getBoundingClientRect).toHaveBeenCalledTimes(2));
    });

    it("skips flush for unchanged/subpixel positions and ignores newly inserted rows", () => {
        let frame!: FrameRequestCallback;
        vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { frame = callback; return 1; });
        const container = document.createElement("div");
        const node = document.createElement("div"); node.dataset.order = "kept"; container.append(node);
        vi.spyOn(node, "getBoundingClientRect").mockReturnValueOnce({top: 10} as DOMRect).mockReturnValue({top: 10.5} as DOMRect);
        const flush = vi.spyOn(container, "getBoundingClientRect");
        const component = Object.create(ComponentDraggableOrdersY.prototype) as any;
        component.pr_animateReorderPreview(container);
        const added = document.createElement("div"); added.dataset.order = "new"; container.append(added);
        const addedRead = vi.spyOn(added, "getBoundingClientRect");
        frame(16);
        expect(flush).not.toHaveBeenCalled();
        expect(addedRead).not.toHaveBeenCalled();
        expect(node.style.cssText).toBe("");
    });
});
