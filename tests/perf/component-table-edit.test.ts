// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import "@/framework";
import "@/ui_components/lists";
import {ComponentTableEdit} from "../../src/framework/module_ui/module_components/lists/componentTableEdit/ComponentTableEdit";
import {TableResponsibleViewMode} from "../../src/framework/module_ui/module_components/lists/componentTableResponsible/Props";
import type {TableEditColumn} from "../../src/framework/module_ui/module_components/lists/componentTableEdit/Types";
import * as CoreLanguage from "@/core_languages";
import {Keys} from "../../src/framework/module_ui/module_categories/languages/keys/components/tableEdit";

const columns: TableEditColumn[] = [
    {id: "name", title: "Name", type: "text", required: true},
    {id: "count", title: "Count", type: "number", defaultValue: 1, min: 0},
    {id: "active", title: "Active", type: "checkbox", defaultValue: false},
];
const instances: ComponentTableEdit[] = [];
function create(config: ConstructorParameters<typeof ComponentTableEdit>[0] = {}, methods = {}) {
    const component = new ComponentTableEdit({prop_columns: columns, prop_viewMode: TableResponsibleViewMode.TABLE, ...config}, methods);
    instances.push(component);
    document.body.append(component.getElement());
    return component;
}
function input(component: ComponentTableEdit, column: string): HTMLInputElement {
    return component.getElement().querySelector(`[data-table-edit-column="${column}"] input`)!;
}
async function confirmationButton(label: string): Promise<HTMLButtonElement> {
    let button: HTMLButtonElement | undefined;
    await vi.waitFor(() => {
        button = [...document.body.querySelectorAll<HTMLButtonElement>('component-window-confirm [data-part-name="part-window-footer"] button')]
            .find((item) => item.textContent?.trim() === label);
        expect(button).toBeDefined();
    });
    return button!;
}
afterEach(() => {instances.splice(0).forEach((component) => component.dispose()); document.body.replaceChildren();});

describe("ComponentTableEdit", () => {
    it("composes a responsive table, applies defaults, and isolates snapshots", () => {
        const source = [{id: "a", name: "Ava"}];
        const table = create({prop_data: source});
        expect(table.getElement().querySelector("component-table-responsible")).not.toBeNull();
        expect(input(table, "name").value).toBe("Ava");
        expect(input(table, "count").value).toBe("1");
        const snapshot = table.call_getData();
        expect(snapshot).toEqual([{id: "a", name: "Ava", count: 1, active: false}]);
        snapshot[0].name = "Changed";
        expect(table.call_getData()[0].name).toBe("Ava");
        expect(source).toEqual([{id: "a", name: "Ava"}]);
    });

    it("updates typed data and emits events without rebuilding the active input", () => {
        const cell = vi.fn();
        const data = vi.fn();
        const table = create({prop_data: [{id: "a", name: "Ava"}]}, {CELL_CHANGE: cell, DATA_CHANGE: data});
        const field = input(table, "name");
        field.focus();
        field.value = "Noah";
        field.dispatchEvent(new Event("input", {bubbles: true}));
        expect(table.call_getData()[0].name).toBe("Noah");
        expect(input(table, "name")).toBe(field);
        expect(document.activeElement).toBe(field);
        expect(cell).toHaveBeenCalledOnce();
        expect(data).toHaveBeenCalledOnce();
        const number = input(table, "count");
        number.value = "3";
        number.dispatchEvent(new Event("input", {bubbles: true}));
        expect(table.call_getData()[0].count).toBe(3);
    });

    it("updates checkbox values through the existing checkbox component", () => {
        const table = create({prop_data: [{id: "a", name: "Ava"}]});
        const checkbox = table.getElement().querySelector<HTMLElement>('[data-table-edit-column="active"] [data-part-name="part-main-icon"] [data-part-name="part-border"]');
        expect(checkbox).not.toBeNull();
        checkbox!.click();
        expect(table.call_getData()[0].active).toBe(true);
    });

    it("commits selections and date changes as typed scalar values", async () => {
        const dateValue = Math.floor(new Date(2024, 1, 29, 12).getTime() / 1000);
        const table = create({
            prop_columns: [
                {id: "role", title: "Role", type: "select", options: [{id: 1, name: "Editor"}, {id: 2, name: "Viewer"}]},
                {id: "date", title: "Date", type: "date"},
            ],
            prop_data: [{id: "a", role: 1, date: dateValue}],
        });
        const select = table.getElement().querySelector<HTMLElement>('[data-part-name="part-select-custom-simple-header"]')!;
        select.click();
        // The selector mounts its floating options in a document.body portal.
        await vi.waitFor(() => expect(document.body.querySelectorAll('[data-part-name="part-select-custom-simple-option"]')).toHaveLength(2));
        const option = [...document.body.querySelectorAll('[data-part-name="part-select-custom-simple-option"]')].find((option) => option.textContent?.includes("Viewer"))!;
        option.querySelector<HTMLElement>('[data-part-name="part-border"]')!.click();
        expect(table.call_getData()[0].role).toBe(2);
        await vi.waitFor(() => expect(table.getElement().querySelector('[data-table-edit-column="date"] component-input-simple input')).not.toBeNull());
        const checkbox = table.getElement().querySelector<HTMLElement>('[data-table-edit-column="date"] component-input-checkbox [data-part-name="part-border"]')!;
        checkbox.click();
        expect(table.call_getData()[0].date).toBeNull();
        checkbox.click();
        expect(typeof table.call_getData()[0].date).toBe("number");
    });

    it("adds and deletes by stable ID and never reuses a current row ID", async () => {
        const table = create({prop_data: [{id: "row-1", name: "Ava"}]});
        expect(table.call_addRow({name: "Noah"})).toBe("row-2");
        expect(table.call_deleteRow("row-1")).toBe(true);
        expect(table.call_getData()[0].id).toBe("row-2");
        expect(input(table, "name").value).toBe("Noah");
        const remove = table.getElement().querySelector<HTMLElement>(`[title="${CoreLanguage.App.translate(Keys.remove).get()}"]`)!;
        expect(remove.querySelector("svg")).not.toBeNull();
        expect(remove.textContent?.trim()).toBe("");
        expect(remove.getAttribute("aria-label")).toBe(CoreLanguage.App.translate(Keys.remove).get());
        remove.click();
        expect(table.call_getData()).toHaveLength(1);
        (await confirmationButton(CoreLanguage.App.translate(Keys.remove).get())).click();
        expect(table.call_getData()).toEqual([]);
        table.getElement().querySelector<HTMLElement>('[data-table-edit-add] [data-part-name="part-border"]')!.click();
        expect(table.call_getData()).toHaveLength(1);
    });

    it("renders a dashed add border below the table and supports keyboard activation", () => {
        const table = create();
        const add = table.getElement().querySelector<HTMLElement>("[data-table-edit-add]")!;
        const border = add.querySelector<HTMLElement>('[data-part-name="part-border"]')!;
        expect(border.style.borderStyle).toBe("dashed");
        expect(border.querySelector("svg")).not.toBeNull();
        expect(add.querySelector("button")).toBeNull();
        expect(add.getAttribute("role")).toBe("button");
        expect(add.tabIndex).toBe(0);
        expect(table.getElement().querySelector("component-table-responsible")!.compareDocumentPosition(add) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        for (const key of ["Enter", " "]) add.dispatchEvent(new KeyboardEvent("keydown", {key, bubbles: true}));
        expect(table.call_getData()).toHaveLength(2);
    });

    it("reserves space for hovered row options and restores it after leaving the row", () => {
        const selected = vi.fn();
        const table = create({
            prop_data: [{id: "a", name: "Ava"}, {id: "b", name: "Noah"}],
            prop_rowOptions: [{id: "inspect", title: "Inspect", action: "inspect", valueKey: "id"}],
        }, {CLICK_ROW_OPTION: selected});
        const rows = [...table.getElement().querySelectorAll<HTMLTableRowElement>("tbody tr")];
        for (const row of rows) {
            const cell = row.lastElementChild as HTMLElement;
            const content = row.cells[row.cells.length - 2].firstElementChild as HTMLElement;
            const panel = cell.lastElementChild as HTMLElement;
            expect(content.style.width).toBe("100%");
            expect(content.style.marginInlineEnd).toBe("0");
            row.dispatchEvent(new MouseEvent("mouseenter"));
            expect(content.style.width).toContain("calc(");
            expect(content.style.marginInlineEnd).toContain("calc(");
            expect((row.cells[1].firstElementChild as HTMLElement).style.marginInlineEnd).toBe("");
            expect(panel.lastElementChild!.getAttribute("style")).toContain("display: flex");
            row.querySelector<HTMLElement>('[title="Inspect"]')!.click();
            row.dispatchEvent(new MouseEvent("mouseleave"));
            expect(content.style.width).toBe("100%");
            expect(content.style.marginInlineEnd).toBe("0");
        }
        expect(selected).toHaveBeenCalledTimes(2);
        expect(selected.mock.calls.map(([, args]) => args.value)).toEqual(["a", "b"]);
    });

    it("reacts to row operation permissions", () => {
        const table = create({prop_data: [{id: "a", name: "Ava"}]});
        const remove = () => table.getElement().querySelector(`[title="${CoreLanguage.App.translate(Keys.remove).get()}"]`);
        const add = table.getElement().querySelector<HTMLElement>("[data-table-edit-add]")!;
        expect(remove()).not.toBeNull();
        table.set("prop_allowDelete", false);
        table.set("prop_allowAdd", false);
        expect(remove()).toBeNull();
        expect(add.hidden).toBe(true);
        expect(table.call_deleteRow("a")).toBe(false);
        expect(table.call_addRow()).toBeNull();
        table.set("prop_allowDelete", true);
        table.set("prop_allowAdd", true);
        expect(remove()).not.toBeNull();
        expect(add.hidden).toBe(false);
    });

    it("controls add and delete controls independently from operation permissions", () => {
        const table = create({prop_data: [{id: "a", name: "Ava"}], prop_hasBtnAdd: false, prop_hasOptionDelete: false});
        const remove = () => table.getElement().querySelector(`[title="${CoreLanguage.App.translate(Keys.remove).get()}"]`);
        const add = table.getElement().querySelector<HTMLElement>("[data-table-edit-add]")!;
        expect(add.hidden).toBe(true);
        expect(remove()).toBeNull();
        expect(table.call_addRow()).toBe("row-1");
        expect(table.call_deleteRow("a")).toBe(true);
        table.set("prop_hasBtnAdd", true);
        table.set("prop_hasOptionDelete", true);
        expect(add.hidden).toBe(false);
        expect(remove()).not.toBeNull();
    });

    it("deletes the selected mobile card through its row options", async () => {
        const deleted = vi.fn();
        const table = create({prop_data: [{id: "a", name: "Ava"}, {id: "b", name: "Noah"}], prop_viewMode: TableResponsibleViewMode.CARDS}, {ROW_DELETE: deleted});
        const selector = `button[title="${CoreLanguage.App.translate(Keys.remove).get()}"]`;
        await vi.waitFor(() => expect(table.getElement().querySelectorAll(selector)).toHaveLength(2));
        const remove = table.getElement().querySelectorAll<HTMLElement>(selector)[1];
        await vi.waitFor(() => expect(remove.querySelector("svg")).not.toBeNull());
        expect(remove.textContent?.trim()).toBe("");
        expect(remove.getAttribute("aria-label")).toBe(CoreLanguage.App.translate(Keys.remove).get());
        remove.click();
        expect(table.call_getData().map((row) => row.id)).toEqual(["a", "b"]);
        expect(deleted).not.toHaveBeenCalled();
        (await confirmationButton(CoreLanguage.App.translate(Keys.remove).get())).click();
        expect(table.call_getData().map((row) => row.id)).toEqual(["a"]);
        expect(deleted).toHaveBeenCalledOnce();
        expect(deleted.mock.calls[0][1]).toMatchObject({row: {id: "b", name: "Noah"}});
    });

    it("keeps a cancelled row and reuses the confirmation for the next selection", async () => {
        const deleted = vi.fn();
        const changed = vi.fn();
        const table = create({prop_data: [{id: "a", name: "Ava"}, {id: "b", name: "Noah"}]}, {ROW_DELETE: deleted, DATA_CHANGE: changed});
        const selector = `[title="${CoreLanguage.App.translate(Keys.remove).get()}"]`;
        table.getElement().querySelector<HTMLElement>(selector)!.click();
        const cancel = await confirmationButton(CoreLanguage.App.translate(Keys.cancel).get());
        expect(document.body.querySelector("component-window-confirm")?.textContent).toContain(CoreLanguage.App.translate(Keys.removeConfirm).get());
        cancel.click();
        expect(table.call_getData().map((row) => row.id)).toEqual(["a", "b"]);
        expect(deleted).not.toHaveBeenCalled();
        expect(changed).not.toHaveBeenCalled();
        table.getElement().querySelectorAll<HTMLElement>(selector)[1].click();
        expect(document.body.querySelectorAll("component-window-confirm")).toHaveLength(1);
        (await confirmationButton(CoreLanguage.App.translate(Keys.remove).get())).click();
        expect(table.call_getData().map((row) => row.id)).toEqual(["a"]);
        expect(deleted).toHaveBeenCalledOnce();
        expect(changed).toHaveBeenCalledOnce();
        table.dispose();
        expect(document.body.querySelector("component-window-confirm")).toBeNull();
    });

    it.each(["prop_readOnly", "prop_allowDelete"] as const)("rechecks %s before confirming deletion", async (prop) => {
        const deleted = vi.fn();
        const table = create({prop_data: [{id: "a", name: "Ava"}]}, {ROW_DELETE: deleted});
        table.getElement().querySelector<HTMLElement>(`[title="${CoreLanguage.App.translate(Keys.remove).get()}"]`)!.click();
        const confirm = await confirmationButton(CoreLanguage.App.translate(Keys.remove).get());
        table.set(prop, prop === "prop_readOnly");
        confirm.click();
        expect(table.call_getData()).toHaveLength(1);
        expect(deleted).not.toHaveBeenCalled();
    });

    it("validates cells and synchronizes external data", () => {
        const table = create({prop_data: [{id: "a", name: "", count: -1}]});
        expect(table.call_validate()).toHaveLength(2);
        expect(input(table, "name").getAttribute("aria-invalid")).toBe("true");
        table.call_setData([{id: "a", name: "Valid", count: 2}]);
        expect(input(table, "name").value).toBe("Valid");
        expect(table.call_validate()).toEqual([]);
        expect(() => table.call_setData([{id: "a"}, {id: "a"}])).toThrow(TypeError);
        expect(table.call_getData()).toHaveLength(1);
    });

    it("returns current validation status and contextual errors when requested by the parent", () => {
        const table = create({prop_columns: [{id: "email", title: "Email", type: "email", required: true,
            validation: {requiredMessage: "Email required", rules: [{type: "email", message: "Invalid email"}]} }],
            prop_data: [{id: "a", email: ""}, {id: "b", email: "bad"}]});
        const invalid = {status: false, errors: ["a / Email: Email required", "b / Email: Invalid email"]};
        expect(table.fn_checkValidate()).toEqual(invalid);
        table.call_setData([{id: "a", email: "bad"}]);
        expect(table.fn_checkValidate()).toEqual({status: false, errors: ["a / Email: Invalid email"]});
        const control = input(table, "email");
        control.value = "a@example.com";
        control.dispatchEvent(new Event("input", {bubbles: true}));
        expect(table.fn_checkValidate()).toEqual({status: true, errors: []});
        table.call_addRow({email: ""});
        expect(table.fn_checkValidate().status).toBe(false);
        table.call_deleteRow(table.call_getData()[1].id);
        expect(table.fn_checkValidate()).toEqual({status: true, errors: []});
        table.call_setData([]);
        expect(table.fn_checkValidate()).toEqual({status: true, errors: []});
    });

    it("disables editors and row operations in read-only mode", () => {
        const table = create({prop_data: [{id: "a", name: "Ava"}], prop_readOnly: true});
        expect(input(table, "name").disabled).toBe(true);
        expect(table.call_addRow()).toBeNull();
        expect(table.call_deleteRow("a")).toBe(false);
        expect(table.getElement().querySelector<HTMLButtonElement>("[data-table-edit-add]")!.hidden).toBe(true);
        expect(table.getElement().querySelector(`[title="${CoreLanguage.App.translate(Keys.remove).get()}"]`)).toBeNull();
    });

    it("validates configured rules immediately and publishes corrected errors before change events", () => {
        let published: unknown;
        const table = create({prop_columns: [{id: "name", title: "Email", type: "email", required: true, validation: {
            requiredMessage: "Required", rules: [{type: "email", message: "Bad email"}, {type: "minLength", params: {min: 8}, message: "Too short"}],
        }}], prop_data: [{id: "a", name: "bad"}]}, {DATA_CHANGE: () => {published = marker();}});
        const marker = () => JSON.parse(table.getElement().querySelector("[data-table-edit-validation]")!.textContent!);
        expect(table.call_validate().map((error) => error.message)).toEqual(["Bad email", "Too short"]);
        const field = input(table, "name");
        expect(field.getAttribute("aria-invalid")).toBe("true");
        expect(document.getElementById(field.getAttribute("aria-describedby")!.split(" ").pop()!)?.textContent).toContain("Bad email");
        field.value = "a@example.com";
        field.dispatchEvent(new Event("input", {bubbles: true}));
        expect(published).toMatchObject({validates: []});
        expect(field.getAttribute("aria-invalid")).toBe("false");
        table.call_setData([{id: "a", name: ""}]);
        expect(table.call_validate()).toEqual([{rowId: "a", columnId: "name", message: "Required"}]);
        table.call_deleteRow("a");
        expect(marker().validates).toEqual([]);
    });

    it("shows positioned validation only for the focused cell and cleans it up", async () => {
        const table = create({prop_columns: [{id: "name", title: "Email", type: "text", required: true,
            validation: {rules: [{type: "email", message: "Bad email"}]}}],
            prop_data: [{id: "a", name: "bad"}, {id: "b", name: "other"}]});
        const field = input(table, "name");
        const feedback = document.getElementById(field.getAttribute("aria-describedby")!.split(" ").pop()!)!;
        expect(feedback.classList.contains("visually-hidden")).toBe(true);
        expect(document.querySelector("[data-table-edit-validation-popup]")).toBeNull();
        field.focus();
        await vi.waitFor(() => expect(document.querySelector("[data-table-edit-validation-popup] component-validate")?.textContent).toContain("Bad email"));
        expect(document.querySelector<HTMLElement>('[data-table-edit-validation-popup] [data-part-name="part-position"]')!.style.position).toBe("fixed");
        field.value = "a@example.com";
        field.dispatchEvent(new Event("input", {bubbles: true}));
        expect(field.getAttribute("aria-invalid")).toBe("false");
        const popupMarker = document.querySelector("[data-table-edit-validation-popup] script.component-validate")!;
        expect(JSON.parse(popupMarker.textContent!).validates).toEqual({});
        field.blur();
        expect(document.querySelector("[data-table-edit-validation-popup]")).toBeNull();
        field.focus();
        field.blur();
        await Promise.resolve();
        expect(document.querySelector("[data-table-edit-validation-popup]")).toBeNull();
        field.focus();
        await vi.waitFor(() => expect(document.querySelector("[data-table-edit-validation-popup]")).not.toBeNull());
        table.call_deleteRow("a");
        expect(document.querySelector("[data-table-edit-validation-popup]")).toBeNull();
        const legacy = create({prop_data: [{id: "a", name: "Ava"}]});
        input(legacy, "name").focus();
        await vi.waitFor(() => expect(document.querySelector("[data-table-edit-validation-popup] component-validate")).not.toBeNull());
        expect(JSON.parse(document.querySelector("[data-table-edit-validation-popup] script.component-validate")!.textContent!).validates).toEqual({});
        legacy.set("prop_readOnly", true);
        expect(document.querySelector("[data-table-edit-validation-popup]")).toBeNull();
    });

    it("keeps required independent from disabled rules and validates typed values", () => {
        const table = create({prop_columns: [
            {id: "name", title: "Name", type: "text", required: true, validation: {enabled: false, requiredMessage: "Required", rules: [{type: "minLength", params: {min: 5}}]}},
            {id: "count", title: "Count", type: "number", validation: {rules: [{type: "min", params: {min: 2}, message: "Minimum"}]}},
            {id: "active", title: "Active", type: "checkbox", validation: {rules: [{type: "accepted", message: "Accept"}]}},
            {id: "date", title: "Date", type: "date", validation: {rules: [{type: "minDate", params: {min: 100}, message: "Date"}]}},
            {id: "role", title: "Role", type: "select", required: true, validation: {}},
        ], prop_data: [{id: "a", name: "   ", count: 1, active: false, date: 99, role: null}]});
        expect(table.call_validate().map((error) => error.columnId)).toEqual(["name", "count", "active", "date", "role"]);
        table.call_setData([{id: "a", name: "A", count: 2, active: true, date: 100, role: 0}]);
        expect(table.call_validate()).toEqual([]);
    });

    it("rejects invalid rules even without rows and supports custom editor validation types", () => {
        expect(() => create({prop_columns: [{id: "x", title: "X", type: "number", validation: {rules: [{type: "email"}]}}]})).toThrow("validation.rules[0].type");
        expect(() => create({prop_columns: [{id: "x", title: "X", type: "text", validation: {rules: [{type: "minLength", params: {min: -1}}]}}]})).toThrow("validation.rules[0].params.min");
        const table = create({prop_columns: [{id: "x", title: "X", type: "custom", validationType: "checkbox", validation: {rules: [{type: "accepted", message: "Accept"}]}}],
            prop_data: [{id: "a", x: false}], prop_editors: {custom: () => {
                const element = document.createElement("span");
                return {getElement: () => element, setValue: () => {}, dispose: () => {}};
            }}});
        expect(table.call_validate()).toEqual([{rowId: "a", columnId: "x", message: "Accept"}]);
    });

    it("reacts to schema and read-only changes while retaining row data", () => {
        const table = create({prop_data: [{id: "a", name: "Ava"}]});
        table.set("prop_readOnly", true);
        expect(input(table, "name").disabled).toBe(true);
        table.set("prop_readOnly", false);
        expect(input(table, "name").disabled).toBe(false);
        table.set("prop_columns", [{id: "name", title: "Name", type: "text", readOnly: true}]);
        expect(input(table, "name").disabled).toBe(true);
        expect(table.call_getData()[0].name).toBe("Ava");
    });

    it("loads through the public lazy category factory", async () => {
        const {Framework} = await import("../../src/consumer/framework");
        const factory = await Framework.UI.Category.UI.Contents.TableEdit.load();
        const table = factory({prop_columns: columns, prop_data: [{id: "lazy", name: "Lazy"}]});
        instances.push(table);
        expect(table.call_getData()[0].name).toBe("Lazy");
    });

    it("supports custom editor factories and disposes removed cells", () => {
        const dispose = vi.fn();
        const table = create({
            prop_columns: [{id: "name", title: "Name", type: "custom"}],
            prop_data: [{id: "a", name: "Ava"}],
            prop_editors: {custom: (context) => {
                const element = document.createElement("input");
                element.value = String(context.value ?? "");
                element.oninput = (event) => context.onChange(element.value, event);
                return {getElement: () => element, setValue: (value) => {element.value = String(value ?? "");}, dispose};
            }},
        });
        table.call_deleteRow("a");
        expect(dispose).toHaveBeenCalledOnce();
        table.dispose();
        table.dispose();
        expect(dispose).toHaveBeenCalledOnce();
    });

    it("preserves editable content in the mobile cards view", async () => {
        const table = create({prop_data: [{id: "a", name: "Ava"}], prop_viewMode: TableResponsibleViewMode.CARDS});
        await vi.waitFor(() => expect(input(table, "name")).not.toBeNull());
        expect(table.getElement().querySelector("component-cardRowInfo")).not.toBeNull();
        const field = input(table, "name");
        field.value = "Mobile";
        field.dispatchEvent(new Event("input", {bubbles: true}));
        expect(table.call_getData()[0].name).toBe("Mobile");
        table.set("prop_viewMode", TableResponsibleViewMode.TABLE);
        expect(input(table, "name").value).toBe("Mobile");
        table.set("prop_viewMode", TableResponsibleViewMode.CARDS);
        await vi.waitFor(() => expect(input(table, "name")?.value).toBe("Mobile"));
    });
});
