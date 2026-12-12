// @vitest-environment jsdom
import {describe, expect, it, vi} from "vitest";
import "@/framework";
import "@/ui_components/lists";
import * as UiCategory from "@/ui_categories";
import * as CoreLanguage from "@/core_languages";
import {ClWorkflowPage} from "../../src/framework/module_ui/module_pages/pages/workflow/ClWorkflowPage";
import {createBasicWorkflowData, createOrderWorkflowData} from "../../src/framework/module_ui/module_pages/pages/workflow/FakeData";
import {validateWorkflowSchema} from "../../src/framework/module_ui/module_components/lists/componentWorkflow/WorkflowSchema";
import {Keys as InputKeys} from "../../src/framework/module_ui/module_categories/languages/keys/components/input";
import {createOnboardingStepTypes, createOnboardingWorkflowData} from "../../src/framework/module_ui/module_pages/pages/workflow/OnboardingScenario";

describe("ComponentWorkflow", () => {
    it("saves and restores Start response fields without input components or settings", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const open = () => {
            workflow.getElement().querySelector('[data-workflow-node="start"]')!
                .dispatchEvent(new MouseEvent("click", {bubbles: true}));
            workflow.getElement().querySelector<HTMLButtonElement>('[data-workflow-node-menu] button[aria-label="Stage settings"]')!.click();
            return document.querySelector<HTMLElement>('[data-workflow-node-window="settings"]')!;
        };
        try {
            workflow.call_setSchema({nodes: [{id: "start", type: "start", title: "Start", x: 100, y: 100}], routes: []});
            let popup = open();
            const table = (workflow as any)._NODE_FIELD_TABLES.response;
            expect((workflow as any)._NODE_SETTINGS_TABS.get("prop_tabs").find((tab: any) => tab.id === "response").title.get()).toBe("Response");
            expect(table.get("prop_columns").map((column: any) => column.id)).toEqual(["label", "name", "type"]);
            expect(table.get("prop_rowOptions")).toEqual([]);
            CoreLanguage.App.setLocale(CoreLanguage.Locale.Fa);
            expect((workflow as any)._NODE_SETTINGS_TABS.get("prop_tabs").find((tab: any) => tab.id === "response").title.get()).toBe("پاسخ");
            expect(table.get("prop_columns")[0].title).toBe("برچسب");
            CoreLanguage.App.setLocale(CoreLanguage.Locale.En);
            table.call_setData([{id: "result", label: "Result", name: "Result", type: "json"}]);
            const confirm = () => [...popup.querySelectorAll<HTMLButtonElement>("button")]
                .find((button) => button.textContent?.trim() === "Confirm")!.click();
            confirm();
            expect(popup.isConnected).toBe(true);
            expect(popup.querySelector('[data-workflow-settings-errors]')?.textContent).toContain("Response:");
            const response = [{id: "result", label: "Result", name: "result", type: "json"}];
            table.call_setData(response);
            confirm();
            expect(popup.isConnected).toBe(false);
            expect(workflow.call_getSchema().nodes[0].response).toEqual(response);
            workflow.call_setSchema(JSON.parse(JSON.stringify(workflow.call_exportSchema())));
            expect(workflow.call_getSchema().nodes[0].response).toEqual(response);
            popup = open();
            expect((workflow as any)._NODE_FIELD_TABLES.response.call_getData()).toEqual(response);
            (workflow as any)._NODE_FIELD_TABLES.response.call_setData([]);
            confirm();
            expect(workflow.call_getSchema().nodes[0].response).toBeUndefined();
        } finally {CoreLanguage.App.setLocale(CoreLanguage.Locale.En); workflow.dispose();}
    });

    it("offers an icon picker only for linear stages", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        try {
            workflow.call_setSchema({nodes: [
                {id: "start", type: "start", title: "Start", x: 100, y: 100},
                {id: "middle", type: "linear", title: "Middle", x: 300, y: 100},
                {id: "end", type: "end", title: "End", x: 500, y: 100},
            ], routes: []});
            for (const id of ["start", "middle", "end", "middle", "start"]) {
                workflow.getElement().querySelector(`[data-workflow-node="${id}"]`)!
                    .dispatchEvent(new MouseEvent("click", {bubbles: true}));
                expect(!!workflow.getElement().querySelector('[data-workflow-node-menu] button[aria-label="Choose stage icon"]'), id).toBe(id === "middle");
            }
        } finally {workflow.dispose();}
    });
    it("opens the stage icon picker, preserves ports and title, and round-trips the chosen appearance", async () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        document.body.appendChild(workflow.getElement());
        try {
            workflow.call_setSchema({nodes: [{id: "stage", type: "linear", title: "Review", x: 100, y: 100}], routes: []});
            const node = workflow.getElement().querySelector<SVGSVGElement>('[data-workflow-node="stage"]')!;
            node.dispatchEvent(new MouseEvent("click", {bubbles: true}));
            const trigger = workflow.getElement().querySelector<HTMLButtonElement>('[data-workflow-node-menu] button[aria-label="Choose stage icon"]')!;
            expect(trigger).not.toBeNull();
            expect(trigger.closest("component-input-icon")).toBe((workflow as any)._NODE_ICON_INPUT.getElement());
            expect(trigger.getAttribute("aria-haspopup")).toBe("dialog");
            expect((workflow as any)._NODE_ICON_INPUT.get("prop_labelShow")).toBe(false);
            await vi.waitFor(() => expect(trigger.querySelector("svg path")?.getAttribute("fill")).toBe("var(--shanColor1)"));
            trigger.click();
            await vi.waitFor(() => expect(document.querySelector('[data-icon-id="statusMoon"]')).not.toBeNull(), {timeout: 15000});
            document.querySelector<HTMLButtonElement>('[data-icon-id="statusMoon"]')!.click();
            document.querySelector<HTMLButtonElement>('button[title="Confirm"]')!.click();
            await vi.waitFor(() => expect(node.querySelector('[data-workflow-node-icon]')).not.toBeNull());
            expect(node.querySelector<SVGElement>('[data-workflow-node-shape-body]')!.style.display).toBe("");
            expect(node.querySelector('[data-workflow-node-type-icon]')).not.toBeNull();
            expect(node.querySelector('[data-workflow-node-title]')!.textContent).toBe("Review");
            expect(node.querySelectorAll('[data-workflow-port]')).toHaveLength(2);
            const schema = workflow.call_getSchema();
            expect(schema.nodes[0].icon).toMatchObject({icon: "statusMoon", size: 24});
            trigger.click();
            await vi.waitFor(() => expect(document.querySelector('[data-icon-stage="appearance"]')).not.toBeNull());
            await vi.waitFor(() => expect((workflow as any)._NODE_ICON_INPUT.getElement().querySelector('[aria-expanded="true"]')).not.toBeNull());
            document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape", bubbles: true}));
            expect(node.getAttribute("data-workflow-node-selected")).toBe("true");
            expect(workflow.call_getSchema()).toEqual(schema);
            workflow.call_setSchema(schema);
            await vi.waitFor(() => expect(workflow.getElement().querySelector('[data-workflow-node-icon]')).not.toBeNull());
            expect(workflow.call_getSchema()).toEqual(schema);
            expect(() => validateWorkflowSchema({...schema, nodes: [{...schema.nodes[0], icon: {icon: "statusMoon", size: -1}}]})).toThrow();
        } finally {workflow.dispose(); workflow.getElement().remove();}
    });

    it("checks both Start tables and shows their errors outside the tabs before saving settings", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        try {
            workflow.call_setSchema({nodes: [{id: "start", type: "start", title: "Start", x: 100, y: 100}], routes: []});
            const before = workflow.call_getSchema();
            const root = workflow.getElement();
            root.querySelector('[data-workflow-node]')!.dispatchEvent(new MouseEvent("click", {bubbles: true}));
            root.querySelector<HTMLButtonElement>('[data-workflow-node-menu] button[aria-label="Stage settings"]')!.click();
            const popup = document.querySelector<HTMLElement>('[data-workflow-node-window="settings"]')!;
            const tables = (workflow as any)._NODE_FIELD_TABLES;
            tables.config.call_setData([{id: "config-invalid", label: "", name: "host", type: "text"}]);
            tables.forms.call_setData([{id: "form-invalid", label: "Email", name: "Email", type: "INPUT"}]);
            const checkConfig = vi.spyOn(tables.config, "fn_checkValidate");
            const checkForms = vi.spyOn(tables.forms, "fn_checkValidate");
            const confirm = [...popup.querySelectorAll<HTMLButtonElement>("button")]
                .find((button) => button.textContent?.trim() === "Confirm")!;
            const summary = popup.querySelector<HTMLElement>('[data-workflow-settings-errors]')!;
            expect(summary.tagName.toLowerCase()).toBe("component-messages");
            expect(summary.closest("component-tabs")).toBeNull();
            expect((workflow as any)._NODE_SETTINGS_TABS.get("prop_tabSelected")).toBe("public");
            confirm.click();
            expect(checkConfig).toHaveBeenCalledOnce();
            expect(checkForms).toHaveBeenCalledOnce();
            expect(summary.textContent).toContain("Config: config-invalid");
            expect(summary.textContent).toContain("Forms: form-invalid");
            expect(summary.textContent).toContain("Use only lowercase English letters");
            expect(popup.isConnected).toBe(true);
            expect(workflow.call_getSchema()).toEqual(before);

            tables.config.call_setData([{id: "host", label: "Host", name: "host", type: "text"}]);
            confirm.click();
            expect(summary.textContent).not.toContain("config-invalid");
            expect(summary.textContent).toContain("Forms: form-invalid");
            expect(popup.isConnected).toBe(true);
            expect(workflow.call_getSchema()).toEqual(before);

            tables.forms.call_setData([{id: "email", label: "Email", name: "email", type: "INPUT"}]);
            const messages = (workflow as any)._NODE_SETTINGS_MESSAGES;
            const dispose = vi.spyOn(messages, "dispose");
            confirm.click();
            expect(popup.isConnected).toBe(false);
            expect(dispose).toHaveBeenCalled();
            expect(workflow.call_getSchema().nodes[0]).toMatchObject({
                config: [{id: "host", label: "Host", name: "host", type: "text"}],
                forms: [{id: "email", label: "Email", name: "email", type: "INPUT"}],
            });
        } finally {workflow.dispose();}
    });

    it("renders saved Start form rows as a RUN CustomForm with defaults, options, and required validation", async () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        try {
            workflow.call_setSchema({nodes: [{id: "start", type: "start", title: "Registration", x: 100, y: 100}], routes: []});
            const root = workflow.getElement();
            root.querySelector('[data-workflow-node]')!.dispatchEvent(new MouseEvent("click", {bubbles: true}));
            root.querySelector<HTMLButtonElement>('[data-workflow-node-menu] button[aria-label="Stage settings"]')!.click();
            (workflow as any)._NODE_FIELD_TABLES.config.call_setData([{id: "internal", label: "Internal", name: "internal", type: "text"}]);
            (workflow as any)._NODE_FIELD_TABLES.forms.call_setData([
                {id: "email", label: "Email", name: "email", type: "INPUT", component: "component_input_email", settings: JSON.stringify({
                    placeholder: "Your email", defaultValue: "demo@example.com", required: true,
                })},
                {id: "bio", label: "Biography", name: "bio", type: "TEXTAREA", settings: JSON.stringify({defaultValue: "Hello"})},
                {id: "accept", label: "Accept terms", name: "accept", type: "CHECKBOX", settings: JSON.stringify({defaultValue: false, required: true})},
                {id: "role", label: "Role", name: "role", type: "SELECT", settings: JSON.stringify({defaultValue: ["editor"], componentProperties: {
                    prop_columns: [{id: "editor", title: "Editor"}, {id: "viewer", title: "Viewer"}],
                }})},
            ]);
            const settings = document.querySelector('[data-workflow-node-window="settings"]')!;
            [...settings.querySelectorAll<HTMLButtonElement>("button")].find((button) => button.textContent?.trim() === "Confirm")!.click();
            const saved = workflow.call_getSchema();
            root.querySelector<HTMLButtonElement>('[data-workflow-bottom-toolbar] button')!.click();
            await vi.waitFor(() => expect((workflow as any)._RENDER_FORM).not.toBeNull(), {timeout: 10000});
            const form = (workflow as any)._RENDER_FORM;
            await form._FIELD_RUNTIME_PROMISE;
            await vi.waitFor(() => expect(document.querySelector<HTMLInputElement>('[data-workflow-render-window] input[name="email"]')?.value).toBe("demo@example.com"));
            const popup = document.querySelector('[data-workflow-render-window]')!;
            expect(popup.contains(form.getElement())).toBe(true);
            expect(form.get("prop_customFormMode")).toBe("RUN");
            expect(popup.querySelector<HTMLInputElement>('input[name="email"]')?.placeholder).toBe("Your email");
            expect(popup.querySelector<HTMLInputElement>('input[name="email"]')?.type).toBe("email");
            expect(popup.querySelector<HTMLTextAreaElement>('textarea[name="bio"]')?.value).toBe("Hello");
            expect(popup.querySelector('input[name="internal"]')).toBeNull();
            expect(form.call_getSchema().groups[0].fields.find((field: any) => field.name === "accept")).toMatchObject({value: false, required: true});
            await vi.waitFor(() => expect(popup.textContent).toContain("Editor"));
            const input = popup.querySelector<HTMLInputElement>('input[name="email"]')!;
            input.value = "changed@example.com";
            input.dispatchEvent(new Event("input", {bubbles: true}));
            expect(workflow.call_getSchema()).toEqual(saved);
            const popupInstance = (workflow as any)._RENDER_WINDOW;
            popupInstance.call_close();
            await vi.waitFor(() => expect(popup.querySelector('[id^="component-window-structure-"]')?.classList.contains("d-none")).toBe(true));
            root.querySelector<HTMLButtonElement>('[data-workflow-bottom-toolbar] button')!.click();
            await vi.waitFor(() => {
                expect((workflow as any)._RENDER_FORM).not.toBeNull();
                expect((workflow as any)._RENDER_FORM).not.toBe(form);
            });
            await (workflow as any)._RENDER_FORM._FIELD_RUNTIME_PROMISE;
            await vi.waitFor(() => expect(popup.querySelector<HTMLInputElement>('input[name="email"]')?.value).toBe("demo@example.com"));
            const currentForm = (workflow as any)._RENDER_FORM;
            const dispose = vi.spyOn(currentForm, "dispose");
            workflow.call_setSchema({nodes: [], routes: []});
            root.querySelector<HTMLButtonElement>('[data-workflow-bottom-toolbar] button')!.click();
            expect(dispose).toHaveBeenCalledOnce();
            expect(popup.contains(form.getElement())).toBe(false);
            expect(popup.textContent).toContain("Add a Start stage");
        } finally {workflow.dispose();}
    });

    it("shows render in the bottom sidebar, opens one window, and disposes it with the workflow", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        try {
            const toolbar = workflow.getElement().querySelector('[data-workflow-bottom-toolbar]')!;
            expect(toolbar.closest('[data-part-name="part-border-content-sidebarBottom"]')).not.toBeNull();
            const button = toolbar.querySelector<HTMLButtonElement>("button")!;
            expect(button.textContent).toContain("render");
            expect(button.type).toBe("button");
            button.click();
            const popup = document.querySelector('[data-workflow-render-window]');
            expect(popup?.textContent).toContain("render");
            button.click();
            expect(document.querySelectorAll('[data-workflow-render-window]')).toHaveLength(1);
            workflow.dispose();
            expect(popup?.isConnected).toBe(false);
        } finally {
            workflow.dispose();
        }
    });

    it("renders schema actions and opens settings from MenuMore inside the top sidebar", async () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const root = workflow.getElement();
        const toolbar = root.querySelector('[data-workflow-schema-toolbar]')!;
        expect(toolbar.closest('[data-part-name="part-border-content-sidebarTop"]')).not.toBeNull();
        expect(root.querySelector('[data-workflow-header]')).toBeNull();
        const menu = toolbar.querySelector("component-menuMore")!;
        expect(menu).not.toBeNull();
        const buttons = menu.querySelectorAll<HTMLButtonElement>("button");
        expect(buttons).toHaveLength(3);
        const download = vi.spyOn(workflow as any, "downloadSchema").mockImplementation(() => {});
        const input = toolbar.querySelector<HTMLInputElement>('input[type="file"]')!;
        const upload = vi.spyOn(input, "click").mockImplementation(() => {});
        buttons[0].click();
        buttons[1].click();
        expect(download).toHaveBeenCalledOnce();
        expect(upload).toHaveBeenCalledOnce();
        const setting = menu.querySelector<HTMLButtonElement>('button[aria-label="setting"]')!;
        await vi.waitFor(() => expect(setting.querySelector("svg")).not.toBeNull());
        setting.click();
        const popup = document.querySelector('[data-workflow-settings-window]')!;
        expect(popup.textContent).toContain("setting");
        expect(popup.querySelector('[data-workflow-settings-body]')).not.toBeNull();
        setting.click();
        expect(document.querySelectorAll('[data-workflow-settings-window]')).toHaveLength(1);
        workflow.dispose();
        expect(popup.isConnected).toBe(false);
    });

    it("exports independent JSON snapshots without previews, custom SVG, or selection state", () => {
        const content = document.createElementNS("http://www.w3.org/2000/svg", "text");
        content.textContent = "Custom content";
        const workflow = UiCategory.UI.Contents.Workflow({prop_content: content});
        const root = workflow.getElement();
        const board = root.querySelector<SVGSVGElement>("svg[data-workflow-board]")!;
        Object.defineProperty(board, "getScreenCTM", {value: () => ({inverse: () => ({})})});
        Object.defineProperty(board, "createSVGPoint", {value: () => ({
            x: 0, y: 0, matrixTransform() {return {x: this.x, y: this.y};},
        })});
        expect(workflow.call_getSchema()).toEqual({nodes: [], routes: []});
        for (const [index, type] of ["start", "process", "end"].entries()) {
            root.querySelector<HTMLButtonElement>(`button[data-workflow-shape="${type}"]`)!.click();
            board.dispatchEvent(new MouseEvent("pointermove", {clientX: 400 + index * 200, clientY: 300}));
            expect(workflow.call_getSchema().nodes).toHaveLength(index);
            board.dispatchEvent(new MouseEvent("click", {clientX: 400 + index * 200, clientY: 300}));
        }
        const snapshot = workflow.call_getSchema();
        const nodes = [...board.querySelectorAll("[data-workflow-node]")];
        expect(snapshot).toEqual({
            nodes: nodes.map((node) => ({
                id: node.getAttribute("data-workflow-node"),
                type: node.getAttribute("data-workflow-node-shape"),
                stepType: node.getAttribute("data-workflow-step-type"),
                title: node.querySelector("[data-workflow-node-title]")!.textContent,
                x: Number(node.getAttribute("x")),
                y: Number(node.getAttribute("y")),
            })),
            routes: [],
        });
        expect(JSON.parse(JSON.stringify(snapshot))).toEqual(snapshot);
        nodes[0].dispatchEvent(new MouseEvent("click", {bubbles: true}));
        workflow.set("prop_zoom", 2);
        expect(workflow.call_getSchema()).toEqual(snapshot);
        snapshot.nodes[0].title = "Mutated snapshot";
        snapshot.nodes.splice(1);
        snapshot.routes.push({id: "fake", source: "fake", target: "fake"});
        expect(workflow.call_getSchema().nodes).toHaveLength(3);
        expect(workflow.call_getSchema().nodes[0].title).not.toBe("Mutated snapshot");
        expect(workflow.call_getSchema().routes).toEqual([]);
        workflow.dispose();
    });

    it("renders an SVG board and forwards reactive SVG content", () => {
        const content = document.createElementNS("http://www.w3.org/2000/svg", "text");
        content.textContent = "SVG board";
        const workflow = UiCategory.UI.Contents.Workflow({prop_content: content, prop_zoom: 1.5});
        const root = workflow.getElement() as HTMLElement;

        expect(root.tagName.toLowerCase()).toBe("component-workflow");
        expect(root.querySelectorAll("component-mouse-scroller")).toHaveLength(1);
        expect(root.querySelector('[data-part-name="part-mouse-scroller"]')).not.toBeNull();
        expect(root.querySelector("svg[data-workflow-board]")).not.toBeNull();
        expect(root.textContent).toContain("SVG board");
        expect(root.style.width).toBe("calc(100vw - 100px)");
        expect(root.style.height).toBe("calc(100dvh - 100px)");
        expect(root.style.margin).toBe("auto");

        const updated = document.createElementNS("http://www.w3.org/2000/svg", "text");
        updated.textContent = "Updated SVG";
        workflow.set("prop_content", updated);
        expect(root.textContent).toContain("Updated SVG");
        workflow.dispose();
        workflow.dispose();
    });

    it("rejects HTML, canvas and foreignObject board content", () => {
        for (const content of [document.createElement("div"), document.createElement("canvas"), "HTML"]) {
            expect(() => UiCategory.UI.Contents.Workflow({prop_content: content as any})).toThrow(TypeError);
        }
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "foreignObject"));
        expect(() => UiCategory.UI.Contents.Workflow({prop_content: svg})).toThrow(TypeError);
        const workflow = UiCategory.UI.Contents.Workflow();
        expect(() => workflow.set("prop_content", document.createElement("div") as any)).toThrow(TypeError);
        expect(workflow.getElement().querySelector("svg[data-workflow-board] div")).toBeNull();
        workflow.dispose();
    });

    it("places selected SVG shapes using board coordinates and ignores pan gestures", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const root = workflow.getElement();
        const board = root.querySelector<SVGSVGElement>("svg[data-workflow-board]")!;
        // Simulate a board zoomed to 2x and offset by (100, 50).
        Object.defineProperty(board, "getScreenCTM", {value: () => ({inverse: () => ({})})});
        Object.defineProperty(board, "createSVGPoint", {value: () => ({
            x: 0, y: 0,
            matrixTransform() {return {x: (this.x - 100) / 2, y: (this.y - 50) / 2};},
        })});
        const click = () => board.dispatchEvent(new MouseEvent("click", {bubbles: true, clientX: 500, clientY: 350}));
        click();
        expect(board.querySelectorAll("[data-workflow-node]")).toHaveLength(0);
        for (const shape of ["start", "process", "end"]) {
            root.querySelector<HTMLButtonElement>(`button[data-workflow-shape="${shape}"]`)!.click();
            click();
        }
        const nodes = [...board.querySelectorAll("[data-workflow-node]")];
        expect(nodes).toHaveLength(3);
        expect(nodes[0].getAttribute("x")).toBe("152");
        expect(nodes[0].getAttribute("y")).toBe("114");
        expect(nodes.map((node) => node.getAttribute("data-workflow-node-shape"))).toEqual(["start", "linear", "end"]);
        expect(nodes.map((node) => node.querySelectorAll('[data-workflow-port="receiver"]').length)).toEqual([0, 1, 1]);
        expect(nodes.map((node) => node.querySelectorAll('[data-workflow-port="sender"]').length)).toEqual([1, 1, 0]);
        for (const node of nodes) {
            const sender = node.querySelector('[data-workflow-port="sender"]');
            if (sender) {
                expect(sender.localName).toBe("circle");
                expect(sender.getAttribute("cx")).toBe("59");
            }
            for (const receiver of node.querySelectorAll('[data-workflow-port="receiver"]')) {
                expect(receiver.localName).toBe("circle");
                expect(receiver.getAttribute("cx")).toBe("5");
            }
        }
        expect(root.querySelector('[data-workflow-shape-item] [data-workflow-port]')).toBeNull();
        expect(nodes.map((node) => node.querySelector("[data-workflow-node-title]")?.textContent)).toEqual([
            "Start", "process", "End",
        ]);
        expect(nodes.every((node) => node.querySelector("[data-workflow-node-title]")?.getAttribute("font-weight") === "bold")).toBe(true);
        expect(nodes.every((node) => node.firstElementChild?.getAttribute("stroke") === "var(--primaryColor1)")).toBe(true);
        expect([...board.querySelectorAll("*")].every((node) => node.namespaceURI === "http://www.w3.org/2000/svg")).toBe(true);
        board.dispatchEvent(new MouseEvent("pointerdown", {bubbles: true, clientX: 400, clientY: 350}));
        board.dispatchEvent(new MouseEvent("pointermove", {bubbles: true, clientX: 500, clientY: 350}));
        click();
        expect(board.querySelectorAll("[data-workflow-node]")).toHaveLength(3);
        nodes[0].dispatchEvent(new MouseEvent("click", {bubbles: true, clientX: 500, clientY: 350}));
        expect(board.querySelectorAll("[data-workflow-node]")).toHaveLength(3);
        workflow.set("prop_content", null);
        expect(board.querySelectorAll("[data-workflow-node]")).toHaveLength(3);
        workflow.dispose();
    });

    it("allows only one start node and removes it from the palette after placement", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const root = workflow.getElement();
        const board = root.querySelector<SVGSVGElement>("svg[data-workflow-board]")!;
        const start = root.querySelector<HTMLButtonElement>('button[data-workflow-shape="start"]')!;
        Object.defineProperty(board, "getScreenCTM", {value: () => ({inverse: () => ({})})});
        Object.defineProperty(board, "createSVGPoint", {value: () => ({
            x: 0, y: 0, matrixTransform() {return {x: this.x, y: this.y};},
        })});
        const click = () => board.dispatchEvent(new MouseEvent("click", {clientX: 400, clientY: 300}));

        start.click();
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape"}));
        expect(root.querySelector('[data-workflow-shape-item="start"]')).not.toBeNull();
        start.click();
        click();
        expect(board.querySelectorAll('[data-workflow-node-shape="start"]')).toHaveLength(1);
        expect(root.querySelector('[data-workflow-shape-item="start"]')).toBeNull();
        expect(root.querySelector('button[data-workflow-shape="start"]')).toBeNull();

        start.click();
        expect(workflow.get("prop_workflowSelectedShape")).toBeNull();
        workflow.set("prop_workflowSelectedShape", "start");
        expect(workflow.get("prop_workflowSelectedShape")).toBeNull();
        click();
        expect(board.querySelectorAll('[data-workflow-node-shape="start"]')).toHaveLength(1);

        const linear = root.querySelector<HTMLButtonElement>('button[data-workflow-shape="process"]')!;
        for (let i = 0; i < 2; i++) {
            linear.click();
            click();
        }
        expect(board.querySelectorAll('[data-workflow-node-shape="linear"]')).toHaveLength(2);
        expect(linear.getAttribute("aria-pressed")).toBe("false");
        expect(root.querySelector('button[data-workflow-shape="process"]')).not.toBeNull();

        const second = UiCategory.UI.Contents.Workflow();
        expect(second.getElement().querySelector('button[data-workflow-shape="start"]')).not.toBeNull();
        second.dispose();
        workflow.dispose();
    });

    it("selects board nodes with a secondary dashed SVG border and exits selection", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const root = workflow.getElement();
        const board = root.querySelector<SVGSVGElement>("svg[data-workflow-board]")!;
        Object.defineProperty(board, "getScreenCTM", {value: () => ({inverse: () => ({})})});
        Object.defineProperty(board, "createSVGPoint", {value: () => ({
            x: 0, y: 0, matrixTransform() {return {x: this.x, y: this.y};},
        })});
        for (const shape of ["start", "process"]) {
            root.querySelector<HTMLButtonElement>(`button[data-workflow-shape="${shape}"]`)!.click();
            board.dispatchEvent(new MouseEvent("click", {clientX: 400, clientY: 300}));
        }
        const nodes = [...board.querySelectorAll<SVGSVGElement>("[data-workflow-node]")];
        const select = (index: number) => nodes[index].querySelector("[data-workflow-node-hit-area]")!
            .dispatchEvent(new MouseEvent("click", {bubbles: true}));
        select(0);
        expect(workflow.get("prop_workflowSelectedNode")).toBe(nodes[0].getAttribute("data-workflow-node"));
        expect(board.getAttribute("data-workflow-mode")).toBe("selection");
        const border = nodes[0].querySelector("[data-workflow-selection-border]")!;
        expect(border.localName).toBe("rect");
        expect(border.getAttribute("stroke")).toBe("var(--secondaryColor1)");
        expect(border.getAttribute("stroke-dasharray")).toBe("4 3");
        select(1);
        expect(nodes[0].querySelector("[data-workflow-selection-border]")).toBeNull();
        expect(nodes[1].querySelector("[data-workflow-selection-border]")).not.toBeNull();
        expect(board.querySelectorAll("[data-workflow-selection-border]")).toHaveLength(1);
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape"}));
        expect(workflow.get("prop_workflowSelectedNode")).toBeNull();
        expect(board.getAttribute("data-workflow-mode")).toBe("idle");
        select(0);
        board.dispatchEvent(new MouseEvent("click"));
        expect(board.querySelector("[data-workflow-selection-border]")).toBeNull();
        select(0);
        root.querySelector<HTMLButtonElement>('button[data-workflow-shape="end"]')!.click();
        expect(workflow.get("prop_workflowSelectedNode")).toBeNull();
        expect(board.getAttribute("data-workflow-mode")).toBe("placement");
        expect(board.querySelectorAll("[data-workflow-node]")).toHaveLength(2);
        workflow.dispose();
    });

    it("expands the SVG to the right and bottom when panning and placing beyond its initial size", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const root = workflow.getElement();
        const board = root.querySelector<SVGSVGElement>("svg[data-workflow-board]")!;
        const viewport = root.querySelector<HTMLElement>(".ms-scroller-hidden")!;
        let offsetX = 1800;
        let offsetY = 1000;
        Object.defineProperty(viewport, "getBoundingClientRect", {value: () => ({
            left: 0, top: 0, right: 800, bottom: 600, width: 800, height: 600,
        })});
        Object.defineProperty(board, "getScreenCTM", {value: () => ({inverse: () => ({})})});
        Object.defineProperty(board, "createSVGPoint", {value: () => ({
            x: 0, y: 0,
            matrixTransform() {return {x: this.x / 2 + offsetX, y: this.y / 2 + offsetY};},
        })});
        viewport.dispatchEvent(new Event("scroll"));
        expect(board.getAttribute("width")).toBe("3200");
        expect(board.getAttribute("height")).toBe("2400");
        expect(board.getAttribute("viewBox")).toBe("0 0 3200 2400");

        offsetX = 4000;
        offsetY = 3000;
        root.querySelector<HTMLButtonElement>('button[data-workflow-shape="process"]')!.click();
        board.dispatchEvent(new MouseEvent("pointermove", {clientX: 400, clientY: 300}));
        const preview = board.querySelector("[data-workflow-preview]")!;
        expect(preview.getAttribute("x")).toBe("4152");
        expect(preview.getAttribute("y")).toBe("3114");
        board.dispatchEvent(new MouseEvent("click", {clientX: 400, clientY: 300}));
        const node = board.querySelector("[data-workflow-node]")!;
        expect(node.getAttribute("x")).toBe("4152");
        expect(node.getAttribute("y")).toBe("3114");
        expect(board.getAttribute("viewBox")).toBe("0 0 4800 4000");
        offsetX = 0;
        offsetY = 0;
        viewport.dispatchEvent(new Event("scroll"));
        expect(board.getAttribute("viewBox")).toBe("0 0 4800 4000");
        workflow.dispose();
    });

    it("keeps node clicks out of the panner and captures the board only after a drag starts", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        try {
            workflow.call_setSchema({nodes: [{id: "stage", type: "linear", title: "Review", x: 100, y: 100}], routes: []});
            const board = workflow.getElement().querySelector<SVGSVGElement>("svg[data-workflow-board]")!;
            const hit = board.querySelector("[data-workflow-node-hit-area]")!;
            Object.defineProperty(board, "getScreenCTM", {value: () => ({inverse: () => ({})})});
            Object.defineProperty(board, "createSVGPoint", {value: () => ({
                x: 0, y: 0, matrixTransform() {return {x: this.x, y: this.y};},
            })});
            const capture = vi.fn();
            Object.defineProperty(board, "setPointerCapture", {value: capture});
            const panStart = vi.fn();
            board.parentElement!.addEventListener("pointerdown", panStart);
            const pointer = (target: Element, type: string, x: number, y: number) => {
                const event = new MouseEvent(type, {bubbles: true, cancelable: true, clientX: x, clientY: y});
                Object.defineProperty(event, "pointerId", {value: 1});
                target.dispatchEvent(event);
            };
            pointer(hit, "pointerdown", 120, 120);
            expect(panStart).not.toHaveBeenCalled();
            pointer(hit, "pointerup", 120, 120);
            hit.dispatchEvent(new MouseEvent("click", {bubbles: true, clientX: 120, clientY: 120}));
            expect(workflow.get("prop_workflowSelectedNode")).toBe("stage");

            pointer(hit, "pointerdown", 120, 120);
            pointer(hit, "pointermove", 122, 122);
            expect(capture).not.toHaveBeenCalled();
            pointer(hit, "pointerup", 122, 122);
            hit.dispatchEvent(new MouseEvent("click", {bubbles: true, clientX: 122, clientY: 122}));
            expect(workflow.get("prop_workflowSelectedNode")).toBe("stage");

            pointer(hit, "pointerdown", 120, 120);
            pointer(hit, "pointermove", 140, 130);
            expect(capture).toHaveBeenCalledExactlyOnceWith(1);
            pointer(board, "pointerup", 140, 130);
            board.dispatchEvent(new MouseEvent("click", {bubbles: true, clientX: 140, clientY: 130}));
            expect(workflow.get("prop_workflowSelectedNode")).toBe("stage");

            pointer(board, "pointerdown", 300, 300);
            expect(panStart).toHaveBeenCalledTimes(1);
        } finally {workflow.dispose();}
    });

    it("selects and moves a start node through its SVG hit area", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        try {
            workflow.call_setSchema({nodes: [{id: "start", type: "start", title: "Start", x: 100, y: 100}], routes: []});
            const board = workflow.getElement().querySelector<SVGSVGElement>("svg[data-workflow-board]")!;
            const node = board.querySelector<SVGSVGElement>('[data-workflow-node-shape="start"]')!;
            const hit = node.querySelector<SVGRectElement>("[data-workflow-node-hit-area]")!;
            Object.defineProperty(board, "getScreenCTM", {value: () => ({inverse: () => ({})})});
            Object.defineProperty(board, "createSVGPoint", {value: () => ({
                x: 0, y: 0, matrixTransform() {return {x: this.x, y: this.y};},
            })});
            const pointer = (target: Element, type: string, x: number, y: number) => {
                const event = new MouseEvent(type, {bubbles: true, cancelable: true, clientX: x, clientY: y});
                Object.defineProperty(event, "pointerId", {value: 1});
                target.dispatchEvent(event);
            };
            hit.dispatchEvent(new MouseEvent("click", {bubbles: true}));
            expect(workflow.get("prop_workflowSelectedNode")).toBe("start");
            expect(node.querySelector("[data-workflow-selection-border]")).not.toBeNull();

            pointer(hit, "pointerdown", 120, 120);
            pointer(board, "pointermove", 220, 180);
            pointer(board, "pointerup", 220, 180);
            expect(node.getAttribute("x")).toBe("200");
            expect(node.getAttribute("y")).toBe("160");
            expect(workflow.get("prop_workflowSelectedNode")).toBe("start");
        } finally {workflow.dispose();}
    });

    it("drags a selected node in zoomed board coordinates without panning or losing selection", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const root = workflow.getElement();
        const board = root.querySelector<SVGSVGElement>("svg[data-workflow-board]")!;
        Object.defineProperty(board, "getScreenCTM", {value: () => ({inverse: () => ({})})});
        Object.defineProperty(board, "createSVGPoint", {value: () => ({
            x: 0, y: 0, matrixTransform() {return {x: this.x / 2, y: this.y / 2};},
        })});
        root.querySelector<HTMLButtonElement>('button[data-workflow-shape="process"]')!.click();
        board.dispatchEvent(new MouseEvent("click", {clientX: 400, clientY: 300}));
        const node = board.querySelector<SVGSVGElement>("[data-workflow-node]")!;
        const hitArea = node.querySelector("[data-workflow-node-hit-area]")!;
        hitArea.dispatchEvent(new MouseEvent("click", {bubbles: true}));
        const pointer = (target: Element, type: string, x: number, y: number) => {
            const event = new MouseEvent(type, {bubbles: true, cancelable: true, clientX: x, clientY: y});
            Object.defineProperty(event, "pointerId", {value: 1});
            target.dispatchEvent(event);
        };
        pointer(hitArea, "pointerdown", 420, 320);
        pointer(board, "pointermove", 620, 420);
        expect(node.getAttribute("x")).toBe("252");
        expect(node.getAttribute("y")).toBe("164");
        expect(workflow.get("prop_scrollLeft")).toBe(0);
        expect(workflow.get("prop_scrollTop")).toBe(0);
        pointer(board, "pointerup", 620, 420);
        board.dispatchEvent(new MouseEvent("click", {clientX: 620, clientY: 420}));
        expect(board.getAttribute("data-workflow-mode")).toBe("selection");
        expect(node.querySelectorAll("[data-workflow-selection-border]")).toHaveLength(1);
        pointer(hitArea, "pointerdown", 620, 420);
        pointer(board, "pointermove", -1000, -1000);
        expect(node.getAttribute("x")).toBe("0");
        expect(node.getAttribute("y")).toBe("0");
        pointer(board, "pointercancel", -1000, -1000);
        pointer(board, "pointermove", 1000, 1000);
        expect(node.getAttribute("x")).toBe("0");
        expect(board.querySelectorAll("[data-workflow-node]")).toHaveLength(1);
        workflow.dispose();
    });

    it("opens node settings and deletes only after confirmation from the selected node menu", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const root = workflow.getElement();
        document.body.appendChild(root);
        const board = root.querySelector<SVGSVGElement>("svg[data-workflow-board]")!;
        Object.defineProperty(board, "getScreenCTM", {value: () => ({inverse: () => ({})})});
        Object.defineProperty(board, "createSVGPoint", {value: () => ({
            x: 0, y: 0, matrixTransform() {return {x: this.x, y: this.y};},
        })});
        root.querySelector<HTMLButtonElement>('button[data-workflow-shape="start"]')!.click();
        board.dispatchEvent(new MouseEvent("click", {clientX: 400, clientY: 300}));
        const node = board.querySelector("[data-workflow-node]")!;
        node.dispatchEvent(new MouseEvent("click", {bubbles: true}));
        const menu = root.querySelector("[data-workflow-node-menu]")!;
        expect(menu.querySelector("component-menumore")).not.toBeNull();
        menu.querySelector<HTMLButtonElement>('[aria-label="Stage settings"]')!.click();
        expect(document.querySelector('[data-workflow-node-window="settings"] component-window')).toBeNull();
        expect(document.querySelector('[data-workflow-node-window="settings"]')?.tagName.toLowerCase()).toBe("component-window");
        const settings = document.querySelector('[data-workflow-node-window="settings"]')!;
        expect(settings.textContent).toContain("Stage settings: Start");
        expect((workflow as any)._NODE_WINDOW.get("prop_isFullSize")).toBe(true);
        const windowStructure = settings.querySelector<HTMLElement>('[id^="component-window-structure-"]');
        expect(windowStructure).not.toBeNull();
        expect(windowStructure!.classList.contains("d-none")).toBe(false);
        expect(settings.querySelector("component-tabs")).not.toBeNull();
        expect(settings.textContent).toContain("Config");
        expect(settings.textContent).toContain("Forms");
        expect(settings.textContent).toContain("Public");
        const titleInput = settings.querySelector<HTMLInputElement>("[data-workflow-title-input] input")!;
        expect(titleInput.value).toBe("Start");
        titleInput.value = "Cancelled title";
        titleInput.dispatchEvent(new Event("input", {bubbles: true}));
        const cancelledDescription = settings.querySelector<HTMLTextAreaElement>("[data-workflow-description-input] textarea")!;
        cancelledDescription.value = "Cancelled description";
        cancelledDescription.dispatchEvent(new Event("input", {bubbles: true}));
        const clickSettingsButton = (text: string) => {
            const popup = document.querySelector('[data-workflow-node-window="settings"]')!;
            const button = [...popup.querySelectorAll<HTMLButtonElement>("button")].find((button) => button.textContent?.trim() === text);
            expect(button).toBeDefined();
            button!.click();
        };
        clickSettingsButton("Cancel");
        expect(node.querySelector("[data-workflow-node-title]")?.textContent).toBe("Start");
        menu.querySelector<HTMLButtonElement>('[aria-label="Stage settings"]')!.click();
        const savedInput = document.querySelector<HTMLInputElement>("[data-workflow-title-input] input")!;
        expect(savedInput.value).toBe("Start");
        const descriptionInput = document.querySelector<HTMLTextAreaElement>("[data-workflow-description-input] textarea")!;
        expect(descriptionInput.value).toBe("");
        descriptionInput.value = "توضیحات مرحله\nخط دوم";
        descriptionInput.dispatchEvent(new Event("input", {bubbles: true}));
        savedInput.value = "My stage";
        savedInput.dispatchEvent(new Event("input", {bubbles: true}));
        expect(node.querySelector("[data-workflow-node-title]")?.textContent).toBe("Start");
        clickSettingsButton("Confirm");
        expect(node.querySelector("[data-workflow-node-title]")?.textContent).toBe("My stage");
        expect(workflow.call_getSchema().nodes[0].title).toBe("My stage");
        expect(workflow.call_getSchema().nodes[0].description).toBe("توضیحات مرحله\nخط دوم");
        expect(validateWorkflowSchema(workflow.call_getSchema()).nodes[0].description).toBe("توضیحات مرحله\nخط دوم");
        expect(() => validateWorkflowSchema({nodes: [{...workflow.call_getSchema().nodes[0], description: 42}], routes: []})).toThrow();
        expect(node.getAttribute("aria-label")).toBe("My stage");
        try {
            CoreLanguage.App.setLocale(CoreLanguage.Locale.Fa);
            expect(node.querySelector("[data-workflow-node-title]")?.textContent).toBe("My stage");
        } finally {
            CoreLanguage.App.setLocale(CoreLanguage.Locale.En);
        }
        menu.querySelector<HTMLButtonElement>('[aria-label="Stage settings"]')!.click();
        expect(document.querySelector<HTMLInputElement>("[data-workflow-title-input] input")!.value).toBe("My stage");
        expect(document.querySelector<HTMLTextAreaElement>("[data-workflow-description-input] textarea")!.value).toBe("توضیحات مرحله\nخط دوم");
        expect(workflow.get("prop_workflowSelectedNode")).toBe(node.getAttribute("data-workflow-node"));

        const deleteButton = menu.querySelector<HTMLButtonElement>('[aria-label="Delete stage"]')!;
        const clickDialogButton = (text: string) => {
            const popup = document.querySelector('[data-workflow-node-window="delete"]')!;
            const button = [...popup.querySelectorAll<HTMLButtonElement>("button")].find((button) => button.textContent?.trim() === text);
            expect(button).toBeDefined();
            button!.click();
        };
        deleteButton.click();
        expect(document.querySelector('[data-workflow-node-window="delete"]')?.tagName.toLowerCase()).toBe("component-window-confirm");
        expect(board.contains(node)).toBe(true);
        clickDialogButton("Cancel");
        expect(board.contains(node)).toBe(true);
        expect(workflow.call_getSchema().nodes).toHaveLength(1);
        deleteButton.click();
        clickDialogButton("Delete");
        expect(board.contains(node)).toBe(false);
        expect(workflow.call_getSchema()).toEqual({nodes: [], routes: []});
        expect(workflow.get("prop_workflowSelectedNode")).toBeNull();
        expect(root.querySelector('button[data-workflow-shape="start"]')).not.toBeNull();
        expect((menu as HTMLElement).style.display).toBe("none");
        workflow.dispose();
        root.remove();
        expect(document.querySelector("[data-workflow-node-window]")).toBeNull();
    });

    it("edits start-node fields, selects input components and persists settings across locale changes", async () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const root = workflow.getElement();
        document.body.appendChild(root);
        const board = root.querySelector<SVGSVGElement>("svg[data-workflow-board]")!;
        Object.defineProperty(board, "getScreenCTM", {value: () => ({inverse: () => ({})})});
        Object.defineProperty(board, "createSVGPoint", {value: () => ({
            x: 0, y: 0, matrixTransform() {return {x: this.x, y: this.y};},
        })});
        root.querySelector<HTMLButtonElement>('button[data-workflow-shape="start"]')!.click();
        board.dispatchEvent(new MouseEvent("click", {clientX: 400, clientY: 300}));
        const node = board.querySelector<SVGSVGElement>("[data-workflow-node]")!;
        node.dispatchEvent(new MouseEvent("click", {bubbles: true}));
        root.querySelector<HTMLButtonElement>('[data-workflow-node-menu] button[aria-label="Stage settings"]')!.click();

        const settings = document.querySelector<HTMLElement>('[data-workflow-node-window="settings"]')!;
        const configTable = settings.querySelector<HTMLElement>('[data-workflow-fields="config"] component-table-edit')!;
        const formsTable = settings.querySelector<HTMLElement>('[data-workflow-fields="forms"] component-table-edit')!;
        expect(configTable).not.toBeNull();
        expect(formsTable).not.toBeNull();
        configTable.querySelector<HTMLElement>("[data-table-edit-add] [data-part-name='part-border']")!.click();
        formsTable.querySelector<HTMLElement>("[data-table-edit-add] [data-part-name='part-border']")!.click();

        const editCell = (table: Element, column: string, value: string) => {
            const input = table.querySelector<HTMLInputElement>(`[data-table-edit-column="${column}"] input`)!;
            input.value = value;
            input.dispatchEvent(new Event("input", {bubbles: true}));
        };
        editCell(configTable, "label", "User ID");
        editCell(configTable, "name", "user_id");
        editCell(formsTable, "label", "Email address");
        editCell(formsTable, "name", "email");
        for (const [section, table] of [["config", configTable], ["forms", formsTable]] as const) {
            (workflow as any)._NODE_SETTINGS_TABS.set("prop_tabSelected", section);
            const nameInput = table.querySelector<HTMLInputElement>('[data-table-edit-column="name"] input')!;
            nameInput.focus();
            await vi.waitFor(() => expect(document.querySelector('[data-table-edit-validation-popup] component-validate')?.textContent)
                .toContain("Use only lowercase English letters"));
            const panel = document.querySelector<HTMLElement>('[data-table-edit-validation-popup] [data-part-name="part-position"]')!;
            const windowZIndex = Math.max(...[...settings.querySelectorAll("*")].map((element) => Number(getComputedStyle(element).zIndex) || 0));
            expect(Number(getComputedStyle(panel).zIndex)).toBeGreaterThan(windowZIndex);
            nameInput.blur();
            expect(document.querySelector("[data-table-edit-validation-popup]")).toBeNull();
        }
        const confirmSettings = [...settings.querySelectorAll<HTMLButtonElement>("button")]
            .find((button) => button.textContent?.trim() === "Confirm")!;
        for (const table of [configTable, formsTable]) {
            for (const invalid of ["userId", "نام", "user name", "user-name", "user.name", "user@name", "user\tname", "user۱"]) {
                editCell(table, "name", invalid);
                expect(table.querySelector('[data-table-edit-column="name"] input')?.getAttribute("aria-invalid")).toBe("true");
                expect(table.textContent).toContain("Use only lowercase English letters");
                confirmSettings.click();
                expect(document.querySelector('[data-workflow-node-window="settings"]')).toBe(settings);
                expect(workflow.call_getSchema().nodes[0].config ?? []).toEqual([]);
                expect(workflow.call_getSchema().nodes[0].forms ?? []).toEqual([]);
            }
            for (const valid of ["user_name", "user_123", "_name", "email"]) {
                editCell(table, "name", valid);
                expect(table.querySelector('[data-table-edit-column="name"] input')?.getAttribute("aria-invalid")).toBe("false");
            }
        }
        editCell(configTable, "name", "user_id");
        editCell(formsTable, "name", "email");
        const componentCell = formsTable.querySelector<HTMLElement>('[data-table-edit-column="component"]')!;
        expect(componentCell).not.toBeNull();
        const componentOptions = (workflow as any)._NODE_FIELD_TABLES.forms.get("prop_columns")
            .find((column: {id: string}) => column.id === "component").options as Array<{id: string}>;
        expect(componentOptions.length).toBeGreaterThan(10);
        expect(componentOptions.every(({id}) => id.startsWith("component_input") || id === "component_select_custom_simple")).toBe(true);
        componentCell.querySelector<HTMLElement>('[data-part-name="part-select-custom-simple-header"]')!.click();
        await vi.waitFor(() => expect(componentCell.querySelectorAll('[data-part-name="part-select-custom-simple-option"]').length).toBeGreaterThan(10));
        const emailOption = [...componentCell.querySelectorAll('[data-part-name="part-select-custom-simple-option"]')]
            .find((option) => option.textContent?.includes("componentInputEmail"))!;
        emailOption.querySelector<HTMLElement>('[data-part-name="part-border"]')!.click();

        const settingsButton = configTable.querySelector<HTMLElement>('[title="Field settings"]')!;
        expect(settingsButton.querySelector("svg")).not.toBeNull();
        settingsButton.click();
        const fieldWindow = document.querySelector<HTMLElement>('[data-workflow-field-settings-window="config"]')!;
        expect(fieldWindow).not.toBeNull();
        const placeholder = fieldWindow.querySelector<HTMLInputElement>('[data-workflow-field-setting="placeholder"]')!;
        placeholder.value = "Enter an ID";
        fieldWindow.querySelector<HTMLInputElement>('[data-workflow-field-setting="required"]')!.checked = true;
        await vi.waitFor(() => expect(fieldWindow.querySelector('[data-workflow-field-setting="defaultValue"] component-input')).not.toBeNull());
        await vi.waitFor(() => expect(fieldWindow.querySelector('[data-workflow-field-setting="options"] component-input-checkbox')).not.toBeNull());
        const defaultInput = fieldWindow.querySelector<HTMLInputElement>('[data-workflow-field-setting="defaultValue"] input')!;
        defaultInput.value = "user-42";
        defaultInput.dispatchEvent(new Event("input", {bubbles: true}));
        const disabledLabel = CoreLanguage.App.translate(InputKeys.category.components.input.props.isDisable.name).get();
        const disabledOption = [...fieldWindow.querySelectorAll<HTMLElement>('[data-workflow-field-setting="options"] component-input-checkbox')]
            .find((option) => option.querySelector('[data-part-name="part-main-title"]')?.textContent === disabledLabel)!;
        disabledOption.querySelector<HTMLElement>('[data-part-name="part-main-title"]')!.click();
        expect(fieldWindow.querySelector<HTMLInputElement>('[data-workflow-field-setting="defaultValue"] input')!.value).toBe("user-42");
        expect(fieldWindow.querySelector<HTMLInputElement>('[data-workflow-field-setting="defaultValue"] input')!.disabled).toBe(true);
        try {
            CoreLanguage.App.setLocale(CoreLanguage.Locale.Fa);
            expect(settings.textContent).toContain("تنظیمات مرحله: Start");
            expect(settings.textContent).toContain("پیکربندی");
            expect(settings.textContent).toContain("کامپوننت ورودی");
            expect(fieldWindow.textContent).toContain("متن راهنما");
            expect(fieldWindow.textContent).toContain("تأیید");
            expect(fieldWindow.querySelector<HTMLInputElement>('[data-workflow-field-setting="placeholder"]')!.value).toBe("Enter an ID");
            expect(configTable.querySelector<HTMLInputElement>('[data-table-edit-column="label"] input')!.value).toBe("User ID");
        } finally {
            CoreLanguage.App.setLocale(CoreLanguage.Locale.En);
        }
        [...fieldWindow.querySelectorAll<HTMLButtonElement>("button")]
            .find((button) => button.textContent?.trim() === "Confirm")!.click();

        const confirm = [...settings.querySelectorAll<HTMLButtonElement>("button")]
            .find((button) => button.textContent?.trim() === "Confirm")!;
        confirm.click();
        const schema = workflow.call_getSchema();
        expect(schema.nodes[0].config).toEqual([{
            id: expect.any(String), label: "User ID", name: "user_id", type: "text", component: "component_input",
            settings: {placeholder: "Enter an ID", defaultValue: "user-42", required: true, componentProperties: {prop_isDisable: true}},
        }]);
        expect(schema.nodes[0].forms).toMatchObject([{label: "Email address", name: "email", type: "INPUT", component: "component_input_email"}]);

        workflow.call_setSchema(schema);
        expect(workflow.call_getSchema()).toEqual(schema);
        const importedNode = board.querySelector("[data-workflow-node]")!;
        importedNode.dispatchEvent(new MouseEvent("click", {bubbles: true}));
        root.querySelector<HTMLButtonElement>('[data-workflow-node-menu] button[aria-label="Stage settings"]')!.click();
        expect(document.querySelector('[data-workflow-fields="forms"] [data-table-edit-column="component"]')?.textContent).toContain("componentInputEmail");
        workflow.dispose();
        root.remove();
    });

    it.each(["config", "forms"] as const)("edits boolean defaults with the selected checkbox in %s and cleans up on cancel", async (section) => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const save = vi.fn();
        const row = {id: "enabled", name: "enabled", label: "Enabled", type: "boolean", component: "component_input_check_box"};
        try {
            (workflow as any).openFieldSettingsWindow(section, row.id, JSON.stringify({defaultValue: false}), save, row);
            const popup = document.querySelector<HTMLElement>(`[data-workflow-field-settings-window="${section}"]`)!;
            await vi.waitFor(() => expect(popup.querySelector('[data-workflow-field-setting="defaultValue"] component-input-checkbox')).not.toBeNull());
            popup.querySelector<HTMLElement>('[data-workflow-field-setting="defaultValue"] [data-part-name="part-main-title"]')!.click();
            [...popup.querySelectorAll<HTMLButtonElement>("button")].find((button) => button.textContent?.trim() === "Confirm")!.click();
            expect(JSON.parse(save.mock.calls[0][0]).defaultValue).toBe(true);
            expect(document.body.contains(popup)).toBe(false);

            (workflow as any).openFieldSettingsWindow(section, row.id, save.mock.calls[0][0], save, row);
            const canceled = document.querySelector<HTMLElement>(`[data-workflow-field-settings-window="${section}"]`)!;
            [...canceled.querySelectorAll<HTMLButtonElement>("button")].find((button) => button.textContent?.trim() === "Cancel")!.click();
            expect(save).toHaveBeenCalledOnce();
            expect(document.body.contains(canceled)).toBe(false);
        } finally {
            workflow.dispose();
        }
    });

    it("round-trips structured field properties and defaults without sharing nested values", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const schema = {
            nodes: [{id: "start", type: "start", title: "Start", x: 0, y: 0, forms: [{
                id: "roles", label: "Roles", name: "roles", type: "SELECT", component: "component_input_list_selector",
                settings: {defaultValue: ["admin"], componentProperties: {prop_columns: [{id: "admin", title: "Admin"}]}},
            }]}], routes: [],
        };
        try {
            const validated = validateWorkflowSchema(schema);
            expect(validated).toEqual(schema);
            workflow.call_setSchema(validated);
            expect(workflow.call_getSchema()).toEqual(schema);
            (validated.nodes[0].forms![0].settings!.defaultValue as string[]).push("staff");
            expect(workflow.call_getSchema()).toEqual(schema);
            expect(schema.nodes[0].forms[0].settings.defaultValue).toEqual(["admin"]);
            const invalid = JSON.parse(JSON.stringify(schema));
            invalid.nodes[0].forms[0].settings.componentProperties.prop_columns[0].id = Infinity;
            expect(() => validateWorkflowSchema(invalid)).toThrow("Invalid workflow schema");
        } finally {
            workflow.dispose();
        }
    });

    it("confirms keyboard deletion of selected nodes without intercepting text editing or reopening dialogs", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const root = workflow.getElement();
        document.body.appendChild(root);
        const board = root.querySelector<SVGSVGElement>("svg[data-workflow-board]")!;
        Object.defineProperty(board, "getScreenCTM", {value: () => ({inverse: () => ({})})});
        Object.defineProperty(board, "createSVGPoint", {value: () => ({
            x: 0, y: 0, matrixTransform() {return {x: this.x, y: this.y};},
        })});
        const pressDelete = (target: EventTarget = document, repeat = false) => {
            const event = new KeyboardEvent("keydown", {key: "Delete", bubbles: true, cancelable: true, repeat});
            target.dispatchEvent(event);
            return event;
        };
        expect(pressDelete().defaultPrevented).toBe(false);
        root.querySelector<HTMLButtonElement>('button[data-workflow-shape="process"]')!.click();
        board.dispatchEvent(new MouseEvent("click", {clientX: 400, clientY: 300}));
        const node = board.querySelector("[data-workflow-node]")!;
        node.dispatchEvent(new MouseEvent("click", {bubbles: true}));
        for (const tag of ["input", "textarea", "select", "div"]) {
            const editor = document.createElement(tag);
            if (tag === "div") editor.setAttribute("contenteditable", "true");
            root.appendChild(editor);
            expect(pressDelete(editor).defaultPrevented).toBe(false);
            expect(document.querySelector('[data-workflow-node-window="delete"]')).toBeNull();
            editor.remove();
        }
        pressDelete(document, true);
        expect(document.querySelector('[data-workflow-node-window="delete"]')).toBeNull();
        expect(pressDelete().defaultPrevented).toBe(true);
        const popup = document.querySelector('[data-workflow-node-window="delete"]')!;
        expect(popup.tagName.toLowerCase()).toBe("component-window-confirm");
        expect(board.contains(node)).toBe(true);
        pressDelete();
        expect(document.querySelector('[data-workflow-node-window="delete"]')).toBe(popup);
        const pressDialogKey = (key: string, repeat = false) => {
            const event = new KeyboardEvent("keydown", {key, bubbles: true, cancelable: true, repeat});
            document.dispatchEvent(event);
            expect(event.defaultPrevented).toBe(true);
        };
        pressDialogKey("Enter", true);
        expect(board.contains(node)).toBe(true);
        expect(document.querySelector('[data-workflow-node-window="delete"]')).toBe(popup);
        pressDialogKey("Escape");
        expect(document.querySelector('[data-workflow-node-window="delete"]')).toBeNull();
        expect(board.contains(node)).toBe(true);
        expect(node.getAttribute("data-workflow-node-selected")).toBe("true");
        pressDelete();
        pressDialogKey("Enter");
        expect(board.contains(node)).toBe(false);
        expect(document.querySelector('[data-workflow-node-window="delete"]')).toBeNull();
        workflow.dispose();
        root.remove();
    });

    it("translates sidebar and existing stage titles when the language changes", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const root = workflow.getElement();
        const board = root.querySelector<SVGSVGElement>("svg[data-workflow-board]")!;
        Object.defineProperty(board, "getScreenCTM", {value: () => ({inverse: () => ({})})});
        Object.defineProperty(board, "createSVGPoint", {value: () => ({
            x: 0, y: 0, matrixTransform() {return {x: this.x, y: this.y};},
        })});
        const button = root.querySelector<HTMLButtonElement>('button[data-workflow-shape="process"]')!;
        button.click();
        board.dispatchEvent(new MouseEvent("click", {clientX: 400, clientY: 300}));
        const node = board.querySelector("[data-workflow-node]")!;
        node.dispatchEvent(new MouseEvent("click", {bubbles: true}));
        expect(board.getAttribute("aria-label")).toBe("Workflow board");
        expect(root.querySelector('[role="group"]')?.getAttribute("aria-label")).toBe("Workflow shapes");
        try {
            CoreLanguage.App.setLocale(CoreLanguage.Locale.Fa);
            expect(button.textContent?.trim()).toBe("پردازش");
            expect(button.getAttribute("aria-label")).toBe("پردازش");
            expect(node.querySelector("[data-workflow-node-title]")?.textContent).toBe("پردازش");
            expect(node.getAttribute("aria-label")).toBe("پردازش");
            expect(board.getAttribute("aria-label")).toBe("صفحهٔ گردش‌کار");
            expect(root.querySelector('[role="group"]')?.getAttribute("aria-label")).toBe("شکل‌های گردش‌کار");
            root.querySelector<HTMLButtonElement>('[data-workflow-node-menu] button[aria-label="حذف مرحله"]')!.click();
            const popup = document.querySelector('[data-workflow-node-window="delete"]')!;
            expect(popup.textContent).toContain("آیا مرحلهٔ «پردازش» حذف شود؟");
            CoreLanguage.App.setLocale(CoreLanguage.Locale.En);
            expect(popup.textContent).toContain("Delete stage “پردازش”?");
            expect(popup.textContent).toContain("Cancel");
            expect(root.querySelector('[data-workflow-node-menu] button[aria-label="Delete stage"]')).not.toBeNull();
            expect(button.textContent?.trim()).toBe("process");
            expect(node.querySelector("[data-workflow-node-title]")?.textContent).toBe("process");
        } finally {
            CoreLanguage.App.setLocale(CoreLanguage.Locale.En);
            workflow.dispose();
        }
    });

    it("validates optional field component identifiers and preserves older schemas", () => {
        const field = {id: "email", label: "Email", name: "email", type: "INPUT"};
        const node = {id: "start", title: "Start", type: "start", x: 0, y: 0, forms: [field]};
        const schema = {nodes: [node], routes: []};
        expect(validateWorkflowSchema(schema)).toEqual(schema);
        for (const component of [null, 42, true, {}, "", " "]) {
            expect(() => validateWorkflowSchema({nodes: [{...node, forms: [{...field, component}]}], routes: []})).toThrow();
        }
        const withComponent = {nodes: [{...node, forms: [{...field, component: "component_input_email"}]}], routes: []};
        expect(validateWorkflowSchema(JSON.parse(JSON.stringify(withComponent)))).toEqual(withComponent);
    });

    it("previews curved routes from senders and connects receivers with arrows", async () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const root = workflow.getElement();
        document.body.appendChild(root);
        const board = root.querySelector<SVGSVGElement>("svg[data-workflow-board]")!;
        Object.defineProperty(board, "getScreenCTM", {value: () => ({inverse: () => ({})})});
        Object.defineProperty(board, "createSVGPoint", {value: () => ({
            x: 0, y: 0, matrixTransform() {return {x: this.x / 2, y: this.y / 2};},
        })});
        for (const [index, shape] of ["start", "process"].entries()) {
            root.querySelector<HTMLButtonElement>(`button[data-workflow-shape="${shape}"]`)!.click();
            board.dispatchEvent(new MouseEvent("click", {clientX: 400 + index * 400, clientY: 300}));
        }
        const nodes = [...board.querySelectorAll<SVGSVGElement>("[data-workflow-node]")];
        const sender = nodes[0].querySelector<SVGElement>('[data-workflow-port="sender"]')!;
        const receiver = nodes[1].querySelector<SVGElement>('[data-workflow-port="receiver"]')!;
        const click = (element: Element) => element.dispatchEvent(new MouseEvent("click", {bubbles: true}));
        const startRoute = async () => {
            click(sender);
            await vi.waitFor(() => expect(document.querySelector('[role="option"] [data-part-name="part-border"]')).not.toBeNull());
            document.querySelector<HTMLElement>('[role="option"] [data-part-name="part-border"]')!.click();
        };
        expect(sender.style.display).toBe("");
        expect(receiver.style.display).toBe("none");
        await startRoute();
        expect(board.getAttribute("data-workflow-mode")).toBe("selectionRoute");
        expect(sender.style.display).toBe("none");
        expect(receiver.style.display).toBe("");
        board.dispatchEvent(new MouseEvent("pointermove", {clientX: 700, clientY: 400}));
        const preview = board.querySelector("[data-workflow-route-preview]")!;
        expect(preview.getAttribute("d")).toContain("C ");
        expect(preview.getAttribute("d")).toContain("350 200");
        click(receiver);
        expect(board.querySelector("[data-workflow-route-preview]")).toBeNull();
        const route = board.querySelector("[data-workflow-route]")!;
        const connectedSchema = workflow.call_getSchema();
        expect(connectedSchema.routes).toEqual([{
            id: "route-1", source: connectedSchema.nodes[0].id, target: connectedSchema.nodes[1].id,
            condition: {code: 0, title: "anyway"},
        }]);
        expect(route.getAttribute("data-workflow-route-source")).toBe(nodes[0].getAttribute("data-workflow-node"));
        expect(route.getAttribute("data-workflow-route-target")).toBe(nodes[1].getAttribute("data-workflow-node"));
        expect(route.getAttribute("d")).toContain(" L ");
        const hit = board.querySelector("[data-workflow-route-hit]")!;
        click(hit);
        expect(route.getAttribute("data-workflow-route-selected")).toBe("true");
        expect(board.getAttribute("data-workflow-mode")).toBe("selection");
        const selectionBorder = board.querySelector("[data-workflow-route-selection-border]")!;
        expect(selectionBorder.tagName.toLowerCase()).toBe("rect");
        expect(selectionBorder.hasAttribute("d")).toBe(false);
        expect(Number(selectionBorder.getAttribute("width"))).toBeGreaterThan(0);
        expect(Number(selectionBorder.getAttribute("height"))).toBe(22);
        expect(selectionBorder.getAttribute("fill")).toBe("none");
        expect((selectionBorder as SVGElement).style.pointerEvents).toBe("none");
        expect(selectionBorder.getAttribute("stroke-dasharray")).toBe("5 5");
        expect(selectionBorder.getAttribute("stroke")).toBe("var(--secondaryColor1)");
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape"}));
        expect(board.querySelector("[data-workflow-route-selection-border]")).toBeNull();
        expect(route.hasAttribute("data-workflow-route-selected")).toBe(false);
        click(route);
        click(board);
        expect(board.querySelector("[data-workflow-route-selection-border]")).toBeNull();
        click(route);
        const originalPath = route.getAttribute("d");
        click(nodes[1]);
        expect(board.querySelector("[data-workflow-route-selection-border]")).toBeNull();
        nodes[1].dispatchEvent(new MouseEvent("pointerdown", {bubbles: true, clientX: 800, clientY: 300}));
        board.dispatchEvent(new MouseEvent("pointermove", {clientX: 1000, clientY: 400}));
        board.dispatchEvent(new MouseEvent("pointerup", {clientX: 1000, clientY: 400}));
        expect(route.getAttribute("d")).not.toBe(originalPath);
        expect(workflow.call_getSchema().nodes[1].x).not.toBe(connectedSchema.nodes[1].x);
        expect(workflow.call_getSchema().nodes[1].y).not.toBe(connectedSchema.nodes[1].y);
        expect(workflow.call_getSchema().routes).toEqual(connectedSchema.routes);
        click(route);
        const movedBorder = board.querySelector("[data-workflow-route-selection-border]")!;
        expect(Number(movedBorder.getAttribute("width"))).toBeGreaterThan(Number(selectionBorder.getAttribute("width")));
        expect(Number(movedBorder.getAttribute("height"))).toBeGreaterThan(Number(selectionBorder.getAttribute("height")));
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape"}));
        expect(sender.style.display).toBe("");
        expect(receiver.style.display).toBe("none");
        await startRoute();
        click(receiver);
        expect(board.querySelectorAll("[data-workflow-route]")).toHaveLength(1);
        expect(workflow.call_getSchema().routes).toHaveLength(1);
        click(sender);
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape"}));
        expect(board.querySelector("[data-workflow-route-preview]")).toBeNull();
        expect(board.getAttribute("data-workflow-mode")).toBe("idle");
        click(route);
        const routeMenu = root.querySelector("[data-workflow-route-menu]")!;
        expect(routeMenu.querySelectorAll("button")).toHaveLength(1);
        expect(routeMenu.querySelector("component-menumore")).not.toBeNull();
        const deleteRoute = () => routeMenu.querySelector<HTMLButtonElement>('[aria-label="Delete route"]')!.click();
        const confirmRoute = (text: string) => {
            const popup = document.querySelector('[data-workflow-route-window="delete"]')!;
            expect(popup.tagName.toLowerCase()).toBe("component-window-confirm");
            [...popup.querySelectorAll<HTMLButtonElement>("button")].find((button) => button.textContent?.trim() === text)!.click();
        };
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Delete"}));
        expect(board.contains(route)).toBe(true);
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape"}));
        expect(document.querySelector('[data-workflow-route-window="delete"]')).toBeNull();
        expect(board.contains(route)).toBe(true);
        expect(route.getAttribute("data-workflow-route-selected")).toBe("true");
        deleteRoute();
        expect(board.contains(route)).toBe(true);
        confirmRoute("Cancel");
        expect(board.contains(route)).toBe(true);
        expect(route.getAttribute("data-workflow-route-selected")).toBe("true");
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Delete"}));
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Enter"}));
        expect(document.querySelector('[data-workflow-route-window="delete"]')).toBeNull();
        expect(board.querySelector("[data-workflow-route]")).toBeNull();
        expect(board.querySelector("[data-workflow-route-hit]")).toBeNull();
        expect(board.querySelector("[data-workflow-route-selection-border]")).toBeNull();
        expect(board.querySelectorAll("[data-workflow-node]")).toHaveLength(2);
        expect(workflow.call_getSchema().routes).toEqual([]);
        expect(workflow.call_getSchema().nodes).toHaveLength(2);
        expect((routeMenu as HTMLElement).style.display).toBe("none");
        await startRoute();
        click(receiver);
        expect(workflow.call_getSchema().routes[0].id).toBe("route-2");
        click(nodes[1]);
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Delete"}));
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Enter"}));
        expect(workflow.call_getSchema()).toEqual({nodes: [connectedSchema.nodes[0]], routes: []});
        root.querySelector<HTMLButtonElement>('button[data-workflow-shape="process"]')!.click();
        board.dispatchEvent(new MouseEvent("click", {clientX: 800, clientY: 300}));
        expect(workflow.call_getSchema().nodes[1].id).toBe("node-3");
        workflow.dispose();
        root.remove();
    });

    it("keeps scroller state isolated between workflow instances", () => {
        const first = UiCategory.UI.Contents.Workflow();
        const second = UiCategory.UI.Contents.Workflow();
        first.set("prop_zoom", 2);
        expect(second.get("prop_zoom")).toBe(1);
        first.dispose();
        second.dispose();
    });

    it("hides the palette during placement, previews the shape and cancels with Escape", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const root = workflow.getElement();
        const board = root.querySelector<SVGSVGElement>("svg[data-workflow-board]")!;
        const sidebar = root.querySelector<HTMLElement>('[data-part-name="part-border-content-sidebar"]')!;
        const start = root.querySelector<HTMLButtonElement>('button[data-workflow-shape="start"]')!;
        Object.defineProperty(board, "getScreenCTM", {value: () => ({inverse: () => ({})})});
        Object.defineProperty(board, "createSVGPoint", {value: () => ({
            x: 0, y: 0, matrixTransform() {return {x: this.x / 2, y: this.y / 2};},
        })});
        start.click();
        expect(sidebar.style.visibility).toBe("hidden");
        expect(sidebar.inert).toBe(true);
        board.dispatchEvent(new MouseEvent("pointermove", {clientX: 400, clientY: 300}));
        const preview = board.querySelector<SVGSVGElement>("[data-workflow-preview]")!;
        expect(preview.getAttribute("data-workflow-preview")).toBe("start");
        expect(preview.getAttribute("x")).toBe("152");
        expect(preview.style.opacity).toBe("0.4");
        expect(preview.style.pointerEvents).toBe("none");
        expect(board.querySelectorAll("[data-workflow-node]")).toHaveLength(0);
        board.dispatchEvent(new MouseEvent("pointerleave"));
        expect(board.querySelector("[data-workflow-preview]")).toBeNull();
        board.dispatchEvent(new MouseEvent("pointerenter", {clientX: 400, clientY: 300}));
        expect(board.querySelector("[data-workflow-preview]")).not.toBeNull();
        document.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape"}));
        expect(workflow.get("prop_workflowSelectedShape")).toBeNull();
        expect(sidebar.style.visibility).toBe("");
        expect(sidebar.inert).toBe(false);
        expect(start.getAttribute("aria-pressed")).toBe("false");
        expect(board.querySelector("[data-workflow-preview]")).toBeNull();
        start.click();
        board.dispatchEvent(new MouseEvent("click", {clientX: 400, clientY: 300}));
        expect(board.querySelectorAll("[data-workflow-node]")).toHaveLength(1);
        expect(workflow.get("prop_workflowSelectedShape")).toBeNull();
        expect(sidebar.style.visibility).toBe("");
        expect(root.querySelector('[data-workflow-shape="start"]')).toBeNull();
        expect(board.querySelector("[data-workflow-preview]")).toBeNull();
        board.dispatchEvent(new MouseEvent("click", {clientX: 600, clientY: 300}));
        expect(board.querySelectorAll("[data-workflow-node]")).toHaveLength(1);
        workflow.dispose();
    });

    it("enables all workflow sidebars by default and allows disabling them", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        expect(workflow.get("prop_sideBarHas")).toBe(true);
        expect(workflow.get("prop_sideBarTopHas")).toBe(true);
        expect(workflow.get("prop_sideBarBottomHas")).toBe(true);
        const sidebars = [...workflow.getElement().querySelectorAll("component-sidebar")];
        expect(sidebars).toHaveLength(4);
        expect(sidebars.map((sidebar) => sidebar.parentElement?.getAttribute("data-part-name"))).toEqual(
            expect.arrayContaining([
                "part-border-content-sidebarTop",
                "part-border-content-sidebarBottom",
                "part-border-content-sidebar",
                "part-border-content-methods",
            ]),
        );
        workflow.dispose();

        const disabled = UiCategory.UI.Contents.Workflow({
            prop_sideBarHas: false,
            prop_sideBarTopHas: false,
            prop_sideBarBottomHas: false,
        });
        expect(disabled.get("prop_sideBarHas")).toBe(false);
        expect(disabled.get("prop_sideBarTopHas")).toBe(false);
        expect(disabled.get("prop_sideBarBottomHas")).toBe(false);
        disabled.dispose();
    });

    it("renders selectable workflow shapes in the sidebar", () => {
        const workflow = UiCategory.UI.Contents.Workflow();
        const root = workflow.getElement() as HTMLElement;
        const shapeButtons = [...root.querySelectorAll<HTMLButtonElement>("button[data-workflow-shape]")];

        expect(shapeButtons.map((button) => button.dataset.workflowShape)).toEqual([
            "start",
            "end",
            "process",
        ]);
        expect(shapeButtons.map((button) => button.textContent?.trim())).toEqual([
            "Start",
            "End",
            "process",
        ]);
        expect(shapeButtons.every((button) => button.closest("component-border"))).toBe(true);
        expect(shapeButtons[0].querySelector("circle")?.getAttribute("stroke-dasharray")).toBe("5 3");
        expect(shapeButtons[0].querySelector("circle")?.getAttribute("stroke")).toBe("var(--shanColor1)");
        expect(shapeButtons[2].querySelector("rect")).not.toBeNull();
        expect(root.querySelector('button[data-workflow-shape="conditional"]')).toBeNull();
        expect(shapeButtons.some((button) => button.querySelector("polygon"))).toBe(false);
        expect(shapeButtons[1].querySelector("circle")?.hasAttribute("stroke-dasharray")).toBe(false);

        shapeButtons[2].click();
        expect(workflow.get("prop_workflowSelectedShape")).toBe("process");
        expect(shapeButtons[2].getAttribute("aria-pressed")).toBe("true");
        expect(shapeButtons[2].querySelector("rect")?.getAttribute("stroke")).toBe("var(--primaryColor1)");
        expect(shapeButtons[2].style.color).toBe("var(--primaryColor1)");
        expect(shapeButtons[2].closest("component-menumore")).not.toBeNull();
        expect(shapeButtons[0].getAttribute("aria-pressed")).toBe("false");
        expect(shapeButtons[0].querySelector("circle")?.getAttribute("stroke")).toBe("var(--shanColor1)");

        workflow.set("prop_workflowSelectedShape", "end");
        expect(shapeButtons[1].getAttribute("aria-pressed")).toBe("true");
        expect(shapeButtons[2].getAttribute("aria-pressed")).toBe("false");

        workflow.dispose();
    });

    it("displays componentWorkflow on the workflow page", () => {
        const page = new ClWorkflowPage().render();
        expect(page.querySelectorAll("component-workflow")).toHaveLength(1);
        expect(page.querySelectorAll("component-mouse-scroller")).toHaveLength(1);
        const selector = page.querySelector('[data-workflow-dataset-selector]')!;
        expect(selector.tagName.toLowerCase()).toBe("component-input-acl");
        expect(selector.compareDocumentPosition(page.querySelector("component-workflow")!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(page.querySelectorAll("[data-workflow-node]")).toHaveLength(7);
        expect(page.querySelectorAll("[data-workflow-route]")).toHaveLength(9);
        expect([...page.querySelectorAll("[data-workflow-node]")].map((node) => node.getAttribute("data-workflow-step-type")))
            .toEqual(["start", "find_user", "show_user", "register_user", "retry_lookup", "audit_result", "end"]);
        expect([...page.querySelectorAll("[data-workflow-route-label]")].map((label) => label.textContent))
            .toEqual(expect.arrayContaining(["[10001] - کاربر پیدا شد", "[10002] - کاربر پیدا نشد", "[10003] - سرویس در دسترس نیست"]));
    });

    it("provides valid basic sample data with independent schema and config copies", () => {
        const first = createBasicWorkflowData();
        expect(validateWorkflowSchema(first.schema)).toEqual(first.schema);
        expect(first.schema.nodes[0].config?.length).toBeGreaterThan(0);
        expect(first.schema.nodes[0].forms?.length).toBeGreaterThan(0);
        expect(first.configs).toHaveLength(2);
        const next = createBasicWorkflowData();
        first.schema.nodes[0].title = "Edited";
        first.configs[0].values.metadata = {environment: "changed"};
        expect(createBasicWorkflowData()).toEqual(next);
    });

    it("shows only the onboarding type's editors and saves HTTP settings independently", () => {
        const data = createOnboardingWorkflowData();
        expect(validateWorkflowSchema(data.schema)).toEqual(data.schema);
        const workflow = UiCategory.UI.Contents.Workflow({prop_stepTypes: createOnboardingStepTypes()});
        const instance = workflow as any;
        try {
            workflow.call_setSchema(data.schema);
            const open = (id: string) => instance.openNodeWindow(workflow.getElement().querySelector(`[data-workflow-node="${id}"]`), false);
            for (const [id, tabs] of [
                ["onboarding-verify", ["public", "operation", "retry"]],
                ["onboarding-approval", ["public", "approval"]],
                ["onboarding-notify", ["public", "notification", "retry"]],
                ["onboarding-end", ["public"]],
            ] as const) {
                open(id);
                expect(instance._NODE_SETTINGS_TABS.get("prop_tabs").map((tab: any) => tab.id)).toEqual(tabs);
                expect(instance.checkProgramValidation()).toBe(true);
                instance.closeNodeWindow();
            }
            open("onboarding-verify");
            instance._NODE_SETTINGS_TABS.set("prop_tabSelected", "operation");
            const endpoint = document.querySelector<HTMLInputElement>('[data-order-setting="operation.endpoint"] input')!;
            endpoint.value = "";
            endpoint.dispatchEvent(new Event("input", {bubbles: true}));
            instance._NODE_WINDOW._BUTTON_ACCEPT.getElement().querySelector("button").click();
            expect(instance._NODE_WINDOW).not.toBeNull();
            expect(workflow.call_getSchema()).toEqual(data.schema);
            endpoint.value = "https://demo.example.invalid/organizations/verify-v2";
            endpoint.dispatchEvent(new Event("input", {bubbles: true}));
            instance._NODE_WINDOW._BUTTON_ACCEPT.getElement().querySelector("button").click();
            expect(instance._NODE_WINDOW).toBeNull();
            const saved = workflow.call_getSchema();
            expect(saved.nodes.find((node) => node.id === "onboarding-verify")?.progress?.operation).toMatchObject({endpoint: endpoint.value});
            expect(saved.nodes.find((node) => node.id === "onboarding-provision")?.progress).toEqual(data.schema.nodes[3].progress);
            workflow.call_setSchema(JSON.parse(JSON.stringify(saved)));
            expect(workflow.call_getSchema()).toEqual(saved);
            expect(createOnboardingWorkflowData()).toEqual(data);
        } finally {workflow.dispose();}
    });

    it("keeps the order sample's start stage clear of the shape palette", () => {
        const {schema} = createOrderWorkflowData();
        expect(schema.nodes.map(({x}) => x)).toEqual([200, 430, 660, 890, 1120]);
        expect(schema.routes).toHaveLength(4);
    });
});
