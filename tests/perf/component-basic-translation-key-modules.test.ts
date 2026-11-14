import { describe, expect, it } from "vitest";
import { Keys as BasicKeys } from "../../src/framework/module_ui/module_categories/languages/keys/components/basic";
import { Keys as BasicCoreKeys } from "../../src/framework/module_ui/module_categories/languages/keys/components/basic/core";
import { Keys as BasicPropsKeys } from "../../src/framework/module_ui/module_categories/languages/keys/components/basic/props";
import { Keys as BasicStructureKeys } from "../../src/framework/module_ui/module_categories/languages/keys/components/basic/structure";
import { Keys as ElementCreatorKeys } from "../../src/framework/module_ui/module_categories/languages/keys/components/basic/elementCreator";
import { Keys as LayoutCreatorKeys } from "../../src/framework/module_ui/module_categories/languages/keys/components/basic/layoutCreator";
import { Keys as StylesKeys } from "../../src/framework/module_ui/module_categories/languages/keys/components/basic/styles";
import { Keys as PageSettingKeys } from "../../src/framework/module_ui/module_categories/languages/keys/components/basic/pageSetting";

describe("focused basic translation key modules", () => {
  it("keeps the legacy translation registry wired to the same key objects", () => {
    const basic = BasicKeys.category.components.basic;

    expect(basic.name).toBe(BasicCoreKeys.category.components.basic.name);
    expect(basic.description).toBe(
      BasicCoreKeys.category.components.basic.description,
    );
    expect(basic.builder).toBe(BasicCoreKeys.category.components.basic.builder);
    expect(basic.position).toBe(
      BasicCoreKeys.category.components.basic.position,
    );
    expect(basic.props).toBe(BasicPropsKeys.category.components.basic.props);
    expect(basic.schemas).toBe(
      BasicStructureKeys.category.components.basic.schemas,
    );
    expect(basic.examples).toBe(
      BasicStructureKeys.category.components.basic.examples,
    );
    expect(basic.elementCreator).toBe(
      ElementCreatorKeys.category.components.basic.elementCreator,
    );
    expect(basic.layoutCreator).toBe(
      LayoutCreatorKeys.category.components.basic.layoutCreator,
    );
    expect(basic.styles).toBe(StylesKeys.category.components.basic.styles);
    expect(basic.pageSetting).toBe(
      PageSettingKeys.category.components.basic.pageSetting,
    );
  });
});
