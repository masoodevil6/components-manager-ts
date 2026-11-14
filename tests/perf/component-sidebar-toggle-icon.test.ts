import {describe, expect, it} from "vitest";
import {Definition as ChevronDown} from "../../src/framework/module_ui/module_icons/src/arrowChevronDown/Definition";
import {Definition as ChevronLeft} from "../../src/framework/module_ui/module_icons/src/arrowChevronLeft/Definition";
import {Definition as ChevronRight} from "../../src/framework/module_ui/module_icons/src/arrowChevronRight/Definition";
import {Definition as ChevronUp} from "../../src/framework/module_ui/module_icons/src/arrowChevronUp/Definition";
import {SidebarDirection} from "../../src/framework/module_ui/module_components/lists/componentSidebar/Props";
import {getSidebarToggleIconDefinition} from "../../src/framework/module_ui/module_components/lists/componentSidebar/SidebarToggleIcon";

describe("ComponentSidebar toggle icon selection", () => {
    it.each([
        [SidebarDirection.TTB, true, ChevronUp],
        [SidebarDirection.TTB, false, ChevronDown],
        [SidebarDirection.RTL, true, ChevronRight],
        [SidebarDirection.RTL, false, ChevronLeft],
        [SidebarDirection.BTT, true, ChevronDown],
        [SidebarDirection.BTT, false, ChevronUp],
        [SidebarDirection.LTR, true, ChevronLeft],
        [SidebarDirection.LTR, false, ChevronRight],
    ])("uses the %s chevron when open=%s", (direction, isOpen, expected) => {
        expect(getSidebarToggleIconDefinition(isOpen, direction)).toBe(expected);
    });
});
