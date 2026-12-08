import {CreateTranslationKey} from "@/util_brands";

export const Keys = {category: {components: {inputDate: {
    name: CreateTranslationKey(),
    description: CreateTranslationKey(),
    schemas: {
        main: {name: CreateTranslationKey(), description: CreateTranslationKey()},
        header: {name: CreateTranslationKey(), description: CreateTranslationKey()},
        headerControls: {name: CreateTranslationKey(), description: CreateTranslationKey()},
        menuPlaceholder: {name: CreateTranslationKey(), description: CreateTranslationKey()},
    },
    texts: {
        label: CreateTranslationKey(),
        year: CreateTranslationKey(),
        month: CreateTranslationKey(),
    },
    props: {
        labelTitle: {name: CreateTranslationKey(), description: CreateTranslationKey()},
        status: {name: CreateTranslationKey(), description: CreateTranslationKey()},
        name: {name: CreateTranslationKey(), description: CreateTranslationKey()},
        value: {name: CreateTranslationKey(), description: CreateTranslationKey()},
        initialValuePreset: {name: CreateTranslationKey(), description: CreateTranslationKey()},
        prevYears: {name: CreateTranslationKey(), description: CreateTranslationKey()},
        nextYears: {name: CreateTranslationKey(), description: CreateTranslationKey()},
        iconShow: {name: CreateTranslationKey(), description: CreateTranslationKey()},
        type: {name: CreateTranslationKey(), description: CreateTranslationKey()},
    },
    methods: {
        change: {description: CreateTranslationKey()},
    },
    examples: {
        default: {name: CreateTranslationKey(), description: CreateTranslationKey()},
        withIcon: {name: CreateTranslationKey(), description: CreateTranslationKey()},
        withoutIcon: {name: CreateTranslationKey(), description: CreateTranslationKey()},
        solarCalendar: {name: CreateTranslationKey(), description: CreateTranslationKey()},
    },
}}}};
