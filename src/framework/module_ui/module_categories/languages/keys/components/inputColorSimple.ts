import {CreateTranslationKey, type TranslationKey} from "@/util_brands";

const metadata = () => ({name: CreateTranslationKey(), description: CreateTranslationKey()});
export const Keys = {category: {components: {inputColorSimple: {
    ...metadata(),
    props: {
        name: metadata(), value: metadata(), isDisable: metadata(), placeholder: metadata(),
        showColorName: metadata(), showColorCode: metadata(), allowClear: metadata(),
        confirmSelection: metadata(), copyEnabled: metadata(), hasRules: metadata(),
        listRules: metadata(), msgRules: metadata(), isAbsoluteRule: metadata(),
    },
    schemas: {main: metadata(), trigger: metadata(), palette: metadata(), color: metadata(), validation: metadata()},
    methods: {change: metadata()},
    examples: {default: metadata(), immediate: metadata(), disabled: metadata(), validation: metadata()},
    texts: {
        placeholder: CreateTranslationKey(), clear: CreateTranslationKey(), copy: CreateTranslationKey(),
        copied: CreateTranslationKey(), copyFailed: CreateTranslationKey(), invalid: CreateTranslationKey(),
        palette: CreateTranslationKey(),
    },
    colors: {
        white: CreateTranslationKey(), gray: CreateTranslationKey(), black: CreateTranslationKey(),
        red: CreateTranslationKey(), orange: CreateTranslationKey(), amber: CreateTranslationKey(),
        yellow: CreateTranslationKey(), lime: CreateTranslationKey(), green: CreateTranslationKey(),
        emerald: CreateTranslationKey(), cyan: CreateTranslationKey(), blue: CreateTranslationKey(),
        indigo: CreateTranslationKey(), violet: CreateTranslationKey(), fuchsia: CreateTranslationKey(), pink: CreateTranslationKey(),
    },
}}}};

const k = Keys.category.components.inputColorSimple;
const entries: Array<[TranslationKey, string, string]> = [
    [k.name, "Simple color input", "انتخاب رنگ ساده"],
    [k.description, "Choose one of 16 preset colors.", "انتخاب یکی از ۱۶ رنگ مشخص."],
    [k.texts.placeholder, "Select a color", "انتخاب رنگ"],
    [k.texts.clear, "Clear color", "پاک‌کردن رنگ"],
    [k.texts.copy, "Copy HEX", "کپی کد رنگ"],
    [k.texts.copied, "Color copied", "رنگ کپی شد"],
    [k.texts.copyFailed, "Could not copy color", "کپی رنگ انجام نشد"],
    [k.texts.invalid, "Choose a color from the palette.", "رنگ را از پالت انتخاب کنید."],
    [k.texts.palette, "Color palette", "پالت رنگ"],
];
for (const [key, en, fa] of [
    ["name", "Field name", "نام فیلد"], ["value", "Color value", "مقدار رنگ"],
    ["isDisable", "Disabled", "غیرفعال"], ["placeholder", "Placeholder", "متن جایگزین"],
    ["showColorName", "Show color name", "نمایش نام رنگ"], ["showColorCode", "Show HEX code", "نمایش کد رنگ"],
    ["allowClear", "Allow clearing", "امکان پاک‌کردن"], ["confirmSelection", "Confirm selection", "تأیید انتخاب"],
    ["copyEnabled", "Enable copying", "امکان کپی"], ["hasRules", "Enable validation", "فعال‌سازی اعتبارسنجی"],
    ["listRules", "Validation rules", "قوانین اعتبارسنجی"], ["msgRules", "Validation messages", "پیام‌های اعتبارسنجی"],
    ["isAbsoluteRule", "Absolute validation", "نمایش شناور اعتبارسنجی"],
] as const) entries.push([k.props[key].name, en, fa], [k.props[key].description, en, fa]);
for (const [key, en, fa] of [
    ["white", "White", "سفید"], ["gray", "Gray", "خاکستری"], ["black", "Black", "مشکی"], ["red", "Red", "قرمز"],
    ["orange", "Orange", "نارنجی"], ["amber", "Amber", "کهربایی"], ["yellow", "Yellow", "زرد"], ["lime", "Lime", "لیمویی"],
    ["green", "Green", "سبز"], ["emerald", "Emerald", "زمردی"], ["cyan", "Cyan", "فیروزه‌ای"], ["blue", "Blue", "آبی"],
    ["indigo", "Indigo", "نیلی"], ["violet", "Violet", "بنفش"], ["fuchsia", "Fuchsia", "ارغوانی"], ["pink", "Pink", "صورتی"],
] as const) entries.push([k.colors[key], en, fa]);
for (const [key, en, fa] of [
    ["main", "Main", "بدنه"], ["trigger", "Color selector", "ورودی رنگ"], ["palette", "Palette", "پالت"],
    ["color", "Color option", "گزینهٔ رنگ"], ["validation", "Validation", "اعتبارسنجی"],
] as const) entries.push([k.schemas[key].name, en, fa], [k.schemas[key].description, en, fa]);
for (const [key, en, fa] of [
    ["default", "Confirm selection", "انتخاب با تأیید"], ["immediate", "Immediate selection", "انتخاب فوری"],
    ["disabled", "Disabled", "غیرفعال"], ["validation", "Required color", "رنگ الزامی"],
] as const) entries.push([k.examples[key].name, en, fa], [k.examples[key].description, en, fa]);
entries.push([k.methods.change.name, "Change", "تغییر"], [k.methods.change.description, "Called when the committed color changes.", "هنگام تغییر رنگ ثبت‌شده اجرا می‌شود."]);
export const En: Array<[TranslationKey, string]> = entries.map(([key, en]) => [key, en]);
export const Fa: Array<[TranslationKey, string]> = entries.map(([key, , fa]) => [key, fa]);
