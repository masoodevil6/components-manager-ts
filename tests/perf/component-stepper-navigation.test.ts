// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import {ComponentStepper} from "../../src/framework/module_ui/module_components/lists/componentStepper/ComponentStepper";
import {StepperStepStatus} from "../../src/framework/module_ui/module_components/lists/componentStepper/Props";

const components: ComponentStepper[] = [];
afterEach(() => {
    components.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
});

function createStepper(clickable?: boolean | "completed") {
    const change = vi.fn();
    const click = vi.fn();
    const component = new ComponentStepper({
        prop_stepperCurrent: 3,
        prop_stepperSteps: ["Account", "Profile", "Review", "Submit"].map((title) => ({name: title, title})),
        ...(clickable === undefined ? {} : {prop_stepperClickable: clickable}),
    }, {CHANGE: change, CLICK: click});
    components.push(component);
    document.body.append(component.getElement());
    const part = (index: number, name: string) => component.getElement()
        .querySelectorAll('[data-part-name="part-stepper-item"]')[index - 1]
        .querySelector<HTMLElement>(`[data-part-name="part-stepper-${name}"]`)!;
    return {component, change, click, part};
}

describe("Stepper click navigation", () => {
    it.each(["header", "number"])("returns to a completed step using its %s by default", async (name) => {
        const {component, change, click, part} = createStepper();
        expect(part(1, name).tagName).toBe("BUTTON");
        part(1, name).click();
        await vi.waitFor(() => {
            expect(component.get("prop_stepperCurrent")).toBe(1);
            expect(part(1, "header").getAttribute("aria-current")).toBe("step");
        });
        expect(component.getStepStatus(1)).toBe(StepperStepStatus.ACTIVE);
        expect(component.getStepStatus(3)).toBe(StepperStepStatus.PENDING);
        expect(change).toHaveBeenCalledTimes(1);
        expect(change.mock.calls[0][1]).toMatchObject({INDEX: 1, PREVIOUS: 3});
        expect(click).toHaveBeenCalledTimes(1);
        expect(click.mock.calls[0][1]).toMatchObject({INDEX: 1});
        expect(part(2, name).tagName).not.toBe("BUTTON");
    });

    it("does not select the current or future steps by default", () => {
        const {component, change, click, part} = createStepper();
        for (const index of [3, 4]) for (const name of ["header", "number"]) {
            expect(part(index, name).tagName).not.toBe("BUTTON");
            part(index, name).click();
        }
        expect(component.get("prop_stepperCurrent")).toBe(3);
        expect(change).not.toHaveBeenCalled();
        expect(click).not.toHaveBeenCalled();
    });

    it("keeps explicit false disabled and true able to select future steps", () => {
        const disabled = createStepper(false);
        disabled.part(1, "header").click();
        disabled.part(1, "number").click();
        expect(disabled.component.get("prop_stepperCurrent")).toBe(3);
        expect(disabled.click).not.toHaveBeenCalled();
        const enabled = createStepper(true);
        enabled.part(4, "number").click();
        expect(enabled.component.get("prop_stepperCurrent")).toBe(4);
        expect(enabled.change).toHaveBeenCalledTimes(1);
    });

    it("does not treat pending previous or completed future steps as return targets", () => {
        const {component, part} = createStepper();
        component.set("prop_stepperSteps", [
            {name: "pending", title: "Pending", status: StepperStepStatus.PENDING},
            {name: "done", title: "Done", condition: () => true},
            {name: "current", title: "Current"},
            {name: "future", title: "Future", status: StepperStepStatus.COMPLETED},
        ]);
        expect(part(1, "header").tagName).not.toBe("BUTTON");
        expect(part(2, "header").tagName).toBe("BUTTON");
        expect(part(4, "header").tagName).not.toBe("BUTTON");
    });
});
