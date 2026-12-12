import {CreateTranslationKey} from "@/util_brands";
export const Keys = {
    name: CreateTranslationKey(), description: CreateTranslationKey(),
    props: {
        message: CreateTranslationKey(), position: CreateTranslationKey(),
        distance: CreateTranslationKey(), duration: CreateTranslationKey(), icon: CreateTranslationKey(),
        width: CreateTranslationKey(), iconWidth: CreateTranslationKey(), padding: CreateTranslationKey(),
    },
};
export const En = [
    [Keys.name, "Floating message"], [Keys.description, "A temporary message that slides into view and removes itself after leaving."],
    [Keys.props.message, "Message"], [Keys.props.position, "Entry edge"],
    [Keys.props.distance, "Distance from edge"], [Keys.props.duration, "Visible duration (ms)"], [Keys.props.icon, "Message icon"],
    [Keys.props.width, "Message width"], [Keys.props.iconWidth, "Icon area width"], [Keys.props.padding, "Message padding"],
] as const;
export const Fa = [
    [Keys.name, "پیام معلق"], [Keys.description, "پیام موقت با ورود و خروج متحرک و پاک‌سازی خودکار."],
    [Keys.props.message, "متن پیام"], [Keys.props.position, "جهت ورود"],
    [Keys.props.distance, "فاصله از لبه"], [Keys.props.duration, "مدت نمایش (میلی‌ثانیه)"], [Keys.props.icon, "آیکن پیام"],
    [Keys.props.width, "عرض پیام"], [Keys.props.iconWidth, "عرض فضای آیکن"], [Keys.props.padding, "فاصله داخلی پیام"],
] as const;
