import type {ComponentExample} from "@/core_components";
import {ReferenceIcon as HomeIcon} from "./ReferenceIcon";
import {Keys} from "../../../../module_categories/languages/keys/components/titleBar";
import {ComponentTitleBar} from "../ComponentTitleBar";

export const Examples: Record<string, ComponentExample> = {
    RTL: {
        id: "title_bar_rtl", name: Keys.rtl, description: Keys.description,
        render: () => new ComponentTitleBar({prop_title: "عنوان", prop_icon: HomeIcon, prop_dir: "rtl"}).getElement(),
    },
    LTR: {
        id: "title_bar_ltr", name: Keys.ltr, description: Keys.description,
        render: () => new ComponentTitleBar({prop_title: "Title", prop_icon: HomeIcon, prop_dir: "ltr"}).getElement(),
    },
    Inherited: {
        id: "title_bar_inherited", name: Keys.inherited, description: Keys.description,
        render: () => {
            const parent = document.createElement("div");
            parent.dir = "rtl";
            const bar = new ComponentTitleBar({prop_title: "عنوان بدون آیکون", prop_backgroundColor: "#126c73", prop_height: "64px", prop_fontSize: "28px"});
            parent.append(bar.getElement());
            return parent;
        },
    },
};
