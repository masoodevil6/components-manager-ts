// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import * as UiCategory from "@/ui_categories";
import {ComponentProgressStepper} from "@/framework/module_ui/module_components/lists/componentProgressStepper/ComponentProgressStepper";
import {ProgressStepperDirection, ProgressStepperStatus} from "@/framework/module_ui/module_components/lists/componentProgressStepper/Props";

const jsonResponse = (body: unknown) => ({
    status: 200,
    ok: true,
    headers: {get: () => "application/json"},
    json: async () => body,
});

afterEach(() => {
    vi.unstubAllGlobals();
});

describe("progress stepper", () => {
    it("is discoverable under Fetch → Steppers", () => {
        expect(UiCategory.UI.Fetch.ProgressStepper.info).toMatchObject({
            id: "component_progress_stepper",
            name: "componentProgressStepper",
        });
    });

    it("renders the initial states and updates request-backed steps in order", async () => {
        const requests: Array<{url: string; body: FormData}> = [];
        vi.stubGlobal("fetch", vi.fn(async (url: string, init?: RequestInit) => {
            requests.push({url, body: init?.body as FormData});
            return jsonResponse(url === "/account"
                ? {ok: true, accountId: "a-1"}
                : {ok: true, token: "t-2"});
        }));

        const completed: Array<{STATUS: boolean; FAILED_STEPS: string[]; PARAMS: Record<string, unknown>}> = [];
        const stepper = new ComponentProgressStepper({
            prop_progressStepperAutoStart: false,
            prop_progressStepperParams: {accountId: null, token: null},
            prop_progressStepperSteps: [
                {name: "account", title: "Account", url: "/account", condition: (response) => Boolean((response as any)?.ok)},
                {name: "token", title: "Token", url: "/token", condition: (response) => Boolean((response as any)?.ok)},
            ],
        }, {
            COMPLETE: (_event, dataArgs) => completed.push(dataArgs),
        });

        const root = stepper.getElement();
        expect(root.querySelectorAll('[data-part-name="part-progress-stepper-item"]')).toHaveLength(2);
        expect(root.querySelector('[data-progress-step-state="init"]')).not.toBeNull();

        const result = await stepper.start();
        expect(result.status).toBe(true);
        expect(stepper.getStepStatus(1)).toBe(ProgressStepperStatus.SUCCESS);
        expect(stepper.getStepStatus("token")).toBe(ProgressStepperStatus.SUCCESS);
        expect(requests.map((request) => request.url)).toEqual(["/account", "/token"]);
        expect(requests[0].body.get("accountId")).toBeNull();
        expect(requests[1].body.get("accountId")).toBe("a-1");
        expect(requests[1].body.get("token")).toBeNull();
        expect(completed).toHaveLength(1);
        expect(completed[0]).toMatchObject({STATUS: true, FAILED_STEPS: [], PARAMS: {accountId: "a-1", token: "t-2"}});
        stepper.dispose();
    });

    it("centers labels under each step and renders the loading component in vertical mode", () => {
        const stepper = new ComponentProgressStepper({
            prop_progressStepperAutoStart: false,
            prop_progressStepperDirection: ProgressStepperDirection.VERTICAL,
            prop_progressStepperSteps: [
                {name: "done", title: "Done", description: "Finished", status: ProgressStepperStatus.SUCCESS},
                {name: "running", title: "Running", description: "Waiting", status: ProgressStepperStatus.PROGRESS},
            ],
        });
        const root = stepper.getElement();
        const list = root.querySelector('[data-part-name="part-progress-stepper-list"]') as HTMLElement;
        const item = root.querySelector('[data-part-name="part-progress-stepper-item"]') as HTMLElement;

        expect(list.getAttribute("data-progress-step-direction")).toBe(ProgressStepperDirection.VERTICAL);
        expect(list.style.flexDirection).toBe("column");
        expect(item.style.alignItems).toBe("center");
        expect(item.querySelector('[data-part-name="part-progress-stepper-title"]')?.style.textAlign).toBe("center");
        expect(root.querySelector("component-loading")).not.toBeNull();
        expect(root.querySelectorAll('[data-part-name="part-progress-stepper-connector"]')).toHaveLength(1);
        expect((root.querySelector('[data-part-name="part-progress-stepper-connector"]') as HTMLElement).style.minHeight).toBe("32px");
        stepper.dispose();
    });

    it("retries a failed condition up to the configured attempt count and stops the sequence", async () => {
        const fetchMock = vi.fn(async () => jsonResponse({ok: false}));
        vi.stubGlobal("fetch", fetchMock);
        const stepper = new ComponentProgressStepper({
            prop_progressStepperAutoStart: false,
            prop_progressStepperSteps: [
                {name: "check", url: "/check", repeat: 2, delay: 0, condition: (response) => Boolean((response as any)?.ok)},
                {name: "never", url: "/never", condition: () => true},
            ],
        });

        const result = await stepper.start();
        expect(result.status).toBe(false);
        expect(result.failedSteps).toEqual(["check"]);
        expect(fetchMock).toHaveBeenCalledTimes(2);
        expect(stepper.getStepStatus("check")).toBe(ProgressStepperStatus.FAILED);
        expect(stepper.getStepStatus("never")).toBe(ProgressStepperStatus.INIT);
        stepper.dispose();
    });

    it("does not apply a response after disposal", async () => {
        let resolveFetch!: (response: ReturnType<typeof jsonResponse>) => void;
        const fetchMock = vi.fn(() => new Promise((resolve) => {resolveFetch = resolve;}));
        vi.stubGlobal("fetch", fetchMock);
        const stepper = new ComponentProgressStepper({
            prop_progressStepperAutoStart: false,
            prop_progressStepperSteps: [
                {name: "pending", url: "/pending", condition: () => true},
            ],
        });

        const run = stepper.start();
        await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledOnce());
        stepper.dispose();
        resolveFetch(jsonResponse({ok: true}));
        const result = await run;
        expect(result.cancelled).toBe(true);
        expect(stepper.getStepStatus("pending")).toBe(ProgressStepperStatus.PROGRESS);
    });
});
