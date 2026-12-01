import * as CoreReactive from "@/core_reactive";
import {afterEach, describe, expect, it, vi} from "vitest";
import {createLanguageIcon} from "../../src/framework/module_ui/module_icons/src/languageIconHelpers";

describe("language icon vector glyphs", () => {
    afterEach(() => vi.restoreAllMocks());

    it.each(["FA", "EN", "AR", "ES", "FR", "ZH"])("renders %s as SVG paths", (code) => {
        const pathFactory = vi.spyOn(CoreReactive.App, "svgPath")
            .mockReturnValue({tagName: "path"} as never);
        const icon = createLanguageIcon("language" as never, "description" as never, code);

        const elements = icon.render({
            primaryColor: "#123456",
            secondaryColor: "#ffffff",
            strokeWidth: 1.5,
        } as never);

        expect(elements).toHaveLength(2);
        expect(elements.map(({tagName}) => tagName)).toEqual(["path", "path"]);
        expect(pathFactory).toHaveBeenCalledTimes(2);
    });
});
