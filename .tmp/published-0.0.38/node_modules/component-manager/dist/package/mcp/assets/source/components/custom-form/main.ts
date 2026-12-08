import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import * as CoreEvent from "@/core_event";
import * as Core from "@/core";
import * as CoreComponents from "@/core_components";
import * as CoreLanguage from "@/core_languages";
import * as CoreConfig from "@/core_configs";
import * as UtilStyle from "@/util_styles";
import {PartAttrDefault} from "@/core_components";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import * as ComponentLayout from "../componentLayout/runtime";
import type * as ComponentWindowRuntime from "../componentWindow/runtime";
import type * as ComponentWindowConfirmRuntime from "../componentWindowConfirm/runtime";
import type * as ComponentInputRuntime from "../componentInput/runtime";
import {InputSimpleTypes} from "../componentInputSimple/Props";
import {Keys} from "../../../module_categories/languages/keys/components/fetch";
import * as UiIcons from "@/ui_icons";
import {createInlineIconSvg} from "../componentIcon/InlineElement";
import {Definition as CalcPlusIcon} from "../../../module_icons/src/calcPlus/Definition";
import {Definition as MenuDownloadIcon} from "../../../module_icons/src/menuDownload/Definition";
import {Definition as MenuUploadIcon} from "../../../module_icons/src/menuUpload/Definition";
import {createCustomFormSchema, validateCustomFormSchema, CUSTOM_FORM_SCHEMA_MAX_BYTES} from "./CustomFormSchema";
import type {CustomFormSchema} from "./CustomFormSchema";
import {LayoutColumn} from "../componentLayout/Props";
import type {LayoutContentItem} from "../componentLayout/Props";
import type {LayoutCreatorComponentTemplate, LayoutCreatorContentItem, LayoutCreatorItemState} from "../componentLayoutCreator/Props";
import {ComponentCustomFormBase} from "./ComponentCustomFormBase";
import {
    CustomFormField,
    CustomFormFieldType,
    CustomFormFormOptions,
    CustomFormGroup,
    CustomFormMode,
    PropsConfigType,
} from "./Props";
import {Schemas} from "./Schemas";
import type {MethodsConfigType} from "./Methods";
import type {CustomFormContext, CustomFormFieldHandle} from "./Context";
import {createCustomFormStep} from "./Step";
import type {CustomFormStepperState, CustomFormStepperOptions} from "./Stepper";

type DisposableChild = {
    dispose?: () => void;
    getScope?: () => {dispose: () => void};
};

type EditorEvent = (event: Event) => void;
type LayoutCreatorRuntime = typeof import("./EditRuntime");
type OptionalFieldRuntimeKey =
    | "ComponentInputDescription"
    | "ComponentInputCheckBox"
    | "ComponentInputRadioBox"
    | "ComponentInputListSelector"
    | "ComponentInputAcl"
    | "ComponentInputDate"
    | "ComponentInputFile"
    | "ComponentTableEdit";
type FieldRuntime = typeof import("./RunRuntime") & Partial<{
    ComponentInputDescription: typeof import("../componentInputDescription");
    ComponentInputCheckBox: typeof import("../componentInputCheckBox/runtime");
    ComponentInputRadioBox: typeof import("../componentInputRadioBox/runtime");
    ComponentInputListSelector: typeof import("../componentInputListSelector/runtime");
    ComponentInputAcl: typeof import("../componentInputAcl/runtime");
    ComponentInputDate: typeof import("../componentInputDate/runtime");
    ComponentInputFile: typeof import("../componentInputFile/runtime");
    ComponentTableEdit: typeof import("../componentTableEdit/runtime");
}>;

const FIELD_RUNTIME_LOADERS: Partial<Record<CustomFormFieldType, {
    key: OptionalFieldRuntimeKey;
    load: () => Promise<unknown>;
}>> = {
    [CustomFormFieldType.TEXTAREA]: {key: "ComponentInputDescription", load: () => import("../componentInputDescription")},
    [CustomFormFieldType.CHECKBOX]: {key: "ComponentInputCheckBox", load: () => import("../componentInputCheckBox/runtime")},
    [CustomFormFieldType.RADIO]: {key: "ComponentInputRadioBox", load: () => import("../componentInputRadioBox/runtime")},
    [CustomFormFieldType.SELECT]: {key: "ComponentInputListSelector", load: () => import("../componentInputListSelector/runtime")},
    [CustomFormFieldType.ACL]: {key: "ComponentInputAcl", load: () => import("../componentInputAcl/runtime")},
    [CustomFormFieldType.DATE]: {key: "ComponentInputDate", load: () => import("../componentInputDate/runtime")},
    [CustomFormFieldType.FILE]: {key: "ComponentInputFile", load: () => import("../componentInputFile/runtime")},
    [CustomFormFieldType.TABLE_EDIT]: {key: "ComponentTableEdit", load: () => import("../componentTableEdit/runtime")},
};

export class ComponentCustomForm extends ComponentCustomFormBase<ReturnType<typeof createCustomFormStep>>{
    private static _ID = 0;
    private readonly _VIEW = new CoreObservable.App<ComponentLayout.LayoutContentItem[] | null>(null);
    private readonly _DYNAMIC_CHILDREN: DisposableChild[] = [];
    private readonly _INPUT_FIELDS = new Map<string, {set(name: string, value: unknown): unknown}>();
    private readonly _FIELDS: Record<string, CustomFormFieldHandle> = Object.create(null);
    private readonly _CONTEXT: CustomFormContext = {form: this, fields: this._FIELDS};
    private readonly _PATCHING_FIELDS = new Set<string>();
    private readonly _EMITTING_FIELDS = new Set<string>();
    private readonly _GROUP_SETTINGS_WINDOWS = new Map<string, DisposableChild>();
    private readonly _GROUP_SETTINGS_WINDOW_LOADS = new Map<string, symbol>();
    private _LAYOUT: ComponentLayout.Component | null = null;
    private _DELETE_CONFIRM: ComponentWindowConfirmRuntime.Component | null = null;
    private _DELETE_CONFIRM_LOADING: Promise<void> | null = null;
    private _DELETE_CONFIRM_ELEMENT: HTMLElement | null = null;
    private _PENDING_DELETE_GROUP_ID: string | null = null;
    private _GROUP_SETTINGS_WORKFLOW_SOURCE: CoreEvent.TStepRef | null = null;
    private _GROUP_SETTINGS_PAGE_SETTING_ENDPOINT: CoreEvent.TStepRef | null = null;
    private _LOCAL_VALUES: Record<string, unknown> = {};
    private _SKIP_GROUPS_REBUILD = false;
    private _DISPOSED = false;
    private _EDIT_RENDER_GENERATION = 0;
    private _LAYOUT_CREATOR_RUNTIME: LayoutCreatorRuntime | null = null;
    private _LAYOUT_CREATOR_RUNTIME_PROMISE: Promise<LayoutCreatorRuntime> | null = null;
    private _FIELD_RUNTIME: FieldRuntime | null = null;
    private _FIELD_RUNTIME_BASE_PROMISE: Promise<typeof import("./RunRuntime")> | null = null;
    private _FIELD_RUNTIME_PROMISE: Promise<FieldRuntime> | null = null;
    private readonly _FIELD_RUNTIME_LOADS = new Map<OptionalFieldRuntimeKey, Promise<void>>();
    private readonly _SCHEMA_ERROR = new CoreObservable.App("");
    private _SCHEMA_UPLOAD_GENERATION = 0;
    private _SCHEMA_APPLYING = false;
    private _VALIDATION_RUNTIME: typeof import("./ValidationRuntime") | null = null;
    private readonly _FIELD_VALIDATORS = new Map<string, ReturnType<typeof import("./ValidationRuntime")["bindCustomFormValidation"]>>();
    private readonly _VALIDATION_EDITORS = new Map<string, ReturnType<typeof import("./ValidationEditor")["createCustomFormValidationEditor"]>>();
    private readonly _HIDDEN_VALUES = new WeakMap<CoreReactive.App, CoreObservable.App<string>>();
    private _STEPPER_VIEW: import("./StepperRuntime").CustomFormStepperView | null = null;
    private _RENDER_WINDOW: ComponentWindowRuntime.Component | null = null;
    private _RENDER_WINDOW_LOADING = false;
    private _FORM: import("../componentForm/ComponentForm").ComponentForm | null = null;
    private _VIEW_READY: Promise<void> | null = null;

    constructor(
        config?: Partial<StructurePropsType & PropsConfigType>,
        methods?: MethodsConfigType<ComponentCustomForm>,
        identity?: {unique?: any; emit?: any; events?: Record<string, any> | null},
    ) {
        super(identity, createCustomFormStep());
        this._LOCAL_VALUES = {...(this.readValue<Record<string, unknown>>(config?.prop_customFormValues) ?? {})};
        this.registerGroupSettingsEndpoint();
        this.renderComponent({...config} as any, methods as any, identity?.events ?? null);
        this.watchProps();
    }

    override getElement(): HTMLElement {
        return super.getElement() as HTMLElement;
    }

    dispose(): void {
        if (this._DISPOSED) return;
        this._DISPOSED = true;
        this._SCHEMA_UPLOAD_GENERATION++;
        this._EDIT_RENDER_GENERATION++;
        this.closeGroupSettingsPageSetting();
        this._VIEW.set(null);
        this.disposeDynamicChildren();
        this._STEPPER_VIEW = null;
        this._DELETE_CONFIRM_ELEMENT?.remove();
        this._DELETE_CONFIRM_ELEMENT = null;
        this._DELETE_CONFIRM?.getScope().dispose();
        this._DELETE_CONFIRM?.dispose();
        this._DELETE_CONFIRM = null;
        this._LAYOUT?.dispose();
        this._LAYOUT = null;
        this.getScope().dispose();
        this.disposeStep();
    }

    override renderContentComponent(): CoreReactive.App {
        return this.executeSchemaPart(Schemas.ROOT.part, {});
    }

    override renderManagerComponent(
        partName: string,
        attrsDefault: PartAttrDefault,
        data: Record<string, CoreObservable.App<any>>,
        extra?: any,
    ): CoreReactive.App {
        switch (partName) {
            case ComponentStructureTrait.schemas.COMPONENT.part:
                return ComponentStructureTrait.renderComponentSchema(this, attrsDefault, data);
            case ComponentStructureTrait.schemas.STRUCTURE.part:
                return ComponentStructureTrait.renderStructureSchema(this, attrsDefault, data);
            case Schemas.ROOT.part:
                return this.renderRoot(attrsDefault);
            default:
                return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }

    private renderRoot(attrsDefault: PartAttrDefault): CoreReactive.App {
        if (!this._LAYOUT) {
            this.rebuildView();
            this._LAYOUT = new ComponentLayout.Component({
                prop_layoutClass: this._COMPONENT_PROPS_BIND.prop_customFormLayoutClass as any,
                prop_layoutStyles: this._COMPONENT_PROPS_BIND.prop_customFormLayoutStyles as any,
                prop_layoutContent: this._VIEW,
            });
        }

        return CoreReactive.App.section({
            attrs: {...attrsDefault},
            children: [this.renderSchemaHeader(), this._LAYOUT.getReactiveElement() as CoreReactive.App],
        });
    }

    call_getSchema(): CustomFormSchema {
        return createCustomFormSchema(this.getGroups());
    }

    /** Update a rendered INPUT without rebuilding the form or emitting a user change. */
    fn_setInputValue(name: string, value: string): void {
        const child = this._INPUT_FIELDS.get(name);
        if (!child) throw new TypeError(`CustomForm INPUT field is not rendered: ${name}`);
        this._FIELDS[name].setValue(value);
    }

    call_getContext(): CustomFormContext {return this._CONTEXT;}

    /** Submit through the inner form's validation and request pipeline, once rendering is ready. */
    async fn_submit(event: Event = new Event("submit")): Promise<void> {
        while (!this._DISPOSED) {
            const ready = this._VIEW_READY;
            await ready;
            if (ready !== this._VIEW_READY) continue;
            if (this._DISPOSED) return;
            const dispatcher = CoreEvent.getDispatcherFor(this.getComponentWorkflow());
            await CoreEvent.withDispatcher(dispatcher, () => this._FORM?.fn_submit(event));
            return;
        }
    }

    /** Check all current form errors without submitting or starting a request. */
    async fn_checkValidation(): Promise<{status: boolean; errors: string[]}> {
        while (!this._DISPOSED) {
            const ready = this._VIEW_READY;
            await ready;
            if (ready !== this._VIEW_READY) continue;
            if (this._DISPOSED) break;
            return this._FORM?.fn_checkValidation()
                ?? {status: false, errors: ["The form could not be loaded."]};
        }
        return {status: false, errors: ["The form has been disposed."]};
    }

    call_getStepperState(): CustomFormStepperState | null {
        return this._STEPPER_VIEW?.controller.getState() ?? null;
    }

    call_resetStepper(): void {
        this._STEPPER_VIEW?.controller.reset();
    }

    call_setSchema(input: unknown, event: Event = new Event("custom-form-schema-import")): void {
        const schema = validateCustomFormSchema(input);
        this._SCHEMA_UPLOAD_GENERATION++;
        this.closeGroupSettingsPageSetting();
        this._PENDING_DELETE_GROUP_ID = null;
        this._DELETE_CONFIRM?.call_close();
        this._SCHEMA_ERROR.set("");
        this._SKIP_GROUPS_REBUILD = false;
        // Imported defaults must not inherit values from the previous form.
        this._LOCAL_VALUES = {};
        this._SCHEMA_APPLYING = true;
        try {this.set("prop_customFormValues", {});} finally {this._SCHEMA_APPLYING = false;}
        this.updateTemplate(schema.groups, event);
    }

    private renderSchemaHeader(): CoreReactive.App {
        const labels = Keys.category.components.fetch.form.customForm.editor;
        const input = CoreReactive.App.input({
            attrs: {type: "file", accept: ".json,application/json", hidden: "", "data-custom-form-schema-file": ""},
            on: {change: (event: Event) => {
                const element = event.target as HTMLInputElement;
                const file = element.files?.[0];
                element.value = "";
                if (file) this.readSchemaFile(file, event);
            }},
        });
        const button = (action: "download" | "upload", label: string, icon: typeof MenuUploadIcon, click: () => void) => CoreReactive.App.button({
            attrs: {type: "button", hidden: "", title: label, "aria-label": label, "data-custom-form-schema-action": action},
            className: ["align-items-center", "justify-content-center"],
            styles: {display: "none", padding: "8px", cursor: "pointer"},
            children: [createInlineIconSvg(icon, {size: 20}) as any],
            on: {click},
        });
        return CoreReactive.App.section({
            attrs: {"data-custom-form-header": ""},
            className: ["d-flex", "flex-column", "gap-2"],
            children: [
                CoreReactive.App.section({
                    className: ["d-flex", "gap-2", "justify-content-end"],
                    children: [
                        button("download", this.translate(labels.downloadSchema) || "Download form schema (JSON)", MenuDownloadIcon, () => this.downloadSchema()),
                        button("upload", this.translate(labels.uploadSchema) || "Upload form schema (JSON)", MenuUploadIcon, () => (input.getElement() as HTMLInputElement).click()),
                        input,
                    ],
                }),
                CoreReactive.App.span({attrs: {role: "alert", "data-custom-form-schema-error": ""}, propsBind: {textContent: this._SCHEMA_ERROR}}),
            ],
        });
    }

    private downloadSchema(): void {
        try {
            const blob = new Blob([JSON.stringify(this.call_getSchema(), null, 2)], {type: "application/json"});
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "custom-form-schema.json";
            document.body.appendChild(link);
            try {link.click();} finally {
                link.remove();
                window.setTimeout(() => URL.revokeObjectURL(url), 0);
            }
            this._SCHEMA_ERROR.set("");
        } catch {
            this.showSchemaError();
        }
    }

    private readSchemaFile(file: File, event: Event): void {
        const generation = ++this._SCHEMA_UPLOAD_GENERATION;
        const invalid = () => this.showSchemaError();
        if (file.size > CUSTOM_FORM_SCHEMA_MAX_BYTES || !/\.json$/i.test(file.name)) {invalid(); return;}
        const dispatcher = CoreEvent.getDispatcherFor(this.getComponentWorkflow());
        const reader = new FileReader();
        reader.onload = () => {
            if (this._DISPOSED || generation !== this._SCHEMA_UPLOAD_GENERATION) return;
            try {
                const schema = JSON.parse(String(reader.result).replace(/^\uFEFF/, ""));
                CoreEvent.withDispatcher(dispatcher, () => this.call_setSchema(schema, event));
            } catch {invalid();}
        };
        reader.onerror = () => {
            if (!this._DISPOSED && generation === this._SCHEMA_UPLOAD_GENERATION) invalid();
        };
        reader.readAsText(file);
    }

    private showSchemaError(): void {
        this._SCHEMA_ERROR.set(this.translate(Keys.category.components.fetch.form.customForm.editor.invalidSchema)
            || "Invalid form schema. Select a valid JSON schema file (maximum 2 MB).");
    }

    private watchProps(): void {
        const watched = [
            "prop_customFormMode",
            "prop_customFormGroups",
            "prop_customFormValues",
            "prop_customFormFormOptions",
            "prop_customFormStepper",
            "prop_showBtnSubmit",
        ];

        for (const propName of watched) {
            this._COMPONENT_PROPS_BIND[propName]?.subscribe(() => {
                if (propName === "prop_customFormValues") {
                    this._LOCAL_VALUES = {...(this.readValue<Record<string, unknown>>(this.get(propName)) ?? {})};
                    if (this._SCHEMA_APPLYING) return;
                }
                if (propName === "prop_customFormGroups" && this._SKIP_GROUPS_REBUILD) {
                    this._SKIP_GROUPS_REBUILD = false;
                    return;
                }
                this.rebuildView();
            }, this.getScope());
        }
    }

    private rebuildView(): void {
        if (this._DISPOSED) return;
        const generation = ++this._EDIT_RENDER_GENERATION;
        this.disposeDynamicChildren();
        this._STEPPER_VIEW = null;

        const mode = this.get("prop_customFormMode") === CustomFormMode.RUN
            ? CustomFormMode.RUN
            : CustomFormMode.EDIT;
        const groups = this.getGroups();
        const names = new Set<string>();
        for (const group of groups) for (const field of group.fields) {
            const name = field.name || field.id;
            if (!name || names.has(name)) throw new TypeError(`CustomForm field names must be unique: ${name}`);
            names.add(name);
        }
        const workflowDispatcher = CoreEvent.getDispatcherFor(this.getComponentWorkflow());

        if (mode === CustomFormMode.RUN) {
            this._VIEW.set([{
                content: CoreReactive.App.section({
                    attrs: {"data-mode": CustomFormMode.RUN, "data-field-runtime-loading": "true"},
                    styles: {width: "100%"},
                }),
                col: null,
            }]);
            const stepperOptions = this.get("prop_customFormStepper") as CustomFormStepperOptions | null;
            let stepperRuntime: typeof import("./StepperRuntime") | null = null;
            const fieldsLoading = this.loadFieldRuntime(groups);
            const loading = stepperOptions ? Promise.all([fieldsLoading, import("./StepperRuntime")])
                .then(([runtime, loaded]) => {stepperRuntime = loaded; return runtime;}) : fieldsLoading;
            this._VIEW_READY = loading.then((runtime) => {
                    if (
                        this._DISPOSED ||
                        generation !== this._EDIT_RENDER_GENERATION ||
                        this.get("prop_customFormMode") !== CustomFormMode.RUN
                    ) return;
                    CoreEvent.withDispatcher(workflowDispatcher, () => {
                        this._VIEW.set([{content: this.renderRunMode(groups, runtime, stepperRuntime, stepperOptions), col: null}]);
                    });
                })
                .catch((error) => {
                    if (!this._DISPOSED && generation === this._EDIT_RENDER_GENERATION) {
                        console.error("ComponentCustomForm could not load field controls", error);
                    }
                });
            return;
        }

        this._VIEW.set([{
            content: CoreReactive.App.section({
                attrs: {"data-mode": CustomFormMode.EDIT, "data-layout-creator-loading": "true"},
                styles: {width: "100%"},
            }),
            col: null,
        }]);

        this._VIEW_READY = this.loadLayoutCreatorRuntime()
            .then((runtime) => {
                if (
                    this._DISPOSED ||
                    generation !== this._EDIT_RENDER_GENERATION ||
                    this.get("prop_customFormMode") === CustomFormMode.RUN
                ) return;
                CoreEvent.withDispatcher(workflowDispatcher, () => {
                    this._VIEW.set([{
                        content: this.renderEditMode(groups, runtime),
                        col: null,
                    }]);
                });
            })
            .catch((error) => {
                if (!this._DISPOSED && generation === this._EDIT_RENDER_GENERATION) {
                    console.error("ComponentCustomForm could not load edit layout support", error);
                }
            });
    }

    private loadLayoutCreatorRuntime(): Promise<LayoutCreatorRuntime> {
        if (this._LAYOUT_CREATOR_RUNTIME) return Promise.resolve(this._LAYOUT_CREATOR_RUNTIME);
        if (!this._LAYOUT_CREATOR_RUNTIME_PROMISE) {
            this._LAYOUT_CREATOR_RUNTIME_PROMISE = import("./EditRuntime")
                .then((runtime) => {
                    this._LAYOUT_CREATOR_RUNTIME = runtime;
                    return runtime;
                })
                .catch((error) => {
                    this._LAYOUT_CREATOR_RUNTIME_PROMISE = null;
                    throw error;
                });
        }
        return this._LAYOUT_CREATOR_RUNTIME_PROMISE;
    }

    private loadFieldRuntime(groups: CustomFormGroup[]): Promise<FieldRuntime> {
        if (!this._FIELD_RUNTIME_BASE_PROMISE) {
            this._FIELD_RUNTIME_BASE_PROMISE = import("./RunRuntime")
                .then((runtime) => {
                    this._FIELD_RUNTIME = {...runtime};
                    return runtime;
                })
                .catch((error) => {
                    this._FIELD_RUNTIME_BASE_PROMISE = null;
                    this._FIELD_RUNTIME_PROMISE = null;
                    throw error;
                });
        }
        const fieldTypes = new Set((groups ?? []).flatMap((group) => group.fields ?? []).map((field) => field.type));
        if (groups.some((group) => group.canDisable)) fieldTypes.add(CustomFormFieldType.CHECKBOX);
        const loading = this._FIELD_RUNTIME_BASE_PROMISE.then(async (baseRuntime) => {
            const validationLoading = groups.some((group) => (group.fields ?? []).some((field) => field.required || field.validation !== undefined))
                ? import("./ValidationRuntime").then((runtime) => {this._VALIDATION_RUNTIME = runtime;})
                : Promise.resolve();
            await Promise.all([validationLoading, ...[...fieldTypes].map((fieldType) => {
                const loader = FIELD_RUNTIME_LOADERS[fieldType];
                if (!loader || this._FIELD_RUNTIME?.[loader.key]) return Promise.resolve();
                let loading = this._FIELD_RUNTIME_LOADS.get(loader.key);
                if (!loading) {
                    loading = loader.load()
                        .then((runtime) => {
                            if (this._FIELD_RUNTIME) {
                                (this._FIELD_RUNTIME as unknown as Record<string, unknown>)[loader.key] = runtime;
                            }
                        })
                        .catch((error) => {
                            this._FIELD_RUNTIME_LOADS.delete(loader.key);
                            throw error;
                        });
                    this._FIELD_RUNTIME_LOADS.set(loader.key, loading);
                }
                return loading;
            })]);
            return this._FIELD_RUNTIME ?? baseRuntime;
        });
        this._FIELD_RUNTIME_PROMISE = loading;
        return loading;
    }

    private renderEditMode(groups: CustomFormGroup[], runtime: LayoutCreatorRuntime) {
        const groupViews = groups.map((group) => this.renderEditGroup(group, runtime));
        const addGroupLabel = this.translate(Keys.category.components.fetch.form.customForm.editor.addGroup);
        const addGroupSvg = createInlineIconSvg(CalcPlusIcon, {size: 20});
        const addGroupIcon = CoreReactive.App.section({
            styles: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "20px",
                height: "20px",
                flex: "0 0 20px",
            },
            children: [CoreReactive.App.section({
                styles: {display: "flex", width: "100%", height: "100%"},
                children: [CoreReactive.App.i({
                    attrs: {title: addGroupLabel, "aria-hidden": "true"},
                    styles: {display: "flex", width: "100%", height: "100%", outline: "none", pointerEvents: "none"},
                    on: {
                        click: (event: Event) => event.preventDefault(),
                        mouseenter: (event: Event) => event.preventDefault(),
                        mouseleave: (event: Event) => event.preventDefault(),
                    },
                    children: [addGroupSvg as any],
                })],
            })],
        });
        const addGroup = new runtime.ComponentBorder.Component({
            prop_borderType: runtime.ComponentBorder.BorderTypes.DASHED,
            prop_borderClass: ["w-100"],
            prop_borderStyles: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "3rem",
                padding: "0.75rem",
                cursor: "pointer",
                boxSizing: "border-box",
            },
            prop_content: addGroupIcon.getReactiveElement(),
        } as any, {
            CLICK_BORDER: (event) => {
                this.openGroupSettingsWindow(null, event);
            },
        } as any);
        const addGroupElement = addGroup.getElement() as HTMLElement;
        addGroupElement.setAttribute("role", "button");
        addGroupElement.setAttribute("tabindex", "0");
        addGroupElement.setAttribute("aria-label", addGroupLabel);
        addGroupElement.title = addGroupLabel;
        addGroupElement.addEventListener("keydown", (event: KeyboardEvent) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            addGroupElement.click();
        });
        this._DYNAMIC_CHILDREN.push(addGroupIcon, addGroup);
        const renderButton = new runtime.ComponentButton.Component({
            prop_btnTitle: "render",
        }, {
            CLICK: (event: Event) => this.openRenderWindow(event),
        });
        this._DYNAMIC_CHILDREN.push(renderButton);

        const editorContent = CoreReactive.App.section({
            attrs: {"data-mode": CustomFormMode.EDIT},
            className: ["d-flex", "flex-column", "gap-2"],
            children: [
                ...groupViews,
                addGroup.getReactiveElement() as CoreReactive.App,
                CoreReactive.App.section({
                    attrs: {"data-custom-form-sidebar-bottom": ""},
                    className: ["d-flex", "justify-content-end", "gap-2"],
                    children: [renderButton.getReactiveElement() as CoreReactive.App],
                }),
            ],
        });
        const options = this.getFormOptions();
        const form = new runtime.ComponentForm.Component({
            ...options,
            prop_showBtnSubmit: this.get("prop_showBtnSubmit"),
            prop_workflowChildName: "customFormForm",
            prop_forms: editorContent as any,
            prop_data: options.prop_data ?? groups,
            prop_controller: null,
            prop_runFetch: false,
        } as any, {
            SUBMIT: (event, dataArgs) => this.executeMethod("SUBMIT", event, {...dataArgs, CONTEXT: this._CONTEXT} as any),
            GET_RESPONSE: (event, dataArgs) => this.executeMethod("GET_RESPONSE", event, {...dataArgs, CONTEXT: this._CONTEXT} as any),
            RESPONSE: (event, dataArgs) => this.executeMethod("RESPONSE", event, {...dataArgs, CONTEXT: this._CONTEXT} as any),
        } as any);
        this._FORM = form;
        this._DYNAMIC_CHILDREN.push(form);
        return form;
    }

    private openRenderWindow(event: Event): void {
        if (this._DISPOSED) return;
        if (this._RENDER_WINDOW) {
            this._RENDER_WINDOW.call_open(event);
            return;
        }
        if (this._RENDER_WINDOW_LOADING) return;
        this._RENDER_WINDOW_LOADING = true;
        const generation = this._EDIT_RENDER_GENERATION;
        const dispatcher = CoreEvent.getDispatcherFor(this.getComponentWorkflow());
        void import("../componentWindow/runtime")
            .then(({Component: WindowComponent}) => {
                if (this._DISPOSED || generation !== this._EDIT_RENDER_GENERATION) return;
                CoreEvent.withDispatcher(dispatcher, () => {
                    const windowComponent = new WindowComponent({prop_title: "render", prop_isVisible: true});
                    this._RENDER_WINDOW = windowComponent;
                    windowComponent.getElement().setAttribute("data-custom-form-render-window", "");
                    document.body.appendChild(windowComponent.getElement());
                    windowComponent.call_open(event);
                });
            })
            .catch((error) => console.error("[ComponentCustomForm] Could not open the render window.", error))
            .finally(() => {this._RENDER_WINDOW_LOADING = false;});
    }

    private renderEditGroup(group: CustomFormGroup, runtime: LayoutCreatorRuntime): InstanceType<LayoutCreatorRuntime["ComponentCollapse"]["Component"]> {
        const initialLayoutContent = this.createEditGroupLayoutContent(group, runtime);
        const groupLayout = new runtime.Component({
            prop_workflowChildName: `${Core.Dictionary.WorkflowNodeNames.customFormGroupLayout}_${group.id}`,
            prop_mode: runtime.LayoutCreatorMode.EDIT,
            prop_components: [...runtime.CUSTOM_FORM_LAYOUT_ALLOWED_COMPONENTS],
            prop_defaultColumn: this.getGroupLayoutColumn(group.columns),
            prop_initialLayoutContent: initialLayoutContent,
        } as any, {
            CONTENT_CHANGE: (event, dataArgs) => this.updateGroupFieldsFromLayout(group.id, dataArgs?.ITEMS ?? [], event, runtime),
        } as any);
        this._DYNAMIC_CHILDREN.push(groupLayout);
        const validationEditor = runtime.createCustomFormValidationEditor(group.id, group.fields ?? [], (key) => this.translate(key), (fieldId, patch, event) => {
            this._SKIP_GROUPS_REBUILD = true;
            this.updateGroup(group.id, (current) => ({...current, fields: current.fields.map((field) => field.id === fieldId ? {...field, ...patch} : field)}), event);
        });
        this._VALIDATION_EDITORS.set(group.id, validationEditor);

        const groupTitleInput = new runtime.ComponentInput.Component({
            prop_workflowChildName: `${Core.Dictionary.WorkflowNodeNames.customFormGroupTitle}_${group.id}`,
            prop_name: `custom-form-group-title-${group.id}`,
            prop_value: group.title,
            prop_labelShow: false,
            styles: {flex: "1 1 0%", minWidth: "0"},
            prop_structureStyles: {width: "100%", minWidth: "0"},
        } as any, {
            INPUT_CHANGE: (event, _data, args) => this.updateGroupTitle(group.id, String(args?.VALUE ?? ""), event),
        } as any);
        (groupTitleInput.getElement() as HTMLElement).addEventListener("click", (event) => event.stopPropagation());
        this._DYNAMIC_CHILDREN.push(groupTitleInput);

        const canDisableInput = new runtime.FieldsRuntime.ComponentInputCheckBox.Component({
            prop_workflowChildName: `customFormGroupCanDisable_${group.id}`,
            prop_value: group.canDisable ?? false,
            prop_labelShow: false,
            prop_titleShow: false,
            styles: {flex: "0 0 auto", width: "auto"},
        } as any, {
            CLICK: (event, _data, args) => {
                this._SKIP_GROUPS_REBUILD = true;
                this.updateGroup(group.id, (current) => ({...current, canDisable: Boolean(args?.VALUE)}), event);
            },
        } as any);
        this.configureGroupCheckBox(canDisableInput, "can-disable", group.id,
            this.translate(Keys.category.components.fetch.form.customForm.editor.canDisable));
        this._DYNAMIC_CHILDREN.push(canDisableInput);
        const groupTitle = CoreReactive.App.section({
            className: ["d-flex", "align-items-center", "gap-2"],
            styles: {width: "100%", minWidth: "0"},
            children: [canDisableInput, groupTitleInput],
        });

        const collapse = new runtime.ComponentCollapse.Component({
            prop_workflowChildName: group.id,
            prop_collapseBodyIsOpen: group.bodyIsOpen ?? true,
            // Keep live component instances until Collapse renders them so
            // workflow composition attaches them beneath this group.
            prop_collapseTitle: groupTitle,
            prop_collapseBody: CoreReactive.App.section({
                className: ["d-flex", "flex-column", "gap-2"],
                children: [groupLayout, validationEditor.element],
            }),
            prop_collapseMenuItems: [{
                id: `delete-${group.id}`,
                title: "",
                ariaLabel: this.translate(Keys.category.components.fetch.form.customForm.editor.removeGroup),
                action: "delete-group",
                icon: UiIcons.Src.FilesDelete.Definition,
            }],
        } as any, {
            SELECT_MENU_ITEM: (event, dataArgs) => {
                if (dataArgs?.ITEM?.action === "delete-group") this.confirmRemoveGroup(group.id, event);
            },
        } as any);
        this._DYNAMIC_CHILDREN.push(collapse);
        return collapse;
    }

    private createEditGroupLayoutContent(group: CustomFormGroup, runtime: LayoutCreatorRuntime): LayoutCreatorContentItem[] {
        return (Array.isArray(group.fields) ? group.fields : []).map((field) => {
            return {
                content: this.createEditFieldTemplate(field, group.id, runtime),
                col: field.col ?? this.getGroupLayoutColumn(group.columns),
                workflowChildName: field.id,
            };
        });
    }

    private createEditFieldTemplate(field: CustomFormField, groupId: string, runtime: LayoutCreatorRuntime): LayoutCreatorComponentTemplate {
        const name = field.name || field.id;
        const currentValue = this.resolveFieldValue(field, name);
        const customProps = field.props && typeof field.props === "object" ? {...field.props} : {};
        const workflowChildName = this.getFieldWorkflowChildName(groupId, field);
        const common = {prop_workflowChildName: workflowChildName, prop_name: name};

        switch (field.type) {
            case CustomFormFieldType.TABLE_EDIT:
                return {componentType: runtime.FieldsRuntime.ComponentTableEdit.Component, properties: {
                    ...customProps, ...common, prop_labelTitle: field.label,
                    prop_data: this.readValue(currentValue ?? customProps.prop_data) ?? [],
                }};
            case CustomFormFieldType.FILE:
                return {componentType: runtime.FieldsRuntime.ComponentInputFile.Component, properties: {
                    ...customProps, ...common, prop_title: field.label, prop_labelTitle: field.label,
                }};
            case CustomFormFieldType.TEXTAREA:
                return {componentType: runtime.FieldsRuntime.ComponentInputDescription.Component, properties: {
                    ...customProps, ...common, prop_value: this.stringValue(currentValue),
                    prop_labelTitle: field.label, prop_placeholder: field.placeholder ?? null,
                }};
            case CustomFormFieldType.CHECKBOX:
                return {componentType: runtime.FieldsRuntime.ComponentInputCheckBox.Component, properties: {
                    ...customProps, ...common, prop_value: currentValue ?? false, prop_labelTitle: field.label,
                }};
            case CustomFormFieldType.RADIO:
                return {componentType: runtime.FieldsRuntime.ComponentInputRadioBox.Component, properties: {
                    ...customProps, prop_workflowChildName: workflowChildName, prop_name: name,
                    prop_title: field.label,
                    prop_options: (field.options ?? []).map((option) => ({id: option.value, name: option.label})),
                    prop_itemSelected: currentValue ?? null,
                }};
            case CustomFormFieldType.SELECT: {
                const selectedValues = Array.isArray(currentValue) ? currentValue : currentValue == null ? [] : [currentValue];
                return {componentType: runtime.FieldsRuntime.ComponentInputListSelector.Component, properties: {
                    ...customProps,
                    prop_icon: customProps.prop_icon === undefined ? UiIcons.Src.InputSelectColumn.Definition : customProps.prop_icon,
                    prop_workflowChildName: workflowChildName,
                    prop_columns: (field.options ?? []).map((option) => ({
                        id: option.value, title: option.label, selected: selectedValues.includes(option.value),
                    })),
                    prop_labelTitle: field.label,
                }};
            }
            case CustomFormFieldType.ACL:
                return {componentType: runtime.FieldsRuntime.ComponentInputAcl.Component, properties: {
                    ...customProps, ...common,
                    prop_value: this.aclItemsValue(currentValue),
                    prop_labelTitle: field.label,
                }};
            case CustomFormFieldType.DATE:
                return {componentType: runtime.FieldsRuntime.ComponentInputDate.Component, properties: {
                    ...customProps, ...common,
                    prop_value: this.dateTimestampValue(currentValue),
                    prop_labelTitle: field.label,
                }};
            case CustomFormFieldType.INPUT:
            default:
                return {componentType: runtime.ComponentInput.Component, properties: {
                    ...customProps, ...common, prop_value: this.stringValue(currentValue),
                    prop_labelTitle: field.label,
                    prop_type: (customProps as any).prop_type ?? InputSimpleTypes.STRING,
                    prop_placeholder: field.placeholder ?? null,
                }};
        }
    }

    private renderRunMode(groups: CustomFormGroup[], runtime: FieldRuntime,
        stepperRuntime: typeof import("./StepperRuntime") | null = null, stepperOptions: CustomFormStepperOptions | null = null) {
        const stepperGroup = stepperOptions?.groupId ? groups.find((group) => group.id === stepperOptions.groupId) : null;
        if (stepperOptions?.groupId && (!stepperGroup || stepperGroup.fields.length || stepperGroup.canDisable || stepperGroup.disable)) {
            throw new TypeError("Stepper group must exist, be empty and remain enabled");
        }
        const groupViews = groups.filter((group) => group !== stepperGroup).map((group) => this.renderRunGroup(group, runtime));
        let stepper: import("./StepperRuntime").CustomFormStepperView | null = null;
        if (stepperRuntime && stepperOptions) {
            if (groups.some((group) => group.fields.some((field) => (field.name || field.id) === stepperOptions.name))) {
                throw new TypeError("Stepper value name must be distinct from regular field names");
            }
            const labels = Keys.category.components.fetch.form.customForm.stepper;
            stepper = new stepperRuntime.CustomFormStepperView({...stepperOptions, labels: {
                next: this.translate(labels.next) || "Next", previous: this.translate(labels.previous) || "Previous",
                finish: this.translate(labels.finish) || "Finish", reset: this.translate(labels.reset) || "Reset",
                incomplete: this.translate(labels.incomplete) || "Complete all steps before submitting.",
                ...stepperOptions.labels,
            }}, (value) => {
                const previous = this._LOCAL_VALUES[stepperOptions.name];
                this._LOCAL_VALUES = {...this._LOCAL_VALUES, [stepperOptions.name]: value};
                this.executeMethod("VALUE_CHANGE", new Event("custom-form-stepper-complete"), {
                    FIELD_ID: stepperOptions.name, NAME: stepperOptions.name, VALUE: value,
                    PREVIOUS_VALUE: previous, SOURCE: "user", CONTEXT: this._CONTEXT,
                });
            });
            this._STEPPER_VIEW = stepper;
            this._DYNAMIC_CHILDREN.push(stepper);
        }
        const formContent = CoreReactive.App.section({
            className: ["d-flex", "flex-column", "gap-2"],
            children: [...groupViews, ...(stepper ? [stepper.value, stepper.validation] : [])],
        });
        const options = this.getFormOptions();
        const form = new runtime.ComponentForm.Component({
            ...options,
            prop_showBtnSubmit: this.get("prop_showBtnSubmit"),
            prop_workflowChildName: "customFormForm",
            prop_formBefore: stepper && stepperGroup
                ? this.renderRunGroup(stepperGroup, runtime, stepper.element) : stepper?.element ?? null,
            prop_forms: formContent as any,
            prop_runFetch: options.prop_runFetch ?? false,
        } as any, {
            SUBMIT: (event, dataArgs) => this.executeMethod("SUBMIT", event, {...dataArgs, CONTEXT: this._CONTEXT} as any),
            GET_RESPONSE: (event, dataArgs) => this.executeMethod("GET_RESPONSE", event, {...dataArgs, CONTEXT: this._CONTEXT} as any),
            RESPONSE: (event, dataArgs) => this.executeMethod("RESPONSE", event, {...dataArgs, CONTEXT: this._CONTEXT} as any),
        } as any);
        this._FORM = form;
        this._DYNAMIC_CHILDREN.push(form);
        return form;
    }

    private renderRunGroup(group: CustomFormGroup, runtime: FieldRuntime, content?: HTMLElement) {
        const column = this.getGroupLayoutColumn(group.columns);
        const fields = Array.isArray(group.fields) ? group.fields : [];
        const layoutItems: LayoutContentItem[] = [];
        const auxiliaryContent: CoreReactive.App[] = [];
        for (const field of fields) {
            const rendered = this.createRunField(field, group.id, runtime);
            layoutItems.push({
                content: rendered.component as any,
                col: field.col ?? column,
                workflowChildName: this.getFieldWorkflowChildName(group.id, field),
            });
            auxiliaryContent.push(...rendered.auxiliary);
        }
        const layout = new ComponentLayout.Component({
            prop_workflowChildName: `${Core.Dictionary.WorkflowNodeNames.customFormGroupLayout}_${group.id}`,
            prop_col: LayoutColumn.CUSTOM,
            prop_layoutStyles: {width: "100%"},
            prop_layoutContent: layoutItems,
        } as any);
        this._DYNAMIC_CHILDREN.push(layout);
        const disabled = new CoreObservable.App(group.disable ?? false);
        const disableInput = group.canDisable ? new runtime.ComponentInputCheckBox!.Component({
            prop_workflowChildName: `customFormGroupDisable_${group.id}`,
            prop_value: !disabled.get(),
            prop_labelShow: false,
            prop_titleShow: false,
            styles: {flex: "0 0 auto", width: "auto"},
            prop_structureStyles: {width: "auto"},
        } as any, {
            CLICK: (event, _data, args) => {
                const isDisabled = !Boolean(args?.VALUE);
                disabled.set(isDisabled);
                this._SKIP_GROUPS_REBUILD = true;
                this.updateGroup(group.id, (current) => ({...current, disable: isDisabled}), event);
            },
        } as any) : null;
        if (disableInput) {
            this.configureGroupCheckBox(disableInput, "disable", group.id,
                `${this.translate(Keys.category.components.fetch.form.customForm.editor.enableGroup)}: ${group.title}`);
            this._DYNAMIC_CHILDREN.push(disableInput);
        }
        if (group.showHeader === false) {
            return CoreReactive.App.part("fieldset", {
                attrs: {"data-custom-form-group-body": group.id, "aria-label": group.title},
                propsBind: {disabled},
                styles: {border: "0", padding: "0", margin: "0", minWidth: "0", width: "100%"},
                children: [disableInput, layout, ...auxiliaryContent, content].filter((child) => child != null),
            });
        }
        // Adapt only this form's slots; preserve CollapseLine's native title,
        // collapse state and workflow composition for all field components.
        class GroupCollapseLine extends runtime.ComponentCollapseLine.Component {
            override renderManagerComponent(
                partName: string,
                attrsDefault: PartAttrDefault,
                data: Record<string, CoreObservable.App<any>>,
                extra?: any,
            ): CoreReactive.App {
                const content = super.renderManagerComponent(partName, attrsDefault, data, extra);
                if (partName === runtime.ComponentCollapseLine.Schemas.TOGGLE.part && disableInput) {
                    return CoreReactive.App.div({
                        className: ["d-flex", "align-items-center", "gap-2"],
                        styles: {flex: "0 0 auto", minWidth: "0"},
                        children: [this.renderWorkflowSlot(disableInput), content],
                    });
                }
                if (partName === runtime.ComponentCollapseLine.Schemas.BODY.part) {
                    return CoreReactive.App.part("fieldset", {
                        attrs: {"data-custom-form-group-body": group.id},
                        propsBind: {disabled},
                        attrsBind: {
                            inert: disabled.map((value) => value ? "" : null, this.getScope()),
                            "aria-disabled": disabled.map((value) => String(value), this.getScope()),
                        },
                        styles: {border: "0", padding: "0", margin: "0", minWidth: "0", width: "100%"},
                        stylesBind: {
                            opacity: disabled.map((value) => value ? "0.5" : "1", this.getScope()),
                            marginTop: CoreConfig.Settings.SizeName.observable().map((size) => UtilStyle.Css_Margin(size), this.getScope()),
                        },
                        children: [content],
                    });
                }
                return content;
            }
        }
        const collapse = new GroupCollapseLine({
            prop_workflowChildName: group.id,
            prop_isCenter: false,
            prop_collapseLineCanCollapse: true,
            prop_collapseLineBodyIsOpen: group.bodyIsOpen ?? true,
            prop_collapseLineTitle: group.title,
            prop_collapseLineBody: [layout, ...auxiliaryContent, ...(content ? [content] : [])],
        } as any);
        this._DYNAMIC_CHILDREN.push(collapse);
        return collapse;
    }

    private configureGroupCheckBox(
        checkbox: InstanceType<NonNullable<FieldRuntime["ComponentInputCheckBox"]>["Component"]>,
        property: "can-disable" | "disable",
        groupId: string,
        label: string,
    ): void {
        const element = checkbox.getElement() as HTMLElement;
        element.setAttribute(`data-custom-form-group-${property}`, groupId);
        element.addEventListener("click", (event) => event.stopPropagation());
        const control = element.querySelector<HTMLElement>('[data-part-name="part-main-icon"] [data-part-name="part-border"]');
        if (!control) return;
        control.setAttribute("role", "checkbox");
        control.setAttribute("tabindex", "0");
        control.setAttribute("aria-label", label);
        control.setAttribute("aria-checked", String(Boolean(checkbox.get("prop_value"))));
        checkbox.getObservable("prop_value")?.subscribe((value) => {
            control.setAttribute("aria-checked", String(Boolean(value)));
        }, checkbox.getScope());
        control.addEventListener("keydown", (event) => {
            if (event.key !== " " && event.key !== "Enter") return;
            event.preventDefault();
            event.stopPropagation();
            control.click();
        });
    }

    private confirmRemoveGroup(groupId: string, event: Event): void {
        if (!this.getGroups().some((group) => group.id === groupId)) return;
        event.stopPropagation();
        this._PENDING_DELETE_GROUP_ID = groupId;

        if (this._DELETE_CONFIRM) {
            this._DELETE_CONFIRM.call_open();
            return;
        }

        if (this._DELETE_CONFIRM_LOADING) return;
        this._DELETE_CONFIRM_LOADING = this.loadDeleteConfirm().finally(() => {
            this._DELETE_CONFIRM_LOADING = null;
        });
    }

    private async loadDeleteConfirm(): Promise<void> {
        try {
            const {Component: WindowConfirm} = await import("../componentWindowConfirm/runtime");
            const pendingGroupId = this._PENDING_DELETE_GROUP_ID;
            if (this._DISPOSED || !pendingGroupId || !this.getGroups().some((group) => group.id === pendingGroupId)) {
                this._PENDING_DELETE_GROUP_ID = null;
                return;
            }

            const editorKeys = Keys.category.components.fetch.form.customForm.editor;
            this._DELETE_CONFIRM = new WindowConfirm({
                prop_title: this.translate(editorKeys.deleteGroupTitle),
                prop_message: this.translate(editorKeys.deleteGroupMessage),
                prop_acceptText: this.translate(editorKeys.removeGroup),
                prop_cancelText: this.translate(editorKeys.cancel),
            } as any, {
                CONFIRM: (confirmEvent) => {
                    const confirmedGroupId = this._PENDING_DELETE_GROUP_ID;
                    this._PENDING_DELETE_GROUP_ID = null;
                    if (!confirmedGroupId) return;
                    this.updateTemplate(
                        this.getGroups().filter((group) => group.id !== confirmedGroupId),
                        confirmEvent,
                    );
                },
                CANCEL: () => {
                    this._PENDING_DELETE_GROUP_ID = null;
                },
            } as any);
            this._DELETE_CONFIRM_ELEMENT = this._DELETE_CONFIRM.getElement() as HTMLElement;
            document.body.appendChild(this._DELETE_CONFIRM_ELEMENT);
            this._DELETE_CONFIRM.call_close();
            window.setTimeout(() => {
                if (!this._DISPOSED && this._DELETE_CONFIRM) this._DELETE_CONFIRM.call_open();
            }, 0);
        } catch (error) {
            this._PENDING_DELETE_GROUP_ID = null;
            console.error("[ComponentCustomForm] Could not load the group-delete confirmation dialog.", error);
        }
    }

    private openGroupSettings(groupId: string | null, event: Event): void {
        if (!this.openGroupSettingsInPageSetting(groupId)) {
            this.openGroupSettingsWindow(groupId, event);
        }
    }

    private openGroupSettingsInPageSetting(groupId: string | null): boolean {
        const source = this.getComponentWorkflow() as CoreEvent.TStepRef;
        if (!source) return false;

        const match = CoreEvent.findWorkflowNodes(source, Core.Dictionary.WorkflowNodeNames.setting)
            .find(({node}) =>
                CoreComponents.Tools.Workflow.Get_ComponentWorkflowMetadata(node)?.kind !== "component"
                && CoreEvent.App.hasEmit(node),
            );
        if (!match) return false;

        this.closeGroupSettingsPageSetting();
        for (const resource of [...this._GROUP_SETTINGS_WINDOWS.values()]) resource.dispose?.();

        const group = groupId === null ? null : this.getGroups().find((item) => item.id === groupId) ?? null;
        if (groupId !== null && !group) return false;

        const settingsKey = groupId ?? "new-group";
        const editorKeys = Keys.category.components.fetch.form.customForm.editor;
        let titleDraft = group?.title ?? "";
        const InputComponent = this._LAYOUT_CREATOR_RUNTIME?.ComponentInput.Component;
        if (!InputComponent) return false;
        const titleInput = new InputComponent({
            prop_workflowChildName: Core.Dictionary.WorkflowNodeNames.customFormGroupTitle,
            prop_name: `custom-form-group-title-${settingsKey}`,
            prop_value: titleDraft,
            prop_labelTitle: this.translate(editorKeys.groupTitle),
        } as any, {
            INPUT_CHANGE: (_inputEvent, _data, args) => { titleDraft = String(args?.VALUE ?? ""); },
        } as any);
        const close = (): void => {
            this.closeGroupSettingsPageSetting();
        };
        const cancelButton = this.editorButton(this.translate(editorKeys.cancel), () => {
            this.requestGroupSettingsUpdate(match.node, {action: "cancel"});
            close();
        });
        const saveButton = this.editorButton(this.translate(editorKeys.save), () => {
            const response = this.requestGroupSettingsUpdate(match.node, {
                action: "save",
                groupId,
                title: titleDraft,
            });
            if (response?.status === "success" && response.value?.applied === true) close();
        });
        const content = CoreReactive.App.section({
            attrs: {"data-custom-form-group-settings": settingsKey},
            styles: {
                display: "flex",
                flexDirection: "column",
                width: "100%",
                height: "100%",
                minHeight: "0",
                boxSizing: "border-box",
            },
            children: [
                CoreReactive.App.h3({
                    className: ["border-bottom", "p-3", "m-0"],
                    children: [this.translate(editorKeys.groupSettings)],
                }),
                CoreReactive.App.div({
                    className: ["d-flex", "flex-column", "gap-3", "p-3"],
                    styles: {flex: "1 1 auto", minHeight: "0", overflowY: "auto"},
                    children: [
                        titleInput.getReactiveElement() as CoreReactive.App,
                    ],
                }),
                CoreReactive.App.div({
                    className: ["border-top", "p-3"],
                    styles: {
                        display: "grid",
                        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                        gap: "var(--marginMedium)",
                        flex: "0 0 auto",
                    },
                    children: [cancelButton, saveButton],
                }),
            ],
        });

        let disposed = false;
        const resource: DisposableChild = {
            dispose: () => {
                if (disposed) return;
                disposed = true;
                titleInput.dispose();
                if (this._GROUP_SETTINGS_WINDOWS.get(settingsKey) === resource) {
                    this._GROUP_SETTINGS_WINDOWS.delete(settingsKey);
                }
                const index = this._DYNAMIC_CHILDREN.indexOf(resource);
                if (index >= 0) this._DYNAMIC_CHILDREN.splice(index, 1);
            },
        };
        this._GROUP_SETTINGS_WINDOWS.set(settingsKey, resource);
        this._DYNAMIC_CHILDREN.push(resource);

        const openResponse = CoreEvent.App.request(
            CoreEvent.requestMap([[match.node, {content}]]),
            source,
        ).get(match.node);
        if (openResponse?.status !== "success" || openResponse.value?.opened !== true) {
            resource.dispose?.();
            return false;
        }

        this._GROUP_SETTINGS_WORKFLOW_SOURCE = source;
        this._GROUP_SETTINGS_PAGE_SETTING_ENDPOINT = match.node;
        return true;
    }

    private requestGroupSettingsUpdate(
        pageSetting: CoreEvent.TStepRef,
        payload: {action: "save" | "cancel"; groupId?: string | null; title?: string},
    ): CoreEvent.ClResponse | undefined {
        const groupSettingsStep = CoreEvent.getChild(
            this._COMPONENT_STEP as CoreEvent.TStepRef,
            Core.Dictionary.WorkflowNodeNames.customFormGroupSettings,
        );
        if (!groupSettingsStep || !CoreEvent.App.hasEmit(groupSettingsStep)) return undefined;
        return CoreEvent.App.request(
            CoreEvent.requestMap([[groupSettingsStep, payload]]),
            pageSetting,
        ).get(groupSettingsStep);
    }

    private registerGroupSettingsEndpoint(): void {
        const groupSettingsStep = this._COMPONENT_STEP
            ? CoreEvent.getChild(
                this._COMPONENT_STEP as CoreEvent.TStepRef,
                Core.Dictionary.WorkflowNodeNames.customFormGroupSettings,
            )
            : null;
        if (!groupSettingsStep) return;

        CoreEvent.App.registerEmit(groupSettingsStep, (request: CoreEvent.ClRequest) => {
            const payload = request.payload as {
                action?: string;
                groupId?: string | null;
                title?: string;
            };
            if (payload.action !== "save") return {applied: false, cancelled: payload.action === "cancel"};

            const title = String(payload.title ?? "");
            const event = new Event("custom-form-group-settings");
            if (payload.groupId == null) {
                if (!title.trim()) return {applied: false};
                const createdGroup: CustomFormGroup = {
                    id: this.nextId("group"),
                    title: title.trim(),
                    bodyIsOpen: true,
                    canDisable: false,
                    disable: false,
                    columns: 1,
                    fields: [],
                };
                this.updateTemplate([...this.getGroups(), createdGroup], event);
                return {applied: true, group: createdGroup};
            }

            const group = this.getGroups().find((item) => item.id === payload.groupId);
            if (!group) return {applied: false};
            this.updateGroup(payload.groupId, (current) => ({...current, title}), event);
            return {applied: true, group: {...group, title}};
        });
    }

    private closeGroupSettingsPageSetting(): void {
        const source = this._GROUP_SETTINGS_WORKFLOW_SOURCE;
        const endpoint = this._GROUP_SETTINGS_PAGE_SETTING_ENDPOINT;
        this._GROUP_SETTINGS_WORKFLOW_SOURCE = null;
        this._GROUP_SETTINGS_PAGE_SETTING_ENDPOINT = null;
        if (source && endpoint && CoreEvent.App.hasEmit(endpoint)) {
            CoreEvent.App.request(CoreEvent.requestMap([[endpoint, {close: true}]]), source);
        }
        this._GROUP_SETTINGS_WINDOW_LOADS.clear();
        for (const resource of [...this._GROUP_SETTINGS_WINDOWS.values()]) resource.dispose?.();
    }

    private openGroupSettingsWindow(groupId: string | null, event: Event): void {
        const settingsKey = groupId ?? "new-group";
        const existing = this._GROUP_SETTINGS_WINDOWS.get(settingsKey) as (DisposableChild & {call_open?: () => void}) | undefined;
        if (existing) {
            existing.call_open?.();
            return;
        }

        if (this._GROUP_SETTINGS_WINDOW_LOADS.has(settingsKey)) return;
        const requestToken = Symbol(settingsKey);
        this._GROUP_SETTINGS_WINDOW_LOADS.set(settingsKey, requestToken);
        void Promise.all([
            import("../componentWindow/runtime"),
            import("../componentInput/runtime"),
        ])
            .then(([{Component: WindowComponent}, {Component: InputComponent}]) => {
                if (this._DISPOSED || this._GROUP_SETTINGS_WINDOW_LOADS.get(settingsKey) !== requestToken) return;
                this._GROUP_SETTINGS_WINDOW_LOADS.delete(settingsKey);
                this.createGroupSettingsWindow(groupId, event, WindowComponent, InputComponent);
            })
            .catch((error) => {
                if (this._GROUP_SETTINGS_WINDOW_LOADS.get(settingsKey) === requestToken) {
                    this._GROUP_SETTINGS_WINDOW_LOADS.delete(settingsKey);
                }
                console.error("[ComponentCustomForm] Could not load the group settings dialog.", error);
            });
    }

    private createGroupSettingsWindow(
        groupId: string | null,
        event: Event,
        WindowComponent: typeof ComponentWindowRuntime.Component,
        InputComponent: typeof ComponentInputRuntime.Component,
    ): void {
        const settingsKey = groupId ?? "new-group";
        const group = groupId === null ? null : this.getGroups().find((item) => item.id === groupId) ?? null;
        if (groupId !== null && !group) return;

        const editorKeys = Keys.category.components.fetch.form.customForm.editor;
        let titleDraft = group?.title ?? "";
        const titleInput = new InputComponent({
            prop_name: `custom-form-group-title-${settingsKey}`,
            prop_value: titleDraft,
            prop_labelTitle: this.translate(editorKeys.groupTitle),
        } as any, {
            INPUT_CHANGE: (_inputEvent, _data, args) => { titleDraft = String(args?.VALUE ?? ""); },
        } as any);
        const windowBody = CoreReactive.App.section({
            className: ["d-flex", "flex-column", "gap-3", "p-3"],
            children: [titleInput.getReactiveElement() as CoreReactive.App],
        });

        let windowComponent!: ComponentWindowRuntime.Component;
        let cleanupTimer: number | null = null;
        let applyTimer: number | null = null;
        let isDisposed = false;
        const disposeSettings = (): void => {
            if (isDisposed) return;
            isDisposed = true;
            if (cleanupTimer !== null) window.clearTimeout(cleanupTimer);
            if (applyTimer !== null) window.clearTimeout(applyTimer);
            (windowComponent.getElement() as HTMLElement).remove();
            windowComponent.getScope().dispose();
            windowComponent.dispose();
            titleInput.dispose();
            if (this._GROUP_SETTINGS_WINDOWS.get(settingsKey) === resource) this._GROUP_SETTINGS_WINDOWS.delete(settingsKey);
            const childIndex = this._DYNAMIC_CHILDREN.indexOf(resource);
            if (childIndex >= 0) this._DYNAMIC_CHILDREN.splice(childIndex, 1);
        };
        const resource: DisposableChild & {call_open?: () => void} = {dispose: disposeSettings};
        windowComponent = new WindowComponent({
            prop_title: this.translate(groupId === null ? editorKeys.addGroup : editorKeys.groupSettings),
            prop_body: windowBody,
            prop_acceptText: this.translate(editorKeys.save),
            prop_cancelText: this.translate(editorKeys.cancel),
            prop_windowWidth: 520,
            prop_windowHeight: 300,
            prop_showBtnResize: false,
            prop_isVisible: true,
        } as any, {
            ACCEPT: (acceptEvent: Event) => {
                applyTimer = window.setTimeout(() => {
                    if (isDisposed) return;
                    if (groupId === null) {
                        const title = titleDraft.trim();
                        if (!title) return;
                        this.updateTemplate([...this.getGroups(), {
                            id: this.nextId("group"),
                            title,
                            bodyIsOpen: true,
                            canDisable: false,
                            disable: false,
                            columns: 1,
                            fields: [],
                        }], acceptEvent);
                        return;
                    }
                    this.updateGroup(groupId, (current) => ({...current, title: titleDraft}), acceptEvent);
                }, 225);
            },
            CLOSE: () => {
                cleanupTimer = window.setTimeout(disposeSettings, 250);
            },
        } as any);
        resource.call_open = () => windowComponent.call_open();
        this._GROUP_SETTINGS_WINDOWS.set(settingsKey, resource);
        this._DYNAMIC_CHILDREN.push(resource);
        document.body.appendChild(windowComponent.getElement() as HTMLElement);
        windowComponent.call_open(event);
    }

    private getGroupColumnCount(value: unknown): 1 | 2 | 3 | 4 {
        return value === 2 || value === 3 || value === 4 ? value : 1;
    }

    private getGroupLayoutColumn(value: unknown): LayoutColumn {
        switch (this.getGroupColumnCount(value)) {
            case 2: return LayoutColumn.COL_6;
            case 3: return LayoutColumn.COL_4;
            case 4: return LayoutColumn.COL_3;
            default: return LayoutColumn.COL_12;
        }
    }

    private updateGroupFieldsFromLayout(
        groupId: string,
        items: LayoutCreatorItemState[],
        event: Event,
        runtime: LayoutCreatorRuntime,
    ): void {
        const previous = this.getGroups().find((group) => group.id === groupId)?.fields ?? [];
        const fields = items.flatMap((item, index) => {
            const field = this.createFieldFromLayoutItem(item, index, runtime);
            if (!field) return [];
            const existing = previous.find((candidate) => candidate.id === field.id);
            return [{...field,
                required: existing?.required ?? this.readValue(item.properties?.prop_required) ?? this.readValue(item.properties?.prop_isRequired) ?? false,
                ...(existing?.validation !== undefined ? {validation: existing.validation} : {}),
            }];
        });
        this._VALIDATION_EDITORS.get(groupId)?.update(fields);
        const groups = this.getGroups().map((group) => group.id === groupId ? {...group, fields} : group);
        this._SKIP_GROUPS_REBUILD = true;
        this.updateTemplate(groups, event);
    }

    private updateGroupTitle(groupId: string, title: string, event: Event): void {
        const groups = this.getGroups().map((group) => group.id === groupId ? {...group, title} : group);
        this._SKIP_GROUPS_REBUILD = true;
        this.updateTemplate(groups, event);
    }

    private createFieldFromLayoutItem(item: LayoutCreatorItemState, index: number, runtime: LayoutCreatorRuntime): CustomFormField | null {
        const type = item.component === runtime.ComponentInput.Component
            ? CustomFormFieldType.INPUT
            : item.component === runtime.FieldsRuntime.ComponentInputDescription.Component
                ? CustomFormFieldType.TEXTAREA
                : item.component === runtime.FieldsRuntime.ComponentInputCheckBox.Component
                    ? CustomFormFieldType.CHECKBOX
                    : item.component === runtime.FieldsRuntime.ComponentInputRadioBox.Component
                        ? CustomFormFieldType.RADIO
                        : item.component === runtime.FieldsRuntime.ComponentInputListSelector.Component
                            ? CustomFormFieldType.SELECT
                            : item.component === runtime.FieldsRuntime.ComponentInputAcl.Component
                                ? CustomFormFieldType.ACL
                                 : item.component === runtime.FieldsRuntime.ComponentInputDate.Component
                                     ? CustomFormFieldType.DATE
                                      : item.component === runtime.FieldsRuntime.ComponentInputFile.Component
                                          ? CustomFormFieldType.FILE
                                          : item.component === runtime.FieldsRuntime.ComponentTableEdit.Component
                                              ? CustomFormFieldType.TABLE_EDIT
                                              : null;
        if (!type) return null;

        const properties = item.properties ?? {};
        const sourceColumns = this.readValue<any[]>(properties.prop_columns) ?? [];
        const sourceOptions = this.readValue<any[]>(properties.prop_options) ?? sourceColumns;
        const options = (type === CustomFormFieldType.TABLE_EDIT ? [] : sourceOptions).map((option) => {
            const value = option?.value ?? option?.id;
            return {value, label: String(option?.label ?? option?.title ?? option?.name ?? value ?? "")};
        }).filter((option) => option.value !== undefined);
        const selectedValues = sourceColumns.filter((option) => option?.selected).map((option) => option.id);
        const value = type === CustomFormFieldType.RADIO
            ? this.readValue(properties.prop_itemSelected)
            : type === CustomFormFieldType.SELECT
                ? selectedValues
                : type === CustomFormFieldType.ACL
                    ? this.aclItemsValue(properties.prop_value)
                    : type === CustomFormFieldType.DATE
                        ? this.dateTimestampValue(properties.prop_value)
                        : type === CustomFormFieldType.TABLE_EDIT
                            ? this.readValue(properties.prop_data) ?? []
                            : this.readValue(properties.prop_value);
        const id = item.workflowChildName || `field-${index + 1}`;
        const name = String(this.readValue(properties.prop_name) ?? id);
        return {
            id,
            name,
            label: String(this.readValue(properties.prop_labelTitle) ?? this.readValue(properties.prop_title) ?? ""),
            type,
            value,
            placeholder: this.readValue(properties.prop_placeholder) ?? null,
            required: Boolean(this.readValue(properties.prop_required) ?? this.readValue(properties.prop_isRequired) ?? false),
            options,
            props: {...properties},
            col: item.col ?? null,
        };
    }

    private createRunField(
        field: CustomFormField,
        groupId: string,
        runtime?: FieldRuntime,
        includeAuxiliary: boolean = true,
    ): {component: DisposableChild; auxiliary: CoreReactive.App[]} {
        const name = field.name || field.id;
        const currentValue = this.resolveFieldValue(field, name);
        const customProps = field.props && typeof field.props === "object" ? {...field.props} : {};
        const report = (event: Event, value: unknown) => this.reportValue(field, name, value, event);
        // The serializable configuration takes precedence over legacy runtime rule instances.
        if (field.validation !== undefined) {
            customProps.prop_hasRules = false;
            delete customProps.prop_listRules;
            delete customProps.prop_msgRules;
        }
        const workflowChildName = this.getFieldWorkflowChildName(groupId, field);

        switch (field.type) {
            case CustomFormFieldType.TABLE_EDIT: {
                const value = this.readValue(currentValue ?? customProps.prop_data) ?? [];
                let hidden: CoreReactive.App | null = null;
                const child = new runtime!.ComponentTableEdit!.Component({
                    ...customProps,
                    prop_workflowChildName: workflowChildName,
                    prop_data: value,
                } as any, {
                    DATA_CHANGE: (event, args) => {
                        if (hidden) this.setHiddenValue(hidden, JSON.stringify(args.rows));
                        report(event, args.rows);
                    },
                });
                child.getElement().setAttribute("aria-label", field.label);
                hidden = includeAuxiliary ? this.hiddenValue(name, JSON.stringify(child.call_getData())) : null;
                this.trackField(child, field, hidden);
                return {component: child, auxiliary: hidden ? [hidden] : []};
            }
            case CustomFormFieldType.FILE: {
                const child = new runtime!.ComponentInputFile!.Component({
                    ...customProps,
                    prop_workflowChildName: workflowChildName,
                    prop_name: name,
                    prop_title: field.label,
                    prop_labelTitle: field.label,
                } as any, {
                    CHANGE_FILES: (event, data) => report(event, data?.VALID_FILES ?? []),
                } as any);
                if (Array.isArray(currentValue) && currentValue.length) {
                    this._PATCHING_FIELDS.add(name);
                    try {child.fn_setFiles(currentValue);} finally {this._PATCHING_FIELDS.delete(name);}
                }
                this.trackField(child, field);
                return {component: child, auxiliary: []};
            }
            case CustomFormFieldType.TEXTAREA: {
                const child = new runtime!.ComponentInputDescription!.Component({
                    ...customProps,
                    prop_workflowChildName: workflowChildName,
                    prop_name: name,
                    prop_value: this.stringValue(currentValue),
                    prop_labelTitle: field.label,
                    prop_placeholder: field.placeholder ?? null,
                } as any, {
                    INPUT_CHANGE: (event, _data, args) => report(event, args?.VALUE),
                } as any);
                this.trackField(child, field);
                return {component: child, auxiliary: []};
            }
            case CustomFormFieldType.CHECKBOX: {
                const hidden = includeAuxiliary ? this.hiddenValue(name, currentValue) : null;
                const child = new runtime!.ComponentInputCheckBox!.Component({
                    ...customProps,
                    prop_workflowChildName: workflowChildName,
                    prop_name: name,
                    prop_value: currentValue ?? false,
                    prop_labelTitle: field.label,
                } as any, {
                    CLICK: (event, _data, args) => {
                        const value = args?.VALUE;
                        if (hidden) this.setHiddenValue(hidden, value);
                        report(event, value);
                    },
                } as any);
                this.trackField(child, field, hidden);
                return {component: child, auxiliary: hidden ? [hidden] : []};
            }
            case CustomFormFieldType.RADIO: {
                const selected = new CoreObservable.App<string | number | null>(currentValue as string | number | null ?? null);
                const hidden = includeAuxiliary ? this.hiddenValue(name, currentValue) : null;
                const child = new runtime!.ComponentInputRadioBox!.Component({
                    ...customProps,
                    prop_workflowChildName: workflowChildName,
                    prop_name: name,
                    prop_title: field.label,
                    prop_options: (field.options ?? []).map((option) => ({id: option.value, name: option.label})),
                    prop_itemSelected: selected as any,
                } as any, {
                    SELECT_ITEM: (event, _data, args) => {
                        const value = args?.VALUE ?? selected.get();
                        if (hidden) this.setHiddenValue(hidden, value);
                        report(event, value);
                    },
                } as any);
                this.trackField(child, field, hidden);
                return {component: child, auxiliary: hidden ? [hidden] : []};
            }
            case CustomFormFieldType.SELECT: {
                const selectedValues = Array.isArray(currentValue) ? currentValue : currentValue == null ? [] : [currentValue];
                const columns = new CoreObservable.App((field.options ?? []).map((option) => ({
                    id: option.value,
                    title: option.label,
                    selected: selectedValues.includes(option.value),
                })));
                const initialSelected = (columns.get() as Array<{id: string | number; selected: boolean}>)
                    .filter((option) => option.selected).map((option) => option.id);
                const hidden = includeAuxiliary ? this.hiddenValue(name, initialSelected.join(",")) : null;
                const child = new runtime!.ComponentInputListSelector!.Component({
                    ...customProps,
                    prop_icon: customProps.prop_icon === undefined ? UiIcons.Src.InputSelectColumn.Definition : customProps.prop_icon,
                    prop_workflowChildName: workflowChildName,
                    prop_columns: columns as any,
                    prop_labelTitle: field.label,
                } as any, {
                    CALLBACK_COL_SELECTOR: (event) => {
                        const value = (columns.get() as Array<{id: string | number; selected: boolean}>)
                            .filter((option) => option.selected).map((option) => option.id);
                        if (hidden) this.setHiddenValue(hidden, value.join(","));
                        report(event, value);
                    },
                } as any);
                this.trackField(child, field, hidden);
                return {component: child, auxiliary: hidden ? [hidden] : []};
            }
            case CustomFormFieldType.ACL: {
                const child = new runtime!.ComponentInputAcl!.Component({
                    ...customProps,
                    prop_workflowChildName: workflowChildName,
                    prop_name: name,
                    prop_value: this.aclItemsValue(currentValue),
                    prop_labelTitle: field.label,
                } as any, {
                    CHANGE: (event, _data, args) => report(event, this.aclItemsValue(args?.VALUE)),
                    OPEN: (event) => this.reportFieldEvent(field, event, "OPEN"),
                    ACCEPT: (event, _data, args) => this.reportFieldEvent(field, event, "ACCEPT", args),
                    CANCEL: (event) => this.reportFieldEvent(field, event, "CANCEL"),
                    CLEAR: (event) => this.reportFieldEvent(field, event, "CLEAR"),
                } as any);
                this.trackField(child, field);
                return {component: child, auxiliary: []};
            }
            case CustomFormFieldType.DATE: {
                const child = new runtime!.ComponentInputDate!.Component({
                    ...customProps,
                    prop_workflowChildName: workflowChildName,
                    prop_name: name,
                    prop_value: this.dateTimestampValue(currentValue),
                    prop_labelTitle: field.label,
                } as any, {
                    CHANGE: (event, _data, args) => report(event, this.dateTimestampValue(args?.VALUE)),
                } as any);
                this.trackField(child, field);
                return {component: child, auxiliary: []};
            }
            case CustomFormFieldType.INPUT:
            default: {
                const child = new runtime!.ComponentInput.Component({
                    ...customProps,
                    prop_workflowChildName: workflowChildName,
                    prop_name: name,
                    prop_value: this.stringValue(currentValue),
                    prop_labelTitle: field.label,
                    prop_type: (customProps as any).prop_type ?? InputSimpleTypes.STRING,
                    prop_placeholder: field.placeholder ?? null,
                } as any, {
                    INPUT_CHANGE: (event, _data, args) => report(event, args?.VALUE),
                } as any);
                this._INPUT_FIELDS.set(name, child as any);
                this.trackField(child, field);
                return {component: child, auxiliary: []};
            }
        }
    }

    private getFieldWorkflowChildName(groupId: string, field: CustomFormField): string {
        return field.id || `${Core.Dictionary.WorkflowNodeNames.customFormGroupLayout}_${groupId}`;
    }

    private trackField(child: DisposableChild, field: CustomFormField, hidden: CoreReactive.App | null = null): void {
        this._DYNAMIC_CHILDREN.push(child);
        this.registerField(child, field, hidden);
        if (!field.required && field.validation === undefined) return;
        const element = (child as any).getElement?.() as HTMLElement | undefined;
        if (!element) return;
        if (!this._VALIDATION_RUNTIME) throw new Error("Custom form validation runtime is not loaded");
        const name = field.name || field.id;
        const property = field.type === CustomFormFieldType.SELECT ? "prop_columns"
            : field.type === CustomFormFieldType.RADIO ? "prop_itemSelected"
            : field.type === CustomFormFieldType.TABLE_EDIT ? "prop_data" : "prop_value";
        const read = () => {
            if (field.type === CustomFormFieldType.FILE) return [];
            if (field.type === CustomFormFieldType.TABLE_EDIT) return (child as any).call_getData();
            const value = this.readValue<any>(typeof (child as any).get === "function"
                ? (child as any).get(property) : this.resolveFieldValue(field, name));
            if (field.type === CustomFormFieldType.SELECT) return (Array.isArray(value) ? value : [])
                .filter((option) => option.selected).map((option) => option.id);
            if (field.type === CustomFormFieldType.ACL) return this.aclItemsValue(value);
            if (field.type === CustomFormFieldType.DATE) return this.dateTimestampValue(value);
            return value;
        };
        const validator = this._VALIDATION_RUNTIME.bindCustomFormValidation(field, element, read());
        if (field.type !== CustomFormFieldType.FILE) {
            (child as any).getObservable?.(property)?.subscribe(() => validator.update(read()), child.getScope?.());
        }
        this._FIELD_VALIDATORS.set(field.id, validator);
        this._DYNAMIC_CHILDREN.push(validator);
    }

    private hiddenValue(name: string, value: unknown): CoreReactive.App {
        const current = new CoreObservable.App(this.stringValue(value) ?? "");
        const hidden = CoreReactive.App.input({
            attrs: {type: "hidden", name, "aria-hidden": "true"},
            // Set the hidden type before its value, including subsequent updates.
            attrsBind: {value: current},
        });
        this._HIDDEN_VALUES.set(hidden, current);
        return hidden;
    }

    private setHiddenValue(hidden: CoreReactive.App, value: unknown): void {
        this._HIDDEN_VALUES.get(hidden)?.set(this.stringValue(value) ?? "");
    }

    private resolveFieldValue(field: CustomFormField, name: string): unknown {
        if (Object.prototype.hasOwnProperty.call(this._LOCAL_VALUES, name)) return this._LOCAL_VALUES[name];
        const values = this.readValue<Record<string, unknown>>(this.get("prop_customFormValues")) ?? {};
        if (Object.prototype.hasOwnProperty.call(values, name)) return values[name];
        return field.value;
    }

    private aclItemsValue(value: unknown): Array<{id: string | number; name: string}> {
        const resolved = this.readValue<unknown>(value);
        if (!Array.isArray(resolved)) return [];
        return resolved.filter((item): item is {id: string | number; name: string} =>
            item != null &&
            (typeof item.id === "string" || typeof item.id === "number") &&
            typeof item.name === "string",
        ).map((item) => ({id: item.id, name: item.name}));
    }

    private dateTimestampValue(value: unknown): number | null {
        const resolved = this.readValue<unknown>(value);
        return typeof resolved === "number" && Number.isFinite(resolved) ? resolved : null;
    }

    private reportValue(field: CustomFormField, name: string, value: unknown, event: Event, source: "user" | "programmatic" = "user", emit = true): void {
        if (this._PATCHING_FIELDS.has(name)) return;
        const previous = this.resolveFieldValue(field, name);
        this._LOCAL_VALUES = {...this._LOCAL_VALUES, [name]: value};
        this._FIELD_VALIDATORS.get(field.id)?.update(value);
        if (!emit || this._EMITTING_FIELDS.has(name)) return;
        this._EMITTING_FIELDS.add(name);
        try {
            this.executeMethod("VALUE_CHANGE", event, {FIELD_ID: field.id, NAME: name, VALUE: value,
                PREVIOUS_VALUE: previous, SOURCE: source, CONTEXT: this._CONTEXT});
            this.reportFieldEvent(field, event, "CHANGE", {VALUE: value, PREVIOUS_VALUE: previous, SOURCE: source});
        } finally {this._EMITTING_FIELDS.delete(name);}
    }

    private reportFieldEvent(field: CustomFormField, event: Event, name: string, data?: unknown): void {
        if (this._PATCHING_FIELDS.has(field.name || field.id)) return;
        this.executeMethod("FIELD_EVENT", event, {FIELD_ID: field.id, NAME: field.name || field.id,
            EVENT: name, DATA: data, CONTEXT: this._CONTEXT});
    }

    private registerField(child: DisposableChild, field: CustomFormField, hidden: CoreReactive.App | null): void {
        const component = child as any;
        const name = field.name || field.id;
        const property = field.type === CustomFormFieldType.SELECT ? "prop_columns"
            : field.type === CustomFormFieldType.RADIO ? "prop_itemSelected"
            : field.type === CustomFormFieldType.TABLE_EDIT ? "prop_data" : "prop_value";
        const read = (): unknown => {
            if (field.type === CustomFormFieldType.FILE) return component.call_getFiles();
            if (field.type === CustomFormFieldType.TABLE_EDIT) return component.call_getData();
            const value = this.readValue<any>(component.get(property));
            if (field.type === CustomFormFieldType.SELECT) return (value ?? []).filter((item: any) => item.selected).map((item: any) => item.id);
            if (field.type === CustomFormFieldType.ACL) return this.aclItemsValue(value);
            if (field.type === CustomFormFieldType.DATE) return this.dateTimestampValue(value);
            return value;
        };
        const assertActive = () => {
            if (this._FIELDS[name] !== handle || this._DISPOSED) throw new TypeError(`CustomForm field is no longer rendered: ${name}`);
        };
        const handle: CustomFormFieldHandle = {
            field, component,
            getValue: () => {assertActive(); return read();},
            setValue: (value, options = {}) => {
                assertActive();
                // An explicit emitted update to the same value must not start a dependency loop.
                const previous = read();
                const event = options.event ?? new Event("custom-form-value-change");
                this._PATCHING_FIELDS.add(name);
                try {
                    if (field.type === CustomFormFieldType.FILE) component.fn_setFiles(value, event);
                    else if (field.type === CustomFormFieldType.SELECT) {
                        if (!Array.isArray(value)) throw new TypeError("SELECT value must be an array");
                        component.set(property, (this.readValue<any[]>(component.get(property)) ?? [])
                            .map((item) => ({...item, selected: value.includes(item.id)})));
                    } else component.set(property,
                        field.type === CustomFormFieldType.INPUT || field.type === CustomFormFieldType.TEXTAREA ? this.stringValue(value) ?? ""
                            : field.type === CustomFormFieldType.ACL ? this.aclItemsValue(value)
                            : field.type === CustomFormFieldType.DATE ? this.dateTimestampValue(value) : value);
                } finally {this._PATCHING_FIELDS.delete(name);}
                const next = read();
                if (hidden) this.setHiddenValue(hidden, field.type === CustomFormFieldType.TABLE_EDIT ? JSON.stringify(next)
                    : field.type === CustomFormFieldType.SELECT ? (next as unknown[]).join(",") : next);
                this._LOCAL_VALUES = {...this._LOCAL_VALUES, [name]: previous};
                this.reportValue(field, name, next, event, "programmatic", options.emit === true && !Object.is(previous, next));
            },
            setProps: (props) => {
                assertActive();
                const protectedProps = [property, "prop_name", "prop_workflowChildName"];
                if (Object.keys(props).some((key) => protectedProps.includes(key))) throw new TypeError("Use setValue for values; field identity cannot be changed through setProps");
                for (const [key, value] of Object.entries(props)) component.set(key, value);
            },
        };
        this._FIELDS[name] = handle;
        this._LOCAL_VALUES[name] = read();
    }

    private getFormOptions(): CustomFormFormOptions {
        const source = this.readValue<CustomFormFormOptions>(this.get("prop_customFormFormOptions")) ?? {};
        const allowed = [
            "prop_url", "prop_fetchHeaders", "prop_data", "prop_controller", "prop_showErrorStepper", "prop_runFetch",
            "prop_btnSubmit", "prop_btnSubmitBackground", "prop_btnSubmitBackgroundHover", "prop_btnSubmitColor",
            "prop_formClass", "prop_formStyles", "prop_formsMinHeight", "prop_btnformClass", "prop_btnformStyles",
        ] as const;
        const options: Record<string, unknown> = {};
        for (const key of allowed) {
            if (Object.prototype.hasOwnProperty.call(source, key)) options[key] = source[key];
        }
        if (options.prop_runFetch == null) options.prop_runFetch = false;
        return options as CustomFormFormOptions;
    }

    private updateTemplate(groups: CustomFormGroup[], event: Event): void {
        this.set("prop_customFormGroups", groups);
        this.executeMethod("TEMPLATE_CHANGE", event, {GROUPS: groups, CONTEXT: this._CONTEXT});
    }

    private updateGroup(groupId: string, update: (group: CustomFormGroup) => CustomFormGroup, event: Event): void {
        const groups = this.getGroups().map((group) => group.id === groupId ? update(group) : group);
        this.updateTemplate(groups, event);
    }

    private getGroups(): CustomFormGroup[] {
        const groups = this.readValue<CustomFormGroup[]>(this.get("prop_customFormGroups"));
        return Array.isArray(groups) ? groups : [];
    }

    private editorInput(label: string, value: unknown, onChange: (value: string, event: Event) => void): CoreReactive.App {
        return CoreReactive.App.label({
            className: ["d-flex", "flex-column", "gap-1"],
            children: [
                CoreReactive.App.span({props: {textContent: label}}),
                CoreReactive.App.input({
                    attrs: {type: "text", "aria-label": label},
                    props: {value: this.stringValue(value) ?? ""},
                    className: ["form-control"],
                    on: {change: (event) => onChange((event.currentTarget as HTMLInputElement).value, event)},
                }),
            ],
        });
    }

    private editorButton(title: string, onClick: EditorEvent): CoreReactive.App {
        return CoreReactive.App.button({
            attrs: {type: "button"},
            className: ["btn", "btn-outline-secondary", "align-self-start"],
            children: [title],
            on: {click: (event) => onClick(event)},
        });
    }

    private translate(key: any): string {
        const translation = CoreLanguage.App.translate(key);
        return translation?.get?.() ?? String(translation ?? "");
    }

    private nextId(prefix: string): string {
        return `${prefix}-${Date.now().toString(36)}-${++ComponentCustomForm._ID}`;
    }

    private stringValue(value: unknown): string | null {
        if (value == null) return null;
        if (typeof value === "string") return value;
        if (typeof value === "number" || typeof value === "boolean") return String(value);
        if (Array.isArray(value)) return value.map((item) => this.stringValue(item) ?? "").join(",");
        try { return JSON.stringify(value); } catch { return String(value); }
    }

    private readValue<T>(value: any): T {
        return (CoreObservable.App.isObservable(value) ? value.get() : value) as T;
    }

    private disposeDynamicChildren(): void {
        for (const name of Object.keys(this._FIELDS)) delete this._FIELDS[name];
        this._INPUT_FIELDS.clear();
        this._FORM = null;
        this._RENDER_WINDOW?.getElement().remove();
        this._RENDER_WINDOW?.dispose();
        this._RENDER_WINDOW?.getScope().dispose();
        this._RENDER_WINDOW = null;
        this._FIELD_VALIDATORS.clear();
        this._VALIDATION_EDITORS.clear();
        for (const child of this._DYNAMIC_CHILDREN.splice(0).reverse()) {
            child.dispose?.();
            child.getScope?.().dispose();
            if (!child.dispose) (child as any).disposeStep?.();
        }
    }
}
