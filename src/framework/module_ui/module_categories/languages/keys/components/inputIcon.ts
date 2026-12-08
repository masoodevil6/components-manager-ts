import {CreateTranslationKey, type TranslationKey} from "@/util_brands";

const metadata = () => ({name: CreateTranslationKey(), description: CreateTranslationKey()});
export const Keys = {category: {components: {inputIcon: {
    ...metadata(),
    props: {name: metadata(), value: metadata(), isDisable: metadata(), placeholder: metadata(), allowClear: metadata(), menuSelector: metadata()},
    schemas: {main: metadata(), trigger: metadata(), menu: metadata()},
    methods: {change: metadata()},
    examples: {default: metadata(), customSelector: metadata(), disabled: metadata()},
    texts: {
        placeholder: CreateTranslationKey(), search: CreateTranslationKey(), size: CreateTranslationKey(),
        color: CreateTranslationKey(), preview: CreateTranslationKey(), clear: CreateTranslationKey(),
        empty: CreateTranslationKey(), loading: CreateTranslationKey(), error: CreateTranslationKey(),
        choose: CreateTranslationKey(), appearance: CreateTranslationKey(), next: CreateTranslationKey(),
        back: CreateTranslationKey(), confirm: CreateTranslationKey(), cancel: CreateTranslationKey(),
        primaryColor: CreateTranslationKey(), secondaryColor: CreateTranslationKey(),
    },
}}}};
const k = Keys.category.components.inputIcon;
const entries: Array<[TranslationKey, string, string]> = [
    [k.name, "Icon input", "انتخاب آیکون"],
    [k.description, "Choose an icon, size and color.", "انتخاب آیکون، اندازه و رنگ."],
    [k.texts.placeholder, "Select an icon", "انتخاب آیکون"],
    [k.texts.search, "Search icons…", "جست‌وجوی آیکون…"],
    [k.texts.size, "Icon size (px)", "اندازه آیکون (پیکسل)"],
    [k.texts.color, "Icon color", "رنگ آیکون"],
    [k.texts.choose, "Choose icon", "انتخاب آیکون"],
    [k.texts.appearance, "Appearance", "ظاهر"],
    [k.texts.next, "Continue", "ادامه"],
    [k.texts.back, "Back", "بازگشت"],
    [k.texts.confirm, "Confirm", "تأیید"],
    [k.texts.cancel, "Cancel", "انصراف"],
    [k.texts.primaryColor, "Primary color", "رنگ اصلی"],
    [k.texts.secondaryColor, "Secondary color", "رنگ دوم"],
    [k.texts.preview, "Preview", "پیش‌نمایش"],
    [k.texts.clear, "Clear icon", "پاک‌کردن آیکون"],
    [k.texts.empty, "No icons found", "آیکونی پیدا نشد"],
    [k.texts.loading, "Loading icons…", "در حال بارگذاری آیکون‌ها…"],
    [k.texts.error, "Could not load icons. Reopen the menu to retry.", "بارگذاری آیکون‌ها انجام نشد؛ منو را دوباره باز کنید."],
];
for (const [key, en, fa] of [
    ["name", "Field name", "نام فیلد"], ["value", "Selected icon", "آیکون انتخاب‌شده"],
    ["isDisable", "Disabled", "غیرفعال"], ["placeholder", "Placeholder", "متن جایگزین"],
    ["allowClear", "Allow clearing", "امکان پاک‌کردن"],
    ["menuSelector", "Custom menu selector", "المنت دلخواه برای بازکردن منو"],
] as const) entries.push([k.props[key].name, en, fa], [k.props[key].description, en, fa]);
for (const [key, en, fa] of [["main", "Main", "بدنه"], ["trigger", "Icon selector", "ورودی آیکون"], ["menu", "Icon menu", "منوی آیکون"]] as const)
    entries.push([k.schemas[key].name, en, fa], [k.schemas[key].description, en, fa]);
for (const [key, en, fa] of [["default", "Icon, size and color", "آیکون، اندازه و رنگ"], ["disabled", "Disabled", "غیرفعال"]] as const)
    entries.push([k.examples[key].name, en, fa], [k.examples[key].description, en, fa]);
entries.push([k.methods.change.name, "Change", "تغییر"], [k.methods.change.description, "Called after confirming the selection.", "پس از تأیید انتخاب اجرا می‌شود."]);
entries.push(
    [k.examples.customSelector.name, "Open with a button", "بازکردن با دکمه"],
    [k.examples.customSelector.description, "Use a custom button as prop_menuSelector to open the icon menu.", "بازکردن منوی انتخاب آیکون با دکمهٔ دلخواه از طریق prop_menuSelector."],
);
export const En: Array<[TranslationKey, string]> = entries.map(([key, en]) => [key, en]);
export const Fa: Array<[TranslationKey, string]> = entries.map(([key, , fa]) => [key, fa]);
