import type {ExtractMethodsType, ExtractMethodsConfigType} from "../../tools/type/TypeHelpers";
import type {TableEditRow, TableEditValue} from "./Types";
import type {TableDataRow} from "../componentTable/Props";
import type {TableResponsibleRowOption} from "../componentTableResponsible/Props";
import {Keys} from "../../../module_categories/languages/keys/components/tableEdit";

export const Methods = {
    CELL_CHANGE: {
        name: "fn_onCellChange", description: Keys.cellChange, args: {},
        dataArgs: {} as {rowId: string; columnId: string; value: TableEditValue; previousValue: TableEditValue},
    },
    DATA_CHANGE: {
        name: "fn_onDataChange", description: Keys.dataChange, args: {},
        dataArgs: {} as {rows: TableEditRow[]},
    },
    ROW_ADD: {
        name: "fn_onRowAdd", description: Keys.rowAdd, args: {},
        dataArgs: {} as {row: TableEditRow},
    },
    ROW_DELETE: {
        name: "fn_onRowDelete", description: Keys.rowDelete, args: {},
        dataArgs: {} as {row: TableEditRow},
    },
    CLICK_ROW_OPTION: {
        name: "fn_onClickRowOption", description: Keys.rowOption, args: {},
        dataArgs: {} as {rowIndex: number; row: TableDataRow; option: TableResponsibleRowOption; value: unknown},
    },
} as const;

export type MethodsType = ExtractMethodsType<typeof Methods>;
export type MethodsConfigType<TThis = any> = ExtractMethodsConfigType<typeof Methods, TThis>;
