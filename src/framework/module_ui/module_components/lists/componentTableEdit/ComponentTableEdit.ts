import * as CoreComponents from "@/core_components";
import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import * as CoreLanguage from "@/core_languages";
import * as CoreConfig from "@/core_configs";
import {App as Validators, ValidatorRule} from "@/util_validators";
import {createFieldRules} from "../../tools/validation/ValidationRuntime";
import {tableColumnValidationError, tableColumnValidationField} from "./Validation";
import {Keys} from "../../../module_categories/languages/keys/components/tableEdit";
import type {TStepRef, TEmitHandler} from "@/core_event";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import {ComponentTableResponsible} from "../componentTableResponsible/ComponentTableResponsible";
import type {TableResponsibleRowOption} from "../componentTableResponsible/Props";
import {ComponentBorder} from "../componentBorder/ComponentBorder";
import {BorderTypes} from "../componentBorder/Props";
import {createInlineIconSvg} from "../componentIcon/InlineElement";
import {Definition as CalcPlusIcon} from "../../../module_icons/src/calcPlus/Definition";
import {Definition as FilesDeleteIcon} from "../../../module_icons/src/filesDelete/Definition";
import type {ComponentWindowConfirm} from "../componentWindowConfirm/ComponentWindowConfirm";
import type {TableDataRow} from "../componentTable/Props";
import {Definition} from "./Definition";
import {Props, type PropsType, type PropsConfigType} from "./Props";
import {Schemas, type SchemasType} from "./Schemas";
import {Methods, type MethodsType, type MethodsConfigType} from "./Methods";
import {DefaultEditors} from "./Editors";
import type {TableEditColumn, TableEditRow, TableEditValue, TableEditEditor, TableEditError, TableEditValidationResult} from "./Types";

const ACTIONS_COLUMN = "__table_edit_actions";
let nextFeedbackId = 0;
type Cell = {editor: TableEditEditor; element: HTMLElement; host: HTMLElement; error: HTMLElement;
    closePopup: () => void; popup?: ReturnType<typeof import("./ValidationPopup").createValidationPopup>};

class CellMessageRule extends ValidatorRule {
    constructor(private message: string, private passes: () => boolean) {super("", message, undefined);}
    validate(): [boolean, string] {return [this.passes(), this.message];}
}

export class ComponentTableEdit extends CoreComponents.App<PropsType & Record<string, any>, SchemasType, any, MethodsType, CoreComponents.ComponentWorkflow> {
    protected _COMPONENT_DEFINITION = Definition;
    protected _COMPONENT_PATTERN = CoreComponents.DefineProp<PropsType & Record<string, any>>({...ComponentStructureTrait.props, ...Props});
    protected _COMPONENT_SCHEMA = CoreComponents.DefineSchema<SchemasType, PropsType & Record<string, any>>(Schemas);
    protected _COMPONENT_METHODS = CoreComponents.DefineMethod<MethodsType, PropsType & Record<string, any>>(Methods as any);
    private table: ComponentTableResponsible | null = null;
    private rows: TableEditRow[] = [];
    private cells = new Map<string, Cell>();
    private addBorder: ComponentBorder | null = null;
    private addControl: HTMLElement | null = null;
    private deleteConfirm: ComponentWindowConfirm | null = null;
    private deleteConfirmLoading: Promise<void> | null = null;
    private pendingDeleteRowId: string | null = null;
    private publishing = false;
    private disposed = false;
    private nextId = 0;
    private validationMarker: HTMLScriptElement | null = null;

    constructor(
        config?: Partial<StructurePropsType & PropsConfigType>,
        methods?: MethodsConfigType<ComponentTableEdit>,
        identity?: {unique?: TStepRef; emit?: TEmitHandler; events?: Record<string, any> | null},
    ) {
        super("table-edit", null);
        try {
            this.renderComponent(config as any, methods as any, identity?.events ?? null, identity?.unique, identity?.emit);
            this.refresh();
        } catch (error) {this.dispose(); throw error;}
        const bind = this._COMPONENT_PROPS_BIND;
        bind.prop_data.subscribe(() => {if (!this.publishing) this.refresh();}, this.getScope());
        for (const prop of [bind.prop_columns, bind.prop_editors, bind.prop_readOnly, bind.prop_allowAdd, bind.prop_allowDelete, bind.prop_hasBtnAdd, bind.prop_hasOptionDelete]) {
            prop.subscribe(() => {this.clearCells(); this.refresh();}, this.getScope());
        }
        CoreConfig.Settings.Language.observable().subscribe(() => this.updateValidation(), this.getScope());
    }

    override getElement(): HTMLElement {return super.getElement() as HTMLElement;}

    dispose(): void {
        if (this.disposed) return;
        this.disposed = true;
        this.table?.dispose();
        this.table = null;
        this.addBorder?.dispose();
        this.addBorder = null;
        this.pendingDeleteRowId = null;
        this.deleteConfirm?.dispose();
        this.deleteConfirm?.getScope().dispose();
        this.deleteConfirm?.getElement().remove();
        this.deleteConfirm = null;
        this.clearCells();
        this.validationMarker?.remove();
        this.getScope().dispose();
    }

    private clearCells(): void {
        this.cells.forEach((cell) => {cell.closePopup(); cell.editor.dispose();});
        this.cells.clear();
    }

    private columns(): TableEditColumn[] {return this.get("prop_columns");}
    private isReadOnly(): boolean {return this.get("prop_readOnly");}
    private cellKey(rowId: string, columnId: string): string {return JSON.stringify([rowId, columnId]);}

    private checkColumns(): void {
        const ids = new Set<string>();
        for (const column of this.columns()) {
            if (!column.id || ["id", "__proto__", "constructor", "prototype", ACTIONS_COLUMN].includes(column.id) || ids.has(column.id)) throw new TypeError("TableEdit column IDs must be unique and cannot use reserved IDs.");
            if (!this.get("prop_editors")[column.type] && !DefaultEditors[column.type]) throw new TypeError(`Unknown TableEdit editor: ${column.type}`);
            const error = tableColumnValidationError(column);
            if (error) throw new TypeError(`Invalid TableEdit column ${column.id}: ${error}`);
            ids.add(column.id);
        }
    }

    private normalizeRows(input: TableEditRow[]): TableEditRow[] {
        if (!Array.isArray(input)) throw new TypeError("TableEdit data must be an array.");
        const ids = new Set<string>();
        return input.map((row) => {
            if (!row || typeof row.id !== "string" || !row.id || ids.has(row.id)) throw new TypeError("TableEdit rows require unique, non-empty string IDs.");
            ids.add(row.id);
            for (const value of Object.values(row)) {
                if (value !== null && !["string", "number", "boolean"].includes(typeof value) || typeof value === "number" && !Number.isFinite(value)) throw new TypeError("TableEdit cells must contain finite JSON scalar values.");
            }
            const result = {...row};
            for (const column of this.columns()) {
                if (!Object.prototype.hasOwnProperty.call(result, column.id)) result[column.id] = column.defaultValue ?? null;
            }
            return result;
        });
    }

    private refresh(): void {
        this.checkColumns();
        this.rows = this.normalizeRows(this.get("prop_data"));
        const activeKeys = new Set(this.rows.flatMap((row) => this.columns().map((column) => this.cellKey(row.id, column.id))));
        for (const [key, cell] of this.cells) {
            if (!activeKeys.has(key)) {cell.closePopup(); cell.editor.dispose(); this.cells.delete(key);}
        }
        for (const row of this.rows) {
            for (const column of this.columns()) this.cells.get(this.cellKey(row.id, column.id))?.editor.setValue(row[column.id]);
        }
        const header = this.columns().map((column) => ({
            id: column.id, content: column.title, width: column.width, inCards: true,
            renderCell: (row: TableDataRow) => this.renderCell(String(row.id), column),
        }));
        this.table?.set("prop_data", this.rows.map((row) => Object.fromEntries(
            Object.entries(row).map(([key, value]) => [key, typeof value === "boolean" ? String(value) : value]),
        )));
        this.table?.set("prop_header", header);
        if (this.addControl) this.addControl.hidden = !this.get("prop_hasBtnAdd") || !this.get("prop_allowAdd") || this.isReadOnly();
        this.updateValidation();
    }

    private renderCell(rowId: string, column: TableEditColumn): HTMLElement {
        column = this.columns().find((current) => current.id === column.id);
        if (!column) return document.createElement("span");
        const key = this.cellKey(rowId, column.id);
        const existing = this.cells.get(key);
        if (existing) return existing.host;
        const row = this.rows.find((row) => row.id === rowId)!;
        if (!row) return document.createElement("span");
        const factory = this.get("prop_editors")[column.type] ?? DefaultEditors[column.type];
        const editor = factory({
            rowId, column, value: row[column.id], disabled: this.isReadOnly() || Boolean(column.readOnly),
            onChange: (value, event) => this.changeCell(rowId, column.id, value, event),
        });
        const error = document.createElement("span");
        error.id = `table-edit-validation-${++nextFeedbackId}`;
        error.className = "visually-hidden";
        error.setAttribute("role", "alert");
        error.setAttribute("aria-live", "polite");
        const host = document.createElement("div");
        host.dataset.tableEditRow = rowId;
        host.dataset.tableEditColumn = column.id;
        host.inert = this.isReadOnly() || Boolean(column.readOnly);
        host.setAttribute("aria-disabled", String(host.inert));
        const element = editor.getElement();
        host.append(element, error);
        const control = element.matches("input, button, select, textarea") ? element : element.querySelector("input, button, select, textarea");
        control?.setAttribute("aria-label", column.title);
        let focused = false;
        let request = 0;
        const cell: Cell = {editor, element, host, error, closePopup: () => {
            focused = false;
            request++;
            cell.popup?.dispose();
            cell.popup = undefined;
        }};
        host.addEventListener("focusin", () => {
            if (focused || host.inert) return;
            focused = true;
            const current = ++request;
            void import("./ValidationPopup").then(({createValidationPopup}) => {
                if (!focused || request !== current || this.disposed || !host.isConnected) return;
                const rules = this.cellRules(rowId, column);
                if (rules.length) cell.popup = createValidationPopup(element, rules, column.title);
            }).catch((error) => console.error("[ComponentTableEdit] Could not load validation support.", error));
        });
        host.addEventListener("focusout", (event) => {
            if (!(event.relatedTarget instanceof Node) || !host.contains(event.relatedTarget)) cell.closePopup();
        });
        this.cells.set(key, cell);
        this.renderValidation(this.cells.get(key)!, column, this.cellMessages(column, row[column.id]));
        return host;
    }

    private changeCell(rowId: string, columnId: string, value: TableEditValue, event = new Event("change")): void {
        const column = this.columns().find((column) => column.id === columnId);
        const row = this.rows.find((row) => row.id === rowId);
        if (this.disposed || !row || !column || this.isReadOnly() || column.readOnly || Object.is(row[columnId], value)) return;
        if (value !== null && !["string", "number", "boolean"].includes(typeof value) || typeof value === "number" && !Number.isFinite(value)) return;
        const previousValue = row[columnId];
        row[columnId] = value;
        this.publish(event);
        this.executeMethod("CELL_CHANGE", event, {rowId, columnId, value, previousValue});
    }

    private publish(event: Event): void {
        this.updateValidation();
        this.publishing = true;
        try {this.set("prop_data", this.call_getData());} finally {this.publishing = false;}
        this.executeMethod("DATA_CHANGE", event, {rows: this.call_getData()});
    }

    call_getData(): TableEditRow[] {return this.rows.map((row) => ({...row}));}

    call_setData(rows: TableEditRow[]): void {
        this.set("prop_data", this.normalizeRows(rows));
    }

    call_addRow(values: Partial<TableEditRow> = {}): string | null {
        if (this.disposed || this.isReadOnly() || !this.get("prop_allowAdd")) return null;
        let id = values.id;
        if (!id) {do {id = `row-${++this.nextId}`;} while (this.rows.some((row) => row.id === id));}
        const rows = this.normalizeRows([...this.rows, {...values, id} as TableEditRow]);
        const row = rows[rows.length - 1];
        this.rows = rows;
        const event = new Event("change");
        this.publish(event);
        this.refresh();
        this.executeMethod("ROW_ADD", event, {row: {...row}});
        return id;
    }

    call_deleteRow(rowId: string): boolean {
        if (this.disposed || this.isReadOnly() || !this.get("prop_allowDelete")) return false;
        const row = this.rows.find((row) => row.id === rowId);
        if (!row) return false;
        this.rows = this.rows.filter((row) => row.id !== rowId);
        const event = new Event("change");
        this.publish(event);
        this.refresh();
        this.executeMethod("ROW_DELETE", event, {row: {...row}});
        return true;
    }

    private requestDeleteRow(rowId: string, event: Event): void {
        if (this.disposed || this.isReadOnly() || !this.get("prop_allowDelete") || !this.rows.some((row) => row.id === rowId)) return;
        event.stopPropagation();
        this.pendingDeleteRowId = rowId;
        if (this.deleteConfirm) {
            this.deleteConfirm.call_open(event);
            return;
        }
        if (this.deleteConfirmLoading) return;
        this.deleteConfirmLoading = this.loadDeleteConfirm().finally(() => {this.deleteConfirmLoading = null;});
    }

    private async loadDeleteConfirm(): Promise<void> {
        try {
            const {Component: WindowConfirm} = await import("../componentWindowConfirm/runtime");
            if (this.disposed || this.isReadOnly() || !this.get("prop_allowDelete") || !this.rows.some((row) => row.id === this.pendingDeleteRowId)) {
                this.pendingDeleteRowId = null;
                return;
            }
            this.deleteConfirm = new WindowConfirm({
                prop_title: CoreLanguage.App.translate(Keys.remove),
                prop_message: CoreLanguage.App.translate(Keys.removeConfirm),
                prop_icon: FilesDeleteIcon,
                prop_acceptText: CoreLanguage.App.translate(Keys.remove),
                prop_cancelText: CoreLanguage.App.translate(Keys.cancel),
            }, {
                CONFIRM: () => {
                    const rowId = this.pendingDeleteRowId;
                    this.pendingDeleteRowId = null;
                    if (rowId) this.call_deleteRow(rowId);
                },
                CANCEL: () => {this.pendingDeleteRowId = null;},
            });
            document.body.appendChild(this.deleteConfirm.getElement());
            this.deleteConfirm.call_open();
        } catch (error) {
            this.pendingDeleteRowId = null;
            console.error("[ComponentTableEdit] Could not load the row-delete confirmation dialog.", error);
        }
    }

    call_validate(): TableEditError[] {
        return this.updateValidation();
    }

    fn_checkValidate(): TableEditValidationResult {
        const errors = this.call_validate().map(({rowId, columnId, message}) =>
            `${rowId} / ${this.columns().find((column) => column.id === columnId)!.title}: ${message}`);
        return {status: errors.length === 0, errors};
    }

    private cellMessages(column: TableEditColumn, value: TableEditValue): string[] {
        const messages: string[] = [];
        let message = "";
        if (column.validation === undefined && column.required && (value == null || value === "")) message = CoreLanguage.App.translate(Keys.required).get();
        else if (typeof value === "number" && column.min != null && value < column.min) message = `${CoreLanguage.App.translate(Keys.min).get()}: ${column.min}`;
        else if (typeof value === "number" && column.max != null && value > column.max) message = `${CoreLanguage.App.translate(Keys.max).get()}: ${column.max}`;
        if (message) messages.push(message);
        if (column.validation !== undefined) {
            const rules = createFieldRules(tableColumnValidationField(column), () => value);
            messages.push(...Validators.validate("", rules).filter(([valid]) => !valid).map(([, text]) => text));
        }
        return messages;
    }

    private renderValidation(cell: Cell, column: TableEditColumn, messages: string[]): void {
        cell.error.replaceChildren(...messages.map((text) => {
            const line = document.createElement("div");
            line.textContent = text;
            return line;
        }));
        cell.error.hidden = messages.length === 0;
        cell.popup?.update(this.cellRules(cell.host.dataset.tableEditRow!, column), column.title);
        cell.host.setAttribute("aria-invalid", String(messages.length > 0));
        const element = cell.element;
        const selector = 'input:not([type="hidden"]), button, select, textarea, [role="checkbox"], [role="combobox"]';
        const controls = [...element.querySelectorAll<HTMLElement>(selector), ...(element.matches(selector) ? [element] : [])];
        for (const control of controls) {
            control.setAttribute("aria-invalid", String(messages.length > 0));
            const ids = new Set((control.getAttribute("aria-describedby") ?? "").split(/\s+/).filter(Boolean));
            ids.add(cell.error.id);
            control.setAttribute("aria-describedby", [...ids].join(" "));
            if (column.required) control.setAttribute("aria-required", "true");
        }
    }

    private cellRules(rowId: string, column: TableEditColumn): ValidatorRule[] {
        const value = () => this.rows.find((row) => row.id === rowId)?.[column.id];
        const rules = column.validation === undefined ? [] : createFieldRules(tableColumnValidationField(column), value);
        const legacyMessages: string[] = [];
        if (column.validation === undefined && column.required) legacyMessages.push(CoreLanguage.App.translate(Keys.required).get());
        if (column.min != null) legacyMessages.push(`${CoreLanguage.App.translate(Keys.min).get()}: ${column.min}`);
        if (column.max != null) legacyMessages.push(`${CoreLanguage.App.translate(Keys.max).get()}: ${column.max}`);
        return [...rules, ...legacyMessages.map((message) => new CellMessageRule(message,
            () => !this.cellMessages(column, value()).includes(message)))];
    }

    private updateValidation(): TableEditError[] {
        const errors: TableEditError[] = [];
        const summaries: string[] = [];
        for (const row of this.rows) for (const column of this.columns()) {
            const messages = this.cellMessages(column, row[column.id]);
            for (const message of messages) {
                errors.push({rowId: row.id, columnId: column.id, message});
                summaries.push(`${row.id} / ${column.title}: ${message}`);
            }
            const cell = this.cells.get(this.cellKey(row.id, column.id));
            if (cell) this.renderValidation(cell, column, messages);
        }
        if (this.validationMarker) {
            const title = CoreLanguage.App.translate(Keys.name).get()
                || (CoreConfig.Settings.Language.get()?.code === "fa" ? "جدول ورود داده" : "Editable table");
            this.validationMarker.textContent = JSON.stringify({title, validates: summaries});
        }
        return errors;
    }

    override renderContentComponent(): CoreReactive.App {return this.executeSchemaPart(Schemas.CONTENT.part, {});}

    override renderManagerComponent(part: string, attrs: CoreComponents.PartAttrDefault, data: Record<string, CoreObservable.App<any>>, extra?: any): CoreReactive.App {
        if (part === ComponentStructureTrait.schemas.COMPONENT.part) return ComponentStructureTrait.renderComponentSchema(this, attrs, data);
        if (part === ComponentStructureTrait.schemas.STRUCTURE.part) return ComponentStructureTrait.renderStructureSchema(this, attrs, data);
        if (part === Schemas.CONTENT.part) {
            this.validationMarker = document.createElement("script");
            this.validationMarker.type = "application/json";
            this.validationMarker.className = "component-validate";
            this.validationMarker.dataset.tableEditValidation = "";
            const bind = this._COMPONENT_PROPS_BIND;
            const rowOptions = CoreObservable.App.computed(
                (allowDelete: boolean, hasOptionDelete: boolean, readOnly: boolean, title: string, options: TableResponsibleRowOption[]): TableResponsibleRowOption[] => readOnly
                    ? []
                    : [...(Array.isArray(options) ? options : []), ...(allowDelete
                        && hasOptionDelete ? [{id: "delete", title, action: "delete", valueKey: "id", icon: FilesDeleteIcon, iconOnly: true}]
                        : [])],
                [bind.prop_allowDelete, bind.prop_hasOptionDelete, bind.prop_readOnly, CoreLanguage.App.translate(Keys.remove), bind.prop_rowOptions],
                this.getScope(),
            );
            this.table = new ComponentTableResponsible({
                prop_viewMode: this._COMPONENT_PROPS_BIND.prop_viewMode,
                prop_mobileBreakpoint: this._COMPONENT_PROPS_BIND.prop_mobileBreakpoint,
                prop_size: this._COMPONENT_PROPS_BIND.prop_size,
                 prop_rowKey: "id",
                 prop_doColSelector: false,
                 prop_rowOptions: rowOptions,
                 prop_marginAfterHoverRow: true,
             }, {
                CLICK_ROW_OPTION: (_event, args) => {
                    if (args.option.action === "delete") this.requestDeleteRow(String(args.value), _event);
                    else this.executeMethod("CLICK_ROW_OPTION", _event, args);
                },
            });
            const addLabel = CoreLanguage.App.translate(Keys.add);
            const addIcon = CoreReactive.App.section({
                attrs: {"aria-hidden": "true"},
                styles: {display: "flex", alignItems: "center", justifyContent: "center", width: "20px", height: "20px", flex: "0 0 20px", pointerEvents: "none"},
                children: [createInlineIconSvg(CalcPlusIcon, {size: 20}) as any],
            });
            this.addBorder = new ComponentBorder({
                prop_borderType: BorderTypes.DASHED,
                prop_borderClass: ["w-100"],
                prop_borderStyles: {
                    display: "flex", alignItems: "center", justifyContent: "center",
                    minHeight: "3rem", padding: "0.75rem", cursor: "pointer", boxSizing: "border-box",
                },
                prop_content: addIcon.getReactiveElement(),
            }, {
                CLICK_BORDER: () => this.call_addRow(),
            });
            const add = CoreReactive.App.section({
                attrs: {role: "button", tabindex: "0", "data-table-edit-add": ""},
                attrsBind: {"aria-label": addLabel, title: addLabel},
                on: {keydown: (event: KeyboardEvent) => {
                    if (event.key !== "Enter" && event.key !== " ") return;
                    event.preventDefault();
                    this.call_addRow();
                }},
                children: [this.addBorder.getElement()],
            });
            this.addControl = add.getElement() as HTMLElement;
            return CoreReactive.App.section({attrs: {...attrs}, className: ["d-flex", "flex-column", "gap-2"], children: [this.table.getElement(), add, this.validationMarker]});
        }
        return super.renderManagerComponent(part, attrs, data, extra);
    }
}
