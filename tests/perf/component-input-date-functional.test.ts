// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import "@/framework";
import "@/ui_components/lists";
import * as UiCategory from "@/ui_categories";
import {Examples as InputDateExamples} from "@/ui_components/lists/componentInputDate/examples";

afterEach(() => {
    document.body.replaceChildren();
});

async function waitUntil(predicate: () => boolean): Promise<void> {
    for (let attempt = 0; attempt < 200; attempt += 1) {
        if (predicate()) return;
        await new Promise((resolve) => setTimeout(resolve, 5));
    }
    expect(predicate()).toBe(true);
}

describe("ComponentInputDate behavior", () => {
    it("registers a dedicated Solar calendar example", () => {
        expect(InputDateExamples.SolarCalendar.id).toBe("input_date_solar_calendar");
        expect(InputDateExamples.SolarCalendar.render).toBeTypeOf("function");
    });

    it("keeps a picked date as a draft until accepted and submits the accepted Unix timestamp", async () => {
        const originalDate = new Date(2024, 1, 29, 12, 0, 0);
        const originalValue = Math.floor(originalDate.getTime() / 1000);
        const changed = vi.fn();
        const component = UiCategory.UI.Inputs.InputDate({
            prop_name: "startsAt",
            prop_value: originalValue,
            prop_type: "gregorian" as any,
        }, {CHANGE: changed});
        const form = document.createElement("form");
        const root = component.getElement() as HTMLElement;
        form.appendChild(root);
        document.body.appendChild(form);

        try {
            await waitUntil(() => root.querySelector("component-input-simple input") !== null);
            (root.querySelector("component-input-simple input") as HTMLInputElement).click();
            await waitUntil(() => document.querySelector("component-table tbody tr") !== null);
            const displayedInput = root.querySelector("component-input-simple input") as HTMLInputElement;
            const hiddenInput = root.querySelector('input[type="hidden"]') as HTMLInputElement;
            expect(displayedInput).not.toBeNull();
            expect(displayedInput.readOnly).toBe(true);
            expect(displayedInput.value).not.toBe("");
            expect(hiddenInput.name).toBe("startsAt");
            expect(new FormData(form).get("startsAt")).toBe(String(originalValue));

            const componentInternals = component as any;
            const year = componentInternals._SELECTED_YEAR.get();
            const month = componentInternals._SELECTED_MONTH.get();
            const {firstWeekday} = componentInternals.getCalendarMetrics("gregorian", year, month);
            const rowIndex = Math.floor((firstWeekday + 14) / 7);
            const colIndex = (firstWeekday + 14) % 7;
            const dayCell = (): HTMLElement | null => document.querySelectorAll("component-table tbody tr")[rowIndex]
                ?.children[colIndex]
                ?.querySelector("span") as HTMLElement | null;
            const rejectButton = (): HTMLButtonElement | null => document.querySelector('button[title="Cancel"]');
            const acceptButton = (): HTMLButtonElement | null => document.querySelector('button[title="Confirm"]');
            expect(dayCell()?.textContent).not.toBe("");
            dayCell()?.click();

            const draft = componentInternals._DRAFT_DATE.get() as Date;
            expect(draft.getDate()).toBe(15);
            expect(component.get("prop_value")).toBe(originalValue);

            expect(rejectButton()).not.toBeNull();
            rejectButton()?.click();
            expect(componentInternals._DRAFT_DATE.get()?.getDate()).toBe(29);
            expect(component.get("prop_value")).toBe(originalValue);

            displayedInput.click();
            await waitUntil(() => document.querySelector("component-table tbody tr") !== null);
            dayCell()?.click();
            const committed = componentInternals._DRAFT_DATE.get() as Date;
            const expectedValue = Math.floor(committed.getTime() / 1000);
            expect(acceptButton()).not.toBeNull();
            acceptButton()?.click();
            expect(component.get("prop_value")).toBe(expectedValue);
            await waitUntil(() => new FormData(form).get("startsAt") === String(expectedValue));
            expect(new FormData(form).get("startsAt")).toBe(String(expectedValue));
            expect(changed).toHaveBeenCalledOnce();
            expect(changed.mock.calls[0][2].VALUE).toBe(expectedValue);
            expect(changed.mock.calls[0][1].DATE).toBeInstanceOf(Date);
        } finally {
            component.dispose();
        }
    });

    it("selects today's local date when the initial value is null", async () => {
        const expectedDate = new Date();
        expectedDate.setHours(0, 0, 0, 0);
        const expectedTimestamp = Math.floor(expectedDate.getTime() / 1000);
        const component = UiCategory.UI.Inputs.InputDate({prop_type: "gregorian" as any});
        const root = component.getElement() as HTMLElement;
        document.body.appendChild(root);

        try {
            expect(component.get("prop_value")).toBe(expectedTimestamp);
            await waitUntil(() => root.querySelector("component-input-simple input") !== null);
            const displayedInput = root.querySelector("component-input-simple input") as HTMLInputElement;
            expect(displayedInput.value).not.toBe("");
            (root.querySelector("component-input-simple input") as HTMLInputElement).click();
            await waitUntil(() => document.querySelector("component-table tbody tr") !== null);
            const componentInternals = component as any;
            const draftDate = componentInternals._DRAFT_DATE.get() as Date;
            expect(draftDate).toBeInstanceOf(Date);
            expect(Math.floor(draftDate.getTime() / 1000)).toBe(expectedTimestamp);
            expect(componentInternals.acceptDateDraft(new Event("click"))).toBe(true);
            expect(component.get("prop_value")).toBe(expectedTimestamp);
        } finally {
            component.dispose();
        }
    });

    it("uses today's date when re-enabled without a previously selected date", () => {
        const expectedDate = new Date();
        expectedDate.setHours(0, 0, 0, 0);
        const component = UiCategory.UI.Inputs.InputDate({
            prop_status: false,
            prop_type: "gregorian" as any,
        });

        try {
            expect(component.get("prop_value")).toBeNull();
            component.set("prop_status", true);
            expect(component.get("prop_value")).toBe(Math.floor(expectedDate.getTime() / 1000));
        } finally {
            component.dispose();
        }
    });

    it("preserves and restores the date when its status checkbox is toggled", async () => {
        const timestamp = Math.floor(new Date(2024, 0, 15).getTime() / 1000);
        const component = UiCategory.UI.Inputs.InputDate({
            prop_name: "startsAt",
            prop_value: timestamp,
            prop_status: false,
        });
        const root = component.getElement() as HTMLElement;
        const form = document.createElement("form");
        form.appendChild(root);
        document.body.appendChild(form);

        try {
            await waitUntil(() => root.querySelector("component-input-simple input") !== null);
            const displayedInput = root.querySelector("component-input-simple input") as HTMLInputElement;
            const hiddenInput = root.querySelector('input[type="hidden"]') as HTMLInputElement;
            const checkbox = (component as any)._HEADER_CHECKBOX.getElement() as HTMLElement;
            const checkboxControl = checkbox.querySelector('[data-part-name="part-border"]') as HTMLElement;

            expect(component.get("prop_value")).toBeNull();
            expect(displayedInput.disabled).toBe(true);
            expect(hiddenInput.value).toBe("");
            expect(new FormData(form).get("startsAt")).toBe("");
            expect(displayedInput.closest("[data-float-menu-trigger-ignore]")).not.toBeNull();
            expect(root.querySelector("[data-part-name='part-formFloatMenu-body']")).toBeNull();

            displayedInput.click();
            expect((component as any)._POSITION_MENU.get("prop_menuIsOpen")).toBe(false);
            checkboxControl.click();
            expect(component.get("prop_status")).toBe(true);
            expect(displayedInput.disabled).toBe(false);
            expect(component.get("prop_value")).toBe(timestamp);
            expect(displayedInput.value).not.toBe("");
            expect(displayedInput.closest("[data-float-menu-trigger-ignore]")).toBeNull();

            checkboxControl.click();
            expect(component.get("prop_status")).toBe(false);
            expect(component.get("prop_value")).toBeNull();
            expect(displayedInput.disabled).toBe(true);
            expect(hiddenInput.value).toBe("");
            checkboxControl.click();
            expect(component.get("prop_status")).toBe(true);
            expect(component.get("prop_value")).toBe(timestamp);
            expect(displayedInput.disabled).toBe(false);
            expect(new FormData(form).get("startsAt")).toBe(String(timestamp));

            displayedInput.click();
            await waitUntil(() => document.querySelector("component-table .selected_table_col") !== null);
            expect(document.querySelector("component-table .selected_table_col")).not.toBeNull();
        } finally {
            component.dispose();
        }
    });
});
