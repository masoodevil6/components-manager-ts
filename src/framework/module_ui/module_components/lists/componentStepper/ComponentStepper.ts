import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import * as CoreConfig from "@/core_configs";
import * as CoreEvent from "@/core_event";
import * as UtilStyle from "@/util_styles";
import * as UtilConst from "@/util_consts";
import {PartAttrDefault} from "@/core_components";
import {Keys} from "../../../module_categories/languages/keys/components/stepper";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {PropsType as StructurePropsType} from "../componentStructure/Props";
import {createInlineIconSvg} from "../componentIcon/InlineElement";
import type {IconDefinition} from "../../../module_icons/basic/interface";
import {ComponentStepperBase} from "./ComponentStepperBase";
import {createStepperStep} from "./Step";
import {Schemas} from "./Schemas";
import {StepperStepStatus, type StepperStep} from "./Props";
import type {PropsConfigType} from "./Props";
import type {MethodsConfigType} from "./Methods";
import * as ComponentMessages from "../componentMessages/runtime";
import {MessageTypes} from "../componentMessages/Props";

const STEP_CHECK_ICON: IconDefinition = {
    title: Keys.category.components.stepper.texts.completed,
    description: Keys.category.components.stepper.texts.completed,
    viewBoxX: 24,
    viewBoxY: 24,
    render(context) {
        return [
            CoreReactive.App.svgPath({
                attrs: {
                    d: "M5 12.5l4.5 4.5L19 7.5",
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                },
                attrsBind: {
                    fill: "none",
                    stroke: context.primaryColor,
                    "stroke-width": context.strokeWidth,
                },
            }),
        ];
    },
};

/**
 * ComponentStepper — گام‌شمار عمودی
 *
 * بازآفرینی رفتار Legacy:
 *   - هر گام دارای عنوان، توضیح، پیام و خطا است
 *   - گام جاری و گام‌های قبل از آن فعال نمایش داده می‌شوند
 *   - بدنهٔ گام‌های فعال/تکمیل‌شده نمایش داده می‌شود
 *   - condition اختیاری می‌تواند وضعیت گام را بر اساس prop_stepperParams تعیین کند
 *   - کلیک روی گام در حالت clickable، گام جاری را تغییر می‌دهد
 */
export class ComponentStepper extends ComponentStepperBase<ReturnType<typeof createStepperStep>> {
    private _DISPOSED = false;
    private readonly _MESSAGES = new Map<number, InstanceType<typeof ComponentMessages.Component>>();

    constructor(
        config?: Partial<StructurePropsType & PropsConfigType>,
        methods?: MethodsConfigType<ComponentStepper>,
        identity?: {unique?: any; emit?: any; events?: Record<string, any> | null},
    ) {
        super(identity, createStepperStep());
        this.renderComponent(config as any, methods as any, identity?.events ?? null);
    }

    override getElement(): HTMLElement {
        return super.getElement() as HTMLElement;
    }

    dispose(): void {
        if (this._DISPOSED) return;
        this._DISPOSED = true;
        this.disposeMessages();
        this.getScope().dispose();
        this.disposeStep();
    }

    private disposeMessages(): void {
        this._MESSAGES.forEach((message) => {
            message.getScope().dispose();
            message.dispose();
        });
        this._MESSAGES.clear();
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
                return this.renderList(attrsDefault, data);
            default:
                return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }

    /** شمارهٔ گام جاری را برمی‌گرداند و در صورت نیاز آن را تغییر می‌دهد. */
    goTo(index: number): number {
        return this.changeTo(index, null);
    }

    next(): number {
        const current = this.getCurrentIndex();
        return this.changeTo(current + 1, null);
    }

    previous(): number {
        const current = this.getCurrentIndex();
        return this.changeTo(current - 1, null);
    }

    reset(): number {
        return this.changeTo(1, null);
    }

    /** یک پارامتر را در prop_stepperParams ثبت می‌کند و پارامترهای به‌روزشده را برمی‌گرداند. */
    setParam(name: string, value: unknown): Record<string, unknown> {
        const params = {...(this.get("prop_stepperParams") as Record<string, unknown> | null ?? {})};
        params[name] = value;
        this.set("prop_stepperParams", params);
        return params;
    }

    /** وضعیت گام را با شمارهٔ یک‌مبنا برمی‌گرداند. */
    getStepStatus(index: number): StepperStepStatus | null {
        const steps = this.getSteps();
        const target = Math.floor(Number(index));
        if (!Number.isFinite(target) || target < 1 || target > steps.length) return null;
        const statuses = this.resolveStatuses(
            steps,
            this.getCurrentIndex(),
            this.get("prop_stepperParams") as Record<string, unknown> | null,
        );
        return statuses[target - 1] ?? null;
    }

    private getSteps(): StepperStep[] {
        const steps = this.get("prop_stepperSteps");
        return Array.isArray(steps) ? steps as StepperStep[] : [];
    }

    private getCurrentIndex(): number {
        const steps = this.getSteps();
        if (steps.length === 0) return 0;
        const current = Math.floor(Number(this.get("prop_stepperCurrent")) || 1);
        return Math.min(steps.length, Math.max(1, current));
    }

    private changeTo(index: number, event: Event | null): number {
        const steps = this.getSteps();
        if (steps.length === 0) return 0;
        const target = Math.min(steps.length, Math.max(1, Math.floor(Number(index)) || 1));
        const previous = this.getCurrentIndex();
        if (target === previous) return target;
        this.set("prop_stepperCurrent", target);
        this.executeMethod("CHANGE", event as Event, {
            STEP: steps[target - 1] ?? null,
            INDEX: target,
            PREVIOUS: previous,
        });
        return target;
    }

    private canClickStep(index: number, status: StepperStepStatus): boolean {
        const clickable = this.get("prop_stepperClickable");
        return clickable === true || (clickable === "completed"
            && index + 1 < this.getCurrentIndex() && status === StepperStepStatus.COMPLETED);
    }

    private handleStepClick(event: Event, index: number): void {
        const status = this.getStepStatus(index + 1);
        if (status == null || !this.canClickStep(index, status)) return;
        event.preventDefault();
        const steps = this.getSteps();
        const target = this.changeTo(index + 1, event);
        this.executeMethod("CLICK", event, {
            STEP: steps[target - 1] ?? null,
            INDEX: target,
        });
    }

    private resolveStatuses(
        steps: StepperStep[],
        current: number,
        params: Record<string, unknown> | null,
    ): StepperStepStatus[] {
        const currentIndex = Math.max(0, current - 1);
        const statuses = steps.map((step, index): StepperStepStatus => {
            if (step?.status) return step.status;
            if (typeof step?.condition === "function") {
                return step.condition(params ?? {}) ? StepperStepStatus.COMPLETED : StepperStepStatus.PENDING;
            }
            if (index < currentIndex) return StepperStepStatus.COMPLETED;
            if (index === currentIndex) return StepperStepStatus.ACTIVE;
            return StepperStepStatus.PENDING;
        });

        const firstPending = statuses.findIndex((status) => status === StepperStepStatus.PENDING);
        if (firstPending >= 0 && steps[firstPending]?.error) {
            statuses[firstPending] = StepperStepStatus.ERROR;
        }
        return statuses;
    }

    private renderRoot(
        attrsDefault: PartAttrDefault,
        data: Record<string, CoreObservable.App<any>>,
    ): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const classList = data?.["prop_stepperClass"] ?? bind.prop_stepperClass;
        const styles = data?.["prop_stepperStyles"] ?? bind.prop_stepperStyles;
        const directionRtl = CoreConfig.Settings.DirectionRtl.observable();

        return CoreReactive.App.section({
            attrs: {...attrsDefault},
            classBind: [classList as any],
            stylesBind: CoreObservable.App.computed(
                (custom: Record<string, string> | null, rtl: boolean) => ({
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                    boxSizing: "border-box",
                    direction: rtl ? "rtl" : "ltr",
                    ...(custom ?? {}),
                }),
                [styles, directionRtl],
                this.getScope(),
            ),
            children: [this.executeSchemaPart(Schemas.LIST.part, {})],
        });
    }

    private renderList(
        attrsDefault: PartAttrDefault,
        _data: Record<string, CoreObservable.App<any>>,
    ): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const directionRtl = CoreConfig.Settings.DirectionRtl.observable();

        const items = CoreObservable.App.computed(
            (
                steps: StepperStep[],
                current: number,
                params: Record<string, unknown> | null,
                size: UtilConst.Sizes,
                clickable: boolean | "completed",
                showBody: boolean,
                selectedBackground: string,
                unselectedBackground: string,
                selectedColor: string,
                unselectedColor: string,
                errorBackground: string,
                rtl: boolean,
        ) => {
                this.disposeMessages();
                const list = Array.isArray(steps) ? steps : [];
                if (list.length === 0) return [];

                const statuses = this.resolveStatuses(list, Math.max(1, Math.floor(Number(current)) || 1), params);
                const margin = UtilStyle.Css_Margin(size);
                const circleSize = UtilStyle.Css_Height(size);
                const fontSize = UtilStyle.Css_FontSize(size);
                const borderWidth = UtilStyle.Css_BorderWidth(size);

                return list.map((step, index) => {
                    const status = statuses[index] ?? StepperStepStatus.PENDING;
                    const isCompleted = status === StepperStepStatus.COMPLETED;
                    const isActive = status === StepperStepStatus.ACTIVE;
                    const isError = status === StepperStepStatus.ERROR;
                    const canClick = clickable === true || (clickable === "completed"
                        && index + 1 < this.getCurrentIndex() && isCompleted);
                    const isReached = isCompleted || isActive;
                    const numberBackground = isError ? errorBackground : isReached ? selectedBackground : unselectedBackground;
                    const numberColor = isReached || isError ? selectedColor : unselectedColor;
                    const titleColor = isError ? errorBackground : isReached ? selectedBackground : unselectedColor;
                    const connectorColor = isCompleted || isActive ? selectedBackground : unselectedBackground;
                    const bodyContent = showBody && (isReached || isError) && step?.body != null
                        ? this.normalizeStepBody(step.body)
                        : null;

                    const numberContent = isCompleted
                        ? createInlineIconSvg(STEP_CHECK_ICON, {size, primaryColor: numberColor, secondaryColor: numberColor})
                        : String(index + 1);

                    const headerStyles: Record<string, string> = {
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                        justifyContent: "center",
                        gap: "2px",
                        minHeight: circleSize,
                        width: "100%",
                        boxSizing: "border-box",
                        textAlign: rtl ? "right" : "left",
                        font: "inherit",
                        color: "inherit",
                    };
                    const headerChildren: any[] = [
                        CoreReactive.App.create("b", {
                            attrs: {"data-part-name": "part-stepper-title"},
                            styles: {display: "block", color: titleColor, fontSize, fontWeight: "600"},
                            children: [step?.title ?? ""],
                        }),
                    ];
                    if (step?.description) {
                        headerChildren.push(CoreReactive.App.create("small", {
                            attrs: {"data-part-name": "part-stepper-description"},
                            styles: {display: "block", color: unselectedColor, fontSize: "0.85em", opacity: "0.85"},
                            children: [step.description],
                        }));
                    }

                    const header = canClick
                        ? CoreReactive.App.button({
                            attrs: {
                                type: "button",
                                "data-part-name": "part-stepper-header",
                                "aria-current": isActive ? "step" : undefined,
                            },
                            styles: {
                                ...headerStyles,
                                border: "0",
                                padding: "0",
                                background: "transparent",
                                cursor: "pointer",
                            },
                            on: {click: (event: Event) => this.handleStepClick(event, index)},
                            children: headerChildren,
                        })
                        : CoreReactive.App.section({
                            attrs: {
                                "data-part-name": "part-stepper-header",
                                "aria-current": isActive ? "step" : undefined,
                            },
                            styles: headerStyles,
                            children: headerChildren,
                        });

                    const contentChildren: any[] = [header];
                    if (bodyContent != null) {
                        contentChildren.push(CoreReactive.App.section({
                            attrs: {"data-part-name": "part-stepper-body"},
                            styles: {display: "block", marginTop: margin, width: "100%", boxSizing: "border-box"},
                            children: [bodyContent],
                        }));
                    }

                    const message = isError ? step?.error : isActive ? step?.message : null;
                    if (message) {
                        contentChildren.splice(1, 0, CoreReactive.App.section({
                            attrs: {"data-part-name": "part-stepper-message"},
                            styles: {width: "100%", marginBottom: margin},
                            children: [this.getStepMessage(index, message, isError ? MessageTypes.ERROR : MessageTypes.WARNING).getElement()],
                        }));
                    }

                    return CoreReactive.App.section({
                        attrs: {
                            "data-part-name": "part-stepper-item",
                            "data-step-name": step?.name ?? "",
                            "data-step-status": status,
                        },
                        styles: {
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "stretch",
                            width: "100%",
                            boxSizing: "border-box",
                        },
                        children: [
                            CoreReactive.App.section({
                                attrs: {"data-part-name": "part-stepper-rail"},
                                styles: {
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    flex: "0 0 auto",
                                    width: circleSize,
                                    marginInlineEnd: margin,
                                    boxSizing: "border-box",
                                },
                                children: [
                                    CoreReactive.App.create(canClick ? "button" : "span", {
                                        attrs: {
                                            "data-part-name": "part-stepper-number",
                                            type: canClick ? "button" : undefined,
                                            role: canClick ? undefined : "img",
                                            "aria-label": canClick ? `${index + 1}. ${step?.title ?? ""}` : String(index + 1),
                                            "aria-current": isActive ? "step" : undefined,
                                        },
                                        styles: {
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            width: circleSize,
                                            height: circleSize,
                                            minWidth: circleSize,
                                            borderRadius: "50%",
                                            backgroundColor: numberBackground,
                                            color: numberColor,
                                            fontSize,
                                            fontWeight: "600",
                                            boxSizing: "border-box",
                                            flex: "0 0 auto",
                                            ...(canClick ? {border: "0", padding: "0", cursor: "pointer", fontFamily: "inherit"} : {}),
                                        },
                                        on: canClick ? {click: (event: Event) => this.handleStepClick(event, index)} : {},
                                        children: [numberContent],
                                    }),
                                    index < list.length - 1
                                        ? CoreReactive.App.span({
                                            attrs: {"data-part-name": "part-stepper-connector", "aria-hidden": "true"},
                                            styles: {
                                                display: "block",
                                                width: borderWidth,
                                                flex: "1 1 auto",
                                                minHeight: margin,
                                                marginBlock: "2px",
                                                backgroundColor: connectorColor,
                                            },
                                        })
                                        : null,
                                ],
                            }),
                            CoreReactive.App.section({
                                attrs: {"data-part-name": "part-stepper-content"},
                                styles: {
                                    display: "flex",
                                    flexDirection: "column",
                                    flex: "1 1 auto",
                                    minWidth: "0",
                                    paddingBottom: index < list.length - 1 ? margin : "0",
                                    boxSizing: "border-box",
                                },
                                children: contentChildren,
                            }),
                        ],
                    });
                });
            },
            [
                bind.prop_stepperSteps,
                bind.prop_stepperCurrent,
                bind.prop_stepperParams,
                bind.prop_stepperSize,
                bind.prop_stepperClickable,
                bind.prop_stepperShowBody,
                bind.prop_stepperSelectedBackground,
                bind.prop_stepperUnselectedBackground,
                bind.prop_stepperSelectedColor,
                bind.prop_stepperUnselectedColor,
                bind.prop_stepperErrorBackground,
                directionRtl,
            ],
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: {...attrsDefault},
            styles: {display: "flex", flexDirection: "column", width: "100%", boxSizing: "border-box"},
            children: [items as any],
        });
    }

    private getStepMessage(index: number, text: string, type: MessageTypes): InstanceType<typeof ComponentMessages.Component> {
        const message = CoreEvent.withDispatcher(CoreEvent.getDispatcherFor(this.getComponentWorkflow()), () =>
            new ComponentMessages.Component({prop_type: type, prop_messages: [{id: `step-${index}`, text}]}));
        this._MESSAGES.set(index, message);
        return message;
    }

    private normalizeStepBody(content: unknown): any {
        const activeChildren = this.beginWorkflowChildComposition();
        try {
            return this.normalizeContent(content);
        } finally {
            this.endWorkflowChildComposition(activeChildren);
        }
    }

    private normalizeContent(content: any): any {
        if (content == null || content === false) return null;
        if (Array.isArray(content)) return content.map((item) => this.normalizeContent(item));
        if (typeof content === "string" || typeof content === "number") return String(content);
        if (typeof HTMLElement !== "undefined" && content instanceof HTMLElement) return content;
        if (content instanceof CoreReactive.App) return content;
        if (typeof content?.getComponentWorkflow === "function") return this.renderWorkflowSlot(content);
        if (typeof content?.getReactiveElement === "function") return content.getReactiveElement();
        if (typeof content?.getElement === "function") return content.getElement();
        if (CoreObservable.App.isObservable(content)) {
            return content.map((value: any) => this.normalizeContent(value), this.getScope());
        }
        return null;
    }
}
