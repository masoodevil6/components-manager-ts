import * as ComponentButton from "../componentButton/runtime";
import * as ComponentInputSelectOption from "../componentInputSelectOption/runtime";
import * as ComponentTabs from "../componentTabs/runtime";
import {ButtonSemantic, ButtonVariants} from "../componentButton/Props";

export const ElementCreatorSettingsComponents = {
    ComponentButton,
    ComponentInputSelectOption,
    ComponentTabs,
    ButtonSemantic,
    ButtonVariants,
};

export type ElementCreatorSettingsComponentsType = typeof ElementCreatorSettingsComponents;
