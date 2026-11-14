import { CreateTranslationKey } from "@/util_brands";

export const Keys = {
  category: {
    components: {
      basic: {
        elementCreator: {
          props: {
            mode: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            component: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            components: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            componentProperties: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            hasHeaderSetting: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            hasHeaderDelete: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            hasHeaderColumn: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            hasHeaderChildrenMode: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            hasTabComponent: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            hasTabProps: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            settingsUsePageSetting: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
          },
          groups: {
            header: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
            settingsWindow: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
          },
          editor: {
            addComponent: CreateTranslationKey(),
            cancel: CreateTranslationKey(),
            childrenEditorMode: CreateTranslationKey(),
            childrenRenderedMode: CreateTranslationKey(),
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
            setting: {
              name: CreateTranslationKey(),
              description: CreateTranslationKey(),
            },
          },
        },
      },
    },
  },
};
