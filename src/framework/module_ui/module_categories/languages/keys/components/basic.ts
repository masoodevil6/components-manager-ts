import { Keys as BasicCore } from "./basic/core";
import { Keys as BasicProps } from "./basic/props";
import { Keys as BasicStructure } from "./basic/structure";
import { Keys as BasicElementCreator } from "./basic/elementCreator";
import { Keys as BasicLayoutCreator } from "./basic/layoutCreator";
import { Keys as BasicStyles } from "./basic/styles";
import { Keys as BasicPageSetting } from "./basic/pageSetting";

export const Keys = {
  category: {
    components: {
      basic: {
        ...BasicCore.category.components.basic,
        props: BasicProps.category.components.basic.props,
        elementCreator:
          BasicElementCreator.category.components.basic.elementCreator,
        layoutCreator:
          BasicLayoutCreator.category.components.basic.layoutCreator,
        styles: BasicStyles.category.components.basic.styles,
        pageSetting: BasicPageSetting.category.components.basic.pageSetting,
        schemas: BasicStructure.category.components.basic.schemas,
        examples: BasicStructure.category.components.basic.examples,
      },
    },
  },
};
