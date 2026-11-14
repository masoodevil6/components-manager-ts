import * as CoreComponents from "@/core_components";
import * as CoreLanguage from "@/core_languages";
import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import type * as UtilOptionsStdTypes from "@/util_options_std";
import * as ComponentStructure from "../componentStructure/runtime";
import * as ComponentCollapse from "../componentCollapse/runtime";
import {Keys} from "../../../module_categories/languages/keys/components/basic/styles";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import {Props, PropsType, PropsConfigType} from "./Props";
import {Schemas} from "./Schemas";
import {Definition} from "./Definition";
import {createCssStyles} from "../componentElementCreator/CssStyleRuntime";

const STYLE_GROUP = Object.freeze({
  BORDER: "border",
  MARGIN: "margin",
  PADDING: "padding",
  BORDER_RADIUS: "borderRadius",
  COLORS: "colors",
  ELEMENT_SIZE: "elementSize",
  TEXT: "text",
});

const STYLE_PROPERTY_GROUPS: ReadonlyArray<readonly [string, readonly string[]]> = [
  [STYLE_GROUP.BORDER, [
    "border-top-width", "border-right-width", "border-bottom-width", "border-left-width",
    "border-top-color", "border-right-color", "border-bottom-color", "border-left-color",
    "border-top-style", "border-right-style", "border-bottom-style", "border-left-style",
  ]],
  [STYLE_GROUP.MARGIN, ["margin-top", "margin-right", "margin-bottom", "margin-left"]],
  [STYLE_GROUP.PADDING, ["padding-top", "padding-right", "padding-bottom", "padding-left"]],
  [STYLE_GROUP.BORDER_RADIUS, [
    "border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius",
  ]],
  [STYLE_GROUP.COLORS, ["background-color", "color"]],
  [STYLE_GROUP.ELEMENT_SIZE, ["height", "width"]],
  [STYLE_GROUP.TEXT, ["font-size", "line-height", "text-align", "font-weight", "text-decoration", "text-transform"]],
];

const STYLE_PROPERTY_GROUP = new Map(
  STYLE_PROPERTY_GROUPS.flatMap(([groupKey, properties]) => properties.map((property) => [property, groupKey] as const)),
);
const STYLE_GROUP_TITLES: Record<string, string> = {
  [STYLE_GROUP.BORDER]: "Border",
  [STYLE_GROUP.MARGIN]: "Margin",
  [STYLE_GROUP.PADDING]: "Padding",
  [STYLE_GROUP.BORDER_RADIUS]: "Border radius",
  [STYLE_GROUP.COLORS]: "Colors",
  [STYLE_GROUP.ELEMENT_SIZE]: "Element size",
  [STYLE_GROUP.TEXT]: "Text",
};
const STYLE_GROUP_ORDER = [
  STYLE_GROUP.MARGIN,
  STYLE_GROUP.BORDER,
  STYLE_GROUP.PADDING,
  STYLE_GROUP.ELEMENT_SIZE,
  STYLE_GROUP.BORDER_RADIUS,
  STYLE_GROUP.COLORS,
  STYLE_GROUP.TEXT,
];

type ComponentStylesPropsType = StructurePropsType & PropsType;
type ComponentStylesConfigType = StructurePropsType & PropsConfigType;
type ComponentStylesOptionGroups = typeof import("@/util_options_std/group");
type ComponentStylesEditorRuntime = {
  Border: typeof import("../componentBorder/runtime");
  InputGroup: typeof import("../componentInputGroup/runtime");
  InputSelectOption: typeof import("../componentInputSelectOption/runtime");
  InputSimple: typeof import("../componentInputSimple/runtime");
  SelectCustomSimple: typeof import("../componentSelectCustomSimple/runtime");
  InputColor: typeof import("../componentInputColor/runtime");
  OptionGroups: ComponentStylesOptionGroups;
};
const STYLE_GROUP_SIZE_ELEMENT_KEY = STYLE_GROUP.ELEMENT_SIZE;

export class ComponentStyles extends ComponentStructure.Component {
  protected override _COMPONENT_DEFINITION = Definition;
  protected override _COMPONENT_PATTERN: any = CoreComponents.DefineProp<
    ComponentStylesPropsType & Record<string, any>
  >({
    ...ComponentStructureTrait.props,
    ...Props,
  } as any);
  protected override _COMPONENT_SCHEMA: any = CoreComponents.DefineSchema<
    any,
    ComponentStylesPropsType & Record<string, any>
  >({
    ...ComponentStructureTrait.schemas,
    ...Schemas,
  } as any);

  private readonly _STYLE_GROUP_EDITORS: any[] = [];
  private readonly _STYLE_GROUP_BORDERS: InstanceType<ComponentStylesEditorRuntime["Border"]["Component"]>[] = [];
  private readonly _STYLE_GROUP_COLLAPSES = new Map<string, ComponentCollapse.Component>();
  private _EDITOR_RUNTIME: ComponentStylesEditorRuntime | null = null;
  private _EDITOR_RUNTIME_PROMISE: Promise<ComponentStylesEditorRuntime> | null = null;
  private _DISPOSED = false;
  private _PREVIEW_MARGIN_BOX: CoreReactive.App | null = null;
  private _PREVIEW_BORDER_BOX: CoreReactive.App | null = null;
  private _PREVIEW_PADDING_BOX: CoreReactive.App | null = null;
  private _PREVIEW_CONTENT_BOX: CoreReactive.App | null = null;

  constructor(
    config?: Partial<ComponentStylesConfigType>,
    methods?: Record<string, any>,
    identity?: {unique?: any; emit?: any; events?: Record<string, any> | null},
  ) {
    super("componentStyles", null, identity as any);
    this.renderComponent(config ?? {} as any, methods as any, identity?.events ?? null);
  }

  dispose(): void {
    this._DISPOSED = true;
    this._EDITOR_RUNTIME_PROMISE = null;
    for (const editor of this._STYLE_GROUP_EDITORS) editor?.dispose?.();
    this._STYLE_GROUP_EDITORS.length = 0;
    for (const collapse of this._STYLE_GROUP_COLLAPSES.values()) collapse.dispose();
    this._STYLE_GROUP_COLLAPSES.clear();
    for (const border of this._STYLE_GROUP_BORDERS) border.dispose();
    this._STYLE_GROUP_BORDERS.length = 0;
    this._PREVIEW_CONTENT_BOX = null;
    this._PREVIEW_PADDING_BOX = null;
    this._PREVIEW_BORDER_BOX = null;
    this._PREVIEW_MARGIN_BOX = null;
    this.getScope().dispose();
  }

  override renderContentComponent(
    _attrsDefault: CoreComponents.PartAttrDefault,
    _data: Record<string, CoreObservable.App<any>>,
  ): CoreReactive.App {
    return this.executeSchemaPart(Schemas.STYLES.part, {});
  }

  override renderManagerComponent(
    partName: string,
    attrsDefault: CoreComponents.PartAttrDefault,
    data: Record<string, CoreObservable.App<any>>,
    extra?: any,
  ): CoreReactive.App {
    switch (partName) {
      case ComponentStructureTrait.schemas.COMPONENT.part:
        return ComponentStructureTrait.renderComponentSchema(this, attrsDefault, data);
      case ComponentStructureTrait.schemas.STRUCTURE.part:
        return ComponentStructureTrait.renderStructureSchema(this, attrsDefault, data);
      case Schemas.STYLES.part:
        return this.renderStyles(attrsDefault, data);
      default:
        return super.renderManagerComponent(partName, attrsDefault, data, extra);
    }
  }

  private renderStyles(
    attrsDefault: CoreComponents.PartAttrDefault,
    data: Record<string, CoreObservable.App<any>>,
  ): CoreReactive.App {
    const bind = this._COMPONENT_PROPS_BIND;
    const selectionObservable = data?.prop_styleGroups ?? bind.prop_styleGroups;
    const valuesObservable = data?.prop_value ?? bind.prop_value;
    const selectedProperties = this.readStyleGroups(selectionObservable);
    const values = this.readValues(valuesObservable);
    const collapses = this.getStyleGroupCollapses(selectedProperties);
    const boxModelGroupKeys = new Set<string>([
      STYLE_GROUP.MARGIN,
      STYLE_GROUP.PADDING,
      STYLE_GROUP.ELEMENT_SIZE,
    ]);
    const styles = CoreObservable.App.computed(
      (
        flatValues: Record<string, any> | null | undefined,
        selected: string[] | null | undefined,
      ) => ({
        borderStyle: "solid",
        borderColor: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_2),
        borderWidth: "1px",
        padding: "0.75rem 1.25rem",
        ...createCssStyles(Object.fromEntries(
          (selected ?? []).filter((property) => {
            const groupKey = STYLE_PROPERTY_GROUP.get(property);
            return groupKey != null
              && !boxModelGroupKeys.has(groupKey)
              && Object.prototype.hasOwnProperty.call(flatValues ?? {}, property);
          })
            .map((property) => [property, flatValues?.[property]]),
        )),
      }),
      [valuesObservable, selectionObservable],
      this.getScope(),
    );

    const collapseElements = collapses.map(
      (collapse) => collapse.getReactiveElement() as CoreReactive.App,
    );
    const previewValues = (property: string) => CoreObservable.App.computed(
      (currentValues: Record<string, any> | null | undefined) => {
        const value = currentValues?.[property];
        return value == null || value === "" ? "—" : String(value);
      },
      [valuesObservable],
      this.getScope(),
    );
    const makeBoxLayer = (
      title: string,
      properties: Array<{title: string; property: string}>,
      content: CoreReactive.App,
    ) => CoreReactive.App.div({
      styles: {display: "flex", flexDirection: "column", gap: "0.4rem", minWidth: "0"},
      children: [
        CoreReactive.App.div({
          styles: {fontSize: "0.7rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.04em"},
          children: [title],
        }),
        CoreReactive.App.div({
          styles: {display: "grid", gridTemplateColumns: `repeat(${properties.length}, minmax(0, 1fr))`, gap: "0.25rem", minWidth: "0"},
          children: properties.map(({title: side, property}) => CoreReactive.App.div({
            styles: {display: "flex", flexDirection: "column", alignItems: "center", minWidth: "0", lineHeight: "1.2"},
            children: [
              CoreReactive.App.div({styles: {fontSize: "0.6rem", opacity: "0.75"}, children: [side]}),
              CoreReactive.App.div({styles: {fontSize: "0.7rem", fontWeight: "600", maxWidth: "100%", overflowWrap: "anywhere"}, children: [previewValues(property)]}),
            ],
          })),
        }),
        content,
      ],
    });
    const directions = (prefix: "margin-" | "padding-", sides: Array<"top" | "right" | "bottom" | "left">) =>
      sides.map((side) => ({title: side, property: `${prefix}${side}`}));
    const marginBoxColor = this.getStyleGroupBorderPalette(STYLE_GROUP.MARGIN)!;
    const borderBoxColor = this.getStyleGroupBorderPalette(STYLE_GROUP.BORDER)!;
    const paddingBoxColor = this.getStyleGroupBorderPalette(STYLE_GROUP.PADDING)!;

    this._PREVIEW_CONTENT_BOX ??= this.createPreviewBox(makeBoxLayer("content", [
        {title: "width", property: "width"},
        {title: "height", property: "height"},
      ], CoreReactive.App.div({
        styles: {display: "flex", alignItems: "center", justifyContent: "center", minHeight: "2.5rem", padding: "0.5rem"},
        children: [CoreReactive.App.div({
          styles: {fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", width: "100%", minWidth: "6rem", minHeight: "2.5rem", display: "grid", alignItems: "center", boxSizing: "border-box"},
          stylesBind: styles as any,
          children: ["preview"],
        })],
      })), {
        background: UtilStyle.Css_Color(UtilConst.ColorMain.INFO, UtilConst.ColorGrad.GRADE_5),
        color: UtilStyle.Css_Color(UtilConst.ColorMain.DARK, UtilConst.ColorGrad.GRADE_1),
        border: UtilStyle.Css_Color(UtilConst.ColorMain.INFO, UtilConst.ColorGrad.GRADE_2),
      });
    this._PREVIEW_PADDING_BOX ??= this.createPreviewBox(
      makeBoxLayer("padding", directions("padding-", ["top", "right", "bottom", "left"]), this._PREVIEW_CONTENT_BOX),
      {background: paddingBoxColor.background, color: UtilStyle.Css_Color(UtilConst.ColorMain.DARK, UtilConst.ColorGrad.GRADE_1), border: paddingBoxColor.border},
    );
    this._PREVIEW_BORDER_BOX ??= this.createPreviewBox(makeBoxLayer("border", [
        {title: "top", property: "border-top-width"},
        {title: "right", property: "border-right-width"},
        {title: "bottom", property: "border-bottom-width"},
        {title: "left", property: "border-left-width"},
      ], this._PREVIEW_PADDING_BOX),
      {background: borderBoxColor.background, color: UtilStyle.Css_Color(UtilConst.ColorMain.DARK, UtilConst.ColorGrad.GRADE_1), border: borderBoxColor.border},
    );
    this._PREVIEW_MARGIN_BOX ??= this.createPreviewBox(
      makeBoxLayer("margin", directions("margin-", ["top", "right", "bottom", "left"]), this._PREVIEW_BORDER_BOX),
      {background: marginBoxColor.background, color: UtilStyle.Css_Color(UtilConst.ColorMain.DARK, UtilConst.ColorGrad.GRADE_1), border: marginBoxColor.border, borderStyle: "dashed"},
    );

    return CoreReactive.App.section({
      attrs: {...attrsDefault},
      className: ["d-flex", "flex-column", "gap-3"],
      styles: {width: "100%", height: "100%", minHeight: "0", overflow: "hidden"},
      children: [
        CoreReactive.App.section({
          attrs: {"data-part-name": "part-component-styles-preview"},
          styles: {width: "100%", flex: "0 0 auto"},
          children: [this._PREVIEW_MARGIN_BOX],
        }),
        CoreReactive.App.section({
          attrs: {"data-part-name": "part-component-styles-editor"},
          styles: {width: "100%", minHeight: "0", flex: "1 1 auto", overflowY: "auto", overflowX: "hidden"},
          children: collapseElements,
        }),
      ],
    });
  }

  private createPreviewBox(
    content: CoreReactive.App,
    options: {background: string; color: string; border: string; borderStyle?: "solid" | "dashed"},
  ): CoreReactive.App {
    return CoreReactive.App.div({
      className: ["w-100"],
      styles: {
        display: "flow-root",
        width: "100%",
        padding: "0.5rem",
        boxSizing: "border-box",
        border: `1px ${options.borderStyle ?? "solid"} ${options.border}`,
        color: options.color,
        backgroundColor: options.background,
      },
      children: [content],
    });
  }

  private getStyleGroupCollapses(
    selectedProperties: string[],
  ): ComponentCollapse.Component[] {
    const selectedByGroup = new Map<string, string[]>();
    for (const property of selectedProperties) {
      const groupKey = STYLE_PROPERTY_GROUP.get(property);
      if (!groupKey) continue;
      const groupProperties = selectedByGroup.get(groupKey) ?? [];
      groupProperties.push(property);
      selectedByGroup.set(groupKey, groupProperties);
    }

    for (const [groupKey, properties] of selectedByGroup) {
      const isSizeElementGroup = groupKey === STYLE_GROUP_SIZE_ELEMENT_KEY;
      const collapseKey = groupKey;
      if (this._STYLE_GROUP_COLLAPSES.has(collapseKey)) continue;

      const titleKey = isSizeElementGroup
        ? Keys.category.components.basic.styles.groups.elementSize.name
        : groupKey === STYLE_GROUP.TEXT
          ? Keys.category.components.basic.styles.groups.text.name
          : groupKey === STYLE_GROUP.COLORS
            ? Keys.category.components.basic.styles.groups.colors.name
            : groupKey === STYLE_GROUP.BORDER
              ? Keys.category.components.basic.styles.groups.border.name
              : groupKey === STYLE_GROUP.MARGIN
                ? Keys.category.components.basic.styles.groups.margin.name
                : groupKey === STYLE_GROUP.PADDING
                  ? Keys.category.components.basic.styles.groups.padding.name
                  : Keys.category.components.basic.styles.groups.borderRadius.name;
      const groupPalette = this.getStyleGroupBorderPalette(groupKey);
      let bodyCreated = false;
      let bodyLoading = false;
      let collapse: ComponentCollapse.Component;
      collapse = new ComponentCollapse.Component({
        prop_collapseTitle: this.translate(titleKey, STYLE_GROUP_TITLES[groupKey] ?? "Text"),
        prop_collapseBody: CoreReactive.App.div({className: ["row", "g-3"], children: []}),
        prop_collapseBodyIsOpen: false,
        prop_collapseBorderClass: ["w-100"],
        ...(groupPalette ? {
          prop_collapseBorderBackground: groupPalette.background,
          prop_collapseBorderColor: groupPalette.border,
          prop_collapseTitleColor: UtilStyle.Css_Color(UtilConst.ColorMain.DARK, UtilConst.ColorGrad.GRADE_1),
        } : {}),
      } as any, {
        CLICK: (_event, _dataArgs, componentArgs) => {
          if (!componentArgs?.IS_OPEN || bodyCreated || bodyLoading) return;
          bodyLoading = true;
          collapse.set("prop_collapseBody", CoreReactive.App.div({
            attrs: {"data-style-editor-loading": "true"},
            children: ["Loading style editor..."],
          }));
          void this.loadEditorRuntime()
            .then((editorRuntime) => {
              if (this._DISPOSED || !this._STYLE_GROUP_COLLAPSES.has(collapseKey)) return;
              const body = this.createStyleGroupBody(
                groupKey,
                properties,
                this.readValues(this.get("prop_value")),
                editorRuntime,
              );
              bodyCreated = true;
              bodyLoading = false;
              if (body) collapse.set("prop_collapseBody", body);
            })
            .catch((error) => {
              bodyLoading = false;
              if (!this._DISPOSED) {
                console.error("ComponentStyles could not load its style editor", error);
              }
            });
        },
      } as any);
      this._STYLE_GROUP_COLLAPSES.set(collapseKey, collapse);
    }
    const groupOrderIndex = new Map<string, number>(STYLE_GROUP_ORDER.map((groupKey, index) => [groupKey, index]));
    return [...this._STYLE_GROUP_COLLAPSES.entries()]
      .sort(([groupA], [groupB]) =>
        (groupOrderIndex.get(groupA) ?? Number.MAX_SAFE_INTEGER)
        - (groupOrderIndex.get(groupB) ?? Number.MAX_SAFE_INTEGER),
      )
      .map(([, collapse]) => collapse);
  }

  private loadEditorRuntime(): Promise<ComponentStylesEditorRuntime> {
    if (this._EDITOR_RUNTIME) return Promise.resolve(this._EDITOR_RUNTIME);
    if (!this._EDITOR_RUNTIME_PROMISE) {
      this._EDITOR_RUNTIME_PROMISE = Promise.all([
        import("../componentBorder/runtime"),
        import("../componentInputGroup/runtime"),
        import("../componentInputSelectOption/runtime"),
        import("../componentInputSimple/runtime"),
        import("../componentSelectCustomSimple/runtime"),
        import("../componentInputColor/runtime"),
          import("@/util_options_std/group"),
      ]).then(([Border, InputGroup, InputSelectOption, InputSimple, SelectCustomSimple, InputColor, OptionGroups]) => {
        const runtime = {Border, InputGroup, InputSelectOption, InputSimple, SelectCustomSimple, InputColor, OptionGroups};
        if (!this._DISPOSED) this._EDITOR_RUNTIME = runtime;
        return runtime;
      });
    }
    return this._EDITOR_RUNTIME_PROMISE;
  }

  private createStyleGroupBody(
    groupKey: string,
    properties: string[],
    values: Record<string, any>,
    editorRuntime: ComponentStylesEditorRuntime,
  ): CoreReactive.App | null {
    const optionGroups = editorRuntime.OptionGroups;
    const inputComponents = {
      InputGroup: editorRuntime.InputGroup.Component,
      InputSimple: editorRuntime.InputSimple.Component,
      SelectCustomSimple: editorRuntime.SelectCustomSimple.Component,
    };
    const isSizeElementGroup = groupKey === STYLE_GROUP_SIZE_ELEMENT_KEY;
    let editors: any[] = [];
    if (isSizeElementGroup) {
      editors = this.createElementSizeEditors(properties, values, inputComponents, editorRuntime);
    } else if (groupKey === STYLE_GROUP.TEXT) {
      editors = this.createTextStyleEditors(properties, values, inputComponents, editorRuntime);
    } else if (groupKey === STYLE_GROUP.COLORS) {
      editors = this.createColorEditors(properties, values, editorRuntime);
    } else if (groupKey === STYLE_GROUP.BORDER) {
      const borderWidthProperties = properties.filter((property) =>
        Object.values(optionGroups.Border.Direction).includes(property as UtilOptionsStdTypes.BorderDirection),
      ) as UtilOptionsStdTypes.BorderDirection[];
      let borderWidthEditors: any[] = [];
      if (borderWidthProperties.length > 0) {
        borderWidthEditors = optionGroups.Border.createDirectionEditors(
          inputComponents,
          this.pickValues(borderWidthProperties, values),
          {
            directions: borderWidthProperties,
            directionTitles: {
              [optionGroups.Border.Direction.TOP]: this.label(Keys.category.components.basic.styles.props.borderTop.name, "Border top"),
              [optionGroups.Border.Direction.RIGHT]: this.label(Keys.category.components.basic.styles.props.borderRight.name, "Border right"),
              [optionGroups.Border.Direction.BOTTOM]: this.label(Keys.category.components.basic.styles.props.borderBottom.name, "Border bottom"),
              [optionGroups.Border.Direction.LEFT]: this.label(Keys.category.components.basic.styles.props.borderLeft.name, "Border left"),
            },
            labels: this.borderInputLabels(),
            onChange: (property, value) => this.setPropValue(property, value),
          },
        );
      }
      const borderColorEditors = this.createBorderColorEditors(properties, values, editorRuntime);
      const borderStyleProperties = properties.filter((property) =>
        Object.values(optionGroups.Border.Style.Direction).includes(property as UtilOptionsStdTypes.BorderStyleDirection),
      ) as UtilOptionsStdTypes.BorderStyleDirection[];
      const borderStyleEditors = optionGroups.Border.Style.createDirectionEditors(
        this.pickValues(borderStyleProperties, values) as UtilOptionsStdTypes.BorderStyleGroupValue<string | null>,
        {
          selector: editorRuntime.InputSelectOption.Component,
          directions: borderStyleProperties,
          directionTitles: {
            [optionGroups.Border.Style.Direction.TOP]: this.label(Keys.category.components.basic.styles.props.borderTopStyle.name, "Border top style"),
            [optionGroups.Border.Style.Direction.RIGHT]: this.label(Keys.category.components.basic.styles.props.borderRightStyle.name, "Border right style"),
            [optionGroups.Border.Style.Direction.BOTTOM]: this.label(Keys.category.components.basic.styles.props.borderBottomStyle.name, "Border bottom style"),
            [optionGroups.Border.Style.Direction.LEFT]: this.label(Keys.category.components.basic.styles.props.borderLeftStyle.name, "Border left style"),
          },
          onChange: (property, value) => this.setPropValue(property, value),
        },
      );
      const editorsBySide = new Map<string, any[]>();
      for (const editor of [...borderWidthEditors, ...borderStyleEditors, ...borderColorEditors]) {
        const side = editor.direction.split("-")[1];
        const sideEditors = editorsBySide.get(side) ?? [];
        sideEditors.push(editor);
        editorsBySide.set(side, sideEditors);
      }
      editors = ["top", "right", "bottom", "left"].flatMap((side) => editorsBySide.get(side) ?? []);
    } else if (groupKey === STYLE_GROUP.MARGIN) {
      editors = optionGroups.Margin.createDirectionEditors(
        this.pickValues(properties, values) as UtilOptionsStdTypes.MarginGroupValues,
        {
          components: inputComponents,
          directions: properties as UtilOptionsStdTypes.MarginDirection[],
          directionTitles: {
            [optionGroups.Margin.Direction.TOP]: this.label(Keys.category.components.basic.styles.props.marginTop.name, "Margin top"),
            [optionGroups.Margin.Direction.RIGHT]: this.label(Keys.category.components.basic.styles.props.marginRight.name, "Margin right"),
            [optionGroups.Margin.Direction.BOTTOM]: this.label(Keys.category.components.basic.styles.props.marginBottom.name, "Margin bottom"),
            [optionGroups.Margin.Direction.LEFT]: this.label(Keys.category.components.basic.styles.props.marginLeft.name, "Margin left"),
          },
          labels: this.inputLabels("margin"),
          onChange: (property, value) => this.setPropValue(property, value),
        },
      );
    } else if (groupKey === STYLE_GROUP.PADDING) {
      editors = optionGroups.Padding.createDirectionEditors(
        this.pickValues(properties, values) as UtilOptionsStdTypes.PaddingGroupValues,
        {
          components: inputComponents,
          directions: properties as UtilOptionsStdTypes.PaddingDirection[],
          directionTitles: {
            [optionGroups.Padding.Direction.TOP]: this.label(Keys.category.components.basic.styles.props.paddingTop.name, "Padding top"),
            [optionGroups.Padding.Direction.RIGHT]: this.label(Keys.category.components.basic.styles.props.paddingRight.name, "Padding right"),
            [optionGroups.Padding.Direction.BOTTOM]: this.label(Keys.category.components.basic.styles.props.paddingBottom.name, "Padding bottom"),
            [optionGroups.Padding.Direction.LEFT]: this.label(Keys.category.components.basic.styles.props.paddingLeft.name, "Padding left"),
          },
          labels: this.inputLabels("padding"),
          onChange: (property, value) => this.setPropValue(property, value),
        },
      );
    } else if (groupKey === STYLE_GROUP.BORDER_RADIUS) {
      editors = optionGroups.BorderRadius.createCornerEditors(
        this.pickValues(properties, values) as UtilOptionsStdTypes.BorderRadiusGroupValues,
        {
          components: inputComponents,
          corners: properties as UtilOptionsStdTypes.BorderRadiusCorner[],
          cornerTitles: {
            [optionGroups.BorderRadius.Corner.TOP_LEFT]: this.label(Keys.category.components.basic.styles.props.borderRadiusTopLeft.name, "Border radius top left"),
            [optionGroups.BorderRadius.Corner.TOP_RIGHT]: this.label(Keys.category.components.basic.styles.props.borderRadiusTopRight.name, "Border radius top right"),
            [optionGroups.BorderRadius.Corner.BOTTOM_RIGHT]: this.label(Keys.category.components.basic.styles.props.borderRadiusBottomRight.name, "Border radius bottom right"),
            [optionGroups.BorderRadius.Corner.BOTTOM_LEFT]: this.label(Keys.category.components.basic.styles.props.borderRadiusBottomLeft.name, "Border radius bottom left"),
          },
          labels: this.inputLabels("borderRadius"),
          onChange: (property, value) => this.setPropValue(property, value),
        },
      );
    }

    if (editors.length === 0) return null;
    const controls = editors.map(({component}: any) => {
      this._STYLE_GROUP_EDITORS.push(component);
      return CoreReactive.App.div({
        className: ["col-12"],
        children: [component.getReactiveElement() as CoreReactive.App],
      });
    });
    const bodyContent = CoreReactive.App.div({className: ["row", "g-3"], children: controls});
    const groupPalette = this.getStyleGroupBorderPalette(groupKey);
    let collapseBody: any = bodyContent;
    if (groupPalette) {
      const bodyBorder = new editorRuntime.Border.Component({
        prop_content: bodyContent as any,
        prop_contentBackgroundColor: groupPalette.background,
        prop_contentColor: UtilStyle.Css_Color(UtilConst.ColorMain.DARK, UtilConst.ColorGrad.GRADE_1),
        prop_borderColor: groupPalette.border,
        prop_borderType: editorRuntime.Border.BorderTypes.SOLID,
        prop_borderClass: ["w-100"],
        prop_borderStyles: {padding: "0.75rem", boxSizing: "border-box"},
      } as any);
      this._STYLE_GROUP_BORDERS.push(bodyBorder);
      collapseBody = bodyBorder.getReactiveElement();
    }
    return collapseBody as CoreReactive.App;
  }

  private getStyleGroupBorderPalette(groupKey: string): {background: string; border: string} | null {
    const palettes: Record<string, {background: string; border: string}> = {
      [STYLE_GROUP.MARGIN]: {
        background: UtilStyle.Css_Color(UtilConst.ColorMain.WARNING, UtilConst.ColorGrad.GRADE_5),
        border: UtilStyle.Css_Color(UtilConst.ColorMain.WARNING, UtilConst.ColorGrad.GRADE_2),
      },
      [STYLE_GROUP.BORDER]: {
        background: UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_4),
        border: UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1),
      },
      [STYLE_GROUP.PADDING]: {
        background: UtilStyle.Css_Color(UtilConst.ColorMain.SUCCESS, UtilConst.ColorGrad.GRADE_5),
        border: UtilStyle.Css_Color(UtilConst.ColorMain.SUCCESS, UtilConst.ColorGrad.GRADE_2),
      },
    };
    return palettes[groupKey] ?? null;
  }

  private createTextStyleEditors(
    properties: string[],
    values: Record<string, any>,
    inputComponents: Record<string, any>,
    editorRuntime: ComponentStylesEditorRuntime,
  ): any[] {
    const editors: any[] = [];
    const optionGroups = editorRuntime.OptionGroups;
    const fontSize = optionGroups.Text.FontSize;
    if (properties.includes(fontSize.Key)) {
      editors.push(...fontSize.createEditors({value: values[fontSize.Key]}, {
        components: inputComponents,
        title: this.label(Keys.category.components.basic.styles.props.fontSize.name, "Font size"),
        labels: this.inputLabels("fontSize"),
        onChange: (value) => this.setPropValue(fontSize.Key, value),
      }));
    }
    const lineHeight = optionGroups.Text.LineHeight;
    if (properties.includes(lineHeight.Key)) {
      editors.push(...lineHeight.createEditors({value: values[lineHeight.Key]}, {
        components: inputComponents,
        title: this.label(Keys.category.components.basic.styles.props.lineHeight.name, "Line height"),
        labels: this.inputLabels("lineHeight"),
        onChange: (value) => this.setPropValue(lineHeight.Key, value),
      }));
    }
    const textProps = Keys.category.components.basic.styles.props;
    const selectDefinitions = [
      {definition: optionGroups.Text.Align, title: this.label(textProps.textAlign.name, "Text align")},
      {definition: optionGroups.Text.Weight, title: this.label(textProps.fontWeight.name, "Font weight")},
      {definition: optionGroups.Text.Decoration, title: this.label(textProps.textDecoration.name, "Text decoration")},
      {definition: optionGroups.Text.Transform, title: this.label(textProps.textTransform.name, "Text transform")},
    ];
    for (const {definition, title} of selectDefinitions) {
      if (!properties.includes(definition.Key)) continue;
      const component = new editorRuntime.InputSelectOption.Component({
        prop_name: definition.Key,
        prop_itemSelected: values[definition.Key] ?? null,
        prop_options: definition.Values.map((value) => ({id: value, name: value})),
        prop_labelShow: true,
        prop_labelTitle: title,
        prop_structureStyles: {width: "100%"},
      } as any, {
        SELECT_CHANGE: (_event, _dataArgs, componentArgs) => {
          const value = componentArgs?.VALUE == null ? null : String(componentArgs.VALUE);
          this.setPropValue(definition.Key, value);
        },
      } as any);
      editors.push({component});
    }
    return editors;
  }

  private createColorEditors(
    properties: string[],
    values: Record<string, any>,
    editorRuntime: ComponentStylesEditorRuntime,
  ): any[] {
    const colors = editorRuntime.OptionGroups.Colors;
    const editors: any[] = [];
    const definitions = [
      {
        property: colors.BackgroundColor.Key,
        title: this.label(Keys.category.components.basic.styles.props.backgroundColor.name, "Background color"),
      },
      {
        property: colors.TextColor.Key,
        title: this.label(Keys.category.components.basic.styles.props.textColor.name, "Text color"),
      },
    ];

    for (const {property, title} of definitions) {
      if (!properties.includes(property)) continue;
      editors.push(this.createColorEditor(property, title, values[property], editorRuntime));
    }

    return editors;
  }

  private createBorderColorEditors(
    properties: string[],
    values: Record<string, any>,
    editorRuntime: ComponentStylesEditorRuntime,
  ): any[] {
    const border = editorRuntime.OptionGroups.Border;
    const labels = Keys.category.components.basic.styles.props;
    const definitions = [
      {property: border.Color.TOP, title: this.label(labels.borderTopColor.name, "Border top color")},
      {property: border.Color.RIGHT, title: this.label(labels.borderRightColor.name, "Border right color")},
      {property: border.Color.BOTTOM, title: this.label(labels.borderBottomColor.name, "Border bottom color")},
      {property: border.Color.LEFT, title: this.label(labels.borderLeftColor.name, "Border left color")},
    ];
    return definitions
      .filter(({property}) => properties.includes(property))
      .map(({property, title}) => ({
        direction: property,
        ...this.createColorEditor(property, title, values[property], editorRuntime),
      }));
  }

  private createColorEditor(
    property: string,
    title: string,
    value: unknown,
    editorRuntime: ComponentStylesEditorRuntime,
  ): any {
    const initialColor = this.resolveColorEditorValue(value);
    const colorValue = new CoreObservable.App<string | null>(initialColor);
    const selectedColor = new CoreObservable.App<string | null>(initialColor);
    const component = new editorRuntime.InputColor.Component({
      prop_name: property,
      prop_value: colorValue,
      prop_colorSelected: selectedColor,
      prop_colorSelector: editorRuntime.InputColor.colorSelector.Full,
      prop_labelTitle: title,
      prop_structureStyles: {width: "100%"},
    } as any);
    // The full editor commits the selected color after picker confirmation.
    colorValue.subscribe((updatedValue) => {
      console.log("[ComponentStyles] color observable updated", {property, value: updatedValue});
      this.setPropValue(property, updatedValue);
    }, this.getScope());
    return {component};
  }

  private resolveColorEditorValue(value: unknown): string | null {
    if (typeof value !== "string" || typeof document === "undefined" || !document.body) {
      return typeof value === "string" ? value : null;
    }
    const probe = document.createElement("span");
    probe.style.color = value;
    if (!probe.style.color) return value;
    document.body.appendChild(probe);
    const resolved = window.getComputedStyle(probe).color;
    probe.remove();
    const channels = resolved.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (!channels) return value;
    return `#${channels.slice(1, 4).map((channel) => Number(channel).toString(16).padStart(2, "0")).join("")}`;
  }

  private createElementSizeEditors(
    properties: string[],
    values: Record<string, any>,
    inputComponents: Record<string, any>,
    editorRuntime: ComponentStylesEditorRuntime,
  ): any[] {
    const editors: any[] = [];
    const elementSize = editorRuntime.OptionGroups.ElementSize;
    if (properties.includes(elementSize.Height.Key)) {
      editors.push(...elementSize.Height.createEditors({value: values.height}, {
        components: inputComponents,
        title: this.label(Keys.category.components.basic.styles.groups.height.name, "Height"),
        labels: this.inputLabels("height"),
        onChange: (value) => this.setPropValue("height", value),
      }));
    }
    if (properties.includes(elementSize.Width.Key)) {
      editors.push(...elementSize.Width.createEditors({value: values.width}, {
        components: inputComponents,
        title: this.label(Keys.category.components.basic.styles.groups.width.name, "Width"),
        labels: this.inputLabels("width"),
        onChange: (value) => this.setPropValue("width", value),
      }));
    }
    return editors;
  }

  private inputLabels(prefix: string): Record<string, string> {
    const props = Keys.category.components.basic.styles.props as any;
    return {
      size: this.label(props[`${prefix}Size`]?.name, "Preset size"),
      numberUnit: this.label(props[`${prefix}NumberUnit`]?.name, "Number + unit"),
      custom: this.label(props[`${prefix}Custom`]?.name, "Custom CSS"),
    };
  }

  private borderInputLabels(): Record<string, string> {
    const props = Keys.category.components.basic.styles.props;
    return {
      size: this.label(props.borderSize.name, "Preset size"),
      numberUnit: this.label(props.borderNumberUnit.name, "Number + unit"),
      custom: this.label(props.borderCustom.name, "Custom CSS"),
    };
  }

  private pickValues(properties: string[], values: Record<string, any>): Record<string, any> {
    return Object.fromEntries(properties.map((property) => [property, values[property]]));
  }

  private readStyleGroups(value: any): string[] {
    const resolved = typeof value?.get === "function" ? value.get() : value;
    if (Array.isArray(resolved)) return resolved.filter((item): item is string => typeof item === "string");
    return [];
  }

  private readValues(value: any): Record<string, any> {
    const resolved = typeof value?.get === "function" ? value.get() : value;
    return resolved && typeof resolved === "object" && !Array.isArray(resolved) ? resolved : {};
  }

  private setPropValue(property: string, value: string | number | null): void {
    const current = this.readValues(this.get("prop_value"));
    const next = {...current, [property]: value};
    console.log("[ComponentStyles] prop_value write", {property, value, next});
    this.set("prop_value", next);
  }

  private label(key: any, fallback: string): string {
    return this.translate(key, fallback);
  }

  private translate(key: any, fallback: string): string {
    if (typeof key !== "symbol") return String(key ?? fallback);
    const translated = CoreLanguage.App.translate(key as any).get();
    return typeof translated === "string" && translated.length > 0 ? translated : fallback;
  }

  override getElement(): HTMLElement {
    return super.getElement() as HTMLElement;
  }
}
