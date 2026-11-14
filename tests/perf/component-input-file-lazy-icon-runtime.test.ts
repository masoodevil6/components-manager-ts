// @vitest-environment jsdom
import {afterEach, describe, expect, it} from "vitest";
import "./setup";
import * as ComponentInputFile from "@/ui_components/lists/componentInputFile";

const mounted: ComponentInputFile.Component[] = [];

async function waitUntil(predicate: () => boolean): Promise<void> {
    for (let attempt = 0; attempt < 200; attempt++) {
        if (predicate()) return;
        await new Promise((resolve) => setTimeout(resolve, 5));
    }
    expect(predicate()).toBe(true);
}

afterEach(() => {
    mounted.splice(0).forEach((component) => component.dispose());
    document.body.replaceChildren();
});

describe("ComponentInputFile lazy icon runtime", () => {
    it("waits to load file-row icons until a valid file is added", async () => {
        const component = new ComponentInputFile.Component({prop_showListFiles: true} as any) as any;
        mounted.push(component);
        document.body.appendChild(component.getElement());

        expect(component._ICON_RUNTIME).toBeNull();
        expect(component._ICON_RUNTIME_PROMISE).toBeNull();
        expect(component.getElement().querySelectorAll("component-icon")).toHaveLength(0);

        const file = new File(["sample"], "report.txt", {type: "text/plain"});
        component.processFiles([file], new Event("change"));
        await waitUntil(() => component._ICON_RUNTIME !== null);

        expect(component._ICON_RUNTIME).not.toBeNull();
        expect(component.getElement().querySelectorAll("component-icon")).toHaveLength(2);
        expect(component.getElement().textContent).toContain("report.txt");
        expect(component.getElement().querySelectorAll("component-icon svg")).toHaveLength(2);
    });
});
