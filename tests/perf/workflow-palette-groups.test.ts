// @vitest-environment jsdom
import {describe, expect, it} from "vitest";
import "@/framework";
import "@/ui_components/lists";
import * as UiCategory from "@/ui_categories";
import * as CoreLanguage from "@/core_languages";

describe("Workflow palette groups", () => {
    it("groups system and scenario types, filters results, and restores collapse state", () => {
        const workflow = UiCategory.UI.Contents.Workflow({
            prop_stepGroups: [{id: "data", title: "Data"}, {id: "empty", title: "Empty"}],
            prop_stepTypes: [
                {id: "start", name: "Begin", groupId: "data"},
                {id: "fetch", name: "Fetch data", groupId: "data"},
                {id: "save", name: "Save data", groupId: "data"},
                {id: "notify", name: "Notify", groupId: "missing"},
                {id: "process"},
            ],
        });
        const root = workflow.getElement();
        const instance = workflow as any;
        const ids = (group: string) => [...root.querySelectorAll(`[data-workflow-stage-group="${group}"] [data-workflow-shape]`)]
            .map((button) => button.getAttribute("data-workflow-shape"));
        const search = (query: string) => {
            const input = root.querySelector<HTMLInputElement>("[data-workflow-stage-search]")!;
            input.value = query;
            input.dispatchEvent(new Event("input", {bubbles: true}));
        };
        try {
            expect([...root.querySelectorAll("[data-workflow-stage-group]")].map((group) => group.getAttribute("data-workflow-stage-group")))
                .toEqual(["system", "data", "other"]);
            expect(ids("system")).toEqual(["start", "end"]);
            expect(ids("data")).toEqual(["fetch", "save"]);
            expect(ids("other")).toEqual(["notify", "process"]);
            expect(root.querySelectorAll("component-collapse component-menumore")).toHaveLength(3);
            const dataGroup = () => instance._PALETTE_GROUPS.find((group: any) => group.id === "data");
            dataGroup().collapse.set("prop_collapseBodyIsOpen", false);
            search("FETCH");
            expect(ids("data")).toEqual(["fetch"]);
            expect(root.querySelectorAll("[data-workflow-stage-group]")).toHaveLength(1);
            expect(dataGroup().collapse.get("prop_collapseBodyIsOpen")).toBe(true);
            search("");
            expect(dataGroup().collapse.get("prop_collapseBodyIsOpen")).toBe(false);
            dataGroup().collapse.set("prop_collapseBodyIsOpen", true);
            root.querySelector<HTMLButtonElement>('[data-workflow-shape="fetch"]')!.click();
            expect(workflow.get("prop_workflowSelectedShape")).toBe("fetch");
            workflow.set("prop_workflowSelectedShape", null);
            expect(dataGroup().collapse.get("prop_collapseBodyIsOpen")).toBe(true);
            search("nothing matches");
            expect(root.querySelector("[data-workflow-stage-empty]")?.textContent).toBe("No matching stages.");
            CoreLanguage.App.setLocale(CoreLanguage.Locale.Fa);
            expect(root.querySelector("[data-workflow-stage-empty]")?.textContent).toBe("مرحله‌ای پیدا نشد.");
            search("");
            expect(instance._PALETTE_GROUPS.find((group: any) => group.id === "system").collapse.get("prop_collapseTitle")).toBe("مراحل سیستمی");
            expect(root.querySelector("[data-workflow-stage-search]")?.getAttribute("placeholder")).toBe("جست‌وجوی مراحل");
        } finally {CoreLanguage.App.setLocale(CoreLanguage.Locale.En); workflow.dispose();}
    });

    it("updates groups reactively without changing the graph, and preserves the single Start rule", () => {
        const workflow = UiCategory.UI.Contents.Workflow({
            prop_stepGroups: [{id: "data", title: "Data"}],
            prop_stepTypes: [{id: "fetch", name: "Fetch", groupId: "data"}],
        });
        try {
            workflow.call_setSchema({nodes: [{id: "start", type: "start", title: "Start", x: 0, y: 0}], routes: []});
            expect(workflow.getElement().querySelector('[data-workflow-shape="start"]')).toBeNull();
            const schema = workflow.call_getSchema();
            workflow.set("prop_stepGroups", []);
            expect(workflow.getElement().querySelector('[data-workflow-stage-group="other"] [data-workflow-shape="fetch"]')).not.toBeNull();
            expect(workflow.call_getSchema()).toEqual(schema);
            workflow.call_setSchema({nodes: [], routes: []});
            expect(workflow.getElement().querySelector('[data-workflow-stage-group="system"] [data-workflow-shape="start"]')).not.toBeNull();
            const groupComponents = (workflow as any)._PALETTE_GROUPS;
            workflow.dispose();
            expect((workflow as any)._PALETTE_GROUPS).toHaveLength(0);
            expect(groupComponents.length).toBeGreaterThan(0);
        } finally {workflow.dispose();}
    });

    it("rejects duplicate, reserved and malformed group definitions", () => {
        for (const groups of [
            [{id: "system", title: "System"}], [{id: "other", title: "Other"}],
            [{id: "data", title: "Data"}, {id: "data", title: "Duplicate"}],
            [{id: "", title: "Empty ID"}], [{id: "data", title: " "}],
        ]) expect(() => UiCategory.UI.Contents.Workflow({prop_stepGroups: groups})).toThrow();
    });
});
