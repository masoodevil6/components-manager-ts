import * as CoreObservable from "@/core_observable";
import * as CoreLanguage from "@/core_languages";
import * as UiIcons from "@/ui_icons";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import * as ComponentBorder from "../componentBorder/runtime";
import * as ComponentMenuMore from "../componentMenuMore/runtime";
import {LayoutColumn} from "../componentLayout/Props";
import {Keys} from "../../../module_categories/languages/keys/components/basic/elementCreator";

export function createOptionsBorder(host: any): void {
    if (host._OPTIONS_BORDER_CONTENT) return;

    host._OPTIONS_MENU_ITEMS ??= CoreObservable.App.computed(
        (hasSetting: boolean, hasDelete: boolean, hasColumn: boolean, hasChildrenDisplayMode: boolean) => {
            const items: ComponentMenuMore.MenuMoreEntry[] = [];
            if (hasSetting) items.push({id: "settings", icon: UiIcons.Src.FileSetting.Definition, action: "CLICK_SETTINGS"});
            if (hasDelete) items.push({id: "delete", icon: UiIcons.Src.FilesDelete.Definition, action: "CLICK_DELETE"});
            items.push({id: "css", icon: UiIcons.Src.ProgrammingCss, action: "CLICK_CSS"});
            if (hasColumn) items.push({
                id: "column-options",
                icon: UiIcons.Src.InputSelectColumn.Definition,
                children: [
                    {id: "column-null", title: "null", action: "SET_COLUMN_NULL"},
                    ...Object.values(LayoutColumn).map((column) => ({
                        id: `column-${column.toLowerCase()}`,
                        title: column === LayoutColumn.CUSTOM ? "Custom" : column.toLowerCase(),
                        action: column,
                    })),
                ],
            });
            if (hasChildrenDisplayMode) items.push({
                id: "children-display-mode",
                icon: UiIcons.Src.InputSelectOption.Definition,
                children: [
                    {
                        id: "children-display-editor",
                        title: CoreLanguage.App.translate(Keys.category.components.basic.elementCreator.editor.childrenEditorMode).get(),
                        icon: UiIcons.Src.FilesEdit.Definition,
                        action: "SET_CHILDREN_DISPLAY_EDITOR",
                    },
                    {
                        id: "children-display-rendered",
                        title: CoreLanguage.App.translate(Keys.category.components.basic.elementCreator.editor.childrenRenderedMode).get(),
                        icon: UiIcons.Src.FilesZoom.Definition,
                        action: "SET_CHILDREN_DISPLAY_RENDERED",
                    },
                ],
            });
            return items;
        },
        [
            host._COMPONENT_PROPS_BIND.prop_hasHeaderSetting,
            host._COMPONENT_PROPS_BIND.prop_hasHeaderDelete,
            host._COMPONENT_PROPS_BIND.prop_hasHeaderColumn,
            host._COMPONENT_PROPS_BIND.prop_hasHeaderChildrenMode,
        ],
        host.getScope(),
    );

    host._OPTIONS_MENU ??= new ComponentMenuMore.Component({
        prop_items: host._OPTIONS_MENU_ITEMS,
        prop_isFullWidth: false,
        prop_menuBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
        prop_menuIconColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
    } as any, {
        SELECT_ITEM: (event, dataArgs) => host.handleOptionSelection(event, dataArgs?.ITEM?.action),
    } as any);

    host._OPTIONS_BORDER ??= new ComponentBorder.Component({
        prop_borderType: ComponentBorder.BorderTypes.SOLID,
        prop_borderClass: ["w-100"],
        prop_borderColor: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_2),
        prop_contentBackgroundColor: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
        prop_borderStyles: {
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            minHeight: "calc(var(--heightMedium) + var(--paddingMedium) * 2)",
            padding: "var(--paddingSmall) var(--paddingMedium)",
            boxSizing: "border-box",
        },
        prop_content: host._OPTIONS_MENU.getReactiveElement(),
    } as any);
    host._OPTIONS_BORDER_CONTENT = {
        getElement: () => host._OPTIONS_BORDER?.getElement() as HTMLElement,
        dispose: () => {},
    };
}
