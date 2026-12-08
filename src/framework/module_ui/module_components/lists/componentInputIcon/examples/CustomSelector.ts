import type {ComponentExample} from "@/core_components";
import * as Language from "@/core_languages";
import {Component as Button} from "../../componentButton/runtime";
import {ButtonAction} from "../../componentButton/Props";
import {ComponentInputIcon} from "../ComponentInputIcon";
import {Keys} from "../../../../module_categories/languages/keys/components/inputIcon";

const k = Keys.category.components.inputIcon;

export const CustomSelectorExample = {
    id: "input_icon_custom_selector",
    ...k.examples.customSelector,
    render: () => {
        const button = new Button({
            prop_btnTitle: Language.App.translate(k.texts.placeholder),
            prop_btnType: ButtonAction.BUTTON,
        });
        const input = new ComponentInputIcon({
            prop_labelShow: false,
            prop_menuSelector: button.getReactiveElement(),
        });
        return input.getElement() as HTMLElement;
    },
} satisfies ComponentExample;
