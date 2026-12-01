import {afterEach, describe, expect, it, vi} from "vitest";
import "./setup";
import * as CoreReactive from "@/core_reactive";
import {ComponentWidget} from "../../src/framework/module_ui/module_components/lists/componentWidget/ComponentWidget";

describe("ComponentWidget response renderer", () => {
    afterEach(() => {
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
        document.body.replaceChildren();
    });

    it("renders a ReactiveElement built from an HTTP JSON response", async () => {
        const serverResponse = {
            status: true,
            messages: ["Profile loaded"],
            data: {profile: {id: 17, name: "Sara"}},
        };
        vi.stubGlobal("fetch", vi.fn(async () => ({
            status: 200,
            ok: true,
            headers: {get: () => "application/json"},
            json: async () => serverResponse,
        }) as unknown as Response));

        const renderResponse = vi.fn((_event, {RESPONSE}: {RESPONSE: unknown}) => {
            const json = RESPONSE as typeof serverResponse;
            return CoreReactive.App.section({
                children: [CoreReactive.App.b({children: [json.data.profile.name]})],
            });
        });
        const widget = new ComponentWidget({
            prop_fetch: {url: "/api/profile", method: "POST", contentType: "json", data: {profileId: 17}},
        } as any, {RENDER_RESPONSE: renderResponse});

        try {
            document.body.appendChild(widget.getElement());
            await vi.waitFor(() => {
                expect(renderResponse).toHaveBeenCalledOnce();
                expect(widget.getElement().textContent).toContain("Sara");
            });
            expect(renderResponse.mock.calls[0][1].RESPONSE).toEqual(serverResponse);
        } finally {
            widget.dispose();
        }
    });

    it("uses the same response renderer for controller responses", async () => {
        const controllerResponse = {
            state: 200,
            status: true,
            messages: [],
            data: {profile: {id: 23, name: "Alex"}},
            source: null,
            sourceAddress: null,
            reference: {source: "test", method: "internal", respondedAt: new Date()},
        };
        const widget = new ComponentWidget({
            prop_controller: () => controllerResponse,
        } as any, {
            RENDER_RESPONSE: (_event, {RESPONSE}) => {
                const json = RESPONSE as typeof controllerResponse;
                return CoreReactive.App.section({
                    children: [CoreReactive.App.b({children: [json.data.profile.name]})],
                });
            },
        });

        try {
            document.body.appendChild(widget.getElement());
            await vi.waitFor(() => expect(widget.getElement().textContent).toContain("Alex"));
        } finally {
            widget.dispose();
        }
    });
});
