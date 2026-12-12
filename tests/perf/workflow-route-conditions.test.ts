// @vitest-environment jsdom
import {describe, expect, it, vi} from "vitest";
import "@/framework";
import * as UiCategory from "@/ui_categories";
import * as CoreLanguage from "@/core_languages";
import * as CoreConfig from "@/core_configs";
import {validateWorkflowSchema} from "../../src/framework/module_ui/module_components/lists/componentWorkflow/WorkflowSchema";

const graph = () => ({nodes: [
    {id: "source", type: "linear", stepType: "find_user", title: "Find user", x: 100, y: 100},
    {id: "target", type: "end", title: "End", x: 400, y: 100},
], routes: []});
const click = (element: Element) => element.dispatchEvent(new MouseEvent("click", {bubbles: true}));

async function chooseCondition(code: number): Promise<void> {
    let option: HTMLElement | undefined;
    await vi.waitFor(() => {
        option = [...document.querySelectorAll<HTMLElement>('[role="option"]')]
            .find((element) => element.textContent?.includes(`[${code}] - `));
        expect(option).toBeDefined();
    });
    option!.querySelector<HTMLElement>('[data-part-name="part-border"]')!.click();
}

describe("Workflow route conditions", () => {
    it("requires selection from the source type before connecting and persists the label on the route", async () => {
        const workflow = UiCategory.UI.Contents.Workflow({prop_stepTypes: [{id: "find_user", name: "Find user", conditions: [
            {code: 10001, title: "user find", data: {userId: "integer", username: "string"}},
            {code: 10002, title: "user not found", data: null},
        ]}, {id: "other", name: "Other", conditions: [{code: 20001, title: "Other result", data: null}]}]});
        const root = workflow.getElement();
        document.body.appendChild(root);
        try {
            workflow.call_setSchema(graph());
            const sender = root.querySelector('[data-workflow-port="sender"]')!;
            const receiver = root.querySelector('[data-workflow-node="target"] [data-workflow-port="receiver"]')!;
            click(sender);
            expect(root.querySelector("component-input-select-option")).not.toBeNull();
            expect(root.querySelector("[data-workflow-route-preview]")).toBeNull();
            expect((receiver as SVGElement).style.display).toBe("none");
            expect(workflow.call_getSchema().routes).toEqual([]);
            await chooseCondition(10001);
            expect(root.querySelector("[data-workflow-route-condition-menu]")).toBeNull();
            expect(root.querySelector("[data-workflow-route-preview]")).not.toBeNull();
            click(receiver);
            const saved = workflow.call_getSchema();
            expect(saved.routes).toEqual([{id: "route-1", source: "source", target: "target", condition: {code: 10001, title: "user find"}}]);
            expect(root.querySelector("[data-workflow-route-label]")?.textContent).toBe("[10001] - user find");
            expect(root.querySelector("[data-workflow-route]")?.getAttribute("data-workflow-route-condition")).toBe("10001");
            click(root.querySelector("[data-workflow-route-label]")!);
            expect(root.querySelector('[data-workflow-route-selected="true"]')).not.toBeNull();
            // The chosen title is a snapshot and remains readable without the source definition.
            workflow.set("prop_stepTypes", []);
            workflow.call_setSchema(JSON.parse(JSON.stringify(saved)));
            expect(workflow.call_getSchema()).toEqual(saved);
            expect(root.querySelector("[data-workflow-route-label]")?.textContent).toBe("[10001] - user find");
            saved.routes[0].condition.title = "changed";
            expect(workflow.call_getSchema().routes[0].condition.title).toBe("user find");
        } finally {workflow.dispose(); root.remove();}
    });

    it("always offers the localized zero option, supports multiple conditions, and cleans up cancellation and deletion", async () => {
        const previous = CoreConfig.App.state(CoreConfig.States.Language).observable().get();
        CoreLanguage.App.setLocale(CoreLanguage.Locale.En);
        const workflow = UiCategory.UI.Contents.Workflow({prop_stepTypes: [{id: "find_user", name: "Find", conditions: [
            {code: 10001, title: "Found", data: {}},
        ]}]});
        const root = workflow.getElement();
        document.body.appendChild(root);
        try {
            workflow.call_setSchema(graph());
            const sender = root.querySelector('[data-workflow-port="sender"]')!;
            const receiver = root.querySelector('[data-workflow-node="target"] [data-workflow-port="receiver"]')!;
            click(sender);
            await vi.waitFor(() => expect([...document.querySelectorAll('[role="option"]')].map((item) => item.textContent?.match(/\[\d+\] - .+$/)?.[0]))
                .toEqual(["[0] - anyway", "[10001] - Found"]));
            CoreLanguage.App.setLocale(CoreLanguage.Locale.Fa);
            await chooseCondition(0);
            click(receiver);
            expect(root.querySelector("[data-workflow-route-label]")?.textContent).toBe("[0] - در هر حال");
            expect(workflow.call_getSchema().routes[0].condition).toEqual({code: 0, title: "anyway"});
            CoreLanguage.App.setLocale(CoreLanguage.Locale.En);
            expect(root.querySelector("[data-workflow-route-label]")?.textContent).toBe("[0] - anyway");
            click(sender);
            await chooseCondition(10001);
            click(receiver);
            expect(workflow.call_getSchema().routes).toHaveLength(2);
            expect(new Set([...root.querySelectorAll("[data-workflow-route-label]")].map((label) => label.getAttribute("y"))).size).toBe(2);
            click(sender);
            await chooseCondition(10001);
            click(receiver);
            expect(workflow.call_getSchema().routes).toHaveLength(2);
            click(sender);
            document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", bubbles: true}));
            expect(root.querySelector("[data-workflow-route-condition-menu]")).toBeNull();
            expect(root.querySelector("[data-workflow-route-preview]")).toBeNull();
            click(sender);
            document.body.click();
            expect(root.querySelector("[data-workflow-route-condition-menu]")).toBeNull();
            click(sender);
            workflow.set("prop_stepTypes", []);
            expect(root.querySelector("[data-workflow-route-condition-menu]")).toBeNull();
            workflow.call_setSchema({nodes: [graph().nodes[0]], routes: []});
            expect(root.querySelector("[data-workflow-route-label]")).toBeNull();
            // Unknown types still expose the unconditional route.
            click(root.querySelector('[data-workflow-port="sender"]')!);
            await chooseCondition(0);
            expect(root.querySelector("[data-workflow-route-preview]")).not.toBeNull();
        } finally {workflow.dispose(); root.remove(); CoreLanguage.App.setLocale(previous);}
        expect(document.querySelector('[role="option"]')).toBeNull();
    });

    it("migrates legacy routes and validates condition snapshots and duplicates", () => {
        const legacy = {...graph(), routes: [{id: "r", source: "source", target: "target"}]};
        const normalized = validateWorkflowSchema(legacy);
        expect(normalized.routes[0].condition).toEqual({code: 0, title: "anyway"});
        for (const condition of [null, [], {}, {code: "1", title: "Bad"}, {code: 1.5, title: "Bad"},
            {code: Infinity, title: "Bad"}, {code: 1, title: " "}, {code: 1}]) {
            expect(() => validateWorkflowSchema({...legacy, routes: [{...legacy.routes[0], condition}]})).toThrow();
        }
        expect(() => validateWorkflowSchema({...legacy, routes: [...legacy.routes, {...legacy.routes[0], id: "duplicate"}]})).toThrow();
        expect(validateWorkflowSchema({...legacy, routes: [...legacy.routes,
            {...legacy.routes[0], id: "conditional", condition: {code: 10001, title: "Found"}}]}).routes).toHaveLength(2);
    });
});
