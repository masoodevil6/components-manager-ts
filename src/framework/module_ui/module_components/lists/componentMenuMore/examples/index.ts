import type {ComponentExample} from "@/core_components";
import {DefaultExample} from "./Default";
import {VerticalExample} from "./Vertical";
import {OppositeDirectionExample} from "./OppositeDirection";
import {CustomProfileExample, CustomSearchExample, CustomScrollableExample} from "./CustomSubmenus";

export const Examples = {
    DEFAULT: DefaultExample,
    VERTICAL: VerticalExample,
    OPPOSITE_DIRECTION: OppositeDirectionExample,
    CUSTOM_PROFILE: CustomProfileExample,
    CUSTOM_SEARCH: CustomSearchExample,
    CUSTOM_SCROLLABLE: CustomScrollableExample,
} satisfies Record<string, ComponentExample>;
