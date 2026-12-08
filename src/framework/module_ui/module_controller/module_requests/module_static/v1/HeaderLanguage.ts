import * as CoreLanguage from "@/core_languages";
import * as UiIcons from "@/ui_icons";

const LANGUAGE_ACTIONS = new Map<string, (typeof CoreLanguage.Locale)["FA_IR"]>([
    ["set-locale-fa", CoreLanguage.Locale.FA_IR],
    ["set-locale-en", CoreLanguage.Locale.EN_US],
]);

/** Returns the shared language submenu used by page headers. */
export function createHeaderLanguageOption() {
    return {
        id: "language",
        title: "Language",
        icon: UiIcons.Src.MenuLanguage.Definition,
        children: [
            {
                id: "language-fa",
                title: "فارسی",
                icon: UiIcons.Src.LanguagePersian.Definition,
                action: "set-locale-fa",
            },
            {
                id: "language-en",
                title: "English",
                icon: UiIcons.Src.LanguageEnglish.Definition,
                action: "set-locale-en",
            },
        ],
    };
}

/** Adds the language submenu once, preserving options supplied by a page. */
export function withHeaderLanguageOption(options: readonly unknown[]): unknown[] {
    const languageOption = createHeaderLanguageOption();
    const index = options.findIndex((option) =>
        !!option && typeof option === "object" && !Array.isArray(option)
        && ((option as {id?: unknown}).id === languageOption.id
            || (option as {action?: unknown}).action === languageOption.id),
    );

    if (index < 0) return [...options, languageOption];

    const existing = options[index] as Record<string, unknown>;
    const existingChildren = Array.isArray(existing.children) ? existing.children : [];
    const defaultChildren = languageOption.children;
    const defaultIds = new Set(defaultChildren.map((item) => item.id));
    return options.map((option, optionIndex) => optionIndex !== index
        ? option
        : {
            ...languageOption,
            ...existing,
            children: [
                ...defaultChildren,
                ...existingChildren.filter((child) =>
                    !child || typeof child !== "object" || !defaultIds.has((child as {id?: string}).id ?? ""),
                ),
            ],
        });
}

/** Applies a locale action and keeps the framework config and text direction in sync. */
export function applyHeaderLanguageAction(name: unknown): boolean {
    if (typeof name !== "string") return false;
    const locale = LANGUAGE_ACTIONS.get(name);
    if (!locale) return false;
    CoreLanguage.setLocale(locale);
    return true;
}
