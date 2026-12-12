import {CreateTranslationKey} from "@/util_brands";

export const Keys = {
    name: CreateTranslationKey(), description: CreateTranslationKey(),
    title: CreateTranslationKey(), icon: CreateTranslationKey(), direction: CreateTranslationKey(),
    background: CreateTranslationKey(), color: CreateTranslationKey(), iconColor: CreateTranslationKey(),
    height: CreateTranslationKey(), iconSize: CreateTranslationKey(), fontSize: CreateTranslationKey(),
    gap: CreateTranslationKey(), padding: CreateTranslationKey(),
    rtl: CreateTranslationKey(), ltr: CreateTranslationKey(), inherited: CreateTranslationKey(),
};
export const En = [
    [Keys.name, "Title bar"], [Keys.description, "A title bar with an optional icon that follows the text direction."],
    [Keys.title, "Title"], [Keys.icon, "Icon definition"], [Keys.direction, "Direction (null inherits from the parent)"],
    [Keys.background, "Background color"], [Keys.color, "Text color"], [Keys.iconColor, "Icon color"],
    [Keys.height, "Minimum bar height"], [Keys.iconSize, "Icon size"], [Keys.fontSize, "Title font size"],
    [Keys.gap, "Icon and title gap"], [Keys.padding, "Inline padding"],
    [Keys.rtl, "Right to left"], [Keys.ltr, "Left to right"], [Keys.inherited, "Inherited direction without an icon"],
] as const;
export const Fa = [
    [Keys.name, "نوار عنوان"], [Keys.description, "نوار عنوان با آیکون اختیاری و چیدمان متناسب با جهت متن."],
    [Keys.title, "عنوان"], [Keys.icon, "تعریف آیکون"], [Keys.direction, "جهت (null برای ارث‌بری از والد)"],
    [Keys.background, "رنگ زمینه"], [Keys.color, "رنگ متن"], [Keys.iconColor, "رنگ آیکون"],
    [Keys.height, "حداقل ارتفاع نوار"], [Keys.iconSize, "اندازهٔ آیکون"], [Keys.fontSize, "اندازهٔ متن عنوان"],
    [Keys.gap, "فاصلهٔ آیکون و عنوان"], [Keys.padding, "فاصلهٔ داخلی افقی"],
    [Keys.rtl, "راست به چپ"], [Keys.ltr, "چپ به راست"], [Keys.inherited, "جهت ارث‌بری‌شده بدون آیکون"],
] as const;
