import { CreateTranslationKey } from "@/util_brands";

export const Keys = {
  category: {
    components: {
      basic: {
        schemas: {
          component: {
            name: CreateTranslationKey(),
            description: CreateTranslationKey(),
          },
          structure: {
            name: CreateTranslationKey(),
            description: CreateTranslationKey(),
          },
        },
        examples: {
          default: {
            name: CreateTranslationKey(),
            description: CreateTranslationKey(),
          },
          withContent: {
            name: CreateTranslationKey(),
            description: CreateTranslationKey(),
          },
          hidden: {
            name: CreateTranslationKey(),
            description: CreateTranslationKey(),
          },
        },
      },
    },
  },
};
