import type {IconDefinition} from "../../../module_icons/basic/interface";
import {Definition as ChevronDown} from "../../../module_icons/src/arrowChevronDown/Definition";
import {Definition as ChevronLeft} from "../../../module_icons/src/arrowChevronLeft/Definition";
import {Definition as ChevronRight} from "../../../module_icons/src/arrowChevronRight/Definition";
import {Definition as ChevronUp} from "../../../module_icons/src/arrowChevronUp/Definition";
import {SidebarDirection} from "./Props";

export function getSidebarToggleIconDefinition(isOpen: boolean, direction: SidebarDirection): IconDefinition {
    switch (direction) {
        case SidebarDirection.TTB:
            return isOpen ? ChevronUp : ChevronDown;
        case SidebarDirection.RTL:
            return isOpen ? ChevronRight : ChevronLeft;
        case SidebarDirection.BTT:
            return isOpen ? ChevronDown : ChevronUp;
        case SidebarDirection.LTR:
        default:
            return isOpen ? ChevronLeft : ChevronRight;
    }
}
