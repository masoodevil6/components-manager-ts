import * as CoreReactive from "@/core_reactive";
import * as CoreLanguage from "@/core_languages";
import {ComponentInputAcl} from "../componentInputAcl/ComponentInputAcl";
import {AclSourceType} from "../componentInputAcl/Props";
import {ComponentInput} from "../componentInput/ComponentInput";
import {ComponentCustomForm} from "../componentCustomForm/ComponentCustomForm";
import {CustomFormMode, CustomFormFieldType} from "../componentCustomForm/Props";
import {ComponentButton} from "../componentButton/ComponentButton";
import {ComponentWindowConfirm} from "../componentWindowConfirm/ComponentWindowConfirm";
import {Keys} from "../../../module_categories/languages/keys/components/workflow";
import {isWorkflowSettingValue, type WorkflowField, type WorkflowSettingValue} from "./WorkflowSchema";
import type {WorkflowConfig} from "./Props";
import {toConfigFormField} from "./ConfigFields";

const labels = Keys.category.components.workflow.configs;
const actions = Keys.category.components.workflow.actions;
const settings = Keys.category.components.workflow.settings;

export class WorkflowConfigEditor {
    readonly body = CoreReactive.App.section({
        attrs: {"data-workflow-settings-body": ""},
        className: ["p-3", "d-flex", "flex-column", "gap-3"],
    });
    private readonly newId = `new-${crypto.randomUUID()}`;
    private configs: WorkflowConfig[] = [];
    private selectedId: string | null = null;
    private selector: ComponentInputAcl;
    private title: ComponentInput | null = null;
    private form: ComponentCustomForm | null = null;
    private remove: ComponentButton | null = null;
    private confirmation: ComponentWindowConfirm | null = null;
    private readonly content = CoreReactive.App.section({attrs: {"data-workflow-config-editor": ""}});
    private readonly error = CoreReactive.App.div({attrs: {role: "alert"}});
    private draft: Record<string, unknown> = {};
    private disposed = false;

    constructor(
        private readonly fields: WorkflowField[],
        configs: WorkflowConfig[],
        private readonly onConfirm: (config: WorkflowConfig, event: Event) => void,
        private readonly onDelete: (config: WorkflowConfig, event: Event) => void,
    ) {
        this.selector = new ComponentInputAcl({
            prop_type: AclSourceType.STATIC,
            prop_multiSelect: false,
            prop_title: CoreLanguage.App.translate(labels.select).get(),
            prop_labelTitle: CoreLanguage.App.translate(labels.select).get(),
        }, {
            CHANGE: (_event, _data, args) => {
                const id = args?.VALUE?.[0]?.id;
                this.select(typeof id === "string" && id !== this.newId ? id : null);
            },
        });
        this.selector.getElement().setAttribute("data-workflow-config-selector", "");
        this.body.getElement().append(this.selector.getElement(), this.content.getElement(), this.error.getElement());
        this.setConfigs(configs);
        this.select(null);
    }

    setConfigs(configs: WorkflowConfig[]): void {
        this.configs = JSON.parse(JSON.stringify(configs));
        this.selector.set("prop_list", [
            {id: this.newId, name: CoreLanguage.App.translate(labels.new).get()},
            ...this.configs.map((config) => ({id: config.id, name: config.title})),
        ]);
        if (this.selectedId && !this.configs.some((config) => config.id === this.selectedId)) this.select(null);
    }

    private select(id: string | null): void {
        this.closeConfirmation();
        this.disposeFields();
        const config = this.configs.find((config) => config.id === id);
        this.selectedId = config?.id ?? null;
        this.selector.set("prop_value", [{id: config?.id ?? this.newId, name: config?.title ?? CoreLanguage.App.translate(labels.new).get()}]);
        this.error.getElement().textContent = "";
        this.title = new ComponentInput({
            prop_name: "workflow_config_title",
            prop_labelTitle: CoreLanguage.App.translate(labels.title),
            prop_value: config?.title ?? "",
        });
        this.title.getElement().setAttribute("data-workflow-config-title", "");
        this.content.getElement().replaceChildren(this.title.getElement());
        if (config) {
            this.remove = new ComponentButton({prop_btnTitle: CoreLanguage.App.translate(actions.remove)}, {
                CLICK: (event) => this.confirmDelete(event),
            });
            this.remove.getElement().setAttribute("data-workflow-config-delete", "");
            this.content.getElement().appendChild(this.remove.getElement());
        }
        if (!this.fields.length) {
            this.content.getElement().appendChild(CoreReactive.App.p({children: [CoreLanguage.App.translate(labels.noFields)]}).getElement());
            return;
        }
        const fields = this.fields.map((source) => {
            const field = toConfigFormField(source);
            const saved = config?.values ?? {};
            let value = Object.prototype.hasOwnProperty.call(saved, field.name) ? saved[field.name] : field.value;
            if (value === undefined) value = field.type === CustomFormFieldType.CHECKBOX ? false
                : [CustomFormFieldType.SELECT, CustomFormFieldType.ACL, CustomFormFieldType.FILE].includes(field.type) ? []
                : field.type === CustomFormFieldType.DATE ? null : "";
            if (source.type === "json" && typeof value !== "string") value = JSON.stringify(value, null, 2);
            return {...field, value};
        });
        this.draft = Object.fromEntries(fields.map((field) => [field.name, field.value]));
        this.form = new ComponentCustomForm({
            prop_customFormMode: CustomFormMode.RUN,
            prop_customFormGroups: [{id: "workflow-config", title: CoreLanguage.App.translate(settings.config).get(), bodyIsOpen: true, columns: 1, fields}],
            prop_customFormFormOptions: {prop_runFetch: false, prop_btnSubmit: {prop_title: CoreLanguage.App.translate(settings.confirm).get()}},
        }, {
            VALUE_CHANGE: (_event, data) => {this.draft[data.NAME] = data.VALUE;},
            SUBMIT: (event) => this.submit(event),
        });
        this.content.getElement().appendChild(this.form.getElement());
    }

    private submit(event: Event): void {
        if (this.disposed || !this.form || !this.title) return;
        const title = String(this.title.get("prop_value") ?? "").trim();
        if (!title) {
            this.error.getElement().textContent = CoreLanguage.App.translate(labels.requiredTitle).get();
            this.title.getElement().querySelector("input")?.focus();
            return;
        }
        const values: Record<string, WorkflowSettingValue> = {};
        for (const field of this.fields) {
            try {
                let value = this.draft[field.name];
                if (field.type === "json" && typeof value === "string") value = value.trim() ? JSON.parse(value) : null;
                if (field.type === "number") value = value === "" || value == null ? null : Number(value);
                if (!isWorkflowSettingValue(value)) throw new Error("Invalid config value");
                values[field.name] = value;
            } catch {
                this.error.getElement().textContent = CoreLanguage.App.translate(labels.invalidValue, {label: field.label}).get();
                return;
            }
        }
        const config = {id: this.selectedId ?? crypto.randomUUID(), title, values};
        this.onConfirm(JSON.parse(JSON.stringify(config)), event);
        if (!this.disposed) this.select(config.id);
    }

    private confirmDelete(event: Event): void {
        const config = this.configs.find((item) => item.id === this.selectedId);
        if (!config) return;
        this.closeConfirmation();
        this.confirmation = new ComponentWindowConfirm({
            prop_title: CoreLanguage.App.translate(labels.deleteTitle),
            prop_message: CoreLanguage.App.translate(labels.deleteMessage, {title: config.title}),
            prop_acceptText: CoreLanguage.App.translate(actions.remove),
            prop_cancelText: CoreLanguage.App.translate(actions.cancel),
        }, {
            CONFIRM: (confirmEvent) => {
                const current = this.configs.find((item) => item.id === config.id);
                this.closeConfirmation();
                if (!this.disposed && current) this.onDelete(JSON.parse(JSON.stringify(current)), confirmEvent);
            },
            CANCEL: () => this.closeConfirmation(),
        });
        this.confirmation.getElement().setAttribute("data-workflow-config-delete-window", "");
        document.body.appendChild(this.confirmation.getElement());
        this.confirmation.call_open(event);
    }

    closeConfirmation(): void {
        this.confirmation?.getElement().remove();
        this.confirmation?.dispose();
        this.confirmation?.getScope().dispose();
        this.confirmation = null;
    }

    private disposeFields(): void {
        for (const child of [this.title, this.form, this.remove]) {
            child?.dispose();
            child?.getScope().dispose();
        }
        this.title = null;
        this.form = null;
        this.remove = null;
        this.draft = {};
    }

    dispose(): void {
        this.disposed = true;
        this.closeConfirmation();
        this.disposeFields();
        this.selector.dispose();
        this.selector.getScope().dispose();
        this.body.getElement().remove();
    }
}
