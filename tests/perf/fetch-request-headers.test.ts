import {afterEach, describe, expect, it, vi} from "vitest";
import "./setup";
import {MTFetchRequest} from "../../src/framework/module_util/module_tools/methods/fetch/MTFetchRequest";
import {ComponentForm} from "../../src/framework/module_ui/module_components/lists/componentForm/ComponentForm";
import {ComponentWidget} from "../../src/framework/module_ui/module_components/lists/componentWidget/ComponentWidget";

describe("Fetch.Request headers", () => {
    afterEach(() => {
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
        document.body.replaceChildren();
    });

    it("forwards request and top-level headers, with top-level values taking precedence", async () => {
        const fetchMock = vi.fn(async (_input: RequestInfo | URL, _init?: RequestInit) => ({
            status: 200,
            ok: true,
            headers: {get: () => "application/json"},
            json: async () => ({status: true, messages: [], data: {}}),
        }) as unknown as Response);
        vi.stubGlobal("fetch", fetchMock);

        await MTFetchRequest("/api/profile", {
            request: {
                data: {profileId: 17},
                headers: {"X-Request-Only": "request", "X-Shared": "request"},
            },
            headers: new Headers({Authorization: "Bearer token", "x-shared": "options"}),
            contentType: "json",
        });

        const init = fetchMock.mock.calls[0]?.[1];
        const headers = new Headers(init?.headers);
        expect(headers.get("x-request-only")).toBe("request");
        expect(headers.get("authorization")).toBe("Bearer token");
        expect(headers.get("x-shared")).toBe("options");
        expect(init?.body).toBeInstanceOf(FormData);
    });

    it("forwards componentWidget prop_fetch.headers to the shared Fetch.Request", async () => {
        const fetchMock = vi.fn(async (_input: RequestInfo | URL, _init?: RequestInit) => ({
            status: 200,
            ok: true,
            headers: {get: () => "application/json"},
            json: async () => ({status: true, messages: [], data: {}}),
        }) as unknown as Response);
        vi.stubGlobal("fetch", fetchMock);
        const widget = new ComponentWidget({
            prop_fetch: {
                url: "/api/profile",
                method: "POST",
                contentType: "json",
                headers: {Authorization: "Bearer widget-token"},
                data: {profileId: 17},
            },
        } as any);

        try {
            document.body.appendChild(widget.getElement());
            await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledOnce());
            const init = fetchMock.mock.calls[0]?.[1];
            expect(new Headers(init?.headers).get("authorization")).toBe("Bearer widget-token");
        } finally {
            widget.dispose();
        }
    });

    it("forwards componentForm prop_fetchHeaders to the shared Fetch.Request", async () => {
        const fetchMock = vi.fn(async (_input: RequestInfo | URL, _init?: RequestInit) => ({
            status: 200,
            ok: true,
            headers: {get: () => "application/json"},
            json: async () => ({status: true, messages: [], data: {}}),
        }) as unknown as Response);
        vi.stubGlobal("fetch", fetchMock);
        const form = new ComponentForm({
            prop_url: "/api/profile",
            prop_fetchHeaders: {Authorization: "Bearer form-token"},
        } as any);

        try {
            document.body.appendChild(form.getElement());
            const submit = form.getElement().querySelector("button");
            expect(submit).not.toBeNull();
            submit!.click();
            await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledOnce());
            const init = fetchMock.mock.calls[0]?.[1];
            expect(new Headers(init?.headers).get("authorization")).toBe("Bearer form-token");
        } finally {
            form.dispose();
        }
    });
});
