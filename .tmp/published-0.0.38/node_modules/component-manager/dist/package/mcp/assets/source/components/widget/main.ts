import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreConfig from "@/core_configs";
import * as UtilTools from "@/util_tools";
import * as UiIcons from "@/ui_icons";
import * as CoreComponents from "@/core_components";
import * as CoreEvent from "@/core_event";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import {handleFrameworkError} from "../../../../module_core/module_errors";
import {PartAttrDefault} from "@/core_components";
import {ComponentWidgetBase} from "./ComponentWidgetBase";
import type {ControllerRequest, PropsConfigType, WidgetFetchConfig} from "./Props";
import type {RequestState} from "@/ui_controller/module_requests";
import {Schemas} from "./Schemas";
import {MethodsConfigType} from "./Methods";
import {createWidgetStep} from "./Step";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {PropsType as StructurePropsType} from "../componentStructure/Props";
import {Definition as InsideErrorIcon} from "../../../module_icons/src/insideError/Definition";
import * as ComponentBorder from "../componentBorder/runtime";
import {renderInlineIcon} from "../componentIcon/InlineElement";
import {MessageTypes} from "../componentMessages/Props";

type DisposableChild = {dispose?: () => void; disposeStep?: () => void};
type WidgetFeedbackRuntime = {
    Loading: typeof import("../componentLoading/runtime");
    Messages: typeof import("../componentMessages/runtime");
    WebCode: typeof import("../componentWebCode/runtime");
};

export class ComponentWidget extends ComponentWidgetBase<ReturnType<typeof createWidgetStep>>{
    private readonly _IS_LOADING = new CoreObservable.App(false);
    private readonly _SHOW_404 = new CoreObservable.App(false);
    private readonly _SHOW_INTERNAL_ERROR = new CoreObservable.App(false);
    private readonly _MESSAGES = new CoreObservable.App<unknown[]>([]);
    private readonly _MESSAGE_TYPE = new CoreObservable.App(MessageTypes.CUSTOM);
    private readonly _SOURCE_CONTENT = new CoreObservable.App<any>(null);
    private readonly _FEEDBACK_CONTENT = new CoreObservable.App<CoreReactive.App | null>(null);
    private readonly _CHILDREN: DisposableChild[] = [];
    private _REQUEST_ID = 0;
    private _FEEDBACK_RUNTIME: WidgetFeedbackRuntime | null = null;
    private _FEEDBACK_RUNTIME_PROMISE: Promise<WidgetFeedbackRuntime> | null = null;
    private _FEEDBACK_RUNTIME_REQUESTED = false;
    private _FEEDBACK_MOUNTED = false;
    private _DISPOSED = false;
    private _STARTED = false;
    private _START_PROMISE: Promise<UtilTools.TFetchRequestResult | null | void> | null = null;

    constructor(
        config?: Partial<StructurePropsType & PropsConfigType>,
        methods?: MethodsConfigType<ComponentWidget>,
        identity?: {unique?: any; emit?: any; events?: Record<string, any> | null},
    ) {
        super(identity, createWidgetStep());
        this.renderComponent(config as any, methods as any, identity?.events ?? null);

        queueMicrotask(() => {
            if (this._DISPOSED || !this.readValue<boolean>(this._COMPONENT_PROPS_BIND.prop_start)) return;
            void this.fn_start();
        });
    }

    /** Starts the configured controller or HTTP request once. */
    fn_start(): Promise<UtilTools.TFetchRequestResult | null | void> {
        if (this._DISPOSED) return Promise.resolve(null);
        if (this._START_PROMISE) return this._START_PROMISE;
        if (this._STARTED) return Promise.resolve(null);

        const controller = this.readValue<ControllerRequest>(this._COMPONENT_PROPS_BIND.prop_controller);
        const fetchConfig = this.readValue<WidgetFetchConfig>(this._COMPONENT_PROPS_BIND.prop_fetch);
        const hasFetchUrl = typeof fetchConfig?.url === "string" && Boolean(fetchConfig.url.trim());
        if (controller == null && !hasFetchUrl) return Promise.resolve(null);

        // Mark before starting so the constructor microtask and an immediate consumer call
        // cannot launch the same initial operation twice.
        this._STARTED = true;
        this.set("prop_start", true);
        const event = new Event("widget-start");
        this._START_PROMISE = controller != null
            ? this.runController(event)
            : this.fetchWidget(event);
        return this._START_PROMISE;
    }

    /** Runs another fetch with the supplied request configuration. */
    request(fetchConfig?: WidgetFetchConfig): Promise<UtilTools.TFetchRequestResult | null> {
        if (fetchConfig) this.set("prop_fetch", fetchConfig as any);
        return this.fetchWidget(new Event("widget-request"), fetchConfig);
    }

    dispose(): void {
        if (this._DISPOSED) return;
        this._DISPOSED = true;
        this._REQUEST_ID++;
        this._CHILDREN.forEach((child) => child.dispose ? child.dispose() : child.disposeStep?.());
        this._CHILDREN.length = 0;
        this._FEEDBACK_RUNTIME_PROMISE = null;
        this._FEEDBACK_RUNTIME_REQUESTED = false;
        this._FEEDBACK_MOUNTED = false;
        this._FEEDBACK_CONTENT.set(null);
        this.getScope().dispose();
        this.disposeStep();
    }

    override renderContentComponent(attrsDefault: PartAttrDefault): CoreReactive.App {
        return CoreReactive.App.section({
            attrs: {...attrsDefault},
            children: [this.executeSchemaPart(Schemas.WIDGET.part, {})],
        });
    }

    override renderManagerComponent(partName: string, attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>, extra?: any): CoreReactive.App {
        switch (partName) {
            case ComponentStructureTrait.schemas.COMPONENT.part: return ComponentStructureTrait.renderComponentSchema(this, attrsDefault, data);
            case ComponentStructureTrait.schemas.STRUCTURE.part: return ComponentStructureTrait.renderStructureSchema(this, attrsDefault, data);
            case Schemas.WIDGET.part: return this.renderWidget(attrsDefault, data);
            case Schemas.BORDER.part: return this.renderBorder(data);
            case Schemas.BODY.part: return this.renderBody(attrsDefault, data);
            default: return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }

    private renderWidget(attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        return CoreReactive.App.section({
            attrs: {...attrsDefault},
            stylesBind: {
                width: data.prop_widgetWidth ?? bind.prop_widgetWidth,
                height: data.prop_widgetHeight ?? bind.prop_widgetHeight,
            },
            children: [this.executeSchemaPart(Schemas.BORDER.part, {})],
        });
    }

    private renderBorder(data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const widgetWidth = data.prop_widgetWidth ?? bind.prop_widgetWidth;
        const widgetHeight = data.prop_widgetHeight ?? bind.prop_widgetHeight;
        const borderContent = this.executeSchemaPart(Schemas.BODY.part, {});
        const child = new ComponentBorder.Component({
            selector: (data.prop_componentBorderSelector ?? bind.prop_componentBorderSelector) as any,
            append: (data.prop_componentBorderAppend ?? bind.prop_componentBorderAppend) as any,
            classList: (data.prop_componentBorderClassList ?? bind.prop_componentBorderClassList) as any,
            styles: (data.prop_componentBorderElementStyles ?? bind.prop_componentBorderElementStyles) as any,
            prop_show: (data.prop_componentBorderShow ?? bind.prop_componentBorderShow) as any,
            prop_structureClass: CoreObservable.App.computed(
                (legacy: string[], configured: string[] | null) => configured ?? legacy,
                [data.prop_widgetClass ?? bind.prop_widgetClass, data.prop_componentBorderStructureClass ?? bind.prop_componentBorderStructureClass],
                this.getScope(),
            ) as any,
            prop_structureStyles: CoreObservable.App.computed(
                (legacy: Record<string, string>, configured: Record<string, string> | null, minHeight: string | null, height: string | null) => ({
                    ...(legacy ?? {}),
                    ...(configured ?? {}),
                    ...(height ? {height} : {}),
                    ...(minHeight ? {"min-height": minHeight} : {}),
                }),
                [data.prop_widgetStyles ?? bind.prop_widgetStyles, data.prop_componentBorderStructureStyles ?? bind.prop_componentBorderStructureStyles, data.prop_widgetMinHeight ?? bind.prop_widgetMinHeight, widgetHeight],
                this.getScope(),
            ) as any,
            prop_content: borderContent as any,
            prop_contentSize: (data.prop_componentBorderContentSize ?? bind.prop_componentBorderContentSize) as any,
            prop_contentColor: (data.prop_componentBorderContentColor ?? bind.prop_componentBorderContentColor) as any,
            prop_contentColor_hover: (data.prop_componentBorderContentColorHover ?? bind.prop_componentBorderContentColorHover) as any,
            prop_contentBackgroundColor: (data.prop_componentBorderContentBackgroundColor ?? bind.prop_componentBorderContentBackgroundColor) as any,
            prop_contentBackgroundColor_hover: (data.prop_componentBorderContentBackgroundColorHover ?? bind.prop_componentBorderContentBackgroundColorHover) as any,
            prop_borderColor: (data.prop_componentBorderColor ?? bind.prop_componentBorderColor) as any,
            prop_borderColor_hover: (data.prop_componentBorderColorHover ?? bind.prop_componentBorderColorHover) as any,
            prop_borderClass: (data.prop_componentBorderClass ?? bind.prop_componentBorderClass) as any,
            prop_borderStyles: CoreObservable.App.computed(
                (styles: Record<string, string>, height: string | null) => ({...(styles ?? {}), ...(height ? {height} : {}), position: "relative"}),
                [data.prop_componentBorderStyles ?? bind.prop_componentBorderStyles, widgetHeight],
                this.getScope(),
            ) as any,
            prop_borderType: (data.prop_componentBorderType ?? bind.prop_componentBorderType) as any,
            prop_borderOpacity: (data.prop_componentBorderOpacity ?? bind.prop_componentBorderOpacity) as any,
            prop_borderArrowType: (data.prop_componentBorderArrowType ?? bind.prop_componentBorderArrowType) as any,
            prop_borderArrowWidth: (data.prop_componentBorderArrowWidth ?? bind.prop_componentBorderArrowWidth) as any,
            prop_borderArrowPosition: (data.prop_componentBorderArrowPosition ?? bind.prop_componentBorderArrowPosition) as any,
            prop_minWidth: (data.prop_componentBorderMinWidth ?? bind.prop_componentBorderMinWidth) as any,
            prop_width: CoreObservable.App.computed(
                (width: string | null, borderWidth: string | null) => width ?? borderWidth,
                [widgetWidth, data.prop_componentBorderWidth ?? bind.prop_componentBorderWidth],
                this.getScope(),
            ) as any,
            prop_borderTopLeftRadiusHas: (data.prop_componentBorderTopLeftRadiusHas ?? bind.prop_componentBorderTopLeftRadiusHas) as any,
            prop_borderTopRightRadiusHas: (data.prop_componentBorderTopRightRadiusHas ?? bind.prop_componentBorderTopRightRadiusHas) as any,
            prop_borderBottomLeftRadiusHas: (data.prop_componentBorderBottomLeftRadiusHas ?? bind.prop_componentBorderBottomLeftRadiusHas) as any,
            prop_borderBottomRightRadiusHas: (data.prop_componentBorderBottomRightRadiusHas ?? bind.prop_componentBorderBottomRightRadiusHas) as any,
            prop_borderTopHas: (data.prop_componentBorderTopHas ?? bind.prop_componentBorderTopHas) as any,
            prop_borderRightHas: (data.prop_componentBorderRightHas ?? bind.prop_componentBorderRightHas) as any,
            prop_borderBottomHas: (data.prop_componentBorderBottomHas ?? bind.prop_componentBorderBottomHas) as any,
            prop_borderLeftHas: (data.prop_componentBorderLeftHas ?? bind.prop_componentBorderLeftHas) as any,
        } as any, {}, {});
        this._CHILDREN.push(child);
        return child.getReactiveElement() as CoreReactive.App;
    }

    private renderBody(attrsDefault: PartAttrDefault, data: Record<string, CoreObservable.App<any>>): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        if (!this._FEEDBACK_CONTENT.get()) this._FEEDBACK_CONTENT.set(CoreReactive.App.section({children: []}));
        const widgetStyles = data.prop_widgetStyles ?? bind.prop_widgetStyles;
        const widgetMinHeight = data.prop_widgetMinHeight ?? bind.prop_widgetMinHeight;
        const widgetHeight = data.prop_widgetHeight ?? bind.prop_widgetHeight;
        const borderStructureStyles = data.prop_componentBorderStructureStyles ?? bind.prop_componentBorderStructureStyles;
        const borderStyles = data.prop_componentBorderStyles ?? bind.prop_componentBorderStyles;
        const bodyHeight = CoreObservable.App.computed(
            (height: string | null, widgetStyle: Record<string, string>, structureStyle: Record<string, string> | null, borderStyle: Record<string, string>) => {
                if (height || borderStyle?.height) return "100%";
                return structureStyle?.height ?? widgetStyle?.height ?? null;
            },
            [widgetHeight, widgetStyles, borderStructureStyles, borderStyles],
            this.getScope(),
        );
        const bodyMinHeight = CoreObservable.App.computed(
            (minHeight: string | null, widgetStyle: Record<string, string>, structureStyle: Record<string, string> | null, borderStyle: Record<string, string>) =>
                minHeight ?? structureStyle?.["min-height"] ?? structureStyle?.minHeight ?? widgetStyle?.["min-height"] ?? widgetStyle?.minHeight ?? borderStyle?.["min-height"] ?? borderStyle?.minHeight ?? null,
            [widgetMinHeight, widgetStyles, borderStructureStyles, borderStyles],
            this.getScope(),
        );
        const content = data.prop_layoutContent ?? bind.prop_layoutContent;
        const moreShow = data.prop_btnMore_show ?? bind.prop_btnMore_show;
        const moreIcon = data.prop_btnMore_icon ?? bind.prop_btnMore_icon;
        const moreLink = data.prop_btnMore_link ?? bind.prop_btnMore_link;
        const moreVisible = CoreObservable.App.computed(
            (show: boolean, icon: UiIcons.IIconDefinition | null) => Boolean(show && icon),
            [moreShow, moreIcon],
            this.getScope(),
        );

        const moreIconElement = renderInlineIcon(
            CoreObservable.App.computed(
                (definition: UiIcons.IIconDefinition | null, sizeName: any) => definition ? UiIcons.CreateIcon(definition, {size: sizeName}) : null,
                [moreIcon, CoreConfig.Settings.SizeName.observable()],
                this.getScope(),
            ) as any,
            {
                containerStyles: {position: "absolute", insetInlineEnd: "0", top: "0", zIndex: "1"},
                iconStyles: CoreObservable.App.computed(
                    (link: string | null) => ({cursor: link ? "pointer" : "default", opacity: link ? "1" : "0.55"}),
                    [moreLink],
                    this.getScope(),
                ) as any,
                preventDefault: false,
                onClick: (event) => {
                    const link = this.readValue<string | null>(moreLink);
                    if (!link) return;
                    event.preventDefault();
                    window.open(link, "_blank", "noopener,noreferrer");
                },
            },
        );

        return CoreReactive.App.section({
            attrs: {...attrsDefault},
            styles: {position: "relative", width: "100%"},
            stylesBind: {height: bodyHeight, minHeight: bodyMinHeight},
            children: [
                this.normalizeContent(content),
                this._SOURCE_CONTENT.map((sourceContent) => this.normalizeContent(sourceContent), this.getScope()),
                moreVisible.map((visible: boolean) => visible ? moreIconElement : null, this.getScope()) as any,
                this._FEEDBACK_CONTENT,
            ],
        });
    }

    private ensureFeedbackRuntime(): void {
        if (this._DISPOSED) return;
        this._FEEDBACK_RUNTIME_REQUESTED = true;
        if (this._FEEDBACK_RUNTIME) {
            if (!this._FEEDBACK_MOUNTED) this.mountFeedbackRuntime(this._FEEDBACK_RUNTIME);
            return;
        }
        if (!this._FEEDBACK_RUNTIME_PROMISE) {
            this._FEEDBACK_RUNTIME_PROMISE = Promise.all([
                import("../componentLoading/runtime"),
                import("../componentMessages/runtime"),
                import("../componentWebCode/runtime"),
            ]).then(([Loading, Messages, WebCode]) => {
                const runtime = {Loading, Messages, WebCode};
                if (!this._DISPOSED) this._FEEDBACK_RUNTIME = runtime;
                return runtime;
            }).catch((error) => {
                this._FEEDBACK_RUNTIME_PROMISE = null;
                throw error;
            });
        }
        void this._FEEDBACK_RUNTIME_PROMISE.then((runtime) => {
            if (!this._DISPOSED && this._FEEDBACK_RUNTIME_REQUESTED) this.mountFeedbackRuntime(runtime);
        }).catch((error) => {
            if (!this._DISPOSED) console.error("ComponentWidget could not load its feedback runtime", error);
        });
    }

    private mountFeedbackRuntime(runtime: WidgetFeedbackRuntime): void {
        if (this._DISPOSED || this._FEEDBACK_MOUNTED) return;
        const dispatcher = CoreEvent.getDispatcherFor(this._COMPONENT_WORKFLOW);
        CoreEvent.withDispatcher(dispatcher, () => {
            const showErrorCode = CoreObservable.App.computed(
                (show404: boolean, showInternalError: boolean) => show404 || showInternalError,
                [this._SHOW_404, this._SHOW_INTERNAL_ERROR],
                this.getScope(),
            );
            const errorCodeIcon = CoreObservable.App.computed(
                (showInternalError: boolean) => showInternalError ? InsideErrorIcon : UiIcons.Src.WebCode404.Definition,
                [this._SHOW_INTERNAL_ERROR],
                this.getScope(),
            );
            const errorCodeBackground = CoreObservable.App.computed(
                (showInternalError: boolean) => showInternalError
                    ? "transparent"
                    : UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_4),
                [this._SHOW_INTERNAL_ERROR],
                this.getScope(),
            );
            const messagesStructureStyles = CoreObservable.App.computed(
                (show404: boolean, showInternalError: boolean) => show404 || showInternalError ? ({
                    position: "absolute",
                    left: "0",
                    right: "0",
                    bottom: "0",
                    zIndex: String(UtilStyle.Css_ZIndex(UtilConst.ZIndex.popup) + 1),
                    padding: "var(--paddingMedium)",
                }) : {},
                [this._SHOW_404, this._SHOW_INTERNAL_ERROR],
                this.getScope(),
            );
            const messages = new runtime.Messages.Component({
                prop_messages: this._MESSAGES as any,
                prop_type: this._MESSAGE_TYPE as any,
                prop_structureStyles: messagesStructureStyles as any,
            } as any);
            const loading = new runtime.Loading.Component({
                prop_show: this._IS_LOADING as any,
                prop_structureClass: ["position-absolute"],
                prop_structureStyles: {position: "absolute", inset: "0"},
            } as any);
            const webCode = new runtime.WebCode.Component({
                prop_show: showErrorCode as any,
                prop_icon: errorCodeIcon as any,
                prop_background: errorCodeBackground as any,
                prop_structureClass: ["position-absolute"],
                prop_structureStyles: {position: "absolute", inset: "0", overflow: "hidden"},
            } as any, {
                RETRY_CLICK: (event) => {
                    const currentController = this.readValue<ControllerRequest>(this._COMPONENT_PROPS_BIND.prop_controller);
                    const currentFetch = this.readValue<WidgetFetchConfig>(this._COMPONENT_PROPS_BIND.prop_fetch);
                    this.executeMethod("RETRY_CLICK", event, {FETCH: currentFetch} as any);
                    if (currentController != null) void this.runController(event);
                    else void this.fetchWidget(event);
                },
            } as any);
            this._CHILDREN.push(messages as any, loading as any, webCode as any);
            this._FEEDBACK_MOUNTED = true;
            this._FEEDBACK_CONTENT.set(CoreReactive.App.section({children: [messages.getReactiveElement(), webCode.getReactiveElement(), loading.getReactiveElement()]}));
        });
    }

    private normalizeContent(content: any): any {
        if (content == null || content === false) return null;
        if (Array.isArray(content)) return content.map((item) => this.normalizeContent(item));
        if (typeof content?.getComponentWorkflow === "function") return this.renderWorkflowSlot(content, "content");
        if (typeof content === "string" || typeof content === "number") return CoreReactive.App.span({props: {textContent: String(content)}});
        if (typeof Element !== "undefined" && content instanceof Element) {
            const owner = CoreComponents.Tools.Workflow.Get_ComponentWorkflowElementOwner(content) as any;
            if (owner) return this.renderWorkflowSlot(owner, "content");
            CoreComponents.Tools.Workflow.Get_ComponentWorkflowElementDescendants(content)
                .forEach((component) => this.renderWorkflowChild(component));
            return content;
        }
        if (content instanceof CoreReactive.App) return content;
        if (typeof content?.getReactiveElement === "function") return content.getReactiveElement();
        if (typeof content?.getElement === "function") return content.getElement();
        if (CoreObservable.App.isObservable(content)) return content.map((value: any) => this.normalizeContent(value), this.getScope());
        return null;
    }

    private async fetchWidget(event: Event, fetchConfig?: WidgetFetchConfig): Promise<UtilTools.TFetchRequestResult | null> {
        const config = fetchConfig ?? this.readValue<WidgetFetchConfig>(this._COMPONENT_PROPS_BIND.prop_fetch);
        const url = typeof config?.url === "string" ? config.url.trim() : null;
        if (url === null || this._DISPOSED) return null;
        this.ensureFeedbackRuntime();

        const requestId = ++this._REQUEST_ID;
        const sourceData = config.data;
        const request = this.toFetchRequest(sourceData);
        this._SHOW_404.set(false);
        this._SHOW_INTERNAL_ERROR.set(false);
        this.setMessages([], MessageTypes.CUSTOM);
        this.executeMethod("BEFORE_FETCH", event, {REQUEST_DATA: sourceData} as any);

        const promise = UtilTools.Fetch.Request(url, {
            request,
            method: config.method,
            headers: config.headers,
            contentType: config.contentType,
            onLoading: (loading) => {if (requestId === this._REQUEST_ID && !this._DISPOSED) this._IS_LOADING.set(loading);},
            onNotFound: () => {if (requestId === this._REQUEST_ID && !this._DISPOSED) this._SHOW_404.set(true);},
            onMessages: (messages, type) => {
                if (requestId !== this._REQUEST_ID || this._DISPOSED) return;
                if (type === "success" && !this.readValue<boolean>(this._COMPONENT_PROPS_BIND.prop_showSuccessMessages)) {
                    this.setMessages([], MessageTypes.CUSTOM);
                    return;
                }
                const messageType = type === "success" ? MessageTypes.SUCCESS : type === "error" ? MessageTypes.ERROR : MessageTypes.WARNING;
                this.setMessages(messages, messageType);
            },
            onResponse: (resultExp, response, requestData) => {
                if (requestId !== this._REQUEST_ID || this._DISPOSED) return;
                this._SHOW_404.set(false);
                this._SHOW_INTERNAL_ERROR.set(false);
                const responseArgs = {RESULT_EXP: resultExp, RESPONSE: response, REQUEST_DATA: requestData};
                this.executeMethod("RESPONSE", event, responseArgs as any);
                if (this.renderResponseContent(event, responseArgs)) return;
                void this.executeResponseSource(response as RequestState, requestData, requestId);
            },
            onError: (error) => {
                if (requestId !== this._REQUEST_ID || this._DISPOSED) return;
                this.presentCaughtError(error, {kind: "componentWidget", phase: "fetch"}, "The request failed.");
            },
        });
        this.executeMethod("GET_RESPONSE", event, {PROMISE: promise} as any);
        return await promise;
    }

    private async runController(event: Event): Promise<void> {
        const controller = this.readValue<ControllerRequest>(this._COMPONENT_PROPS_BIND.prop_controller);
        if (controller == null || this._DISPOSED) return;
        this.ensureFeedbackRuntime();

        const requestId = ++this._REQUEST_ID;
        const requestData = this.readValue<unknown>(this._COMPONENT_PROPS_BIND.prop_requestData);
        this._SHOW_404.set(false);
        this._SHOW_INTERNAL_ERROR.set(false);
        this.setMessages([], MessageTypes.CUSTOM);
        this._IS_LOADING.set(true);
        const promise = Promise.resolve().then(() => typeof controller === "function" ? controller() : controller);
        this.executeMethod("GET_RESPONSE", event, {PROMISE: promise} as any);
        try {
            const response = await promise;
            if (requestId !== this._REQUEST_ID || this._DISPOSED) return;
            if (!response || typeof response !== "object" || typeof response.status !== "boolean" || !Array.isArray(response.messages)) {
                throw new TypeError("prop_controller must provide a RequestState response.");
            }
            this._SHOW_404.set(response.state === 404);
            this._SHOW_INTERNAL_ERROR.set(false);
            const messages = response.messages.length ? response.messages : response.status ? [] : ["The controller request failed."];
            if (response.status && !this.readValue<boolean>(this._COMPONENT_PROPS_BIND.prop_showSuccessMessages)) {
                this.setMessages([], MessageTypes.CUSTOM);
            } else {
                this.setMessages(messages, response.status ? MessageTypes.SUCCESS : MessageTypes.ERROR);
            }
            const responseArgs = {RESULT_EXP: response.data, RESPONSE: response, REQUEST_DATA: requestData};
            this.executeMethod("RESPONSE", event, responseArgs as any);
            if (this.renderResponseContent(event, responseArgs)) return;
            await this.executeResponseSource(response, requestData, requestId);
        } catch (error) {
            if (requestId !== this._REQUEST_ID || this._DISPOSED) return;
            this._SHOW_404.set(false);
            this._SHOW_INTERNAL_ERROR.set(false);
            this.presentCaughtError(error, {kind: "componentWidget", phase: "controller"}, "The controller request failed.");
        } finally {
            if (requestId === this._REQUEST_ID && !this._DISPOSED) this._IS_LOADING.set(false);
        }
    }

    private toFetchRequest(data: unknown): UtilTools.TFetchRequestData {
        if (data && typeof data === "object" && !Array.isArray(data)) {
            const source = data as Record<string, unknown>;
            const requestKeys = ["type", "data", "formData", "method", "headers", "contentType"];
            if (requestKeys.some((key) => key in source)) return source as UtilTools.TFetchRequestData;
        }
        return {data};
    }

    private renderResponseContent(event: Event, responseArgs: {RESULT_EXP: unknown; RESPONSE: unknown; REQUEST_DATA: unknown}): boolean {
        const content = this.executeMethod("RENDER_RESPONSE", event, responseArgs as any);
        if (content == null) return false;
        this._SOURCE_CONTENT.set(content);
        return true;
    }

    private async executeResponseSource(response: RequestState, requestData: unknown, requestId: number): Promise<void> {
        if (requestId !== this._REQUEST_ID || this._DISPOSED) return;

        try {
            let code = typeof response.source === "string" ? response.source : "";
            if (!code.trim() && typeof response.sourceAddress === "string" && response.sourceAddress.trim()) {
                const sourceResponse = await fetch(response.sourceAddress);
                if (!sourceResponse.ok) throw new Error(`Could not load response source (${sourceResponse.status}).`);
                code = await sourceResponse.text();
            }
            if (requestId !== this._REQUEST_ID || this._DISPOSED) return;
            if (!code.trim()) {
                if (Object.prototype.hasOwnProperty.call(response.data ?? {}, "content")) {
                    this._SOURCE_CONTENT.set(response.data.content);
                }
                return;
            }

            // Category factories are only needed by executable widget response code.
            // Keep the full category registry out of the initial Widget component bundle.
            const UiCategory = await import("@/ui_categories");
            if (requestId !== this._REQUEST_ID || this._DISPOSED) return;

            const execute = new Function(
                "request",
                "response",
                "UiCategory",
                `return (function(request, response, UiCategory) {\n${code}\n})(request, response, UiCategory);`,
            ) as (request: unknown, response: unknown, uiCategory: typeof UiCategory) => unknown;
            const rendered = await execute(requestData, response.data, UiCategory);
            if (requestId === this._REQUEST_ID && !this._DISPOSED && rendered != null) {
                this._SOURCE_CONTENT.set(rendered);
            }
        } catch (error) {
            if (requestId !== this._REQUEST_ID || this._DISPOSED) return;
            this.presentCaughtError(error, {kind: "componentWidget", phase: "response-source"}, "Could not execute the response source.");
        }
    }

    private presentCaughtError(error: unknown, source: Record<string, unknown>, fallbackMessage: string): void {
        this._IS_LOADING.set(false);
        const handled = handleFrameworkError(error, source);
        if (handled) {
            this._SHOW_404.set(false);
            this._SHOW_INTERNAL_ERROR.set(handled.showPage);
            this.setMessages(handled.showPage ? [handled.message] : [], handled.showPage ? MessageTypes.ERROR : MessageTypes.CUSTOM);
            return;
        }
        this._SHOW_404.set(false);
        this._SHOW_INTERNAL_ERROR.set(true);
        this.setMessages([error instanceof Error ? error.message : fallbackMessage], MessageTypes.ERROR);
    }

    private setMessages(messages: unknown[], type: MessageTypes): void {
        this._MESSAGE_TYPE.set(type);
        this._MESSAGES.set(messages.map((message) => {
            if (typeof message === "string") return message;
            try {return JSON.stringify(message);} catch {return String(message);}
        }));
    }

    private readValue<T>(value: any): T {
        return (CoreObservable.App.isObservable(value) ? value.get() : value) as T;
    }
}
