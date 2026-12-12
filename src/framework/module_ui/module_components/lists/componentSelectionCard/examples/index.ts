import type {ComponentExample} from "@/core_components";
import * as Reactive from "@/core_reactive";
import type {IconDefinition} from "../../../../module_icons/basic/interface";
import {Definition as HomeIcon} from "../../../../module_icons/src/panelHome/Definition";
import {Definition as MailIcon} from "../../../../module_icons/src/userEmail1/Definition";
import {Keys} from "../../../../module_categories/languages/keys/components/selectionCard";
import {ComponentSelectionCard} from "../ComponentSelectionCard";

const FleurIcon: IconDefinition = {
    title: Keys.icon, viewBoxX: 100, viewBoxY: 100,
    render: context => [Reactive.App.svgPath({attrs: {
        fill: "currentColor",
        d: "M50 2C44 16 35 25 35 34c0 9 9 16 11 33h-5C42 49 32 36 20 36 7 36 1 48 5 58c2 6 7 10 14 12-2-10 8-17 16-13 4 2 6 6 6 10H30v4h11c-1 8-7 15-11 14 5-6-2-12-7-7-6 8 4 14 12 8 7-5 10-11 10-15h3c-1 8-3 13-5 17l7 12 7-12c-2-4-4-9-5-17h3c0 4 3 10 10 15 8 6 18 0 12-8-5-5-12 1-7 7-4 1-10-6-11-14h11v-4H59c0-4 2-8 6-10 8-4 18 3 16 13 7-2 12-6 14-12 4-10-2-22-15-22-12 0-22 13-21 31h-5c2-17 11-24 11-33C65 25 56 16 50 2Z",
    }})],
};
const SparkIcon: IconDefinition = {
    title: Keys.decorations, viewBoxX: 24, viewBoxY: 24,
    render: () => [Reactive.App.svgPath({attrs: {fill: "currentColor", d: "M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z"}})],
};

export const Examples: Record<string, ComponentExample> = {Default: {
    id: "selection_card_default", name: Keys.name, description: Keys.description,
    render: () => {
        const grid = document.createElement("section");
        grid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:24px;padding:24px;max-width:1100px;margin:auto";
        const configs = [
            {prop_title: "Title", prop_description: "description", prop_buttonTitle: "Button text", prop_icon: FleurIcon, prop_color: "#10069f"},
            {prop_title: "مدیریت خانه", prop_description: "کنترل و مدیریت بخش‌های خانه", prop_buttonTitle: "انتخاب ماژول", prop_icon: HomeIcon, prop_color: "#5b35b5", prop_iconColor: "#f159ac"},
            {prop_title: "پیام‌ها", prop_description: "مدیریت پیام‌ها و ارتباط با کاربران", prop_buttonTitle: "انتخاب ماژول", prop_icon: MailIcon, prop_color: "#126c73", prop_iconColor: "#ed9945"},
        ];
        configs.forEach((config, index) => {
            const card = new ComponentSelectionCard({...config, prop_backgroundColor: "#ffffff", prop_decorationSeed: index + 1, prop_decorationIcons: [SparkIcon, FleurIcon, MailIcon, HomeIcon]});
            grid.appendChild(card.getElement());
        });
        return grid;
    },
}};
