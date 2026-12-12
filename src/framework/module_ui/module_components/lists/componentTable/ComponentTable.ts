import * as CoreReactive   from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreConfig     from "@/core_configs";
// --------------------------------
import {ComponentTableBase}    from "./ComponentTableBase";
import {Schemas}              from "./Schemas";
import {MethodsType,
        MethodsConfigType}   from "./Methods";
import {TableSelectedType, Props,
        TableHeaderItem, TableDataRow, TableRowOption}  from "./Props";
import {PropsConfigType}      from "./Props";
import {createTableStep}      from "./Step";
import {PartAttrDefault}       from "@/core_components";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {PropsType as StructurePropsType} from "../componentStructure/Props";
import type {ColumnItem}       from "../componentInputListSelector/Props";
// --------------------------------
type InputListSelectorRuntime = typeof import("../componentInputListSelector/runtime");
import * as UtilConst   from "@/util_consts";
import * as UtilStyle   from "@/util_styles";
import type {IconDefinition} from "../../../module_icons/basic/interface";
import {Definition as ArrowLeftIcon} from "../../../module_icons/src/arrowLeft/Definition";
import {Definition as ArrowRightIcon} from "../../../module_icons/src/arrowRight/Definition";
import {Definition as InputSelectColumnIcon} from "../../../module_icons/src/inputSelectColumn/Definition";
import {createInlineIconSvg} from "../componentIcon/InlineElement";


/**
 * ComponentTable â€” Ú©Ù„Ø§Ø³ Ù†Ù‡Ø§ÛŒÛŒ
 *
 * Ù…Ø¹Ù…Ø§Ø±ÛŒ Composition:
 *   ComponentTable HAS-A ComponentStructure (Ù†Ù‡ IS-A)
 *   ComponentStructure Ø¯Ø± renderContentComponent Ø³Ø§Ø®ØªÙ‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯
 *   Ùˆ content Ø¢Ù† = renderTable (Ù…Ø­ØªÙˆØ§ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ ComponentTable)
 *
 * Constructor Ø§Ù…Ø¶Ø§: (config, methods, identity?)
 *   config  â€” Ø´Ø§Ù…Ù„ propÙ‡Ø§ÛŒ Ù¾Ø§ÛŒÙ‡ + propÙ‡Ø§ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ
 *   methods â€” methodÙ‡Ø§ÛŒ Ø§Ø®ØªØµØ§ØµÛŒ (SELECT_COL, CLICK_OPTION_CARD)
 *   identity â€” { unique?, emit?, events? }
 */
export class ComponentTable extends ComponentTableBase<ReturnType<typeof createTableStep>>{
    private _INPUT_LIST_SELECTOR_RUNTIME: InputListSelectorRuntime | null = null;
    private _INPUT_LIST_SELECTOR_RUNTIME_PROMISE: Promise<InputListSelectorRuntime | null> | null = null;
    private readonly _INPUT_LIST_SELECTOR_RUNTIME_READY = new CoreObservable.App(0);
    private _DISPOSED = false;

    constructor(
        config?:  Partial<StructurePropsType & PropsConfigType>,
        methods?: MethodsConfigType<ComponentTable>,
        identity?: {
            unique?: any;
            emit?:   any;
            events?: Record<string, any> | null;
        },
    ) {
        const step = createTableStep();

        super("table", null, identity, step);

        this.renderComponent(
            config as any,
            methods as any,
            identity?.events ?? null,
        );
    }


    dispose(): void {
        if (this._DISPOSED) return;
        this._DISPOSED = true;
        this.getScope().dispose();
        this.disposeStep();
    }


    override renderContentComponent(
        attrsDefault: PartAttrDefault,
        data:         Record<string, CoreObservable.App<any>>,
        extra?:       any,
    ): CoreReactive.App {
        return this.executeSchemaPart(Schemas.TABLE.part, {});
    }


    override renderManagerComponent(
        partName:     string,
        attrsDefault: PartAttrDefault,
        data:         Record<string, CoreObservable.App<any>>,
        extra?:       any,
    ): CoreReactive.App {

        switch (partName) {
            case ComponentStructureTrait.schemas.COMPONENT.part:
                return ComponentStructureTrait.renderComponentSchema(this, attrsDefault, data);
            case ComponentStructureTrait.schemas.STRUCTURE.part:
                return ComponentStructureTrait.renderStructureSchema(this, attrsDefault, data);
            case Schemas.TABLE.part:
                return this.renderTable(attrsDefault, data, extra);
            case Schemas.TABLE_HEADER.part:
                return this.renderTableHeader(attrsDefault, data, extra);
            case Schemas.TABLE_BODY.part:
                return this.renderTableBody(attrsDefault, data, extra);
            case Schemas.TABLE_HEADER_COL_SELECTOR.part:
                return this.renderTableHeaderColSelector(attrsDefault, data, extra);
            default:
                return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }


    /* ---------------------------------------------
       renderTable â€” Ø±Ù†Ø¯Ø± Part TABLE Ø§ØµÙ„ÛŒ
    --------------------------------------------- */
    protected renderTable(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const bind = this._COMPONENT_PROPS_BIND;

        const prop_tableClass      = data?.["prop_tableClass"]      ?? bind.prop_tableClass;
        const prop_tableStyles     = data?.["prop_tableStyles"]     ?? bind.prop_tableStyles;
        const prop_header          = data?.["prop_header"]          ?? bind.prop_header;
        const prop_headerIconSize  = data?.["prop_headerIconSize"]  ?? bind.prop_headerIconSize;
        const prop_tableBordered   = data?.["prop_tableBordered"]   ?? bind.prop_tableBordered;
        const prop_tableStriped    = data?.["prop_tableStriped"]    ?? bind.prop_tableStriped;
        const prop_tableHover      = data?.["prop_tableHover"]      ?? bind.prop_tableHover;
        const prop_tableBorderless = data?.["prop_tableBorderless"] ?? bind.prop_tableBorderless;

        const tableStyles = CoreObservable.App.computed(
            (styles: Record<string, string>, header: TableHeaderItem[], iconSize: number) => {
                const hasHeaderIcon = Array.isArray(header) && header.some((item) => item?.icon != null);
                const safeIconSize = Number.isFinite(Number(iconSize)) ? Math.max(0, Number(iconSize)) : 20;
                return {
                    ...(styles ?? {}),
                    ...(hasHeaderIcon ? {marginTop: `${safeIconSize}px`} : {}),
                };
            },
            [prop_tableStyles, prop_header, prop_headerIconSize],
            this.getScope(),
        );

        const tableClasses = CoreObservable.App.computed(
            (tc, bordered, striped, hover, borderless) => {
                const result: string[] = [...(tc || [])];
                if (bordered) result.push("table-bordered");
                if (striped) result.push("table-striped");
                if (hover) result.push("table-hover");
                if (borderless) result.push("table-borderless");
                return result;
            },
            [prop_tableClass, prop_tableBordered, prop_tableStriped, prop_tableHover, prop_tableBorderless],
            this.getScope(),
        );

        return CoreReactive.App.part("table", {
            attrs: { ...attrsDefault },
            classBind: [tableClasses],
            stylesBind: tableStyles,
            children: [
                this.executeSchemaPart(Schemas.TABLE_HEADER.part, {}),
                this.executeSchemaPart(Schemas.TABLE_BODY.part, {}),
            ],
        });
    }


    /* ---------------------------------------------
       renderTableHeader â€” Ø±Ù†Ø¯Ø± Part TABLE_HEADER
    --------------------------------------------- */
    protected renderTableHeader(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const bind = this._COMPONENT_PROPS_BIND;

        const prop_tableHeadClass     = data?.["prop_tableHeadClass"]     ?? bind.prop_tableHeadClass;
        const prop_tableHeadStyles    = data?.["prop_tableHeadStyles"]    ?? bind.prop_tableHeadStyles;
        const prop_order              = data?.["prop_order"]              ?? bind.prop_order;
        const prop_header             = data?.["prop_header"]             ?? bind.prop_header;
        const prop_hasColNumber       = data?.["prop_hasColNumber"]       ?? bind.prop_hasColNumber;
        const prop_hasColSelector     = data?.["prop_hasColSelector"]     ?? bind.prop_hasColSelector;
        const prop_tableItemHeadClass = data?.["prop_tableItemHeadClass"] ?? bind.prop_tableItemHeadClass;
        const prop_tableItemHeadStyles = data?.["prop_tableItemHeadStyles"] ?? bind.prop_tableItemHeadStyles;
        const prop_headerIconSize     = data?.["prop_headerIconSize"]     ?? bind.prop_headerIconSize;
        const prop_headerIconColor    = data?.["prop_headerIconColor"]    ?? bind.prop_headerIconColor;
        const prop_size               = data?.["prop_size"]               ?? bind.prop_size;
        const headerIconBackgroundColor = UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1);
        const headerIconBorderColor = UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1);
        const prop_rowOptions         = data?.["prop_rowOptions"]         ?? bind.prop_rowOptions;

        const headerCells = CoreObservable.App.computed(
            (order, header, hasColNumber, hasColSelector, itemHeadClass, itemHeadStyles, iconSize, iconColor, rowOptions, size) => {
                const cells: any[] = [];
                if (hasColNumber || hasColSelector) {
                    cells.push(CoreReactive.App.part("th", {
                        className: ["p-0", "text-center", "position-relative"],
                        attrs: { scope: "col" },
                        styles: {
                            width: UtilStyle.Css_SizeCalc(
                                UtilStyle.Css_Padding(size) as any,
                                UtilConst.Operation.ADD,
                                UtilStyle.Css_Height(size) as any,
                                UtilConst.Operation.ADD,
                                UtilStyle.Css_Padding(size) as any,
                            ),
                            height: UtilStyle.Css_SizeCalc(
                                UtilStyle.Css_BorderWidth(size) as any,
                                UtilConst.Operation.ADD,
                                UtilStyle.Css_Padding(size) as any,
                                UtilConst.Operation.ADD,
                                UtilStyle.Css_Height(size) as any,
                                UtilConst.Operation.ADD,
                                UtilStyle.Css_Padding(size) as any,
                                UtilConst.Operation.ADD,
                                UtilStyle.Css_BorderWidth(size) as any,
                            ),
                            boxSizing: "border-box",
                            verticalAlign: "middle",
                        },
                        children: [
                            this.executeSchemaPart(Schemas.TABLE_HEADER_COL_SELECTOR.part, {}),
                        ],
                    }));
                }
                const orderedHeader = this.fn_getOrderedHeader(order, header);
                for (const itemHeader of orderedHeader) {
                    const icon = itemHeader.icon;
                    const safeIconSize = Number.isFinite(Number(iconSize)) ? Math.max(0, Number(iconSize)) : 20;
                    const iconHtml = icon == null
                        ? null
                        : typeof icon === "function"
                            ? icon(iconSize, iconColor)
                            : typeof icon === "object"
                                ? createInlineIconSvg(icon as IconDefinition, {size: iconSize, primaryColor: iconColor || undefined})
                                : icon;
                    cells.push(CoreReactive.App.part("th", {
                        className: [
                            ...(itemHeadStyles?.padding != null ? [] : ["p-0"]),
                            "text-center",
                            "position-relative",
                            ...(itemHeadClass || []),
                        ],
                        attrs: { scope: "col" },
                        styles: {
                            ...(itemHeadStyles ?? {}),
                            ...(itemHeader.width != null ? {width: `${itemHeader.width}%`} : {}),
                        },
                        children: [
                            itemHeader.content ?? "#",
                            iconHtml != null ? CoreReactive.App.span({
                                className: ["position-absolute", "d-flex", "align-items-center", "justify-content-center"],
                                styles: {
                                    left: "50%",
                                    top: `${-safeIconSize / 2}px`,
                                    transform: "translate(-50%, -50%)",
                                    width: `${safeIconSize + 10}px`,
                                    height: `${safeIconSize + 10}px`,
                                    backgroundColor: headerIconBackgroundColor,
                                    borderWidth: UtilStyle.Css_BorderWidth(UtilConst.Sizes.L),
                                    borderStyle: "solid",
                                    borderColor: headerIconBorderColor,
                                    borderRadius: "100%",
                                    boxSizing: "border-box",
                                    zIndex: "1",
                                },
                                children: [iconHtml],
                            }) : null,
                        ],
                    }));
                }
                if (Array.isArray(rowOptions) && rowOptions.length > 0) {
                    cells.push(CoreReactive.App.part("th", {
                        className: ["p-0", "text-center", "position-relative"],
                        attrs: {scope: "col", "aria-label": "Row actions"},
                        styles: {width: "0", padding: "0", border: "0"},
                    }));
                }
                return cells;
            },
            [prop_order, prop_header, prop_hasColNumber, prop_hasColSelector, prop_tableItemHeadClass, prop_tableItemHeadStyles, prop_headerIconSize, prop_headerIconColor, prop_rowOptions, prop_size],
            this.getScope(),
        );

        return CoreReactive.App.part("thead", {
            attrs: { ...attrsDefault },
            classBind: [prop_tableHeadClass],
            stylesBind: prop_tableHeadStyles,
            children: [
                CoreReactive.App.part("tr", { children: headerCells as any }),
            ],
        });
    }


    /* ---------------------------------------------
       renderTableBody â€” Ø±Ù†Ø¯Ø± Part TABLE_BODY
    --------------------------------------------- */
    protected renderTableBody(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const bind = this._COMPONENT_PROPS_BIND;

        const prop_tableBodyClass     = data?.["prop_tableBodyClass"]     ?? bind.prop_tableBodyClass;
        const prop_tableBodyStyles    = data?.["prop_tableBodyStyles"]    ?? bind.prop_tableBodyStyles;
        const prop_order              = data?.["prop_order"]              ?? bind.prop_order;
        const prop_header             = data?.["prop_header"]             ?? bind.prop_header;
        const prop_data               = data?.["prop_data"]               ?? bind.prop_data;
        const prop_pageSize           = data?.["prop_pageSize"]           ?? bind.prop_pageSize;
        const prop_pageSelected       = data?.["prop_pageSelected"]       ?? bind.prop_pageSelected;
        const prop_valueType          = data?.["prop_valueType"]          ?? bind.prop_valueType;
        const prop_valueRow           = data?.["prop_valueRow"]           ?? bind.prop_valueRow;
        const prop_valueCol           = data?.["prop_valueCol"]           ?? bind.prop_valueCol;
        const prop_valueCol_backgroundColor = data?.["prop_valueCol_backgroundColor"] ?? bind.prop_valueCol_backgroundColor;
        const prop_valueCol_textColor = data?.["prop_valueCol_textColor"] ?? bind.prop_valueCol_textColor;
        const prop_tableItemBodyClass = data?.["prop_tableItemBodyClass"] ?? bind.prop_tableItemBodyClass;
        const prop_tableItemBodyStyles = data?.["prop_tableItemBodyStyles"] ?? bind.prop_tableItemBodyStyles;
        const prop_tableItemBodyHoverStyles = data?.["prop_tableItemBodyHoverStyles"] ?? bind.prop_tableItemBodyHoverStyles;
         const prop_hasColNumber       = data?.["prop_hasColNumber"]       ?? bind.prop_hasColNumber;
         const prop_rowOptions         = data?.["prop_rowOptions"]         ?? bind.prop_rowOptions;
         const prop_marginAfterHoverRow = data?.["prop_marginAfterHoverRow"] ?? bind.prop_marginAfterHoverRow;
         const prop_rowOptionsColor    = data?.["prop_rowOptionsColor"]    ?? bind.prop_rowOptionsColor;
        const prop_rowOptionsItemColor = data?.["prop_rowOptionsItemColor"] ?? bind.prop_rowOptionsItemColor;
        const prop_size               = data?.["prop_size"]               ?? bind.prop_size;
        const directionRtl            = CoreConfig.Settings.DirectionRtl.observable();

        type SelectableCell = {element: HTMLElement; selected: CoreObservable.App<boolean>};
        const selectionRows = new Map<number, {element: HTMLElement; cells: Map<number, SelectableCell>}>();
        let selectedRow: HTMLElement | undefined;
        let selectedCell: SelectableCell | undefined;
        // One replaceable scope for the current body; do not accumulate child scopes on the parent.
        let bodyScope = new CoreObservable.Scope();
        this.getScope().track(() => {
            bodyScope.dispose();
            selectionRows.clear();
            selectedRow = undefined;
            selectedCell = undefined;
        });

        const bodyRows = CoreObservable.App.computed(
            (order, header, tableData, itemBodyClass, itemBodyStyles, itemBodyHoverStyles, hasColNumber, rowOptions, marginAfterHoverRow, rowOptionsColor, rowOptionsItemColor, size, isRtl, pageSize, pageSelected) => {
                bodyScope.dispose();
                bodyScope = new CoreObservable.Scope();
                selectionRows.clear();
                if (!header || !Array.isArray(header)) return [];
                const orderedHeader = this.fn_getOrderedHeader(order, header);
                if (!tableData || !Array.isArray(tableData)) return [];
                const rows: any[] = [];
                // Invalid/non-positive sizes retain the unpaged default. Indices stay global.
                const sizeValue = Math.floor(Number(pageSize));
                const paged = Number.isFinite(sizeValue) && sizeValue > 0;
                const pageValue = Math.floor(Number(pageSelected));
                const page = paged ? Math.min(Math.max(1, Math.ceil(tableData.length / sizeValue)), Math.max(1, Number.isFinite(pageValue) ? pageValue : 1)) : 1;
                const start = paged ? (page - 1) * sizeValue : 0;
                const end = paged ? Math.min(tableData.length, start + sizeValue) : tableData.length;
                for (let bodyIndex = start; bodyIndex < end; bodyIndex++) {
                    const itemBody = tableData[bodyIndex];
                    const cells: any[] = [];
                    const selectableCells = new Map<number, SelectableCell>();
                    const isRowHovered = new CoreObservable.App(false);
                    const lastCellHeader = orderedHeader.filter((item) => item && Object.prototype.hasOwnProperty.call(itemBody, item.id)).pop();
                    const optionsWidth = Array.isArray(rowOptions) && rowOptions.length > 0
                        ? `calc((${UtilStyle.Css_Height(size)} + ${UtilStyle.Css_Padding(size)} + ${UtilStyle.Css_Padding(size)}) * ${rowOptions.length} + var(--marginSmall) * ${rowOptions.length - 1} + ${UtilStyle.Css_Padding(size)} + ${UtilStyle.Css_Padding(size)})`
                        : null;
                    if (hasColNumber) {
                        cells.push(CoreReactive.App.part("td", {
                            className: ["p-0", "text-center"],
                            children: [
                                CoreReactive.App.span({
                                    className: ["p-0", "text-center", ...(itemBodyClass || [])],
                                        stylesBind: CoreObservable.App.computed(
                                            (baseStyles: Record<string, string>, hoverStyles: Record<string, string>, isHovered: boolean) => ({
                                                display: "block",
                                                width: "100%",
                                                ...(baseStyles ?? {}),
                                                ...(isHovered ? (hoverStyles ?? {}) : {}),
                                            }),
                                             [itemBodyStyles, itemBodyHoverStyles, isRowHovered],
                                             bodyScope,
                                        ) as any,
                                    children: [`${bodyIndex + 1}`],
                                }),
                            ],
                        }));
                    }
                    let hasRow = false;
                    for (let headerIndex = 0; headerIndex < orderedHeader.length; headerIndex++) {
                        const itemHeader = orderedHeader[headerIndex];
                        if (itemHeader && itemBody.hasOwnProperty(itemHeader.id)) {
                            hasRow = true;
                            const rawValue = itemBody[itemHeader.id];
                            const cellValue = typeof rawValue === "object" && rawValue !== null ? rawValue.content : rawValue;
                            const content = cellValue == null ? "" : String(cellValue);
                            const isColSelected = new CoreObservable.App(false);
                            const cellContent = CoreReactive.App.span({
                                className: ["p-0", "text-center", "cursor-pointer", ...(itemBodyClass || [])],
                                stylesBind: CoreObservable.App.computed(
                                    (baseStyles: Record<string, string>, hoverStyles: Record<string, string>, isHovered: boolean, selectedBackgroundColor: string, selectedTextColor: string, selectedSize: UtilConst.Sizes, selected: boolean) => {
                                        const styles = {...(baseStyles ?? {}), ...(isHovered ? (hoverStyles ?? {}) : {})};
                                        return {
                                            display: "block",
                                            width: "100%",
                                            cursor: "pointer",
                                            ...styles,
                                            // Clear the old selection overlay while preserving base/hover styles.
                                            backgroundColor: selected && selectedBackgroundColor ? selectedBackgroundColor : (styles.backgroundColor ?? styles["background-color"] ?? ""),
                                            color: selected && selectedTextColor ? selectedTextColor : (styles.color ?? ""),
                                            borderRadius: selected ? UtilStyle.Css_BorderRadius(selectedSize) : (styles.borderRadius ?? styles["border-radius"] ?? ""),
                                            ...(itemHeader === lastCellHeader && marginAfterHoverRow && optionsWidth ? {
                                                width: isHovered ? `calc(100% - ${optionsWidth})` : "100%",
                                                marginInlineEnd: isHovered ? optionsWidth : "0",
                                            } : {}),
                                        };
                                    },
                                    [itemBodyStyles, itemBodyHoverStyles, isRowHovered, prop_valueCol_backgroundColor, prop_valueCol_textColor, prop_size, isColSelected],
                                    bodyScope,
                                ) as any,
                                on: {
                                    click: (event: Event) => {
                                        this.fn_onSelectCol(event, itemHeader.id, headerIndex, bodyIndex, content);
                                    },
                                },
                                children: [itemHeader.renderCell ? itemHeader.renderCell(itemBody, bodyIndex) : content],
                            });
                            selectableCells.set(headerIndex, {element: cellContent.getElement(), selected: isColSelected});
                            cells.push(CoreReactive.App.part("td", {
                                className: ["p-0", "text-center"],
                                children: [cellContent],
                            }));
                        }
                    }
                    if (hasRow) {
                        if (Array.isArray(rowOptions) && rowOptions.length > 0) {
                            cells.push(this.fn_renderRowOptions(itemBody, bodyIndex, rowOptions, rowOptionsColor, rowOptionsItemColor, size, isRowHovered, isRtl, bodyScope));
                        }
                        const row = CoreReactive.App.part("tr", {
                            className: ["position-relative"],
                            on: {
                                mouseenter: () => isRowHovered.set(true),
                                mouseleave: () => isRowHovered.set(false),
                            },
                            children: cells,
                        });
                        rows.push(row);
                        selectionRows.set(bodyIndex, {element: row.getElement(), cells: selectableCells});
                    }
                }
                return rows;
            },
            [prop_order, prop_header, prop_data, prop_tableItemBodyClass, prop_tableItemBodyStyles, prop_tableItemBodyHoverStyles, prop_hasColNumber, prop_rowOptions, prop_marginAfterHoverRow, prop_rowOptionsColor, prop_rowOptionsItemColor, prop_size, directionRtl, prop_pageSize, prop_pageSelected],
            this.getScope(),
        );

        // Selection touches only the old/new row and cell, independent of table size.
        // Observe bodyRows too so structural changes restore the current selection.
        CoreObservable.App.computed(
            (valueType: TableSelectedType, valueRow: number | null, valueCol: number | null) => {
                const row = valueRow == null ? undefined : selectionRows.get(valueRow);
                const nextRow = valueType === TableSelectedType.ROW || valueType === TableSelectedType.BOTH ? row?.element : undefined;
                const nextCell = valueCol != null && (valueType === TableSelectedType.COL || valueType === TableSelectedType.BOTH) ? row?.cells.get(valueCol) : undefined;
                if (selectedRow !== nextRow) {
                    selectedRow?.classList.remove("selected_table_row");
                    nextRow?.classList.add("selected_table_row");
                    selectedRow = nextRow;
                }
                if (selectedCell !== nextCell) {
                    selectedCell?.element.classList.remove("selected_table_col");
                    selectedCell?.selected.set(false);
                    nextCell?.element.classList.add("selected_table_col");
                    nextCell?.selected.set(true);
                    selectedCell = nextCell;
                }
            },
            [prop_valueType, prop_valueRow, prop_valueCol, bodyRows],
            this.getScope(),
        );

        return CoreReactive.App.part("tbody", {
            attrs: { ...attrsDefault },
            classBind: [prop_tableBodyClass],
            stylesBind: prop_tableBodyStyles,
            children: bodyRows as any,
        });
    }


    /* ---------------------------------------------
       HELPER: Get ordered header
    --------------------------------------------- */
    private fn_getOrderedHeader(order: string[], header: TableHeaderItem[]): TableHeaderItem[] {
        if (!order || order.length === 0) return header || [];
        const headerMap = new Map<string, TableHeaderItem>();
        for (const h of (header || [])) headerMap.set(h.id, h);
        const result: TableHeaderItem[] = [];
        for (const id of order) {
            const h = headerMap.get(id);
            if (h) result.push(h);
        }
        return result;
    }


    /* ---------------------------------------------
       HELPER: Render row options
    --------------------------------------------- */
    private fn_renderRowOptions(
        itemBody: TableDataRow,
        rowIndex: number,
        rowOptions: TableRowOption[],
        rowOptionsColor: string,
        rowOptionsItemColor: string,
        size: UtilConst.Sizes,
        isRowHovered: CoreObservable.App<boolean>,
        directionRtl: boolean,
        scope: CoreObservable.Scope,
    ): CoreReactive.App {
        const panelBackground = UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1);
        const panelColor = rowOptionsColor || UtilStyle.Css_Color(UtilConst.ColorMain.DARK, UtilConst.ColorGrad.GRADE_1);
        const optionBackground = UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_3);
        const optionHoverBackground = UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_2);
        const optionColor = rowOptionsItemColor || UtilStyle.Css_Color(UtilConst.ColorMain.DARK, UtilConst.ColorGrad.GRADE_1);
        const panelStyles = CoreObservable.App.computed(
            (hovered: boolean, rtl: boolean, currentSize: UtilConst.Sizes) => ({
                position: "absolute",
                top: "50%",
                left: rtl ? "100%" : "auto",
                right: rtl ? "auto" : "100%",
                transform: "translateY(-50%)",
                display: "flex",
                alignItems: "center",
                gap: "var(--marginSmall)",
                padding: UtilStyle.Css_Padding(currentSize),
                borderRadius: UtilStyle.Css_BorderRadius(currentSize),
                backgroundColor: panelBackground,
                color: panelColor,
                opacity: hovered ? "1" : "0.45",
                transition: "opacity 180ms ease-in-out",
                whiteSpace: "nowrap",
                zIndex: "4",
            }),
            [isRowHovered, directionRtl, size],
            scope,
        );
        const arrowStyles = CoreObservable.App.computed(
            (hovered: boolean) => ({
                display: hovered ? "none" : "flex",
                alignItems: "center",
                justifyContent: "center",
                width: UtilStyle.Css_Height(size),
                height: UtilStyle.Css_Height(size),
                color: optionColor,
            }),
            [isRowHovered],
            scope,
        );
        const optionListStyles = CoreObservable.App.computed(
            (hovered: boolean) => ({
                display: hovered ? "flex" : "none",
                alignItems: "center",
                gap: "var(--marginSmall)",
                width: "max-content",
            }),
            [isRowHovered],
            scope,
        );

        const optionElements = rowOptions.map((opt) => {
            const isOptionHovered = new CoreObservable.App(false);
            const optionStyles = CoreObservable.App.computed(
                (hovered: boolean, currentSize: UtilConst.Sizes) => ({
                    width: `calc(${UtilStyle.Css_Height(currentSize)} + ${UtilStyle.Css_Padding(currentSize)} + ${UtilStyle.Css_Padding(currentSize)})`,
                    height: `calc(${UtilStyle.Css_Height(currentSize)} + ${UtilStyle.Css_Padding(currentSize)} + ${UtilStyle.Css_Padding(currentSize)})`,
                    flex: "0 0 auto",
                    padding: UtilStyle.Css_Padding(currentSize),
                    borderRadius: UtilStyle.Css_BorderRadius(currentSize),
                    boxSizing: "border-box",
                    backgroundColor: hovered ? optionHoverBackground : optionBackground,
                    color: optionColor,
                    transition: "background-color 180ms ease-in-out, color 180ms ease-in-out",
                }),
                [isOptionHovered, size],
                scope,
            );
            if ("valueKey" in opt) {
                const value = itemBody?.[opt.valueKey];
                const icon = opt.icon
                    ? createInlineIconSvg(opt.icon, {size, primaryColor: optionColor})
                    : null;
                return CoreReactive.App.span({
                    className: ["cursor-pointer", "d-inline-flex", "align-items-center", "justify-content-center"],
                    attrs: {title: opt.title, "aria-label": opt.title, role: "button", tabindex: "0"},
                    stylesBind: optionStyles as any,
                    on: {
                        mouseenter: () => isOptionHovered.set(true),
                        mouseleave: () => isOptionHovered.set(false),
                        click: (event: Event) => this.fn_onClickActionOption(event, opt, itemBody, rowIndex, value),
                        keydown: (event: KeyboardEvent) => {
                            if (event.key === "Enter" || event.key === " ") {
                                event.preventDefault();
                                this.fn_onClickActionOption(event, opt, itemBody, rowIndex, value);
                            }
                        },
                    },
                    children: [icon ?? opt.title],
                });
            }

            const iconHtml = typeof opt.html === "function" ? (opt.html as any)(size, optionColor) : opt.html;
            return CoreReactive.App.span({
                className: ["cursor-pointer", "d-inline-flex", "align-items-center", "justify-content-center"],
                attrs: {...opt.attrs},
                stylesBind: optionStyles as any,
                on: {
                    mouseenter: () => isOptionHovered.set(true),
                    mouseleave: () => isOptionHovered.set(false),
                    click: (event: Event) => {
                        this.fn_onclickOptionCard(event, opt.attrs.name ?? opt.attrs.id, opt.attrs.id);
                    },
                },
                children: [iconHtml],
            });
        });
        return CoreReactive.App.part("td", {
            className: ["p-0", "text-center", "position-relative"],
            styles: {width: "0", padding: "0", border: "0", zIndex: "4"},
            children: [
                CoreReactive.App.span({
                    className: ["d-inline-flex", "align-items-center"],
                    stylesBind: panelStyles as any,
                    children: [
                        CoreReactive.App.span({
                            className: ["align-items-center", "justify-content-center"],
                            stylesBind: arrowStyles as any,
                            children: [CoreObservable.App.computed(
                                (rtl: boolean, _language: any) => createInlineIconSvg(
                                    rtl ? ArrowRightIcon : ArrowLeftIcon,
                                    {size, primaryColor: optionColor},
                                ),
                                [directionRtl, CoreConfig.Settings.Language.observable()],
                                scope,
                            ) as any],
                        }),
                        CoreReactive.App.span({
                            className: ["align-items-center"],
                            stylesBind: optionListStyles as any,
                            children: optionElements,
                        }),
                    ],
                }),
            ],
        });
    }


    /* ---------------------------------------------
       METHOD: on select col callback
    --------------------------------------------- */
    private fn_onSelectCol(event: Event, key: string, colIndex: number, rowIndex: number, value: string) {
        CoreObservable.App.batch(() => {
            this.set("prop_valueRow", rowIndex);
            this.set("prop_valueCol", colIndex);
        });
        this.executeMethod("SELECT_COL", event, { key, colIndex, rowIndex, value });
    }


    /* ---------------------------------------------
       METHOD: on click option card
    --------------------------------------------- */
    private fn_onclickOptionCard(event: Event, optionName: string, optionId: string) {
        this.executeMethod("CLICK_OPTION_CARD", event, { optionName, optionId });
    }

    private fn_onClickActionOption(
        event: Event,
        option: Extract<TableRowOption, {valueKey: string}>,
        row: TableDataRow,
        rowIndex: number,
        value: unknown,
    ) {
        this.executeMethod("CLICK_OPTION_CARD", event, {
            optionName: option.action,
            optionId: value == null ? "" : String(value),
            rowIndex,
            row,
            option,
            value,
        });
    }


    /* ---------------------------------------------
       renderTableHeaderColSelector â€” Ø±Ù†Ø¯Ø± Part TABLE_HEADER_COL_SELECTOR
       Composition Ø¨Ø§ ComponentInputListSelector Ø¨Ø±Ø§ÛŒ Ø§Ù†ØªØ®Ø§Ø¨/Ù…Ø±ØªØ¨â€ŒØ³Ø§Ø²ÛŒ Ø³ØªÙˆÙ†â€ŒÙ‡Ø§
    --------------------------------------------- */
    protected renderTableHeaderColSelector(
        attrsDefault?: PartAttrDefault,
        data?:         Record<string, CoreObservable.App<any>>,
        extra?:        any,
    ): CoreReactive.App {

        const bind = this._COMPONENT_PROPS_BIND;

        const prop_hasColSelector = data?.["prop_hasColSelector"] ?? bind.prop_hasColSelector;
        const prop_doColSelector  = data?.["prop_doColSelector"]  ?? bind.prop_doColSelector;
        const prop_header         = data?.["prop_header"]         ?? bind.prop_header;
        const prop_order          = data?.["prop_order"]          ?? bind.prop_order;
        const prop_backgroundColorIconColumnSelector = data?.["prop_backgroundColorIconColumnSelector"] ?? bind.prop_backgroundColorIconColumnSelector;
        const prop_colorIconColumnSelector = data?.["prop_colorIconColumnSelector"] ?? bind.prop_colorIconColumnSelector;

        return CoreObservable.App.conditionWhen(
            [prop_hasColSelector, prop_order, prop_header, prop_backgroundColorIconColumnSelector, prop_colorIconColumnSelector, this._INPUT_LIST_SELECTOR_RUNTIME_READY],
            (hasColSelector) => hasColSelector === true,
            () => {
                const runtime = this._INPUT_LIST_SELECTOR_RUNTIME;
                if (!runtime) {
                    void this.loadInputListSelectorRuntime();
                    return null;
                }

                const columnsArr = CoreObservable.App.computed(
                    (order: string[], header: TableHeaderItem[]) => this.fn_onGetColumnsSelector(order, header),
                    [prop_order, prop_header],
                    this.getScope(),
                );

                const listSelector = new runtime.Component(
                    {
                        classList: [],
                        styles: {},
                        prop_columns: columnsArr as any,
                        prop_showListSelected: false,
                        prop_icon: InputSelectColumnIcon as any,
                        prop_inputBackgroundColor: prop_backgroundColorIconColumnSelector,
                        prop_backgroundColorIcon: null,
                        prop_colorIcon: prop_colorIconColumnSelector,
                    } as any,
                    {
                        CLICK_ICON: (event: Event, dataArgs: any, componentArgs: any) => {},
                        CLICK_ACCEPT: (event: Event, dataArgs: any, componentArgs: any) => {
                            const cols = (componentArgs as any)?.COLUMNS as ColumnItem[] | undefined;
                            const newOrder = cols
                                ? cols.filter((c: ColumnItem) => c.selected).map((c: ColumnItem) => c.id as string)
                                : [];
                            const doColSelector = (prop_doColSelector as any)?.get?.() ?? prop_doColSelector;
                            if (doColSelector) {
                                this.set("prop_order", [...newOrder]);
                            }
                            this.fn_onCallbackColSelector(null, newOrder, true);
                        },
                        CLICK_REJECT: (event: Event, dataArgs: any, componentArgs: any) => {},
                        CALLBACK_COL_SELECTOR: (event: Event, dataArgs: any, componentArgs: any) => {},
                        DELETE_SELECTED_ITEM: (event: Event, dataArgs: any, componentArgs: any) => {},
                    } as any,
                );

                return listSelector.getReactiveElement();
            },
            () => {
                return this.renderEmptyContent(attrsDefault);
            },
            this.getScope(),
        ) as any;
    }

    private loadInputListSelectorRuntime(): Promise<InputListSelectorRuntime | null> {
        if (this._INPUT_LIST_SELECTOR_RUNTIME) return Promise.resolve(this._INPUT_LIST_SELECTOR_RUNTIME);
        if (this._INPUT_LIST_SELECTOR_RUNTIME_PROMISE) return this._INPUT_LIST_SELECTOR_RUNTIME_PROMISE;

        this._INPUT_LIST_SELECTOR_RUNTIME_PROMISE = import("../componentInputListSelector/runtime")
            .then((runtime) => {
                this._INPUT_LIST_SELECTOR_RUNTIME_PROMISE = null;
                if (this._DISPOSED) return runtime;
                this._INPUT_LIST_SELECTOR_RUNTIME = runtime;
                this._INPUT_LIST_SELECTOR_RUNTIME_READY.set(this._INPUT_LIST_SELECTOR_RUNTIME_READY.get() + 1);
                return runtime;
            })
            .catch((error) => {
                this._INPUT_LIST_SELECTOR_RUNTIME_PROMISE = null;
                console.error("ComponentTable could not load column selector support", error);
                return null;
            });

        return this._INPUT_LIST_SELECTOR_RUNTIME_PROMISE;
    }


    /* ---------------------------------------------
       HELPER: Get columns selector items
       ØªØ¨Ø¯ÛŒÙ„ prop_header + prop_order Ø¨Ù‡ ColumnItem[]
    --------------------------------------------- */
    private fn_onGetColumnsSelector(order: string[], header: TableHeaderItem[]): ColumnItem[] {
        if (!header) return [];
        const orderSet = new Set(order || []);
        return header.map(h => ({
            id:       h.id,
            title:    h.content ?? h.id,
            selected: orderSet.size === 0 || orderSet.has(h.id),
        }));
    }


    /* ---------------------------------------------
       METHOD: on callback col selector
    --------------------------------------------- */
    private fn_onCallbackColSelector(event: Event | null, order: string[], isComplete: boolean) {
        this.executeMethod("CALLBACK_COL_SELECTOR", event as Event, { order, isComplete });
    }

}
