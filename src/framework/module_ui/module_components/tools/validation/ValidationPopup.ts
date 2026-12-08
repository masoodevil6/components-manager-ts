import {ComponentValidate} from "../../lists/componentValidate/ComponentValidate";
import {ComponentElementPosition} from "../../lists/componentElementPosition/ComponentElementPosition";
import {ElementPositionTypes} from "../../lists/componentElementPosition/Props";
import type {ValidatorRule} from "@/util_validators";
import * as UtilStyle from "@/util_styles";
import * as UtilConst from "@/util_consts";
import * as CoreEvent from "@/core_event";

/** Keep rules above dialogs and outside scrolling containers, anchored to the focused control. */
export function createValidationPopup(anchor: HTMLElement, rules: ValidatorRule[], title: string,
    attributes: Record<string, string> = {}) {
    const dispatcher = CoreEvent.getDispatcherFor();
    const validator = new ComponentValidate({prop_listRules: rules, prop_title: title, prop_isAbsolute: true});
    const position = new ComponentElementPosition({
        prop_positionType: ElementPositionTypes.FIX,
        prop_positionWidth: "max-content",
        prop_positionZIndex: UtilStyle.Css_ZIndex(UtilConst.ZIndex.SELECTOR_POPUP),
        prop_positionBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
        prop_positionStyles: {padding: "8px", borderRadius: "6px", boxShadow: "0 4px 16px #0003",
            maxWidth: "calc(100vw - 16px)", maxHeight: "40vh", overflow: "auto", pointerEvents: "none"},
        prop_content: validator.getElement(),
    });
    const root = position.getElement() as HTMLElement;
    for (const [name, value] of Object.entries(attributes)) root.setAttribute(name, value);
    document.body.appendChild(root);
    const panel = root.querySelector<HTMLElement>('[data-part-name="part-position"]')!;
    const reposition = () => {
        const rect = anchor.getBoundingClientRect();
        const height = panel.getBoundingClientRect().height;
        const top = rect.bottom + 6 + height > window.innerHeight ? Math.max(8, rect.top - height - 6) : rect.bottom + 6;
        position.set("prop_positionTop", `${top}px`);
        position.set("prop_positionLeft", `${Math.max(8, Math.min(rect.left, window.innerWidth - panel.getBoundingClientRect().width - 8))}px`);
    };
    window.addEventListener("scroll", reposition, true);
    window.addEventListener("resize", reposition);
    reposition();
    return {
        update(nextRules: ValidatorRule[], nextTitle: string) {
            CoreEvent.withDispatcher(dispatcher, () => {
                validator.set("prop_listRules", nextRules);
                validator.set("prop_title", nextTitle);
            });
            reposition();
        },
        dispose() {
            window.removeEventListener("scroll", reposition, true);
            window.removeEventListener("resize", reposition);
            validator.dispose();
            validator.getScope().dispose();
            position.dispose();
            position.getScope().dispose();
            root.remove();
        },
    };
}
