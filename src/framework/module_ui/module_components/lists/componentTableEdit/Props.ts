import {DefineProp} from "@/core_components";
import {Props as TableProps} from "../componentTableResponsible/Props";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";
import type {TableEditColumn, TableEditRow, TableEditEditorRegistry} from "./Types";
import {Keys} from "../../../module_categories/languages/keys/components/tableEdit";

export const Props = {
    prop_columns: DefineProp<TableEditColumn[]>({prop: "prop_columns", default: [], ...Keys.columns}),
    prop_data: DefineProp<TableEditRow[]>({prop: "prop_data", default: [], ...Keys.data}),
    prop_editors: DefineProp<TableEditEditorRegistry>({prop: "prop_editors", default: {}, ...Keys.editors}),
    prop_readOnly: DefineProp<boolean>({prop: "prop_readOnly", default: false, ...Keys.readOnly}),
    prop_allowAdd: DefineProp<boolean>({prop: "prop_allowAdd", default: true, ...Keys.allowAdd}),
    prop_allowDelete: DefineProp<boolean>({prop: "prop_allowDelete", default: true, ...Keys.allowDelete}),
    prop_hasBtnAdd: DefineProp<boolean>({prop: "prop_hasBtnAdd", default: true, ...Keys.hasBtnAdd}),
    prop_hasOptionDelete: DefineProp<boolean>({prop: "prop_hasOptionDelete", default: true, ...Keys.hasOptionDelete}),
    prop_rowOptions: TableProps.prop_rowOptions,
    prop_viewMode: TableProps.prop_viewMode,
    prop_mobileBreakpoint: TableProps.prop_mobileBreakpoint,
    prop_size: TableProps.prop_size,
};

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
