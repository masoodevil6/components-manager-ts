import {describe, expect, it} from "vitest";
import "./setup";
import * as CoreObservable from "@/core_observable";
import * as UtilStyles from "@/util_styles";
import {ClReactiveElement} from "../../src/framework/module_core/module_reactive/class/ClReactiveElement";

describe("ClReactiveElement style value imports", () => {
    it("recognizes StyleValue objects exported through the public styles module", () => {
        const color = new CoreObservable.App(UtilStyles.ClStyleValue.important("red"));
        const reactiveElement = new ClReactiveElement("div", {
            stylesBind: {color},
        });

        expect(reactiveElement.element.style.color).toBe("red");
        expect(reactiveElement.element.style.getPropertyPriority("color")).toBe("important");

        color.set(UtilStyles.ClStyleValue.important("blue"));

        expect(reactiveElement.element.style.color).toBe("blue");
        expect(reactiveElement.element.style.getPropertyPriority("color")).toBe("important");
    });
});
