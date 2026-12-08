// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import "./setup";
import {ComponentWidget} from "../../src/framework/module_ui/module_components/lists/componentWidget/ComponentWidget";

const widgets: ComponentWidget[] = [];

afterEach(() => {
    widgets.splice(0).forEach((widget) => widget.dispose());
    document.body.replaceChildren();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

const response = {
    state: 200,
    status: true,
    messages: [],
    data: {},
    source: null,
    sourceAddress: null,
    reference: {source: "test", method: "internal", respondedAt: new Date()},
};

describe("ComponentWidget start control", () => {
    it("keeps automatic startup enabled by default", async () => {
        const controller = vi.fn(() => response);
        const widget = new ComponentWidget({prop_controller: controller} as any);
        widgets.push(widget);
        document.body.appendChild(widget.getElement());

        await vi.waitFor(() => expect(controller).toHaveBeenCalledOnce());
        expect(widget.get("prop_start")).toBe(true);
    });

    it("defers startup when prop_start is false and starts the controller on demand", async () => {
        const controller = vi.fn(() => response);
        const widget = new ComponentWidget({prop_start: false, prop_controller: controller} as any);
        widgets.push(widget);
        document.body.appendChild(widget.getElement());

        await Promise.resolve();
        expect(controller).not.toHaveBeenCalled();
        expect(widget.get("prop_start")).toBe(false);

        const startPromise = widget.fn_start();
        expect(widget.fn_start()).toBe(startPromise);
        await startPromise;

        expect(widget.get("prop_start")).toBe(true);
        expect(controller).toHaveBeenCalledOnce();
    });

    it("does not duplicate startup when fn_start runs before the constructor microtask", async () => {
        const controller = vi.fn(() => response);
        const widget = new ComponentWidget({prop_controller: controller} as any);
        widgets.push(widget);

        await widget.fn_start();
        await Promise.resolve();

        expect(controller).toHaveBeenCalledOnce();
    });

    it("starts the configured HTTP request manually", async () => {
        const fetchMock = vi.fn(async () => ({
            status: 200,
            ok: true,
            headers: {get: () => "application/json"},
            json: async () => ({status: true, messages: [], data: {}}),
        }) as unknown as Response);
        vi.stubGlobal("fetch", fetchMock);

        const widget = new ComponentWidget({
            prop_start: false,
            prop_fetch: {url: "/api/start", method: "GET"},
        } as any);
        widgets.push(widget);
        document.body.appendChild(widget.getElement());

        await Promise.resolve();
        expect(fetchMock).not.toHaveBeenCalled();

        await widget.fn_start();

        expect(widget.get("prop_start")).toBe(true);
        expect(fetchMock).toHaveBeenCalledOnce();
    });
});
