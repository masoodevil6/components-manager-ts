import {CreateTranslationKey} from "@/util_brands";

export const Keys = {
    categoryName: CreateTranslationKey(), categoryDescription: CreateTranslationKey(),
    name: CreateTranslationKey(), description: CreateTranslationKey(),
    title: CreateTranslationKey(), content: CreateTranslationKey(), button: CreateTranslationKey(),
    icon: CreateTranslationKey(), decorations: CreateTranslationKey(), color: CreateTranslationKey(),
    iconColor: CreateTranslationKey(), background: CreateTranslationKey(), selected: CreateTranslationKey(),
    disabled: CreateTranslationKey(), seed: CreateTranslationKey(),
};
export const En = [
    [Keys.categoryName, "Selection cards"], [Keys.categoryDescription, "Cards for selecting modules and options."],
    [Keys.name, "Selection card"], [Keys.description, "An illustrated card for selecting a module."],
    [Keys.title, "Title"], [Keys.content, "Description"], [Keys.button, "Button text"],
    [Keys.icon, "Main icon definition"], [Keys.decorations, "Decorative icon definitions"],
    [Keys.color, "Theme color"], [Keys.iconColor, "Main icon color"], [Keys.background, "Background color"],
    [Keys.selected, "Selected"], [Keys.disabled, "Disabled"], [Keys.seed, "Decoration layout seed"],
] as const;
export const Fa = [
    [Keys.categoryName, "کارت‌های انتخاب"], [Keys.categoryDescription, "کارت‌هایی برای انتخاب ماژول‌ها و گزینه‌ها."],
    [Keys.name, "کارت انتخاب"], [Keys.description, "کارت تصویری برای انتخاب ماژول."],
    [Keys.title, "عنوان"], [Keys.content, "توضیحات"], [Keys.button, "متن دکمه"],
    [Keys.icon, "آیکون اصلی"], [Keys.decorations, "آیکون‌های تزئینی"],
    [Keys.color, "رنگ تم"], [Keys.iconColor, "رنگ آیکون اصلی"], [Keys.background, "رنگ زمینه"],
    [Keys.selected, "انتخاب شده"], [Keys.disabled, "غیرفعال"], [Keys.seed, "بذر چیدمان تزئینات"],
] as const;
