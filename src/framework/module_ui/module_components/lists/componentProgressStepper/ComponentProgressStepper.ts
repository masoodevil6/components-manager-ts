import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import * as CoreConfig from "@/core_configs";
import * as UtilTools from "@/util_tools";
import * as UtilStyle from "@/util_styles";
import type {PartAttrDefault} from "@/core_components";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import * as ComponentLoading from "../componentLoading/runtime";
import {ComponentProgressStepperBase} from "./ComponentProgressStepperBase";
import {createProgressStepperStep} from "./Step";
import {Schemas} from "./Schemas";
import {ProgressStepperDirection, ProgressStepperStatus, type ProgressStepperStep, type PropsConfigType} from "./Props";
import type {MethodsConfigType} from "./Methods";

type RuntimeStep = {
    status: ProgressStepperStatus;
    attempts: number;
    response: unknown;
    error: unknown;
};

export type ProgressStepperResult = {
    status: boolean;
    failedSteps: string[];
    params: Record<string, unknown>;
    cancelled?: boolean;
};

const INITIAL_RUNTIME: RuntimeStep = {
    status: ProgressStepperStatus.INIT,
    attempts: 0,
    response: null,
    error: null,
};

/**
 * Runs each configured request in sequence and displays its init/progress/failure/success state.
 * The next request starts only after the current step's condition accepts its response.
 */
export class ComponentProgressStepper extends ComponentProgressStepperBase<ReturnType<typeof createProgressStepperStep>> {
    private readonly _RUNTIME_STEPS = new CoreObservable.App<RuntimeStep[]>([]);
    private readonly _IS_RUNNING = new CoreObservable.App(false);
    private readonly _LOADING_INDICATORS = new Map<string, InstanceType<typeof ComponentLoading.Component>>();
    private _RUN_TOKEN = 0;
    private _RUN_PROMISE: Promise<ProgressStepperResult> | null = null;
    private _DISPOSED = false;

    constructor(
        config?: Partial<StructurePropsType & PropsConfigType>,
        methods?: MethodsConfigType<ComponentProgressStepper>,
        identity?: {unique?: any; emit?: any; events?: Record<string, any> | null},
    ) {
        super(identity, createProgressStepperStep());
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
        this._RUNTIME_STEPS.set(this.createInitialRuntime(this.getSteps()));

        queueMicrotask(() => {
            if (!this._DISPOSED && this.readProp<boolean>("prop_progressStepperAutoStart")) {
                void this.start();
            }
        });
    }

    override getElement(): HTMLElement {
        return super.getElement() as HTMLElement;
    }

    dispose(): void {
        if (this._DISPOSED) return;
        this._DISPOSED = true;
        this._RUN_TOKEN++;
        this._IS_RUNNING.set(false);
        this._LOADING_INDICATORS.forEach((loading) => loading.dispose());
        this._LOADING_INDICATORS.clear();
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
                return this.renderRoot(attrsDefault, data);
            case Schemas.LIST.part:
                return this.renderList(attrsDefault);
            default:
                return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }

    /** Start or resume the sequential request run. */
    start(): Promise<ProgressStepperResult> {
        if (this._DISPOSED) {
            return Promise.resolve({status: false, failedSteps: [], params: this.getParams(), cancelled: true});
        }
        if (this._RUN_PROMISE) return this._RUN_PROMISE;

        const steps = this.getSteps();
        const params = this.getParams();
        const event = new Event("progress-stepper-start");
        const token = ++this._RUN_TOKEN;
        this._RUNTIME_STEPS.set(this.createInitialRuntime(steps));
        this._IS_RUNNING.set(true);
        this.executeMethod("START", event, {COUNT: steps.length});

        const run = this.runSteps(token, event, steps, params).finally(() => {
            if (this._RUN_PROMISE === run) {
                this._RUN_PROMISE = null;
                this._IS_RUNNING.set(false);
            }
        });
        this._RUN_PROMISE = run;
        return run;
    }

    /** Stops after the current request returns; disposal also prevents later updates. */
    stop(): void {
        if (!this._IS_RUNNING.get()) return;
        this._RUN_TOKEN++;
        this._IS_RUNNING.set(false);
    }

    /** Reset the displayed states and attempt counters without issuing requests. */
    reset(): void {
        if (this._IS_RUNNING.get()) this.stop();
        this._RUNTIME_STEPS.set(this.createInitialRuntime(this.getSteps()));
    }

    /** Update a request parameter; only keys already present are sent to later steps. */
    setParam(name: string, value: unknown): Record<string, unknown> {
        const params = {...this.getParams(), [name]: value};
        this.set("prop_progressStepperParams", params);
        return params;
    }

    /** Get the current state by one-based index or step name. */
    getStepStatus(indexOrName: number | string): ProgressStepperStatus | null {
        const steps = this.getSteps();
        const index = typeof indexOrName === "number"
            ? Math.floor(indexOrName) - 1
            : steps.findIndex((step) => step.name === indexOrName);
        if (index < 0 || index >= steps.length) return null;
        return this._RUNTIME_STEPS.get()[index]?.status ?? steps[index]?.status ?? ProgressStepperStatus.INIT;
    }

    private async runSteps(
        token: number,
        event: Event,
        steps: ProgressStepperStep[],
        params: Record<string, unknown>,
    ): Promise<ProgressStepperResult> {
        for (let index = 0; index < steps.length; index++) {
            if (!this.isCurrentRun(token)) return this.cancelledResult(params);

            const step = steps[index];
            const currentStatus = this._RUNTIME_STEPS.get()[index]?.status;
            if (currentStatus === ProgressStepperStatus.SUCCESS) continue;
            if (currentStatus === ProgressStepperStatus.FAILED) return this.completeRun(event, false, params);

            const url = typeof step.url === "string" ? step.url.trim() : "";
            const maxAttempts = Math.max(1, Math.floor(Number(step.repeat) || 1));
            const retryDelay = Math.max(0, Number(step.delay ?? 1000) || 0);
            let lastResponse: unknown = null;
            let lastError: unknown = null;
            let succeeded = false;

            for (let attempt = 1; attempt <= maxAttempts; attempt++) {
                if (!this.isCurrentRun(token)) return this.cancelledResult(params);
                if (attempt > 1 && retryDelay > 0) {
                    await new Promise<void>((resolve) => globalThis.setTimeout(resolve, retryDelay));
                    if (!this.isCurrentRun(token)) return this.cancelledResult(params);
                }

                this.updateRuntime(index, {
                    status: ProgressStepperStatus.PROGRESS,
                    attempts: attempt,
                    response: lastResponse,
                    error: null,
                });
                this.executeMethod("STEP_START", event, {STEP: step, INDEX: index + 1, ATTEMPT: attempt});

                let notFound = false;
                lastError = null;
                let result: UtilTools.TFetchRequestResult | null = null;
                if (!url) {
                    lastError = new Error(`Step "${step.name}" does not have a request URL.`);
                } else {
                    result = await UtilTools.Fetch.Request(url, {
                        request: {
                            contentType: step.contentType ?? "json",
                            data: this.toFetchFields(params),
                        },
                        method: step.method ?? "POST",
                        headers: step.headers,
                        contentType: step.contentType ?? "json",
                        onNotFound: () => {notFound = true;},
                        onError: (error) => {lastError = error;},
                    });
                    if (result == null && lastError == null) {
                        lastError = new Error(notFound ? `Step "${step.name}" returned 404.` : `Step "${step.name}" request failed.`);
                    }
                }

                if (!this.isCurrentRun(token)) return this.cancelledResult(params);
                lastResponse = result?.response ?? null;

                if (result != null && typeof step.condition === "function") {
                    try {
                        succeeded = Boolean(step.condition(lastResponse, params));
                    } catch (error) {
                        lastError = error;
                        succeeded = false;
                    }
                } else {
                    succeeded = false;
                }

                if (succeeded) {
                    params = this.mergeResponseParams(params, lastResponse);
                    this.set("prop_progressStepperParams", params);
                    this.updateRuntime(index, {
                        status: ProgressStepperStatus.SUCCESS,
                        attempts: attempt,
                        response: lastResponse,
                        error: null,
                    });
                    this.executeMethod("STEP_SUCCESS", event, {
                        STEP: step,
                        INDEX: index + 1,
                        ATTEMPT: attempt,
                        RESPONSE: lastResponse,
                    });
                    break;
                }

                if (attempt === maxAttempts) {
                    const failure = lastError ?? new Error(`Step "${step.name}" condition was not satisfied.`);
                    this.updateRuntime(index, {
                        status: ProgressStepperStatus.FAILED,
                        attempts: attempt,
                        response: lastResponse,
                        error: failure,
                    });
                    this.executeMethod("STEP_FAILURE", event, {
                        STEP: step,
                        INDEX: index + 1,
                        ATTEMPTS: attempt,
                        RESPONSE: lastResponse,
                        ERROR: failure,
                    });
                    return this.completeRun(event, false, params);
                }
            }

            if (!succeeded) return this.cancelledResult(params);
        }

        if (!this.isCurrentRun(token)) return this.cancelledResult(params);
        return this.completeRun(event, true, params);
    }

    private completeRun(event: Event, status: boolean, params: Record<string, unknown>): ProgressStepperResult {
        const failedSteps = this._RUNTIME_STEPS.get()
            .map((runtime, index) => runtime.status === ProgressStepperStatus.FAILED ? this.getSteps()[index]?.name : null)
            .filter((name): name is string => typeof name === "string");
        const result = {status, failedSteps, params: {...params}};
        this.executeMethod("COMPLETE", event, {
            STATUS: status,
            FAILED_STEPS: failedSteps,
            PARAMS: {...params},
        });
        return result;
    }

    private cancelledResult(params: Record<string, unknown>): ProgressStepperResult {
        return {status: false, failedSteps: [], params: {...params}, cancelled: true};
    }

    private isCurrentRun(token: number): boolean {
        return !this._DISPOSED && token === this._RUN_TOKEN;
    }

    private createInitialRuntime(steps: ProgressStepperStep[]): RuntimeStep[] {
        return steps.map((step) => ({
            ...INITIAL_RUNTIME,
            status: step.status ?? ProgressStepperStatus.INIT,
        }));
    }

    private updateRuntime(index: number, update: Partial<RuntimeStep>): void {
        const current = this._RUNTIME_STEPS.get();
        const next = current.slice();
        next[index] = {...(next[index] ?? INITIAL_RUNTIME), ...update};
        this._RUNTIME_STEPS.set(next);
    }

    private getSteps(): ProgressStepperStep[] {
        const steps = this.readProp<ProgressStepperStep[]>("prop_progressStepperSteps");
        return Array.isArray(steps) ? steps.slice() : [];
    }

    private getParams(): Record<string, unknown> {
        const params = this.readProp<Record<string, unknown>>("prop_progressStepperParams");
        return params != null && typeof params === "object" ? {...params} : {};
    }

    private readProp<T>(name: string): T {
        const value = this.get(name as any);
        return (CoreObservable.App.isObservable(value) ? value.get() : value) as T;
    }

    private toFetchFields(params: Record<string, unknown>): UtilTools.TFetchField[] {
        return Object.entries(params)
            .filter(([, value]) => value != null)
            .map(([name, value]) => ({name, value}));
    }

    private mergeResponseParams(params: Record<string, unknown>, response: unknown): Record<string, unknown> {
        if (!response || typeof response !== "object") return params;
        const values = response as Record<string, unknown>;
        const next = {...params};
        Object.keys(next).forEach((key) => {
            if (values[key] != null) next[key] = values[key];
        });
        return next;
    }

    private renderRoot(
        attrsDefault: PartAttrDefault,
        data: Record<string, CoreObservable.App<any>>,
    ): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const directionRtl = CoreConfig.Settings.DirectionRtl.observable();
        const styles = CoreObservable.App.computed(
            (custom: Record<string, string> | null, rtl: boolean) => ({
                display: "flex",
                flexDirection: "column",
                width: "100%",
                boxSizing: "border-box",
                direction: rtl ? "rtl" : "ltr",
                ...((custom ?? {}) as Record<string, string>),
            }),
            [data?.["prop_progressStepperStyles"] ?? bind.prop_progressStepperStyles, directionRtl],
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: {...attrsDefault, role: "list", "aria-label": "Progress steps"},
            attrsBind: {"aria-busy": this._IS_RUNNING},
            classBind: [data?.["prop_progressStepperClass"] ?? bind.prop_progressStepperClass],
            stylesBind: styles,
            children: [this.executeSchemaPart(Schemas.LIST.part, {})],
        });
    }

    private renderList(attrsDefault: PartAttrDefault): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const directionRtl = CoreConfig.Settings.DirectionRtl.observable();
        const items = CoreObservable.App.computed((
            steps: ProgressStepperStep[],
            runtime: RuntimeStep[],
            size: any,
            colorInit: string,
            colorProgress: string,
            colorFailed: string,
            colorSuccess: string,
            direction: ProgressStepperDirection,
            rtl: boolean,
        ) => {
            const list = Array.isArray(steps) ? steps : [];
            const currentRuntime = Array.isArray(runtime) && runtime.length === list.length
                ? runtime
                : this.createInitialRuntime(list);
            const circleSize = UtilStyle.Css_Height(size);
            const fontSize = UtilStyle.Css_FontSize(size);
            const gap = UtilStyle.Css_Margin(size);
            const isVertical = direction === ProgressStepperDirection.VERTICAL;
            const colors: Record<ProgressStepperStatus, string> = {
                [ProgressStepperStatus.INIT]: colorInit,
                [ProgressStepperStatus.PROGRESS]: colorProgress,
                [ProgressStepperStatus.FAILED]: colorFailed,
                [ProgressStepperStatus.SUCCESS]: colorSuccess,
            };

            return list.flatMap((step, index) => {
                const state = currentRuntime[index]?.status ?? step.status ?? ProgressStepperStatus.INIT;
                const color = colors[state] ?? colorInit;
                const isFinished = state === ProgressStepperStatus.SUCCESS;
                const label = step.title?.trim() || step.name;
                let indicator: any = String(index + 1);
                if (state === ProgressStepperStatus.PROGRESS) {
                    indicator = this.getLoadingIndicator(step, index, circleSize).getReactiveElement();
                } else if (state === ProgressStepperStatus.FAILED) {
                    indicator = "×";
                } else if (isFinished) {
                    indicator = "✓";
                }

                const indicatorRow: any[] = [
                    CoreReactive.App.span({
                        attrs: {
                            "data-part-name": Schemas.INDICATOR.part,
                            "data-progress-step-state": state,
                            role: "img",
                            "aria-label": `${label}: ${state}`,
                        },
                        styles: {
                            position: "relative",
                            zIndex: "1",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flex: "0 0 auto",
                            width: circleSize,
                            height: circleSize,
                            borderRadius: "50%",
                            backgroundColor: state === ProgressStepperStatus.PROGRESS ? "transparent" : color,
                            color: "#fff",
                            fontSize,
                            fontWeight: "700",
                            lineHeight: "1",
                            boxSizing: "border-box",
                        },
                        children: [indicator],
                    }),
                ];

                if (!isVertical && index < list.length - 1) {
                    indicatorRow.push(CoreReactive.App.span({
                        attrs: {"data-part-name": Schemas.CONNECTOR.part, "aria-hidden": "true"},
                        styles: {
                            position: "absolute",
                            zIndex: "0",
                            insetInlineStart: "50%",
                            top: "50%",
                            width: "100%",
                            height: "2px",
                            transform: "translateY(-50%)",
                            backgroundColor: isFinished ? colorSuccess : colorInit,
                            opacity: "0.65",
                        },
                    }));
                }

                const children: any[] = [
                    CoreReactive.App.div({
                        attrs: {"data-part-name": Schemas.TITLE.part},
                        styles: {
                            display: "block",
                            marginTop: gap,
                            color: state === ProgressStepperStatus.FAILED ? colorFailed : color,
                            fontSize,
                            fontWeight: "600",
                            textAlign: "center",
                        },
                        children: [label],
                    }),
                ];
                if (step.description) {
                    children.push(CoreReactive.App.div({
                        attrs: {"data-part-name": Schemas.DESCRIPTION.part},
                        styles: {display: "block", marginTop: "2px", opacity: "0.75", fontSize: "0.85em", textAlign: "center"},
                        children: [step.description],
                    }));
                }

                const item = CoreReactive.App.section({
                    attrs: {
                        "data-part-name": Schemas.ITEM.part,
                        "data-progress-step-name": step.name,
                        "data-progress-step-state": state,
                        "data-progress-step-index": String(index + 1),
                        role: "listitem",
                    },
                    styles: {
                        display: "flex",
                        flex: isVertical ? "0 0 auto" : "1 1 0",
                        flexDirection: "column",
                        minWidth: "0",
                        width: isVertical ? "100%" : "auto",
                        boxSizing: "border-box",
                        alignItems: "center",
                        textAlign: "center",
                        position: "relative",
                    },
                    children: [
                        CoreReactive.App.div({
                            attrs: {"data-progress-step-indicator-row": "true"},
                            styles: {
                                position: "relative",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: "100%",
                                height: circleSize,
                                direction: rtl ? "rtl" : "ltr",
                            },
                            children: indicatorRow,
                        }),
                        ...children,
                    ],
                });

                if (isVertical && index < list.length - 1) {
                    return [item, CoreReactive.App.span({
                        attrs: {"data-part-name": Schemas.CONNECTOR.part, "aria-hidden": "true"},
                        styles: {
                            display: "block",
                            flex: "0 0 auto",
                            width: "2px",
                            height: gap,
                            minHeight: "32px",
                            backgroundColor: isFinished ? colorSuccess : colorInit,
                            opacity: "0.65",
                        },
                    })];
                }
                return [item];
            });
        }, [
            bind.prop_progressStepperSteps,
            this._RUNTIME_STEPS,
            bind.prop_progressStepperSize,
            bind.prop_progressStepperColorInit,
            bind.prop_progressStepperColorProgress,
            bind.prop_progressStepperColorFailed,
            bind.prop_progressStepperColorSuccess,
            bind.prop_progressStepperDirection,
            directionRtl,
        ], this.getScope());

        return CoreReactive.App.div({
            attrs: {
                ...attrsDefault,
                "data-part-name": Schemas.LIST.part,
            },
            attrsBind: {"data-progress-step-direction": this._COMPONENT_PROPS_BIND.prop_progressStepperDirection},
            stylesBind: CoreObservable.App.computed(
                (direction: ProgressStepperDirection) => ({
                    display: "flex",
                    flexDirection: direction === ProgressStepperDirection.VERTICAL ? "column" : "row",
                    alignItems: direction === ProgressStepperDirection.VERTICAL ? "center" : "flex-start",
                    width: "100%",
                    boxSizing: "border-box",
                }),
                [this._COMPONENT_PROPS_BIND.prop_progressStepperDirection],
                this.getScope(),
            ),
            children: [items as any],
        });
    }

    private getLoadingIndicator(
        step: ProgressStepperStep,
        index: number,
        indicatorSize: string,
    ): InstanceType<typeof ComponentLoading.Component> {
        const key = `${index}:${step.name}`;
        const existing = this._LOADING_INDICATORS.get(key);
        if (existing) return existing;

        const isVisible = CoreObservable.App.computed(
            (runtime: RuntimeStep[]) => runtime[index]?.status === ProgressStepperStatus.PROGRESS,
            [this._RUNTIME_STEPS],
            this.getScope(),
        );
        const placementStyles = {
            position: "absolute",
            inset: "0",
            width: indicatorSize,
            height: indicatorSize,
            pointerEvents: "none",
        };
        const loading = new ComponentLoading.Component({
            prop_show: isVisible as any,
            prop_loadingWidth: 28,
            prop_loadingHeight: 28,
            prop_backgroundLoading: this._COMPONENT_PROPS_BIND.prop_progressStepperColorProgress,
            prop_backgroundShadow: "transparent",
            classList: ["position-absolute"],
            styles: placementStyles,
            prop_structureClass: ["position-absolute"],
            prop_structureStyles: placementStyles,
        } as any);
        this._LOADING_INDICATORS.set(key, loading);
        return loading;
    }
}
