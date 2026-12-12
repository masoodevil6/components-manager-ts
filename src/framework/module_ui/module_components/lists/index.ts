import * as CoreComponents from "@/core_components";
import * as TitleBar from "./componentTitleBar";
export * as ComponentTitleBar from "./componentTitleBar";
CoreComponents.ComponentManager.register({
    definition: TitleBar.Definition,
    props: TitleBar.Props,
    schemas: TitleBar.Schemas,
    methods: TitleBar.Methods,
    examples: TitleBar.Examples,
    constructor: TitleBar.Component as any,
});
import * as SelectionCard from "./componentSelectionCard";
export * as ComponentSelectionCard from "./componentSelectionCard";
CoreComponents.ComponentManager.register({
    definition: SelectionCard.Definition,
    props: SelectionCard.Props,
    schemas: SelectionCard.Schemas,
    methods: SelectionCard.Methods,
    examples: SelectionCard.Examples,
    constructor: SelectionCard.Component as any,
});
import * as MessagePosition from "./componentMessagePosition";
export * as ComponentMessagePosition from "./componentMessagePosition";
CoreComponents.ComponentManager.register({
    definition: MessagePosition.Definition,
    props: MessagePosition.Props,
    schemas: MessagePosition.Schemas,
    methods: MessagePosition.Methods,
    examples: MessagePosition.Examples,
    constructor: MessagePosition.Component as any,
});
import * as ChartMetricGauge from "./componentChartMetricGauge";
export * as ComponentChartMetricGauge from "./componentChartMetricGauge";
CoreComponents.ComponentManager.register({
    definition: ChartMetricGauge.Definition,
    props: ChartMetricGauge.Props,
    schemas: ChartMetricGauge.Schemas,
    methods: ChartMetricGauge.Methods,
    examples: ChartMetricGauge.Examples,
    constructor: ChartMetricGauge.Component as any,
});
import * as ChartStatus from "./componentChartStatus";
export * as ComponentChartStatus from "./componentChartStatus";
CoreComponents.ComponentManager.register({
    definition: ChartStatus.Definition,
    props: ChartStatus.Props,
    schemas: ChartStatus.Schemas,
    methods: ChartStatus.Methods,
    examples: ChartStatus.Examples,
    constructor: ChartStatus.Component as any,
});
import * as ChartLiner from "./componentChartLiner";
export * as ComponentChartLiner from "./componentChartLiner";
CoreComponents.ComponentManager.register({
    definition: ChartLiner.Definition,
    props: ChartLiner.Props,
    schemas: ChartLiner.Schemas,
    methods: ChartLiner.Methods,
    examples: ChartLiner.Examples,
    constructor: ChartLiner.Component as any,
});
import * as ProgressLinear from "./componentProgressLinear";
export * as ComponentProgressLinear from "./componentProgressLinear";
CoreComponents.ComponentManager.register({
    definition: ProgressLinear.Definition,
    props: ProgressLinear.Props,
    schemas: ProgressLinear.Schemas,
    methods: ProgressLinear.Methods,
    examples: ProgressLinear.Examples,
    constructor: ProgressLinear.Component as any,
});
import * as PageNumber from "./componentPageNumber";
export * as ComponentPageNumber from "./componentPageNumber";
CoreComponents.ComponentManager.register({
    definition: PageNumber.Definition,
    props: PageNumber.Props,
    schemas: PageNumber.Schemas,
    methods: PageNumber.Methods,
    examples: PageNumber.Examples,
    constructor: PageNumber.Component as any,
});
import * as PageData from "./componentPageData";
export * as ComponentPageData from "./componentPageData";
CoreComponents.ComponentManager.register({
    definition: PageData.Definition,
    props: PageData.Props,
    schemas: PageData.Schemas,
    methods: PageData.Methods,
    examples: PageData.Examples,
    constructor: PageData.Component as any,
});
import * as Stepper from "./componentStepper";
export * as ComponentStepper from "./componentStepper";
CoreComponents.ComponentManager.register({
    definition: Stepper.Definition,
    props: Stepper.Props,
    schemas: Stepper.Schemas,
    methods: Stepper.Methods,
    examples: Stepper.Examples,
    constructor: Stepper.Component as any,
});
import * as ProgressStepper from "./componentProgressStepper";
export * as ComponentProgressStepper from "./componentProgressStepper";
CoreComponents.ComponentManager.register({
    definition: ProgressStepper.Definition,
    props: ProgressStepper.Props,
    schemas: ProgressStepper.Schemas,
    methods: ProgressStepper.Methods,
    examples: ProgressStepper.Examples,
    constructor: ProgressStepper.Component as any,
});
// --------------------------------
import {Component as ComponentIconClass}      from "./componentIcon";
import {Definition as IconDefinition}        from "./componentIcon/Definition";
import {Props      as IconProps}             from "./componentIcon/Props";
import {Schemas    as IconSchemas}           from "./componentIcon/Schemas";
import {Methods    as IconMethods}           from "./componentIcon/Methods";
import {Examples   as IconExamples}          from "./componentIcon/examples";
// --------------------------------
import {Component as ComponentButtonClass}      from "./componentButton";
import {Definition as ButtonDefinition}        from "./componentButton/Definition";
import {Props      as ButtonProps}             from "./componentButton/Props";
import {Schemas    as ButtonSchemas}           from "./componentButton/Schemas";
import {Methods    as ButtonMethods}           from "./componentButton/Methods";
import {Examples   as ButtonExamples}          from "./componentButton/examples";
// --------------------------------
import {Component as ComponentButtonRoundClass} from "./componentButtonRound";
import {Definition as ButtonRoundDefinition} from "./componentButtonRound/Definition";
import {Props as ButtonRoundProps} from "./componentButtonRound/Props";
import {Schemas as ButtonRoundSchemas} from "./componentButtonRound/Schemas";
import {Methods as ButtonRoundMethods} from "./componentButtonRound/Methods";
import {Examples as ButtonRoundExamples} from "./componentButtonRound/examples";
// --------------------------------
import {Component as ComponentTitleMagnificClass} from "./componentTitleMagnific";
import {Definition as TitleMagnificDefinition} from "./componentTitleMagnific/Definition";
import {Props as TitleMagnificProps} from "./componentTitleMagnific/Props";
import {Schemas as TitleMagnificSchemas} from "./componentTitleMagnific/Schemas";
import {Methods as TitleMagnificMethods} from "./componentTitleMagnific/Methods";
import {Examples as TitleMagnificExamples} from "./componentTitleMagnific/examples";
// --------------------------------
import {Component as ComponentStructureClass}      from "./componentStructure";
import {Definition as StructureDefinition}        from "./componentStructure/Definition";
import {Props      as StructureProps}             from "./componentStructure/Props";
import {Schemas    as StructureSchemas}           from "./componentStructure/Schemas";
import {Methods    as StructureMethods}           from "./componentStructure/Methods";
import {Examples   as StructureExamples}          from "./componentStructure/examples";
// --------------------------------
import {Component as ComponentMessagesClass}      from "./componentMessages";
import {Definition as MessagesDefinition}        from "./componentMessages/Definition";
import {Props      as MessagesProps}             from "./componentMessages/Props";
import {Schemas    as MessagesSchemas}           from "./componentMessages/Schemas";
import {Methods    as MessagesMethods}           from "./componentMessages/Methods";
import {Examples   as MessagesExamples}          from "./componentMessages/examples";
// --------------------------------
import {Component as ComponentBorderClass}       from "./componentBorder";
import {Definition as BorderDefinition}         from "./componentBorder/Definition";
import {Props      as BorderProps}              from "./componentBorder/Props";
import {Schemas    as BorderSchemas}            from "./componentBorder/Schemas";
import {Methods    as BorderMethods}            from "./componentBorder/Methods";
import {Examples   as BorderExamples}           from "./componentBorder/examples";
// --------------------------------
import {Component as ComponentLabelClass}        from "./componentLabel";
import {Definition as LabelDefinition}          from "./componentLabel/Definition";
import {Props      as LabelProps}               from "./componentLabel/Props";
import {Schemas    as LabelSchemas}             from "./componentLabel/Schemas";
import {Methods    as LabelMethods}             from "./componentLabel/Methods";
import {Examples   as LabelExamples}            from "./componentLabel/examples";
// --------------------------------
import {Component as ComponentFloatMenuClass}     from "./componentFloatMenu";
import {Definition as FloatMenuDefinition}      from "./componentFloatMenu/Definition";
import {Props      as FloatMenuProps}           from "./componentFloatMenu/Props";
import {Schemas    as FloatMenuSchemas}         from "./componentFloatMenu/Schemas";
import {Methods    as FloatMenuMethods}         from "./componentFloatMenu/Methods";
import {Examples   as FloatMenuExamples}        from "./componentFloatMenu/examples";
// --------------------------------
import {Component as ComponentPositionMenuClass}   from "./componentPositionMenu";
import {Definition as PositionMenuDefinition}    from "./componentPositionMenu/Definition";
import {Props      as PositionMenuProps}         from "./componentPositionMenu/Props";
import {Schemas    as PositionMenuSchemas}       from "./componentPositionMenu/Schemas";
import {Methods    as PositionMenuMethods}       from "./componentPositionMenu/Methods";
import {Examples   as PositionMenuExamples}      from "./componentPositionMenu/examples";
// --------------------------------
import {Component as ComponentElementPositionClass} from "./componentElementPosition";
import {Definition as ElementPositionDefinition} from "./componentElementPosition/Definition";
import {Props as ElementPositionProps} from "./componentElementPosition/Props";
import {Schemas as ElementPositionSchemas} from "./componentElementPosition/Schemas";
import {Methods as ElementPositionMethods} from "./componentElementPosition/Methods";
import {Examples as ElementPositionExamples} from "./componentElementPosition/examples";
// --------------------------------
import {Component as ComponentTooltipClass}       from "./componentTooltip";
import {Definition as TooltipDefinition}         from "./componentTooltip/Definition";
import {Props      as TooltipProps}              from "./componentTooltip/Props";
import {Schemas    as TooltipSchemas}            from "./componentTooltip/Schemas";
import {Methods    as TooltipMethods}            from "./componentTooltip/Methods";
import {Examples   as TooltipExamples}           from "./componentTooltip/examples";
import {Component as ComponentTimerDownClass}     from "./componentTimerDown";
import {Definition as TimerDownDefinition}        from "./componentTimerDown/Definition";
import {Props      as TimerDownProps}             from "./componentTimerDown/Props";
import {Schemas    as TimerDownSchemas}           from "./componentTimerDown/Schemas";
import {Methods    as TimerDownMethods}           from "./componentTimerDown/Methods";
import {Examples   as TimerDownExamples}          from "./componentTimerDown/examples";
// --------------------------------
import {Component as ComponentCollapseClass}      from "./componentCollapse";
import {Definition as CollapseDefinition}        from "./componentCollapse/Definition";
import {Props      as CollapseProps}             from "./componentCollapse/Props";
import {Schemas    as CollapseSchemas}           from "./componentCollapse/Schemas";
import {Methods    as CollapseMethods}           from "./componentCollapse/Methods";
import {Examples   as CollapseExamples}          from "./componentCollapse/examples";
import {Component as ComponentCollapseLineClass} from "./componentCollapseLine";
import {Definition as CollapseLineDefinition}    from "./componentCollapseLine/Definition";
import {Props      as CollapseLineProps}         from "./componentCollapseLine/Props";
import {Schemas    as CollapseLineSchemas}       from "./componentCollapseLine/Schemas";
import {Methods    as CollapseLineMethods}       from "./componentCollapseLine/Methods";
import {Examples   as CollapseLineExamples}      from "./componentCollapseLine/examples";
// --------------------------------
import {Component as ComponentRecyclerViewClass}   from "./componentRecyclerView";
import {Definition as RecyclerViewDefinition}    from "./componentRecyclerView/Definition";
import {Props      as RecyclerViewProps}         from "./componentRecyclerView/Props";
import {Schemas    as RecyclerViewSchemas}      from "./componentRecyclerView/Schemas";
import {Methods    as RecyclerViewMethods}        from "./componentRecyclerView/Methods";
import {Examples   as RecyclerViewExamples}       from "./componentRecyclerView/examples";
// --------------------------------
import {Component as ComponentTabsClass}       from "./componentTabs";
import {Definition as TabsDefinition}          from "./componentTabs/Definition";
import {Props      as TabsProps}               from "./componentTabs/Props";
import {Schemas    as TabsSchemas}              from "./componentTabs/Schemas";
import {Methods    as TabsMethods}              from "./componentTabs/Methods";
import {Examples   as TabsExamples}             from "./componentTabs/examples";
// --------------------------------
import {Component as ComponentValidateClass}     from "./componentValidate";
import {Definition as ValidateDefinition}       from "./componentValidate/Definition";
import {Props      as ValidateProps}            from "./componentValidate/Props";
import {Schemas    as ValidateSchemas}           from "./componentValidate/Schemas";
import {Methods    as ValidateMethods}           from "./componentValidate/Methods";
import {Examples   as ValidateExamples}          from "./componentValidate/examples";
// --------------------------------
import {Component as ComponentErrorIsEmptyClass}   from "./componentErrorIsEmpty";
import {Definition as ErrorIsEmptyDefinition}      from "./componentErrorIsEmpty/Definition";
import {Props      as ErrorIsEmptyProps}           from "./componentErrorIsEmpty/Props";
import {Schemas    as ErrorIsEmptySchemas}         from "./componentErrorIsEmpty/Schemas";
import {Methods    as ErrorIsEmptyMethods}         from "./componentErrorIsEmpty/Methods";
import {Examples   as ErrorIsEmptyExamples}        from "./componentErrorIsEmpty/examples";
// --------------------------------
import {Component as ComponentWebCodeClass}     from "./componentWebCode";
import {Definition as WebCodeDefinition}         from "./componentWebCode/Definition";
import {Props      as WebCodeProps}              from "./componentWebCode/Props";
import {Schemas    as WebCodeSchemas}            from "./componentWebCode/Schemas";
import {Methods    as WebCodeMethods}            from "./componentWebCode/Methods";
import {Examples   as WebCodeExamples}             from "./componentWebCode/examples";
// --------------------------------
import {Component as ComponentCodeMirrorClass} from "./componentCodeMirror";
import {Definition as CodeMirrorDefinition} from "./componentCodeMirror/Definition";
import {Props as CodeMirrorProps} from "./componentCodeMirror/Props";
import {Schemas as CodeMirrorSchemas} from "./componentCodeMirror/Schemas";
import {Methods as CodeMirrorMethods} from "./componentCodeMirror/Methods";
import {Examples as CodeMirrorExamples} from "./componentCodeMirror/examples";
// --------------------------------
import {Component as ComponentConsoleClass} from "./componentConsole";
import {Definition as ConsoleDefinition} from "./componentConsole/Definition";
import {Props as ConsoleProps} from "./componentConsole/Props";
import {Schemas as ConsoleSchemas} from "./componentConsole/Schemas";
import {Methods as ConsoleMethods} from "./componentConsole/Methods";
import {Examples as ConsoleExamples} from "./componentConsole/examples";
// --------------------------------
import {Component as ComponentJsonTreeClass} from "./componentJsonTree";
import {Definition as JsonTreeDefinition} from "./componentJsonTree/Definition";
import {Props as JsonTreeProps} from "./componentJsonTree/Props";
import {Schemas as JsonTreeSchemas} from "./componentJsonTree/Schemas";
import {Methods as JsonTreeMethods} from "./componentJsonTree/Methods";
import {Examples as JsonTreeExamples} from "./componentJsonTree/examples";
// --------------------------------
import {Component as ComponentWindowClass}     from "./componentWindow";
import {Definition as WindowDefinition}         from "./componentWindow/Definition";
import {Props      as WindowProps}              from "./componentWindow/Props";
import {Schemas    as WindowSchemas}            from "./componentWindow/Schemas";
import {Methods    as WindowMethods}            from "./componentWindow/Methods";
import {Examples   as WindowExamples}           from "./componentWindow/examples";
// --------------------------------
import {Component as ComponentWindowConfirmClass}   from "./componentWindowConfirm";
import {Definition as WindowConfirmDefinition}       from "./componentWindowConfirm/Definition";
import {Props      as WindowConfirmProps}            from "./componentWindowConfirm/Props";
import {Schemas    as WindowConfirmSchemas}          from "./componentWindowConfirm/Schemas";
import {Methods    as WindowConfirmMethods}          from "./componentWindowConfirm/Methods";
import {Examples   as WindowConfirmExamples}         from "./componentWindowConfirm/examples";
// --------------------------------
import {Component as ComponentTableClass}        from "./componentTable";
import {Definition as TableDefinition}          from "./componentTable/Definition";
import {Props      as TableProps}               from "./componentTable/Props";
import {Schemas    as TableSchemas}            from "./componentTable/Schemas";
import {Methods    as TableMethods}            from "./componentTable/Methods";
import {Examples   as TableExamples}           from "./componentTable/examples";
// --------------------------------
import {Component as ComponentTableResponsibleClass} from "./componentTableResponsible";
import * as TableEdit from "./componentTableEdit";
import {Definition as TableResponsibleDefinition} from "./componentTableResponsible/Definition";
import {Props as TableResponsibleProps} from "./componentTableResponsible/Props";
import {Schemas as TableResponsibleSchemas} from "./componentTableResponsible/Schemas";
import {Methods as TableResponsibleMethods} from "./componentTableResponsible/Methods";
import {Examples as TableResponsibleExamples} from "./componentTableResponsible/examples";
// --------------------------------
import {Component as ComponentInputCheckBoxClass} from "./componentInputCheckBox";
import {Definition as InputCheckBoxDefinition}    from "./componentInputCheckBox/Definition";
import {Props      as InputCheckBoxProps}         from "./componentInputCheckBox/Props";
import {Schemas    as InputCheckBoxSchemas}       from "./componentInputCheckBox/Schemas";
import {Methods    as InputCheckBoxMethods}       from "./componentInputCheckBox/Methods";
import {Examples   as InputCheckBoxExamples}      from "./componentInputCheckBox/examples";
import {Component as ComponentInputRadioBoxClass} from "./componentInputRadioBox";
import {Definition as InputRadioBoxDefinition} from "./componentInputRadioBox/Definition";
import {Props as InputRadioBoxProps} from "./componentInputRadioBox/Props";
import {Schemas as InputRadioBoxSchemas} from "./componentInputRadioBox/Schemas";
import {Methods as InputRadioBoxMethods} from "./componentInputRadioBox/Methods";
import {Examples as InputRadioBoxExamples} from "./componentInputRadioBox/examples";
import {Component as ComponentInputSelectOptionClass} from "./componentInputSelectOption";
import {Definition as InputSelectOptionDefinition} from "./componentInputSelectOption/Definition";
import {Props as InputSelectOptionProps} from "./componentInputSelectOption/Props";
import {Schemas as InputSelectOptionSchemas} from "./componentInputSelectOption/Schemas";
import {Methods as InputSelectOptionMethods} from "./componentInputSelectOption/Methods";
import {Examples as InputSelectOptionExamples} from "./componentInputSelectOption/examples";
// --------------------------------
import {Component as ComponentInputOtpClass} from "./componentInputOtp";
import {Definition as InputOtpDefinition}    from "./componentInputOtp/Definition";
import {Props      as InputOtpProps}         from "./componentInputOtp/Props";
import {Schemas    as InputOtpSchemas}       from "./componentInputOtp/Schemas";
import {Methods    as InputOtpMethods}       from "./componentInputOtp/Methods";
import {Examples   as InputOtpExamples}       from "./componentInputOtp/examples";
// --------------------------------
import {Component as ComponentInputSimpleClass} from "./componentInputSimple";
import {Definition as InputSimpleDefinition}    from "./componentInputSimple/Definition";
import {Props      as InputSimpleProps}         from "./componentInputSimple/Props";
import {Schemas    as InputSimpleSchemas}       from "./componentInputSimple/Schemas";
import {Methods    as InputSimpleMethods}       from "./componentInputSimple/Methods";
import {Examples   as InputSimpleExamples}      from "./componentInputSimple/examples";
// --------------------------------
import {Component as ComponentInputDescriptionSimpleClass} from "./componentInputDescriptionSimple";
import {Definition as InputDescriptionSimpleDefinition} from "./componentInputDescriptionSimple/Definition";
import {Props as InputDescriptionSimpleProps} from "./componentInputDescriptionSimple/Props";
import {Schemas as InputDescriptionSimpleSchemas} from "./componentInputDescriptionSimple/Schemas";
import {Methods as InputDescriptionSimpleMethods} from "./componentInputDescriptionSimple/Methods";
import {Examples as InputDescriptionSimpleExamples} from "./componentInputDescriptionSimple/examples";
// --------------------------------
import {Component as ComponentInputDescriptionClass} from "./componentInputDescription";
import {Definition as InputDescriptionDefinition} from "./componentInputDescription/Definition";
import {Props as InputDescriptionProps} from "./componentInputDescription/Props";
import {Schemas as InputDescriptionSchemas} from "./componentInputDescription/Schemas";
import {Methods as InputDescriptionMethods} from "./componentInputDescription/Methods";
import {Examples as InputDescriptionExamples} from "./componentInputDescription/examples";
// --------------------------------
import {Component as ComponentInputJsonClass} from "./componentInputJson";
import {Definition as InputJsonDefinition} from "./componentInputJson/Definition";
import {Props as InputJsonProps} from "./componentInputJson/Props";
import {Schemas as InputJsonSchemas} from "./componentInputJson/Schemas";
import {Methods as InputJsonMethods} from "./componentInputJson/Methods";
import {Examples as InputJsonExamples} from "./componentInputJson/examples";
// --------------------------------
import {Component as ComponentInputClass} from "./componentInput";
import {Definition as InputDefinition}    from "./componentInput/Definition";
import {Props      as InputProps}         from "./componentInput/Props";
import {Schemas    as InputSchemas}       from "./componentInput/Schemas";
import {Methods    as InputMethods}        from "./componentInput/Methods";
import {Examples   as InputExamples}       from "./componentInput/examples";
import {Component as ComponentInputGroupClass} from "./componentInputGroup";
import {Definition as InputGroupDefinition} from "./componentInputGroup/Definition";
import {Props as InputGroupProps} from "./componentInputGroup/Props";
import {Schemas as InputGroupSchemas} from "./componentInputGroup/Schemas";
import {Methods as InputGroupMethods} from "./componentInputGroup/Methods";
import {Examples as InputGroupExamples} from "./componentInputGroup/examples";
import {Component as ComponentFormClass} from "./componentForm";
import {Definition as FormDefinition} from "./componentForm/Definition";
import {Props as FormProps} from "./componentForm/Props";
import {Schemas as FormSchemas} from "./componentForm/Schemas";
import {Methods as FormMethods} from "./componentForm/Methods";
import {Examples as FormExamples} from "./componentForm/examples";
import {Component as ComponentCustomFormClass} from "./componentCustomForm";
import {Definition as CustomFormDefinition} from "./componentCustomForm/Definition";
import {Props as CustomFormProps} from "./componentCustomForm/Props";
import {Schemas as CustomFormSchemas} from "./componentCustomForm/Schemas";
import {Methods as CustomFormMethods} from "./componentCustomForm/Methods";
import {Examples as CustomFormExamples} from "./componentCustomForm/examples";
import {Component as ComponentWidgetClass} from "./componentWidget";
import {Definition as WidgetDefinition} from "./componentWidget/Definition";
import {Props as WidgetProps} from "./componentWidget/Props";
import {Schemas as WidgetSchemas} from "./componentWidget/Schemas";
import {Methods as WidgetMethods} from "./componentWidget/Methods";
import {Examples as WidgetExamples} from "./componentWidget/examples";
import {Component as ComponentIframeClass} from "./componentIframe";
import {Definition as IframeDefinition} from "./componentIframe/Definition";
import {Props as IframeProps} from "./componentIframe/Props";
import {Schemas as IframeSchemas} from "./componentIframe/Schemas";
import {Methods as IframeMethods} from "./componentIframe/Methods";
import {Examples as IframeExamples} from "./componentIframe/examples";
// --------------------------------
import {Component as ComponentInputPriceClass} from "./componentInputPrice";
import {Definition as InputPriceDefinition}    from "./componentInputPrice/Definition";
import {Props      as InputPriceProps}         from "./componentInputPrice/Props";
import {Schemas    as InputPriceSchemas}       from "./componentInputPrice/Schemas";
import {Methods    as InputPriceMethods}       from "./componentInputPrice/Methods";
import {Examples   as InputPriceExamples}      from "./componentInputPrice/examples";
// --------------------------------
import {Component as ComponentInputPasswordClass} from "./componentInputPassword";
import {Definition as InputPasswordDefinition}    from "./componentInputPassword/Definition";
import {Props      as InputPasswordProps}         from "./componentInputPassword/Props";
import {Schemas    as InputPasswordSchemas}       from "./componentInputPassword/Schemas";
import {Methods    as InputPasswordMethods}       from "./componentInputPassword/Methods";
import {Examples   as InputPasswordExamples}      from "./componentInputPassword/examples";
// --------------------------------
import {Component as ComponentInputEmailClass} from "./componentInputEmail";
import {Definition as InputEmailDefinition}    from "./componentInputEmail/Definition";
import {Props      as InputEmailProps}         from "./componentInputEmail/Props";
import {Schemas    as InputEmailSchemas}       from "./componentInputEmail/Schemas";
import {Methods    as InputEmailMethods}       from "./componentInputEmail/Methods";
import {Examples   as InputEmailExamples}      from "./componentInputEmail/examples";
import {Component as ComponentInputSizeClass} from "./componentInputSize";
import {Definition as InputSizeDefinition}    from "./componentInputSize/Definition";
import {Props      as InputSizeProps}         from "./componentInputSize/Props";
import {Schemas    as InputSizeSchemas}       from "./componentInputSize/Schemas";
import {Methods    as InputSizeMethods}       from "./componentInputSize/Methods";
import {Examples   as InputSizeExamples}      from "./componentInputSize/examples";
import {Component as ComponentInputPhoneClass} from "./componentInputPhone";
import {Definition as InputPhoneDefinition}    from "./componentInputPhone/Definition";
import {Props      as InputPhoneProps}         from "./componentInputPhone/Props";
import {Schemas    as InputPhoneSchemas}       from "./componentInputPhone/Schemas";
import {Methods    as InputPhoneMethods}       from "./componentInputPhone/Methods";
import {Examples   as InputPhoneExamples}      from "./componentInputPhone/examples";
import {Component as ComponentInputFileClass} from "./componentInputFile";
import {Definition as InputFileDefinition}    from "./componentInputFile/Definition";
import {Props      as InputFileProps}         from "./componentInputFile/Props";
import {Schemas    as InputFileSchemas}       from "./componentInputFile/Schemas";
import {Methods    as InputFileMethods}       from "./componentInputFile/Methods";
import {Examples   as InputFileExamples}      from "./componentInputFile/examples";
import {Component as ComponentInputColorClass} from "./componentInputColor";
import {Definition as InputColorDefinition}    from "./componentInputColor/Definition";
import {Props      as InputColorProps}         from "./componentInputColor/Props";
import {Schemas    as InputColorSchemas}       from "./componentInputColor/Schemas";
import {Methods    as InputColorMethods}       from "./componentInputColor/Methods";
import {Examples   as InputColorExamples}      from "./componentInputColor/examples";
// --------------------------------
import {Component as ComponentSelectCustomSimpleClass} from "./componentSelectCustomSimple";
import {Definition as SelectCustomSimpleDefinition}    from "./componentSelectCustomSimple/Definition";
import {Props      as SelectCustomSimpleProps}         from "./componentSelectCustomSimple/Props";
import {Schemas    as SelectCustomSimpleSchemas}       from "./componentSelectCustomSimple/Schemas";
import {Methods    as SelectCustomSimpleMethods}       from "./componentSelectCustomSimple/Methods";
import {Examples   as SelectCustomSimpleExamples}      from "./componentSelectCustomSimple/examples";
// --------------------------------
import {Component as ComponentInputAgreementCheckBoxClass} from "./componentInputAgreementCheckBox";
import {Definition as InputAgreementCheckBoxDefinition}    from "./componentInputAgreementCheckBox/Definition";
import {Props      as InputAgreementCheckBoxProps}         from "./componentInputAgreementCheckBox/Props";
import {Schemas    as InputAgreementCheckBoxSchemas}       from "./componentInputAgreementCheckBox/Schemas";
import {Methods    as InputAgreementCheckBoxMethods}       from "./componentInputAgreementCheckBox/Methods";
import {Examples   as InputAgreementCheckBoxExamples}      from "./componentInputAgreementCheckBox/examples";
// --------------------------------
import {Component as ComponentDraggableOrdersYClass} from "./componentDraggableOrdersY";
import {Definition as DraggableOrdersYDefinition}    from "./componentDraggableOrdersY/Definition";
import {Props      as DraggableOrdersYProps}         from "./componentDraggableOrdersY/Props";
import {Schemas    as DraggableOrdersYSchemas}       from "./componentDraggableOrdersY/Schemas";
import {Methods    as DraggableOrdersYMethods}       from "./componentDraggableOrdersY/Methods";
import {Examples   as DraggableOrdersYExamples}      from "./componentDraggableOrdersY/examples";
// --------------------------------
import {Component as ComponentListSelectedScrollerClass} from "./componentListSelectedScroller";
import {Definition as ListSelectedScrollerDefinition}    from "./componentListSelectedScroller/Definition";
import {Props      as ListSelectedScrollerProps}         from "./componentListSelectedScroller/Props";
import {Schemas    as ListSelectedScrollerSchemas}       from "./componentListSelectedScroller/Schemas";
import {Methods    as ListSelectedScrollerMethods}       from "./componentListSelectedScroller/Methods";
import {Examples   as ListSelectedScrollerExamples}      from "./componentListSelectedScroller/examples";
// --------------------------------
import {Component as ComponentInputListSelectorClass} from "./componentInputListSelector";
import {Definition as InputListSelectorDefinition}    from "./componentInputListSelector/Definition";
import {Props      as InputListSelectorProps}         from "./componentInputListSelector/Props";
import {Schemas    as InputListSelectorSchemas}       from "./componentInputListSelector/Schemas";
import {Methods    as InputListSelectorMethods}       from "./componentInputListSelector/Methods";
import {Examples   as InputListSelectorExamples}      from "./componentInputListSelector/examples";
// --------------------------------
import {Component as ComponentLoadingClass}      from "./componentLoading";
import {Definition as LoadingDefinition}        from "./componentLoading/Definition";
import {Props      as LoadingProps}             from "./componentLoading/Props";
import {Schemas    as LoadingSchemas}           from "./componentLoading/Schemas";
import {Methods    as LoadingMethods}           from "./componentLoading/Methods";
import {Examples   as LoadingExamples}          from "./componentLoading/examples";
// --------------------------------
import {Component as ComponentSidebarClass}      from "./componentSidebar";
import {Definition as SidebarDefinition}        from "./componentSidebar/Definition";
import {Props      as SidebarProps}             from "./componentSidebar/Props";
import {Schemas    as SidebarSchemas}           from "./componentSidebar/Schemas";
import {Methods    as SidebarMethods}           from "./componentSidebar/Methods";
import {Examples   as SidebarExamples}          from "./componentSidebar/examples";
// --------------------------------
import {Component as ComponentMouseScrollerClass}      from "./componentMouseScroller";
import {Definition as MouseScrollerDefinition}        from "./componentMouseScroller/Definition";
import {Props      as MouseScrollerProps}             from "./componentMouseScroller/Props";
import {Schemas    as MouseScrollerSchemas}           from "./componentMouseScroller/Schemas";
import {Methods    as MouseScrollerMethods}           from "./componentMouseScroller/Methods";
import {Examples   as MouseScrollerExamples}          from "./componentMouseScroller/examples";
import * as Workflow from "./componentWorkflow";
import * as InputAcl from "./componentInputAcl";
import * as InputDate from "./componentInputDate";
import * as InputColorSimple from "./componentInputColorSimple";
import * as InputIcon from "./componentInputIcon";
import * as QrCode from "./componentQrCode";
import * as CameraQrCodeReader from "./componentCameraQrCodeReader";
import * as UploadQrCodeReader from "./componentUploadQrCodeReader";
import * as QrCodeReader from "./componentQrCodeReader";
import * as CardViewInfo from "./componentCardViewInfo";
import * as CardRowInfo from "./componentCardRowInfo";
import * as CardViewClicable from "./componentCardViewClicable";
import * as ComponentBreadcrumb from "./componentBreadcrumb";
import * as ComponentBreadcrumbWithArrow from "./componentBreadcrumbWithArrow";
import * as ComponentBreadcrumbShadow from "./componentBreadcrumbShadow";
import * as ComponentMenuMore from "./componentMenuMore";
import * as ComponentPageHeader from "./componentPageHeader";
import * as ComponentPageCardInfo from "./componentPageCardInfo";
import * as ComponentPage from "./componentPage";
import * as ComponentEffective from "./componentEffective";
import * as ComponentEffectChange from "./componentEffectChange";
import * as ComponentLayout from "./componentLayout";
import * as ComponentElementCreator from "./componentElementCreator";
import * as ComponentLayoutCreator from "./componentLayoutCreator";
import * as ComponentStyles from "./componentStyles";
import * as ComponentPageSetting from "./componentPageSetting";


// ثبت ComponentIcon در Component Manager
CoreComponents.ComponentManager.register({
    definition:  IconDefinition,
    props:       IconProps,
    schemas:     IconSchemas,
    methods:     IconMethods,
    examples:    IconExamples,
    constructor: ComponentIconClass as any,
});


// ثبت ComponentButton در Component Manager
CoreComponents.ComponentManager.register({
    definition:  ButtonDefinition,
    props:       ButtonProps,
    schemas:     ButtonSchemas,
    methods:     ButtonMethods,
    examples:    ButtonExamples,
    constructor: ComponentButtonClass as any,
});

// Register ComponentButtonRound in Component Manager
CoreComponents.ComponentManager.register({
    definition: ButtonRoundDefinition,
    props: ButtonRoundProps,
    schemas: ButtonRoundSchemas,
    methods: ButtonRoundMethods,
    examples: ButtonRoundExamples,
    constructor: ComponentButtonRoundClass as any,
});

CoreComponents.ComponentManager.register({
    definition: TitleMagnificDefinition,
    props: TitleMagnificProps,
    schemas: TitleMagnificSchemas,
    methods: TitleMagnificMethods,
    examples: TitleMagnificExamples,
    constructor: ComponentTitleMagnificClass as any,
});


// ثبت ComponentStructure در Component Manager
CoreComponents.ComponentManager.register({
    definition:  StructureDefinition,
    props:       StructureProps,
    schemas:     StructureSchemas,
    methods:     StructureMethods,
    examples:    StructureExamples,
    constructor: ComponentStructureClass as any,
});


// ثبت ComponentMessages در Component Manager
CoreComponents.ComponentManager.register({
    definition:  MessagesDefinition,
    props:       MessagesProps,
    schemas:     MessagesSchemas,
    methods:     MessagesMethods,
    examples:    MessagesExamples,
    constructor: ComponentMessagesClass as any,
});


// ثبت ComponentBorder در Component Manager
CoreComponents.ComponentManager.register({
    definition:  BorderDefinition,
    props:       BorderProps,
    schemas:     BorderSchemas,
    methods:     BorderMethods,
    examples:    BorderExamples,
    constructor: ComponentBorderClass as any,
});


// ثبت ComponentLabel در Component Manager (Plan 13.1.0)
CoreComponents.ComponentManager.register({
    definition:  LabelDefinition,
    props:       LabelProps,
    schemas:     LabelSchemas,
    methods:     LabelMethods,
    examples:    LabelExamples,
    constructor: ComponentLabelClass as any,
});


// ثبت ComponentFloatMenu در Component Manager
CoreComponents.ComponentManager.register({
    definition:  FloatMenuDefinition,
    props:       FloatMenuProps,
    schemas:     FloatMenuSchemas,
    methods:     FloatMenuMethods,
    examples:    FloatMenuExamples,
    constructor: ComponentFloatMenuClass as any,
});


// ثبت ComponentPositionMenu در Component Manager
CoreComponents.ComponentManager.register({
    definition:  PositionMenuDefinition,
    props:       PositionMenuProps,
    schemas:     PositionMenuSchemas,
    methods:     PositionMenuMethods,
    examples:    PositionMenuExamples,
    constructor: ComponentPositionMenuClass as any,
});


// ثبت ComponentTooltip در Component Manager (Plan 14.1.0)
CoreComponents.ComponentManager.register({
    definition:  TooltipDefinition,
    props:       TooltipProps,
    schemas:     TooltipSchemas,
    methods:     TooltipMethods,
    examples:    TooltipExamples,
    constructor: ComponentTooltipClass as any,
});


// ثبت ComponentCollapse در Component Manager (Plan 15.1.0)
CoreComponents.ComponentManager.register({
    definition:  CollapseDefinition,
    props:       CollapseProps,
    schemas:     CollapseSchemas,
    methods:     CollapseMethods,
    examples:    CollapseExamples,
    constructor: ComponentCollapseClass as any,
});


// Register ComponentCollapseLine (Plan 48.1.0)
CoreComponents.ComponentManager.register({
    definition:  CollapseLineDefinition,
    props:       CollapseLineProps,
    schemas:     CollapseLineSchemas,
    methods:     CollapseLineMethods,
    examples:    CollapseLineExamples,
    constructor: ComponentCollapseLineClass as any,
});


// ثبت ComponentRecyclerView در Component Manager (Plan 15.1.0)
CoreComponents.ComponentManager.register({
    definition:  RecyclerViewDefinition,
    props:       RecyclerViewProps,
    schemas:     RecyclerViewSchemas,
    methods:     RecyclerViewMethods,
    examples:    RecyclerViewExamples,
    constructor: ComponentRecyclerViewClass as any,
});


// ثبت ComponentTabs در Component Manager (Plan 15.1.0)
CoreComponents.ComponentManager.register({
    definition:  TabsDefinition,
    props:       TabsProps,
    schemas:     TabsSchemas,
    methods:     TabsMethods,
    examples:    TabsExamples,
    constructor: ComponentTabsClass as any,
});


// ثبت ComponentValidate در Component Manager (Plan 15.1.0)
CoreComponents.ComponentManager.register({
    definition:  ValidateDefinition,
    props:       ValidateProps,
    schemas:     ValidateSchemas,
    methods:     ValidateMethods,
    examples:    ValidateExamples,
    constructor: ComponentValidateClass as any,
});


// ثبت ComponentErrorIsEmpty در Component Manager
CoreComponents.ComponentManager.register({
    definition:  ErrorIsEmptyDefinition,
    props:       ErrorIsEmptyProps,
    schemas:     ErrorIsEmptySchemas,
    methods:     ErrorIsEmptyMethods,
    examples:    ErrorIsEmptyExamples,
    constructor: ComponentErrorIsEmptyClass as any,
});


// ثبت ComponentWebCode در Component Manager
CoreComponents.ComponentManager.register({
    definition:  WebCodeDefinition,
    props:       WebCodeProps,
    schemas:     WebCodeSchemas,
    methods:     WebCodeMethods,
    examples:    WebCodeExamples,
    constructor: ComponentWebCodeClass as any,
});


// ثبت ComponentCodeMirror در Component Manager
CoreComponents.ComponentManager.register({
    definition:  CodeMirrorDefinition,
    props:       CodeMirrorProps,
    schemas:     CodeMirrorSchemas,
    methods:     CodeMirrorMethods,
    examples:    CodeMirrorExamples,
    constructor: ComponentCodeMirrorClass as any,
});

// Register ComponentConsole in Component Manager.
CoreComponents.ComponentManager.register({
    definition:  ConsoleDefinition,
    props:       ConsoleProps,
    schemas:     ConsoleSchemas,
    methods:     ConsoleMethods,
    examples:    ConsoleExamples,
    constructor: ComponentConsoleClass as any,
});

// Register ComponentJsonTree in Component Manager.
CoreComponents.ComponentManager.register({
    definition:  JsonTreeDefinition,
    props:       JsonTreeProps,
    schemas:     JsonTreeSchemas,
    methods:     JsonTreeMethods,
    examples:    JsonTreeExamples,
    constructor: ComponentJsonTreeClass as any,
});


// ثبت ComponentWindow در Component Manager
CoreComponents.ComponentManager.register({
    definition:  WindowDefinition,
    props:       WindowProps,
    schemas:     WindowSchemas,
    methods:     WindowMethods,
    examples:    WindowExamples,
    constructor: ComponentWindowClass as any,
});


// ثبت ComponentWindowConfirm در Component Manager
CoreComponents.ComponentManager.register({
    definition:  WindowConfirmDefinition,
    props:       WindowConfirmProps,
    schemas:     WindowConfirmSchemas,
    methods:     WindowConfirmMethods,
    examples:    WindowConfirmExamples,
    constructor: ComponentWindowConfirmClass as any,
});


// ثبت ComponentTable در Component Manager
CoreComponents.ComponentManager.register({
    definition:  TableDefinition,
    props:       TableProps,
    schemas:     TableSchemas,
    methods:     TableMethods,
    examples:    TableExamples,
    constructor: ComponentTableClass as any,
});

CoreComponents.ComponentManager.register({
    definition:  TableResponsibleDefinition,
    props:       TableResponsibleProps,
    schemas:     TableResponsibleSchemas,
    methods:     TableResponsibleMethods,
    examples:    TableResponsibleExamples,
    constructor: ComponentTableResponsibleClass as any,
});


// ثبت ComponentInputCheckBox در Component Manager
CoreComponents.ComponentManager.register({
    definition: TableEdit.Definition,
    props: TableEdit.Props,
    schemas: TableEdit.Schemas,
    methods: TableEdit.Methods,
    examples: TableEdit.Examples,
    constructor: TableEdit.Component as any,
});

CoreComponents.ComponentManager.register({
    definition:  InputCheckBoxDefinition,
    props:       InputCheckBoxProps,
    schemas:     InputCheckBoxSchemas,
    methods:     InputCheckBoxMethods,
    examples:    InputCheckBoxExamples,
    constructor: ComponentInputCheckBoxClass as any,
});

CoreComponents.ComponentManager.register({
    definition: InputRadioBoxDefinition,
    props: InputRadioBoxProps,
    schemas: InputRadioBoxSchemas,
    methods: InputRadioBoxMethods,
    examples: InputRadioBoxExamples as any,
    constructor: ComponentInputRadioBoxClass as any,
});

CoreComponents.ComponentManager.register({
    definition: InputSelectOptionDefinition,
    props: InputSelectOptionProps,
    schemas: InputSelectOptionSchemas,
    methods: InputSelectOptionMethods,
    examples: InputSelectOptionExamples,
    constructor: ComponentInputSelectOptionClass as any,
});

CoreComponents.ComponentManager.register({
    definition: ElementPositionDefinition,
    props: ElementPositionProps,
    schemas: ElementPositionSchemas,
    methods: ElementPositionMethods,
    examples: ElementPositionExamples as any,
    constructor: ComponentElementPositionClass as any,
});

CoreComponents.ComponentManager.register({
    definition:  InputOtpDefinition,
    props:       InputOtpProps,
    schemas:     InputOtpSchemas,
    methods:     InputOtpMethods,
    examples:    InputOtpExamples,
    constructor: ComponentInputOtpClass as any,
});

CoreComponents.ComponentManager.register({
    definition:  InputSimpleDefinition,
    props:       InputSimpleProps,
    schemas:     InputSimpleSchemas,
    methods:     InputSimpleMethods,
    examples:    InputSimpleExamples,
    constructor: ComponentInputSimpleClass as any,
});

CoreComponents.ComponentManager.register({
    definition: InputDescriptionSimpleDefinition,
    props: InputDescriptionSimpleProps,
    schemas: InputDescriptionSimpleSchemas,
    methods: InputDescriptionSimpleMethods,
    examples: InputDescriptionSimpleExamples,
    constructor: ComponentInputDescriptionSimpleClass as any,
});

CoreComponents.ComponentManager.register({
    definition: InputDescriptionDefinition,
    props: InputDescriptionProps,
    schemas: InputDescriptionSchemas,
    methods: InputDescriptionMethods,
    examples: InputDescriptionExamples,
    constructor: ComponentInputDescriptionClass as any,
});

CoreComponents.ComponentManager.register({
    definition: InputJsonDefinition,
    props: InputJsonProps,
    schemas: InputJsonSchemas,
    methods: InputJsonMethods,
    examples: InputJsonExamples,
    constructor: ComponentInputJsonClass as any,
});

CoreComponents.ComponentManager.register({
    definition:  InputDefinition,
    props:       InputProps,
    schemas:     InputSchemas,
    methods:     InputMethods,
    examples:    InputExamples,
    constructor: ComponentInputClass as any,
});

CoreComponents.ComponentManager.register({
    definition: InputGroupDefinition,
    props: InputGroupProps,
    schemas: InputGroupSchemas,
    methods: InputGroupMethods,
    examples: InputGroupExamples,
    constructor: ComponentInputGroupClass as any,
});

CoreComponents.ComponentManager.register({
    definition: FormDefinition,
    props: FormProps,
    schemas: FormSchemas,
    methods: FormMethods,
    examples: FormExamples,
    constructor: ComponentFormClass as any,
});

CoreComponents.ComponentManager.register({
    definition: CustomFormDefinition,
    props: CustomFormProps,
    schemas: CustomFormSchemas,
    methods: CustomFormMethods,
    examples: CustomFormExamples,
    constructor: ComponentCustomFormClass as any,
});

CoreComponents.ComponentManager.register({
    definition: WidgetDefinition,
    props: WidgetProps,
    schemas: WidgetSchemas,
    methods: WidgetMethods,
    examples: WidgetExamples,
    constructor: ComponentWidgetClass as any,
});

CoreComponents.ComponentManager.register({
    definition: IframeDefinition,
    props: IframeProps,
    schemas: IframeSchemas,
    methods: IframeMethods,
    examples: IframeExamples,
    constructor: ComponentIframeClass as any,
});

CoreComponents.ComponentManager.register({
    definition:  InputPriceDefinition,
    props:       InputPriceProps,
    schemas:     InputPriceSchemas,
    methods:     InputPriceMethods,
    examples:    InputPriceExamples,
    constructor: ComponentInputPriceClass as any,
});

CoreComponents.ComponentManager.register({
    definition:  InputPasswordDefinition,
    props:       InputPasswordProps,
    schemas:     InputPasswordSchemas,
    methods:     InputPasswordMethods,
    examples:    InputPasswordExamples,
    constructor: ComponentInputPasswordClass as any,
});

CoreComponents.ComponentManager.register({
    definition:  InputEmailDefinition,
    props:       InputEmailProps,
    schemas:     InputEmailSchemas,
    methods:     InputEmailMethods,
    examples:    InputEmailExamples,
    constructor: ComponentInputEmailClass as any,
});

CoreComponents.ComponentManager.register({
    definition:  InputSizeDefinition,
    props:       InputSizeProps,
    schemas:     InputSizeSchemas,
    methods:     InputSizeMethods,
    examples:    InputSizeExamples,
    constructor: ComponentInputSizeClass as any,
});

CoreComponents.ComponentManager.register({
    definition:  InputPhoneDefinition,
    props:       InputPhoneProps,
    schemas:     InputPhoneSchemas,
    methods:     InputPhoneMethods,
    examples:    InputPhoneExamples,
    constructor: ComponentInputPhoneClass as any,
});

CoreComponents.ComponentManager.register({
    definition:  InputFileDefinition,
    props:       InputFileProps,
    schemas:     InputFileSchemas,
    methods:     InputFileMethods,
    examples:    InputFileExamples,
    constructor: ComponentInputFileClass as any,
});

CoreComponents.ComponentManager.register({
    definition: InputAcl.Definition,
    props: InputAcl.Props,
    schemas: InputAcl.Schemas,
    methods: InputAcl.Methods,
    examples: InputAcl.Examples,
    constructor: InputAcl.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: InputDate.Definition,
    props: InputDate.Props,
    schemas: InputDate.Schemas,
    methods: InputDate.Methods,
    examples: InputDate.Examples,
    constructor: InputDate.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: InputColorSimple.Definition,
    props: InputColorSimple.Props,
    schemas: InputColorSimple.Schemas,
    methods: InputColorSimple.Methods,
    examples: InputColorSimple.Examples,
    constructor: InputColorSimple.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: InputIcon.Definition,
    props: InputIcon.Props,
    schemas: InputIcon.Schemas,
    methods: InputIcon.Methods,
    examples: InputIcon.Examples,
    constructor: InputIcon.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: QrCode.Definition,
    props: QrCode.Props,
    schemas: QrCode.Schemas,
    methods: QrCode.Methods,
    examples: QrCode.Examples,
    constructor: QrCode.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: CameraQrCodeReader.Definition,
    props: CameraQrCodeReader.Props,
    schemas: CameraQrCodeReader.Schemas,
    methods: CameraQrCodeReader.Methods,
    examples: CameraQrCodeReader.Examples,
    constructor: CameraQrCodeReader.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: UploadQrCodeReader.Definition,
    props: UploadQrCodeReader.Props,
    schemas: UploadQrCodeReader.Schemas,
    methods: UploadQrCodeReader.Methods,
    examples: UploadQrCodeReader.Examples,
    constructor: UploadQrCodeReader.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: QrCodeReader.Definition,
    props: QrCodeReader.Props,
    schemas: QrCodeReader.Schemas,
    methods: QrCodeReader.Methods,
    examples: QrCodeReader.Examples,
    constructor: QrCodeReader.Component as any,
});

CoreComponents.ComponentManager.register({
    definition:  InputColorDefinition,
    props:       InputColorProps,
    schemas:     InputColorSchemas,
    methods:     InputColorMethods,
    examples:    InputColorExamples,
    constructor: ComponentInputColorClass as any,
});

CoreComponents.ComponentManager.register({
    definition:  SelectCustomSimpleDefinition,
    props:       SelectCustomSimpleProps,
    schemas:     SelectCustomSimpleSchemas,
    methods:     SelectCustomSimpleMethods,
    examples:    SelectCustomSimpleExamples,
    constructor: ComponentSelectCustomSimpleClass as any,
});


// ثبت ComponentInputAgreementCheckBox در Component Manager
CoreComponents.ComponentManager.register({
    definition:  InputAgreementCheckBoxDefinition,
    props:       InputAgreementCheckBoxProps,
    schemas:     InputAgreementCheckBoxSchemas,
    methods:     InputAgreementCheckBoxMethods,
    examples:    InputAgreementCheckBoxExamples,
    constructor: ComponentInputAgreementCheckBoxClass as any,
});


// ثبت ComponentDraggableOrdersY در Component Manager
CoreComponents.ComponentManager.register({
    definition:  DraggableOrdersYDefinition,
    props:       DraggableOrdersYProps,
    schemas:     DraggableOrdersYSchemas,
    methods:     DraggableOrdersYMethods,
    examples:    DraggableOrdersYExamples,
    constructor: ComponentDraggableOrdersYClass as any,
});


// ثبت ComponentListSelectedScroller در Component Manager
CoreComponents.ComponentManager.register({
    definition:  ListSelectedScrollerDefinition,
    props:       ListSelectedScrollerProps,
    schemas:     ListSelectedScrollerSchemas,
    methods:     ListSelectedScrollerMethods,
    examples:    ListSelectedScrollerExamples,
    constructor: ComponentListSelectedScrollerClass as any,
});


// ثبت ComponentInputListSelector در Component Manager
CoreComponents.ComponentManager.register({
    definition:  InputListSelectorDefinition,
    props:       InputListSelectorProps,
    schemas:     InputListSelectorSchemas,
    methods:     InputListSelectorMethods,
    examples:    InputListSelectorExamples,
    constructor: ComponentInputListSelectorClass as any,
});


// ثبت ComponentLoading در Component Manager
CoreComponents.ComponentManager.register({
    definition:  LoadingDefinition,
    props:       LoadingProps,
    schemas:     LoadingSchemas,
    methods:     LoadingMethods,
    examples:    LoadingExamples,
    constructor: ComponentLoadingClass as any,
});


// ثبت ComponentSidebar در Component Manager
CoreComponents.ComponentManager.register({
    definition:  SidebarDefinition,
    props:       SidebarProps,
    schemas:     SidebarSchemas,
    methods:     SidebarMethods,
    examples:    SidebarExamples,
    constructor: ComponentSidebarClass as any,
});


// ثبت ComponentMouseScroller در Component Manager
CoreComponents.ComponentManager.register({
    definition:  MouseScrollerDefinition,
    props:       MouseScrollerProps,
    schemas:     MouseScrollerSchemas,
    methods:     MouseScrollerMethods,
    examples:    MouseScrollerExamples,
    constructor: ComponentMouseScrollerClass as any,
});


CoreComponents.ComponentManager.register({
    definition: TimerDownDefinition,
    props: TimerDownProps,
    schemas: TimerDownSchemas,
    methods: TimerDownMethods,
    examples: TimerDownExamples,
    constructor: ComponentTimerDownClass as any,
});

CoreComponents.ComponentManager.register({
    definition: CardViewInfo.Definition,
    props: CardViewInfo.Props,
    schemas: CardViewInfo.Schemas,
    methods: CardViewInfo.Methods,
    examples: CardViewInfo.Examples,
    constructor: CardViewInfo.Component as any,
});
CoreComponents.ComponentManager.register({
    definition: CardRowInfo.Definition,
    props: CardRowInfo.Props,
    schemas: CardRowInfo.Schemas,
    methods: CardRowInfo.Methods,
    examples: CardRowInfo.Examples,
    constructor: CardRowInfo.Component as any,
});
CoreComponents.ComponentManager.register({
    definition: CardViewClicable.Definition,
    props: CardViewClicable.Props,
    schemas: CardViewClicable.Schemas,
    methods: CardViewClicable.Methods,
    examples: CardViewClicable.Examples,
    constructor: CardViewClicable.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: ComponentBreadcrumb.Definition,
    props: ComponentBreadcrumb.Props,
    schemas: ComponentBreadcrumb.Schemas,
    methods: ComponentBreadcrumb.Methods,
    examples: ComponentBreadcrumb.Examples,
    constructor: ComponentBreadcrumb.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: ComponentBreadcrumbWithArrow.Definition,
    props: ComponentBreadcrumbWithArrow.Props,
    schemas: ComponentBreadcrumbWithArrow.Schemas,
    methods: ComponentBreadcrumbWithArrow.Methods,
    examples: ComponentBreadcrumbWithArrow.Examples,
    constructor: ComponentBreadcrumbWithArrow.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: ComponentBreadcrumbShadow.Definition,
    props: ComponentBreadcrumbShadow.Props,
    schemas: ComponentBreadcrumbShadow.Schemas,
    methods: ComponentBreadcrumbShadow.Methods,
    examples: ComponentBreadcrumbShadow.Examples,
    constructor: ComponentBreadcrumbShadow.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: ComponentMenuMore.Definition,
    props: ComponentMenuMore.Props,
    schemas: ComponentMenuMore.Schemas,
    methods: ComponentMenuMore.Methods,
    examples: ComponentMenuMore.Examples,
    constructor: ComponentMenuMore.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: ComponentPageHeader.Definition,
    props: ComponentPageHeader.Props,
    schemas: ComponentPageHeader.Schemas,
    methods: ComponentPageHeader.Methods,
    examples: ComponentPageHeader.Examples,
    constructor: ComponentPageHeader.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: ComponentPageCardInfo.Definition,
    props: ComponentPageCardInfo.Props,
    schemas: ComponentPageCardInfo.Schemas,
    methods: ComponentPageCardInfo.Methods,
    examples: ComponentPageCardInfo.Examples,
    constructor: ComponentPageCardInfo.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: ComponentPage.Definition,
    props: ComponentPage.Props,
    schemas: ComponentPage.Schemas,
    methods: ComponentPage.Methods,
    examples: ComponentPage.Examples,
    constructor: ComponentPage.Component as any,
});

export * as ComponentStructure   from "./componentStructure";
export * as ComponentIcon        from "./componentIcon";
export * as ComponentButton      from "./componentButton";
export * as ComponentButtonRound from "./componentButtonRound";
export * as ComponentTitleMagnific from "./componentTitleMagnific";
export * as ComponentMessages    from "./componentMessages";
export * as ComponentBorder      from "./componentBorder";
export * as ComponentLabel       from "./componentLabel";
export * as ComponentFloatMenu   from "./componentFloatMenu";
export * as ComponentPositionMenu from "./componentPositionMenu";
export * as ComponentElementPosition from "./componentElementPosition";
export * as ComponentTooltip     from "./componentTooltip";
export * as ComponentTimerDown   from "./componentTimerDown";
export * as ComponentCollapse    from "./componentCollapse";
export * as ComponentCollapseLine from "./componentCollapseLine";
export * as ComponentRecyclerView from "./componentRecyclerView";
export * as ComponentTabs       from "./componentTabs";
export * as ComponentValidate   from "./componentValidate";
export * as ComponentErrorIsEmpty from "./componentErrorIsEmpty";
export * as ComponentWebCode     from "./componentWebCode";
export * as ComponentCodeMirror from "./componentCodeMirror";
export * as ComponentConsole from "./componentConsole";
export * as ComponentJsonTree from "./componentJsonTree";
export * as ComponentWindow      from "./componentWindow";
export * as ComponentWindowConfirm from "./componentWindowConfirm";
export * as ComponentTable       from "./componentTable";
export * as ComponentTableResponsible from "./componentTableResponsible";
export * as ComponentTableEdit from "./componentTableEdit";
export * as ComponentInputCheckBox from "./componentInputCheckBox";
export * as ComponentInputRadioBox from "./componentInputRadioBox";
export * as ComponentInputSelectOption from "./componentInputSelectOption";
export * as ComponentInputOtp from "./componentInputOtp";
export * as ComponentInputSimple from "./componentInputSimple";
export * as ComponentInputDescriptionSimple from "./componentInputDescriptionSimple";
export * as ComponentInputDescription from "./componentInputDescription";
export * as ComponentInputJson from "./componentInputJson";
export * as ComponentInput from "./componentInput";
export * as ComponentInputGroup from "./componentInputGroup";
export * as ComponentForm from "./componentForm";
export * as ComponentCustomForm from "./componentCustomForm";
export * as ComponentWidget from "./componentWidget";
export * as ComponentIframe from "./componentIframe";
export * as ComponentInputPrice from "./componentInputPrice";
export * as ComponentInputPassword from "./componentInputPassword";
export * as ComponentInputEmail from "./componentInputEmail";
export * as ComponentInputSize from "./componentInputSize";
export * as ComponentInputPhone from "./componentInputPhone";
export * as ComponentInputColor from "./componentInputColor";
export * as ComponentInputFile from "./componentInputFile";
export * as ComponentSelectCustomSimple from "./componentSelectCustomSimple";
export * as ComponentInputAgreementCheckBox from "./componentInputAgreementCheckBox";
export * as ComponentDraggableOrdersY from "./componentDraggableOrdersY";
export * as ComponentListSelectedScroller from "./componentListSelectedScroller";
export * as ComponentInputListSelector from "./componentInputListSelector";
export * as ComponentInputAcl from "./componentInputAcl";
export * as ComponentInputDate from "./componentInputDate";
export * as ComponentInputColorSimple from "./componentInputColorSimple";
export * as ComponentInputIcon from "./componentInputIcon";
export * as ComponentQrCode from "./componentQrCode";
export * as ComponentCameraQrCodeReader from "./componentCameraQrCodeReader";
export * as ComponentUploadQrCodeReader from "./componentUploadQrCodeReader";
export * as ComponentQrCodeReader from "./componentQrCodeReader";
export * as ComponentLoading       from "./componentLoading";
export * as ComponentSidebar       from "./componentSidebar";
export * as ComponentMouseScroller from "./componentMouseScroller";
export * as ComponentWorkflow from "./componentWorkflow";
export * as ComponentCardViewInfo from "./componentCardViewInfo";
export * as ComponentCardRowInfo from "./componentCardRowInfo";
export * as ComponentCardViewClicable from "./componentCardViewClicable";
export * as ComponentBreadcrumb from "./componentBreadcrumb";
export * as ComponentBreadcrumbWithArrow from "./componentBreadcrumbWithArrow";
export * as ComponentBreadcrumbShadow from "./componentBreadcrumbShadow";
export * as ComponentMenuMore from "./componentMenuMore";
export * as ComponentPageHeader from "./componentPageHeader";
export * as ComponentPageCardInfo from "./componentPageCardInfo";
export * as ComponentPage from "./componentPage";
export * as ComponentEffective from "./componentEffective";
export * as ComponentEffectChange from "./componentEffectChange";
export * as ComponentLayout from "./componentLayout";
export * as ComponentElementCreator from "./componentElementCreator";
export * as ComponentLayoutCreator from "./componentLayoutCreator";
export * as ComponentStyles from "./componentStyles";
export * as ComponentPageSetting from "./componentPageSetting";

CoreComponents.ComponentManager.register({
    definition: Workflow.Definition,
    props: Workflow.Props,
    schemas: Workflow.Schemas,
    methods: Workflow.Methods,
    examples: [],
    constructor: Workflow.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: ComponentEffective.Definition,
    props: ComponentEffective.Props,
    schemas: ComponentEffective.Schemas,
    methods: ComponentEffective.Methods,
    examples: ComponentEffective.Examples,
    constructor: ComponentEffective.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: ComponentEffectChange.Definition,
    props: ComponentEffectChange.Props,
    schemas: ComponentEffectChange.Schemas,
    methods: ComponentEffectChange.Methods,
    examples: ComponentEffectChange.Examples,
    constructor: ComponentEffectChange.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: ComponentLayout.Definition,
    props: ComponentLayout.Props,
    schemas: ComponentLayout.Schemas,
    methods: ComponentLayout.Methods,
    examples: ComponentLayout.Examples,
    constructor: ComponentLayout.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: ComponentElementCreator.Definition,
    props: ComponentElementCreator.Props,
    schemas: ComponentElementCreator.Schemas,
    methods: ComponentElementCreator.Methods,
    examples: ComponentElementCreator.Examples,
    constructor: ComponentElementCreator.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: ComponentLayoutCreator.Definition,
    props: ComponentLayoutCreator.Props,
    schemas: ComponentLayoutCreator.Schemas,
    methods: ComponentLayoutCreator.Methods,
    examples: ComponentLayoutCreator.Examples,
    constructor: ComponentLayoutCreator.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: ComponentStyles.Definition,
    props: ComponentStyles.Props,
    schemas: ComponentStyles.Schemas,
    methods: ComponentStyles.Methods,
    examples: ComponentStyles.Examples,
    constructor: ComponentStyles.Component as any,
});

CoreComponents.ComponentManager.register({
    definition: ComponentPageSetting.Definition,
    props: ComponentPageSetting.Props,
    schemas: ComponentPageSetting.Schemas,
    methods: {},
    examples: ComponentPageSetting.Examples,
    constructor: ComponentPageSetting.Component as any,
});
