import { CreateTranslationKey } from "@/util_brands";

export const Keys = {
  category: {
    components: {
      basic: {
        pageSetting: {
          name: CreateTranslationKey(),
          description: CreateTranslationKey(),
          props: {
            content: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            contentScrollY: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            sidebarWidth: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            sidebarIsOpen: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            sidebarHasOpenIcon: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
          },
          schemas: {
            root: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
          },
          examples: {
            default: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
          },
        },
      },
    },
  },
};
