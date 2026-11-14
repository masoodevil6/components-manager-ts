import { CreateTranslationKey } from "@/util_brands";

export const Keys = {
  category: {
    components: {
      basic: {
        layoutCreator: {
          name: CreateTranslationKey(),
          description: CreateTranslationKey(),
          props: {
            mode: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            components: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            defaultColumn: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            initialLayoutContent: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
          },
          editor: {
            addColumn: CreateTranslationKey(),
          },
          methods: {
            deleteLayout: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            deleteColumn: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            contentChange: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
          },
          schemas: {
            render: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
          },
          examples: {
            render: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            edit: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            allowedComponents: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
          },
        },
      },
    },
  },
};
