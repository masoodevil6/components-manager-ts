// @vitest-environment jsdom
import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import "@/framework";
import "@/ui_components/lists";
import {ComponentWindow} from "../../src/framework/module_ui/module_components/lists/componentWindow/ComponentWindow";

const popups: ComponentWindow[] = [];
const frames = new Map<number, FrameRequestCallback>();
let nextFrame = 0;

function create(config: ConstructorParameters<typeof ComponentWindow>[0] = {}) {
    const popup = new ComponentWindow({prop_isVisible: true, ...config});
    popups.push(popup);
    document.body.appendChild(popup.getElement());
    const panel = popup.getElement().querySelector<HTMLElement>('[id^="component-window-window-"]')!;
    return {popup, panel};
}

function frame(time: number) {
    const callbacks = [...frames.values()];
    frames.clear();
    callbacks.forEach((callback) => callback(time));
}

function expectFullSize(panel: HTMLElement) {
    expect(panel.style.width).toBe("95%");
    expect(panel.style.height).toBe("95%");
    expect(panel.style.top).toBe("2.5%");
    expect(panel.style.left).toBe("2.5%");
    expect(panel.style.transform).toBe("none");
    expect(panel.style.maxHeight).toBe("95%");
}

beforeEach(() => {
    vi.useFakeTimers();
    frames.clear();
    nextFrame = 0;
    vi.spyOn(performance, "now").mockReturnValue(0);
    vi.stubGlobal("requestAnimationFrame", vi.fn((callback: FrameRequestCallback) => {
        const id = ++nextFrame;
        frames.set(id, callback);
        return id;
    }));
    vi.stubGlobal("cancelAnimationFrame", vi.fn((id: number) => {frames.delete(id);}));
});

afterEach(() => {
    for (const popup of popups.splice(0)) {
        popup.dispose();
        popup.getScope().dispose();
        popup.getElement().remove();
    }
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.useRealTimers();
});

describe("Window full-size layout", () => {
    it("renders at full size and opens without a competing resize or centering animation", () => {
        const {popup, panel} = create({prop_isFullSize: true});
        expectFullSize(panel);
        popup.call_open();
        expectFullSize(panel);
        expect(panel.classList.contains("component-window-anim-fade-in")).toBe(true);
        expect(panel.classList.contains("component-window-anim-scale-in")).toBe(false);
        expect(requestAnimationFrame).not.toHaveBeenCalled();
        frame(300);
        expectFullSize(panel);
    });

    it("fades out at full size and cancels a pending close when reopened", () => {
        const {popup, panel} = create({prop_isFullSize: true});
        popup.call_open();
        popup.call_close();
        expectFullSize(panel);
        expect(panel.classList.contains("component-window-anim-fade-out")).toBe(true);
        expect(panel.classList.contains("component-window-anim-scale-out")).toBe(false);
        vi.advanceTimersByTime(100);
        popup.call_open();
        vi.advanceTimersByTime(300);
        expectFullSize(panel);
        expect(panel.classList.contains("component-window-anim-fade-out")).toBe(false);
        expect(popup.getElement().querySelector('[id^="component-window-structure-"]')!.classList.contains("d-none")).toBe(false);
    });

    it("keeps ordinary windows centered and preserves the normal opening animation", () => {
        const {popup, panel} = create({prop_windowWidth: 600, prop_windowHeight: 360});
        popup.call_open();
        expect(panel.style.width).toBe("600px");
        expect(panel.style.height).toBe("360px");
        expect(panel.style.transform).toBe("translate(-50%, -50%)");
        expect(panel.classList.contains("component-window-anim-scale-in")).toBe(true);
        expect(panel.classList.contains("component-window-anim-fade-in")).toBe(false);
        expect(requestAnimationFrame).not.toHaveBeenCalled();
    });

    it("resizes from the current rectangle and finishes with viewport-relative full-size geometry", () => {
        const {popup, panel} = create({prop_windowWidth: 600, prop_windowHeight: 360});
        popup.call_open();
        vi.spyOn(panel, "getBoundingClientRect").mockReturnValue({
            x: 200, y: 100, left: 200, top: 100, width: 600, height: 360,
            right: 800, bottom: 460, toJSON: () => ({}),
        });
        popup.call_resize();
        expect(panel.classList.contains("component-window-anim-scale-in")).toBe(false);
        expect(panel.style.transform).toBe("none");
        expect(panel.style.left).toBe("200px");
        expect(panel.style.top).toBe("100px");
        expect(panel.style.width).toBe("600px");
        frame(300);
        expectFullSize(panel);
        expect(frames.size).toBe(0);
        popup.call_resize();
        frame(300);
        expect(panel.style.width).toBe("600px");
        expect(panel.style.height).toBe("360px");
        expect(panel.style.transform).toBe("translate(-50%, -50%)");
    });

    it("cancels an in-flight resize before closing, reopening, or disposing", () => {
        const {popup, panel} = create({prop_isFullSize: true});
        popup.call_open();
        popup.call_resize();
        expect(frames.size).toBe(1);
        popup.call_close();
        expect(frames.size).toBe(0);
        popup.call_open();
        expectFullSize(panel);
        frame(1000);
        expectFullSize(panel);
        popup.call_resize();
        popup.call_open();
        expect(frames.size).toBe(0);
        expectFullSize(panel);
        popup.call_resize();
        popup.call_close();
        const style = panel.getAttribute("style");
        popup.dispose();
        vi.advanceTimersByTime(1000);
        frame(1000);
        expect(frames.size).toBe(0);
        expect(panel.getAttribute("style")).toBe(style);
    });
});
