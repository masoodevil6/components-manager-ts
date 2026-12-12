import {Keys} from "./Keys";
import {En as SelectionCardEn} from "./keys/components/selectionCard";
import {En as TitleBarEn} from "./keys/components/titleBar";
import {En as InputColorSimpleEn} from "./keys/components/inputColorSimple";
import {En as InputIconEn} from "./keys/components/inputIcon";
import {En as WorkflowEn} from "./keys/components/workflow";
import {En as MessagePositionEn} from "./keys/components/messagePosition";
import {En as TableEditEn} from "./keys/components/tableEdit";
import {CustomFormValidationMessages} from "./keys/components/customFormValidation";
import {TranslationKey} from "@/util_brands"


export const En =
    new Map<TranslationKey, string>([
        ...SelectionCardEn,
        ...TitleBarEn,
        ...InputColorSimpleEn,
        ...InputIconEn,
        ...WorkflowEn,
        ...MessagePositionEn,
        ...TableEditEn,





        /// Status
        [
            Keys.category.icons.status.name,
            "icons Status"
        ],
        [
            Keys.category.icons.status.description,
            "list of status icons such as True and False"
        ] ,
        /// Status -> Boolean
        [
            Keys.category.icons.statusBoolean.name,
            "Status icons"
        ],
        [
            Keys.category.icons.statusBoolean.description,
            "A list of status icons such as true and false."
        ],
        /// Status -> Status Icon
        [
            Keys.category.icons.statusIcon.name,
            "Status Icon"
        ],
        [
            Keys.category.icons.statusIcon.description,
            "Checkbox icons for selected and unselected states."
        ],
        /// Status -> Visit
        [
            Keys.category.icons.statusVisit.name,
            "Visibility status icons"
        ],
        [
            Keys.category.icons.statusVisit.description,
            "A list of visibility statuses such as visible and invisible."
        ],
        /// Status -> Light
        [
            Keys.category.icons.statusLight.name,
            "icons Light"
        ],
        [
            Keys.category.icons.statusLight.description,
            "list of light icons such as Moon and Sun"
        ],
        /// Status -> Pin
        [
            Keys.category.icons.statusPin.name,
            "Pin icons"
        ],
        [
            Keys.category.icons.statusPin.description,
            "A list of pin and thumbtack icons"
        ],
        /// Status -> Resize
        [
            Keys.category.icons.statusResize.name,
            "Resize icons"
        ],
        [
            Keys.category.icons.statusResize.description,
            "A list of maximize and minimize resize icons"
        ],
        /// Status -> Locked
        [
            Keys.category.icons.statusLocked.name,
            "Locked icons"
        ],
        [
            Keys.category.icons.statusLocked.description,
            "A list of lock open and close icons"
        ],






        /// Workflow

        [

            Keys.category.icons.workflow.name,

            "Workflow"

        ],

        [

            Keys.category.icons.workflow.description,

            "Icons related to event workflows"

        ],

        /// Module Icons
        [Keys.category.icons.moduleIcons.name, "Module Icons"],
        [Keys.category.icons.moduleIcons.description, "Icons representing framework modules and sites"],
        /// Menu Icons
        [Keys.category.icons.menuIcons.name, "Menu Icons"],
        [Keys.category.icons.menuIcons.description, "Icons for navigation menus and sidebars"],

        [Keys.category.icons.languageIcons.name, "Language Icons"],
        [Keys.category.icons.languageIcons.description, "Icons that identify interface languages using native-script labels"],

        /// Symbols
        [
            Keys.category.icons.symbols.name,
            "Symbol icons"
        ],
        [
            Keys.category.icons.symbols.description,
            "A list of symbol icons such as arrows and symbols"
        ],
        /// Symbols -> Arrows
        [
            Keys.category.icons.symbolsArrows.name,
            "Arrow icons"
        ],
        [
            Keys.category.icons.symbolsArrows.description,
            "A list of arrow icons such as arrows and back and select all"
        ],
        /// Symbols -> Exclamation
        [
            Keys.category.icons.symbolsExclumation.name,
            "Exclamation icons"
        ],
        [
            Keys.category.icons.symbolsExclumation.description,
            "A list of exclamation and warning icons"
        ],
        [Keys.category.icons.symbolsShapes.name, "Shapes"],
        [Keys.category.icons.symbolsShapes.description, "Geometric shape icons"],
        [Keys.category.icons.symbolsSeparators.name, "Separators"],
        [Keys.category.icons.symbolsSeparators.description, "Horizontal and vertical separator icons"],
        [Keys.category.icons.symbolsTreeNodes.name, "Tree nodes"],
        [Keys.category.icons.symbolsTreeNodes.description, "Icons for expanding and collapsing tree nodes"],
        /// Arrows -> Basic
        [
            Keys.category.icons.arrowsBasic.name,
            "Simple arrow icons"
        ],
        [
            Keys.category.icons.arrowsBasic.description,
            "A list of simple arrow icons such as arrows and back and select all"
        ],
        /// Arrows -> Double
        [
            Keys.category.icons.arrowsDouble.name,
            "Double arrow icons"
        ],
        [
            Keys.category.icons.arrowsDouble.description,
            "A list of double arrow icons such as arrows and back and select all"
        ],
        /// Arrows -> Chevron
        [
            Keys.category.icons.arrowsChevron.name,
            "Flash icons Arrow"
        ],
        [
            Keys.category.icons.arrowsChevron.description,
            "A list of arrow icons like arrows and back and select all"
        ],







        /// Inputs
        [
            Keys.category.icons.inputs.name,
            "Input icons"
        ],
        [
            Keys.category.icons.inputs.description,
            "A list of input icons such as clock and edit"
        ],
        /// Inputs -> Time
        [
            Keys.category.icons.inputsTime.name,
            "Time icons"
        ],
        [
            Keys.category.icons.inputsTime.description,
            "A list of time icons such as clock and calendar"
        ],
        /// Inputs -> Tools
        [
            Keys.category.icons.inputsTools.name,
            "Tools icons"
        ],
        [
            Keys.category.icons.inputsTools.description,
            "A list of tool icons such as clear broom"
        ],
        /// Inputs -> Qr
        [
            Keys.category.icons.inputsQr.name,
            "QR code icons"
        ],
        [
            Keys.category.icons.inputsQr.description,
            "A list of QR code icons for data input"
        ],
        /// Inputs -> Select
        [
            Keys.category.icons.inputsSelect.name,
            "Select icons"
        ],
        [
            Keys.category.icons.inputsSelect.description,
            "A list of select dropdown and column selection icons"
        ],
        /// Inputs -> Color
        [Keys.category.icons.inputsColor.name, "Color icons"],
        [Keys.category.icons.inputsColor.description, "Icons for color input controls"],
        /// Inputs -> Text
        [
            Keys.category.icons.inputsText.name,
            "Text icons"
        ],
        [
            Keys.category.icons.inputsText.description,
            "A list of text input icons such as title"
        ],
        /// Inputs -> Number
        [
            Keys.category.icons.inputsNumber.name,
            "Number icons"
        ],
        [
            Keys.category.icons.inputsNumber.description,
            "A list of number input icons"
        ],







        /// Files
        [
            Keys.category.icons.files.name,
            "File icons"
        ],
        [
            Keys.category.icons.files.description,
            "List of file icons"
        ],
        /// Files -> Toolbars
        [
            Keys.category.icons.filesToolbars.name,
            "Five toolbar icons"
        ],
        [
            Keys.category.icons.filesToolbars.description,
            "List of Five toolbar icons"
        ],
        /// Files -> Actions
        [
            Keys.category.icons.filesActions.name,
            "File action icons"
        ],
        [
            Keys.category.icons.filesActions.description,
            "A list of file action icons such as edit and delete"
        ],
        /// Files -> Toolbars -> Zoom
        [
            Keys.category.icons.filesToolbarsZoom.name,
            "Zoom icons"
        ],
        [
            Keys.category.icons.filesToolbarsZoom.description,
            "List of zoom icons"
        ],
        /// Files -> Toolbars -> Pin
        [
            Keys.category.icons.filesToolbarsPin.name,
            "Toolbar pin icons"
        ],
        [
            Keys.category.icons.filesToolbarsPin.description,
            "A list of toolbar pin and thumbtack icons"
        ],
        /// Files -> Toolbars -> Window
        [
            Keys.category.icons.filesToolbarsWindow.name,
            "Toolbar window icons"
        ],
        [
            Keys.category.icons.filesToolbarsWindow.description,
            "A list of toolbar window icons such as close and resize"
        ],
        /// Files -> Toolbars -> Header
        [
            Keys.category.icons.filesToolbarsHeader.name,
            "Toolbar header icons"
        ],
        [
            Keys.category.icons.filesToolbarsHeader.description,
            "A list of toolbar header icons such as menu and settings"
        ],
        /// Files -> Logo
        [
            Keys.category.icons.filesLogo.name,
            "Logo icons"
        ],
        [
            Keys.category.icons.filesLogo.description,
            "A list of logo icons such as application"
        ],
        /// Files -> Category
        [
            Keys.category.icons.filesCategory.name,
            "Category icons"
        ],
        [
            Keys.category.icons.filesCategory.description,
            "A list of category and classification icons"
        ],
        /// Files -> Type
        [
            Keys.category.icons.filesType.name,
            "File type icons"
        ],
        [
            Keys.category.icons.filesType.description,
            "A list of file type icons"
        ],
        /// Files -> Tag
        [
            Keys.category.icons.filesTag.name,
            "Tag icons"
        ],
        [
            Keys.category.icons.filesTag.description,
            "A list of label tag and tagging icons"
        ],
        /// Files -> Status
        [
            Keys.category.icons.filesStatus.name,
            "Status icons"
        ],
        [
            Keys.category.icons.filesStatus.description,
            "A list of status icons"
        ],







        /// Calc
        [
            Keys.category.icons.calc.name,
            "Calculator icons"
        ],
        [
            Keys.category.icons.calc.description,
            "A list of calculator icons such as plus and minus"
        ],
        /// Calc -> Symbol
        [
            Keys.category.icons.calcSymbol.name,
            "Calculator function icons"
        ],
        [
            Keys.category.icons.calcSymbol.description,
            "A list of calculator function icons such as plus and minus"
        ],



        /// Payment
        [
            Keys.category.icons.payments.name,
            "Payment icons"
        ],
        [
            Keys.category.icons.payments.description,
            "A list of payment icons such as cash, rial and tether"
        ],
        /// Payment -> Types
        [
            Keys.category.icons.paymentsType.name,
            "Payment types icons"
        ],
        [
            Keys.category.icons.paymentsType.description,
            "A list of payment types icons such as cash, rial and tether"
        ],
        /// Payment -> Actions
        [
            Keys.category.icons.paymentsActions.name,
            "Payment Action Icons"
        ],
        [
            Keys.category.icons.paymentsActions.description,
            "A list of payment action icons such as withdrawal and deposit"
        ],






        [Keys.category.icons.programmingLanguages.name, "Programming Languages"],
        [Keys.category.icons.programmingLanguages.description, "Icons for common programming languages"],

        /// webCodes
        [
            Keys.category.icons.webCodes.name,
            "Error Code Icons"
        ],
        [
            Keys.category.icons.webCodes.description,
            "List of web error code icons such as 400 and 500 series"
        ] ,
        /// webCodes -> 100
        [
            Keys.category.icons.webCodes100.name,
            "Web Code Icons 100 Series"
        ],
        [
            Keys.category.icons.webCodes100.description,
            "List of Web Code Icons 100 Series"
        ] ,
        /// webCodes -> 200
        [
            Keys.category.icons.webCodes200.name,
            "Web Code Icons 200 Series"
        ],
        [
            Keys.category.icons.webCodes200.description,
            "List of Web Code Icons 200 Series"
        ] ,
        /// webCodes -> 300
        [
            Keys.category.icons.webCodes200.name,
            "Web Code Icons 300 Series"
        ],
        [
            Keys.category.icons.webCodes200.description,
            "List of Web Code Icons 300 Series"
        ] ,
        /// webCodes -> 400
        [
            Keys.category.icons.webCodes200.name,
            "Web Code Icons 400 Series"
        ],
        [
            Keys.category.icons.webCodes200.description,
            "List of Web Code Icons 400 Series"
        ] ,
        /// webCodes -> 500
        [
            Keys.category.icons.webCodes200.name,
            "Web Code Icons 500 Series"
        ],
        [
            Keys.category.icons.webCodes200.description,
            "List of Web Code Icons Web Series 500"
        ] ,

        /// Loadings
        [
            Keys.category.icons.loadings.name,
            "Loading Icons"
        ],
        [
            Keys.category.icons.loadings.description,
            "A list of loading and spinner icons"
        ],
        /// Loadings -> Circle
        [
            Keys.category.icons.loadingsCircle.name,
            "Circle Loading Icons"
        ],
        [
            Keys.category.icons.loadingsCircle.description,
            "A list of loading icons with circular animation"
        ],
        /// Loadings -> Horizontal
        [
            Keys.category.icons.loadingsHorizontal.name,
            "Horizontal Loading Icons"
        ],
        [
            Keys.category.icons.loadingsHorizontal.description,
            "A list of loading icons with horizontal layout"
        ],
        /// Loadings -> Vertical
        [
            Keys.category.icons.loadingsVertical.name,
            "Vertical Loading Icons"
        ],
        [
            Keys.category.icons.loadingsVertical.description,
            "A list of loading icons with vertical layout"
        ],

        /// Users
        [
            Keys.category.icons.users.name,
            "User Icons"
        ],
        [
            Keys.category.icons.users.description,
            "A list of icons related to users and accounts"
        ],
        /// Users -> Account
        [
            Keys.category.icons.usersAccount.name,
            "Account Icons"
        ],
        [
            Keys.category.icons.usersAccount.description,
            "A list of icons related to accounts and amounts"
        ],
        /// Users -> Emails
        [
            Keys.category.icons.usersEmails.name,
            "User email icons"
        ],
        [
            Keys.category.icons.usersEmails.description,
            "A list of email and electronic mail icons"
        ],
        /// Users -> Phone
        [
            Keys.category.icons.usersPhone.name,
            "User phone icons"
        ],
        [
            Keys.category.icons.usersPhone.description,
            "A list of phone and user call icons"
        ],
        /// Users -> Password
        [
            Keys.category.icons.usersPassword.name,
            "User password icons"
        ],
        [
            Keys.category.icons.usersPassword.description,
            "A list of password and change password icons"
        ],
        /// Payments -> Cash
        [
            Keys.category.icons.paymentsCash.name,
            "Cash Payment Icons"
        ],
        [
            Keys.category.icons.paymentsCash.description,
            "A list of icons related to cash payments"
        ],
        /// Payments -> Leverage
        [
            Keys.category.icons.paymentsLeverage.name,
            "Leverage Icons"
        ],
        [
            Keys.category.icons.paymentsLeverage.description,
            "A list of icons related to trading leverage"
        ],
        /// Payments -> Input
        [
            Keys.category.icons.paymentsInput.name,
            "Payment Input Icons"
        ],
        [
            Keys.category.icons.paymentsInput.description,
            "A list of wallet and card number icons"
        ],
        /// Payments -> Rate
        [
            Keys.category.icons.paymentsRate.name,
            "Rate Icons"
        ],
        [
            Keys.category.icons.paymentsRate.description,
            "A list of icons related to rate and value measurement"
        ],


        /// Components -> Basic
        [
            Keys.category.components.basic.name,
            "Basic Components"
        ],
        [
            Keys.category.components.basic.description,
            "A list of basic and structural components"
        ],

        [Keys.category.components.basic.builder.name, "Builder"],
        [Keys.category.components.basic.builder.description, "Components for creating and editing components and layouts"],
        [Keys.category.components.basic.position.name, "Position"],
        [Keys.category.components.basic.position.description, "Components for positioning and placement"],

        /// Components -> Basic -> Props -> selector
        [
            Keys.category.components.basic.props.selector.name,
            "Selector"
        ],
        [
            Keys.category.components.basic.props.selector.description,
            "Target element selector for component placement"
        ],
        /// Components -> Basic -> Props -> append
        [
            Keys.category.components.basic.props.append.name,
            "Append"
        ],
        [
            Keys.category.components.basic.props.append.description,
            "If enabled, component is appended to target element, otherwise replaces it"
        ],
        /// Components -> Basic -> Props -> classList
        [
            Keys.category.components.basic.props.classList.name,
            "Class List"
        ],
        [
            Keys.category.components.basic.props.classList.description,
            "List of CSS classes applied to the component"
        ],
        /// Components -> Basic -> Props -> styles
        [
            Keys.category.components.basic.props.styles.name,
            "Styles"
        ],
        [
            Keys.category.components.basic.props.styles.description,
            "CSS styles applied to the component"
        ],
        /// Components -> Basic -> Props -> prop_show
        [
            Keys.category.components.basic.props.prop_show.name,
            "Show"
        ],
        [
            Keys.category.components.basic.props.prop_show.description,
            "Visibility state of the component"
        ],
        /// Components -> Basic -> Props -> prop_structureClass
        [
            Keys.category.components.basic.props.prop_structureClass.name,
            "Structure Class"
        ],
        [
            Keys.category.components.basic.props.prop_structureClass.description,
            "List of CSS classes applied to the structure layer"
        ],
        /// Components -> Basic -> Props -> prop_structureStyles
        [
            Keys.category.components.basic.props.prop_structureStyles.name,
            "Structure Styles"
        ],
        [
            Keys.category.components.basic.props.prop_structureStyles.description,
            "CSS styles applied to the structure layer"
        ],

        /// Components -> Basic -> Element Creator
        [Keys.category.components.basic.elementCreator.props.mode.name, "Mode"],
        [Keys.category.components.basic.elementCreator.props.mode.description, "Select render, edit, or settings-window mode."],
        [Keys.category.components.basic.elementCreator.props.component.name, "Reference component"],
        [Keys.category.components.basic.elementCreator.props.component.description, "Component class or category component reference to render."],
        [Keys.category.components.basic.elementCreator.props.components.name, "Allowed components"],
        [Keys.category.components.basic.elementCreator.props.components.description, "Limits the component choices in the settings window. Null allows every registered component."],
        [Keys.category.components.basic.elementCreator.props.componentProperties.name, "Component properties"],
        [Keys.category.components.basic.elementCreator.props.componentProperties.description, "Configuration passed to the selected component."],
        [Keys.category.components.basic.elementCreator.props.hasHeaderSetting.name, "Show header settings"],
        [Keys.category.components.basic.elementCreator.props.hasHeaderSetting.description, "Show the settings option in the edit header."],
        [Keys.category.components.basic.elementCreator.props.hasHeaderDelete.name, "Show header delete"],
        [Keys.category.components.basic.elementCreator.props.hasHeaderDelete.description, "Show the delete option in the edit header."],
        [Keys.category.components.basic.elementCreator.props.hasHeaderColumn.name, "Show header column"],
        [Keys.category.components.basic.elementCreator.props.hasHeaderColumn.description, "Show the column-width option in the edit header."],
        [Keys.category.components.basic.elementCreator.props.hasHeaderChildrenMode.name, "Show children display mode"],
        [Keys.category.components.basic.elementCreator.props.hasHeaderChildrenMode.description, "Show options for displaying child components in editor or rendered mode."],
        [Keys.category.components.basic.elementCreator.props.hasTabComponent.name, "Show Component tab"],
        [Keys.category.components.basic.elementCreator.props.hasTabComponent.description, "Show the component-selection tab in the SETTING_EDIT window."],
        [Keys.category.components.basic.elementCreator.props.hasTabProps.name, "Show Props tab"],
        [Keys.category.components.basic.elementCreator.props.hasTabProps.description, "Show the component-properties tab in the SETTING_EDIT window."],
        [Keys.category.components.basic.elementCreator.props.settingsUsePageSetting.name, "Open settings in page sidebar"],
        [Keys.category.components.basic.elementCreator.props.settingsUsePageSetting.description, "Open component settings in ComponentPageSetting instead of ComponentWindow."],
        [Keys.category.components.basic.elementCreator.groups.header.name, "Header options"],
        [Keys.category.components.basic.elementCreator.groups.header.description, "Choose which options appear in the edit header."],
        [Keys.category.components.basic.elementCreator.groups.settingsWindow.name, "Settings window tabs"],
        [Keys.category.components.basic.elementCreator.groups.settingsWindow.description, "Choose which tabs appear in the SETTING_EDIT window."],
        [Keys.category.components.basic.elementCreator.editor.addComponent, "Add component"],
        [Keys.category.components.basic.elementCreator.editor.cancel, "Cancel"],
        [Keys.category.components.basic.elementCreator.editor.childrenEditorMode, "Editor mode"],
        [Keys.category.components.basic.elementCreator.editor.childrenRenderedMode, "Rendered mode"],
        [Keys.category.components.basic.elementCreator.schemas.render.name, "Rendered component"],
        [Keys.category.components.basic.elementCreator.schemas.render.description, "Settings and rendered instance of the selected component."],
        [Keys.category.components.basic.elementCreator.examples.render.name, "Render mode"],
        [Keys.category.components.basic.elementCreator.examples.render.description, "Renders the reference component with its configured properties."],
        [Keys.category.components.basic.elementCreator.examples.edit.name, "Edit mode"],
        [Keys.category.components.basic.elementCreator.examples.edit.description, "Renders the reference component inside its editing controls."],
        [Keys.category.components.basic.elementCreator.examples.setting.name, "Settings mode"],
        [Keys.category.components.basic.elementCreator.examples.setting.description, "Opens the reference component settings window from a button."],
        [Keys.category.components.basic.layoutCreator.name, "Layout Creator"],
        [Keys.category.components.basic.layoutCreator.description, "A starter component for building layouts."],
        [Keys.category.components.basic.layoutCreator.props.mode.name, "Mode"],
        [Keys.category.components.basic.layoutCreator.props.mode.description, "Choose whether to render the layout creator or show its editing frame."],
        [Keys.category.components.basic.layoutCreator.props.components.name, "Allowed components"],
        [Keys.category.components.basic.layoutCreator.props.components.description, "Limits components that can be selected when adding or editing a layout column. Null allows every component."],
        [Keys.category.components.basic.layoutCreator.props.defaultColumn.name, "Default column width"],
        [Keys.category.components.basic.layoutCreator.props.defaultColumn.description, "Sets the initial width for newly added columns when no shared width is selected; null falls back to COL_12."],
        [Keys.category.components.basic.layoutCreator.props.initialLayoutContent.name, "Initial layout content"],
        [Keys.category.components.basic.layoutCreator.props.initialLayoutContent.description, "Sets initial component instances to render directly or expose as editable columns."],
        [Keys.category.components.basic.layoutCreator.editor.addColumn, "Add column"],
        [Keys.category.components.basic.layoutCreator.methods.deleteLayout.name, "Delete layout"],
        [Keys.category.components.basic.layoutCreator.methods.deleteLayout.description, "Called after deletion of the main layout is confirmed."],
        [Keys.category.components.basic.layoutCreator.methods.deleteColumn.name, "Delete column"],
        [Keys.category.components.basic.layoutCreator.methods.deleteColumn.description, "Called after a column deletion is confirmed, with its zero-based index."],
        [Keys.category.components.basic.layoutCreator.methods.contentChange.name, "Layout content change"],
        [Keys.category.components.basic.layoutCreator.methods.contentChange.description, "Called whenever a layout column is added, removed, resized, or its component settings change."],
        [Keys.category.components.basic.layoutCreator.schemas.render.name, "Layout creator content"],
        [Keys.category.components.basic.layoutCreator.schemas.render.description, "The ComponentLayout column editors and their selected mode."],
        [Keys.category.components.basic.layoutCreator.examples.render.name, "Render mode"],
        [Keys.category.components.basic.layoutCreator.examples.render.description, "Renders two Input columns without editing controls."],
        [Keys.category.components.basic.layoutCreator.examples.edit.name, "Edit mode"],
        [Keys.category.components.basic.layoutCreator.examples.edit.description, "Shows two editable Input columns and an add-column tile."],
        [Keys.category.components.basic.layoutCreator.examples.allowedComponents.name, "Allowed components"],
        [Keys.category.components.basic.layoutCreator.examples.allowedComponents.description, "Shows the add-column settings with its component choices limited to Input and Button."],

        /// Components -> Basic -> Styles
        [Keys.category.components.basic.styles.groups.margin.name, "Margin"],
        [Keys.category.components.basic.styles.groups.margin.description, "Set the top, right, bottom, and left margins."],
        [Keys.category.components.basic.styles.groups.padding.name, "Padding"],
        [Keys.category.components.basic.styles.groups.padding.description, "Set the top, right, bottom, and left padding."],
        [Keys.category.components.basic.styles.groups.border.name, "Border"],
        [Keys.category.components.basic.styles.groups.border.description, "Set each border side using a preset, a number and unit, or custom CSS."],
        [Keys.category.components.basic.styles.groups.borderRadius.name, "Border radius"],
        [Keys.category.components.basic.styles.groups.borderRadius.description, "Set each corner radius using a preset, a number and unit, or custom CSS."],
        [Keys.category.components.basic.styles.groups.colors.name, "Colors"],
        [Keys.category.components.basic.styles.groups.colors.description, "Set the background and text colors."],
        [Keys.category.components.basic.styles.groups.elementSize.name, "Element size"],
        [Keys.category.components.basic.styles.groups.elementSize.description, "Set the element height and width."],
        [Keys.category.components.basic.styles.groups.text.name, "Text"],
        [Keys.category.components.basic.styles.groups.text.description, "Configure text styles."],
        [Keys.category.components.basic.styles.groups.height.name, "Height"],
        [Keys.category.components.basic.styles.groups.height.description, "Set the height using a preset, a number and unit, or custom CSS."],
        [Keys.category.components.basic.styles.groups.width.name, "Width"],
        [Keys.category.components.basic.styles.groups.width.description, "Set the width using a preset, a number and unit, or custom CSS."],
        [Keys.category.components.basic.styles.props.marginTop.name, "Margin top"],
        [Keys.category.components.basic.styles.props.marginTop.description, "Set the top margin size."],
        [Keys.category.components.basic.styles.props.marginRight.name, "Margin right"],
        [Keys.category.components.basic.styles.props.marginRight.description, "Set the right margin size."],
        [Keys.category.components.basic.styles.props.marginBottom.name, "Margin bottom"],
        [Keys.category.components.basic.styles.props.marginBottom.description, "Set the bottom margin size."],
        [Keys.category.components.basic.styles.props.marginLeft.name, "Margin left"],
        [Keys.category.components.basic.styles.props.marginLeft.description, "Set the left margin size."],
        [Keys.category.components.basic.styles.props.marginSize.name, "Preset size"],
        [Keys.category.components.basic.styles.props.marginNumberUnit.name, "Number + unit"],
        [Keys.category.components.basic.styles.props.marginCustom.name, "Custom CSS"],
        [Keys.category.components.basic.styles.props.paddingTop.name, "Padding top"],
        [Keys.category.components.basic.styles.props.paddingTop.description, "Set the top padding size."],
        [Keys.category.components.basic.styles.props.paddingRight.name, "Padding right"],
        [Keys.category.components.basic.styles.props.paddingRight.description, "Set the right padding size."],
        [Keys.category.components.basic.styles.props.paddingBottom.name, "Padding bottom"],
        [Keys.category.components.basic.styles.props.paddingBottom.description, "Set the bottom padding size."],
        [Keys.category.components.basic.styles.props.paddingLeft.name, "Padding left"],
        [Keys.category.components.basic.styles.props.paddingLeft.description, "Set the left padding size."],
        [Keys.category.components.basic.styles.props.paddingSize.name, "Preset size"],
        [Keys.category.components.basic.styles.props.paddingNumberUnit.name, "Number + unit"],
        [Keys.category.components.basic.styles.props.paddingCustom.name, "Custom CSS"],
        [Keys.category.components.basic.styles.props.borderRadiusTopLeft.name, "Top left radius"],
        [Keys.category.components.basic.styles.props.borderRadiusTopLeft.description, "Set the top-left corner radius."],
        [Keys.category.components.basic.styles.props.borderRadiusTopRight.name, "Top right radius"],
        [Keys.category.components.basic.styles.props.borderRadiusTopRight.description, "Set the top-right corner radius."],
        [Keys.category.components.basic.styles.props.borderRadiusBottomRight.name, "Bottom right radius"],
        [Keys.category.components.basic.styles.props.borderRadiusBottomRight.description, "Set the bottom-right corner radius."],
        [Keys.category.components.basic.styles.props.borderRadiusBottomLeft.name, "Bottom left radius"],
        [Keys.category.components.basic.styles.props.borderRadiusBottomLeft.description, "Set the bottom-left corner radius."],
        [Keys.category.components.basic.styles.props.borderRadiusSize.name, "Preset size"],
        [Keys.category.components.basic.styles.props.borderRadiusNumberUnit.name, "Number + unit"],
        [Keys.category.components.basic.styles.props.borderRadiusCustom.name, "Custom CSS"],
        [Keys.category.components.basic.styles.props.heightSize.name, "Preset size"],
        [Keys.category.components.basic.styles.props.heightNumberUnit.name, "Number + unit"],
        [Keys.category.components.basic.styles.props.heightCustom.name, "Custom CSS"],
        [Keys.category.components.basic.styles.props.widthSize.name, "Preset size"],
        [Keys.category.components.basic.styles.props.widthNumberUnit.name, "Number + unit"],
        [Keys.category.components.basic.styles.props.widthCustom.name, "Custom CSS"],
        [Keys.category.components.basic.styles.props.fontSize.name, "Font size"],
        [Keys.category.components.basic.styles.props.fontSize.description, "Set the font size."],
        [Keys.category.components.basic.styles.props.fontSizeSize.name, "Preset size"],
        [Keys.category.components.basic.styles.props.fontSizeNumberUnit.name, "Number + unit"],
        [Keys.category.components.basic.styles.props.fontSizeCustom.name, "Custom CSS"],
        [Keys.category.components.basic.styles.props.lineHeight.name, "Line height"],
        [Keys.category.components.basic.styles.props.lineHeight.description, "Set the text line height."],
        [Keys.category.components.basic.styles.props.lineHeightSize.name, "Preset size"],
        [Keys.category.components.basic.styles.props.lineHeightNumberUnit.name, "Number + unit"],
        [Keys.category.components.basic.styles.props.lineHeightCustom.name, "Custom CSS"],
        [Keys.category.components.basic.styles.props.textAlign.name, "Text align"],
        [Keys.category.components.basic.styles.props.textAlign.description, "Align the preview text."],
        [Keys.category.components.basic.styles.props.fontWeight.name, "Font weight"],
        [Keys.category.components.basic.styles.props.fontWeight.description, "Choose the preview text weight."],
        [Keys.category.components.basic.styles.props.textDecoration.name, "Text decoration"],
        [Keys.category.components.basic.styles.props.textDecoration.description, "Choose a decoration for the preview text."],
        [Keys.category.components.basic.styles.props.textTransform.name, "Text transform"],
        [Keys.category.components.basic.styles.props.textTransform.description, "Choose letter casing for the preview text."],
        [Keys.category.components.basic.styles.props.backgroundColor.name, "Background color"],
        [Keys.category.components.basic.styles.props.backgroundColor.description, "Set the preview background color."],
        [Keys.category.components.basic.styles.props.textColor.name, "Text color"],
        [Keys.category.components.basic.styles.props.textColor.description, "Set the preview text color."],
        [Keys.category.components.basic.styles.props.styleGroups.name, "Style properties"],
        [Keys.category.components.basic.styles.props.styleGroups.description, "Select CSS properties to show in the standard style groups."],
        [Keys.category.components.basic.styles.props.value.name, "Style values"],
        [Keys.category.components.basic.styles.props.value.description, "Set values by CSS property name."],
        [Keys.category.components.basic.styles.props.borderTop.name, "Border top"],
        [Keys.category.components.basic.styles.props.borderTop.description, "Set the top border width."],
        [Keys.category.components.basic.styles.props.borderRight.name, "Border right"],
        [Keys.category.components.basic.styles.props.borderRight.description, "Set the right border width."],
        [Keys.category.components.basic.styles.props.borderBottom.name, "Border bottom"],
        [Keys.category.components.basic.styles.props.borderBottom.description, "Set the bottom border width."],
        [Keys.category.components.basic.styles.props.borderLeft.name, "Border left"],
        [Keys.category.components.basic.styles.props.borderLeft.description, "Set the left border width."],
        [Keys.category.components.basic.styles.props.borderTopColor.name, "Border top color"],
        [Keys.category.components.basic.styles.props.borderTopColor.description, "Set the top border color."],
        [Keys.category.components.basic.styles.props.borderRightColor.name, "Border right color"],
        [Keys.category.components.basic.styles.props.borderRightColor.description, "Set the right border color."],
        [Keys.category.components.basic.styles.props.borderBottomColor.name, "Border bottom color"],
        [Keys.category.components.basic.styles.props.borderBottomColor.description, "Set the bottom border color."],
        [Keys.category.components.basic.styles.props.borderLeftColor.name, "Border left color"],
        [Keys.category.components.basic.styles.props.borderLeftColor.description, "Set the left border color."],
        [Keys.category.components.basic.styles.props.borderTopStyle.name, "Border top style"],
        [Keys.category.components.basic.styles.props.borderTopStyle.description, "Choose the top border line style."],
        [Keys.category.components.basic.styles.props.borderRightStyle.name, "Border right style"],
        [Keys.category.components.basic.styles.props.borderRightStyle.description, "Choose the right border line style."],
        [Keys.category.components.basic.styles.props.borderBottomStyle.name, "Border bottom style"],
        [Keys.category.components.basic.styles.props.borderBottomStyle.description, "Choose the bottom border line style."],
        [Keys.category.components.basic.styles.props.borderLeftStyle.name, "Border left style"],
        [Keys.category.components.basic.styles.props.borderLeftStyle.description, "Choose the left border line style."],
        [Keys.category.components.basic.styles.props.borderSize.name, "Preset size"],
        [Keys.category.components.basic.styles.props.borderNumberUnit.name, "Number + unit"],
        [Keys.category.components.basic.styles.props.borderCustom.name, "Custom CSS"],
        [Keys.category.components.basic.styles.schemas.styles.name, "Style preview"],
        [Keys.category.components.basic.styles.schemas.styles.description, "Provides standard style group controls and previews their effect on Hello World."],
        [Keys.category.components.basic.styles.examples.default.name, "Default"],
        [Keys.category.components.basic.styles.examples.default.description, "Shows margin, padding, border, border-radius, height, and width controls with a Hello World preview."],

        /// Components -> Basic -> Page Setting
        [Keys.category.components.basic.pageSetting.name, "Page Setting"],
        [Keys.category.components.basic.pageSetting.description, "An animated settings panel that occupies its own area beside the current page."],
        [Keys.category.components.basic.pageSetting.props.content.name, "Content"],
        [Keys.category.components.basic.pageSetting.props.content.description, "Content rendered inside the page settings sidebar."],
        [Keys.category.components.basic.pageSetting.props.contentScrollY.name, "Content vertical scrolling"],
        [Keys.category.components.basic.pageSetting.props.contentScrollY.description, "Allows the page settings content container to scroll vertically."],
        [Keys.category.components.basic.pageSetting.props.sidebarWidth.name, "Sidebar width"],
        [Keys.category.components.basic.pageSetting.props.sidebarWidth.description, "Width of the settings panel when open."],
        [Keys.category.components.basic.pageSetting.props.sidebarIsOpen.name, "Sidebar open"],
        [Keys.category.components.basic.pageSetting.props.sidebarIsOpen.description, "Controls whether the settings sidebar starts open."],
        [Keys.category.components.basic.pageSetting.props.sidebarHasOpenIcon.name, "Show open button"],
        [Keys.category.components.basic.pageSetting.props.sidebarHasOpenIcon.description, "Controls whether the sidebar open button is displayed."],
        [Keys.category.components.basic.pageSetting.schemas.root.name, "Page settings sidebar"],
        [Keys.category.components.basic.pageSetting.schemas.root.description, "Animated settings panel rendered in the page settings area."],
        [Keys.category.components.basic.pageSetting.examples.default.name, "Default"],
        [Keys.category.components.basic.pageSetting.examples.default.description, "Shows page settings beside the current page, which narrows as the panel opens."],

        /// Components -> Basic -> Schemas -> component
        [
            Keys.category.components.basic.schemas.component.name,
            "Component"
        ],
        [
            Keys.category.components.basic.schemas.component.description,
            "Outer component layer with RTL, classes and styles"
        ],
        /// Components -> Basic -> Schemas -> structure
        [
            Keys.category.components.basic.schemas.structure.name,
            "Structure"
        ],
        [
            Keys.category.components.basic.schemas.structure.description,
            "Inner structure layer with show/hide and structure classes and styles"
        ],

        /// Components -> Basic -> Examples -> default
        [
            Keys.category.components.basic.examples.default.name,
            "Default"
        ],
        [
            Keys.category.components.basic.examples.default.description,
            "Basic structure without content"
        ],

        /// Components -> Basic -> Examples -> withContent
        [
            Keys.category.components.basic.examples.withContent.name,
            "With Content"
        ],
        [
            Keys.category.components.basic.examples.withContent.description,
            "Structure with injected inner content"
        ],

        /// Components -> Basic -> Examples -> hidden
        [
            Keys.category.components.basic.examples.hidden.name,
            "Hidden"
        ],
        [
            Keys.category.components.basic.examples.hidden.description,
            "Structure with prop_show = false (hidden)"
        ],

        /// Components -> Contents subcategories
        [Keys.category.components.contents.cards.name, "Cards"],
        [Keys.category.components.contents.cards.description, "Card display components"],
        [Keys.category.components.contents.collapse.name, "Collapse"],
        [Keys.category.components.contents.collapse.description, "Collapsible content components"],
        [Keys.category.components.contents.windows.name, "Windows"],
        [Keys.category.components.contents.windows.description, "Window and confirmation dialog components"],
        [Keys.category.components.contents.table.name, "Table"],
        [Keys.category.components.contents.table.description, "Table and responsive table components"],
        [Keys.category.components.contents.messages.name, "Messages"],
        [Keys.category.components.contents.messages.description, "Message and alert display components"],
        [Keys.category.components.contents.breadcrumb.name, "Breadcrumb"],
        [Keys.category.components.contents.breadcrumb.description, "Breadcrumb navigation components"],
        [Keys.category.components.contents.titles.name, "Titles"],
        [Keys.category.components.contents.titles.description, "Decorative title and banner components"],
        [Keys.category.components.contents.pageInit.name, "Page Init"],
        [Keys.category.components.contents.pageInit.description, "Pagination and page summary components"],
        [Keys.category.components.contents.qrCode.name, "QR Code"],
        [Keys.category.components.contents.qrCode.description, "QR code generation and reading components"],

        /// Components -> Contents
        [
            Keys.category.components.contents.name,
            "Content Components"
        ],
        [
            Keys.category.components.contents.description,
            "A list of content display components"
        ],

        /// Components -> Breadcrumb
        [Keys.category.components.breadcrumb.name, "Breadcrumb"],
        [Keys.category.components.breadcrumb.description, "A horizontally scrollable path navigator with active-step styling and back action."],
        [Keys.category.components.breadcrumb.backButtonLabel, "Go back"],
        [Keys.category.components.breadcrumb.props.breadcrumbs.name, "Breadcrumb items"],
        [Keys.category.components.breadcrumb.props.breadcrumbs.description, "Ordered items with an id and display title."],
        [Keys.category.components.breadcrumb.props.stepSelected.name, "Selected step"],
        [Keys.category.components.breadcrumb.props.stepSelected.description, "Id of the item displayed as active."],
        [Keys.category.components.breadcrumb.props.showBtn.name, "Show back button"],
        [Keys.category.components.breadcrumb.props.showBtn.description, "Whether to render the back action."],
        [Keys.category.components.breadcrumb.props.unactiveBreadcrumb.name, "Inactive background"],
        [Keys.category.components.breadcrumb.props.unactiveBreadcrumb.description, "Background color of inactive breadcrumb items."],
        [Keys.category.components.breadcrumb.props.colorUnactive.name, "Inactive text color"],
        [Keys.category.components.breadcrumb.props.colorUnactive.description, "Text color of inactive breadcrumb items."],
        [Keys.category.components.breadcrumb.props.activeBreadcrumb.name, "Active background"],
        [Keys.category.components.breadcrumb.props.activeBreadcrumb.description, "Background color of the active breadcrumb item."],
        [Keys.category.components.breadcrumb.props.colorActive.name, "Active text color"],
        [Keys.category.components.breadcrumb.props.colorActive.description, "Text color of the active breadcrumb item."],
        [Keys.category.components.breadcrumb.schemas.scroller.name, "Breadcrumb scroller"],
        [Keys.category.components.breadcrumb.schemas.scroller.description, "Scrollable root containing the back action and breadcrumb items."],
        [Keys.category.components.breadcrumb.schemas.backButton.name, "Back button"],
        [Keys.category.components.breadcrumb.schemas.backButton.description, "Optional back button with direction-aware icon."],
        [Keys.category.components.breadcrumb.schemas.breadcrumbs.name, "Breadcrumb list"],
        [Keys.category.components.breadcrumb.schemas.breadcrumbs.description, "Horizontal list of breadcrumb items."],
        [Keys.category.components.breadcrumb.schemas.breadcrumbItem.name, "Breadcrumb item"],
        [Keys.category.components.breadcrumb.schemas.breadcrumbItem.description, "One selectable item in the breadcrumb path."],
        [Keys.category.components.breadcrumb.methods.selectBreadcrumb.name, "Select breadcrumb"],
        [Keys.category.components.breadcrumb.methods.selectBreadcrumb.description, "Called with the selected breadcrumb item."],
        [Keys.category.components.breadcrumb.methods.back.name, "Back"],
        [Keys.category.components.breadcrumb.methods.back.description, "Called with the currently selected step id."],
        [Keys.category.components.breadcrumb.examples.default.name, "Default"],
        [Keys.category.components.breadcrumb.examples.default.description, "Breadcrumb with an active middle step."],
        [Keys.category.components.breadcrumb.examples.withBackButton.name, "With back button"],
        [Keys.category.components.breadcrumb.examples.withBackButton.description, "Breadcrumb with its back action enabled."],

        /// Components -> BreadcrumbWithArrow
        [Keys.category.components.breadcrumbWithArrow.name, "Breadcrumb with arrow"],
        [Keys.category.components.breadcrumbWithArrow.description, "Responsive SVG breadcrumb with chevron steps on wide layouts and connected step markers on narrow layouts."],
        [Keys.category.components.breadcrumbWithArrow.props.breadcrumbs.name, "Steps"],
        [Keys.category.components.breadcrumbWithArrow.props.breadcrumbs.description, "Ordered step objects. Each step needs a title; callback receives the original object."],
        [Keys.category.components.breadcrumbWithArrow.props.stepSelected.name, "Selected step index"],
        [Keys.category.components.breadcrumbWithArrow.props.stepSelected.description, "Zero-based final active index. Steps at or before this index appear complete."],
        [Keys.category.components.breadcrumbWithArrow.props.side.name, "Chevron side width"],
        [Keys.category.components.breadcrumbWithArrow.props.side.description, "Width of the slanted edge on each wide-layout chevron, in SVG units."],
        [Keys.category.components.breadcrumbWithArrow.props.length.name, "Step length"],
        [Keys.category.components.breadcrumbWithArrow.props.length.description, "Straight section length of each wide-layout chevron, in SVG units."],
        [Keys.category.components.breadcrumbWithArrow.props.gap.name, "Step gap"],
        [Keys.category.components.breadcrumbWithArrow.props.gap.description, "Spacing between wide-layout chevron steps, in SVG units."],
        [Keys.category.components.breadcrumbWithArrow.props.height.name, "Step height"],
        [Keys.category.components.breadcrumbWithArrow.props.height.description, "Base height used to calculate the SVG step height."],
        [Keys.category.components.breadcrumbWithArrow.props.marginMinPerent.name, "Minimum side margin"],
        [Keys.category.components.breadcrumbWithArrow.props.marginMinPerent.description, "Minimum narrow-layout side margin as a percentage of the available width."],
        [Keys.category.components.breadcrumbWithArrow.props.unactiveBreadcrumb.name, "Inactive step background"],
        [Keys.category.components.breadcrumbWithArrow.props.unactiveBreadcrumb.description, "Background color for steps after the selected index."],
        [Keys.category.components.breadcrumbWithArrow.props.colorUnactive.name, "Inactive step text"],
        [Keys.category.components.breadcrumbWithArrow.props.colorUnactive.description, "Text and marker color retained with the legacy active/inactive mapping."],
        [Keys.category.components.breadcrumbWithArrow.props.activeBreadcrumb.name, "Active step background"],
        [Keys.category.components.breadcrumbWithArrow.props.activeBreadcrumb.description, "Background color for steps at or before the selected index."],
        [Keys.category.components.breadcrumbWithArrow.props.colorActive.name, "Active step text"],
        [Keys.category.components.breadcrumbWithArrow.props.colorActive.description, "Text and marker color retained with the legacy active/inactive mapping."],
        [Keys.category.components.breadcrumbWithArrow.props.colorShadow.name, "Shadow color"],
        [Keys.category.components.breadcrumbWithArrow.props.colorShadow.description, "Drop shadow color for the SVG step shapes."],
        [Keys.category.components.breadcrumbWithArrow.schemas.root.name, "Breadcrumb container"],
        [Keys.category.components.breadcrumbWithArrow.schemas.root.description, "Scrollable container for the responsive breadcrumb SVG."],
        [Keys.category.components.breadcrumbWithArrow.schemas.svg.name, "Responsive SVG"],
        [Keys.category.components.breadcrumbWithArrow.schemas.svg.description, "SVG canvas switches between chevron and connected-marker layouts."],
        [Keys.category.components.breadcrumbWithArrow.schemas.step.name, "Breadcrumb step"],
        [Keys.category.components.breadcrumbWithArrow.schemas.step.description, "Selectable step shape, title and completion marker."],
        [Keys.category.components.breadcrumbWithArrow.methods.selectBreadcrumb.name, "Select breadcrumb step"],
        [Keys.category.components.breadcrumbWithArrow.methods.selectBreadcrumb.description, "Called once on click or keyboard activation with the original step object."],
        [Keys.category.components.breadcrumbWithArrow.examples.default.name, "Chevron steps"],
        [Keys.category.components.breadcrumbWithArrow.examples.default.description, "Four SVG steps with the second step selected."],
        [Keys.category.components.breadcrumbWithArrow.examples.responsive.name, "Responsive layout"],
        [Keys.category.components.breadcrumbWithArrow.examples.responsive.description, "Resize the containing area to switch between wide chevrons and narrow markers."],

        /// Components -> BreadcrumbShadow
        [Keys.category.components.breadcrumbShadow.name, "Breadcrumb Shadow"],
        [Keys.category.components.breadcrumbShadow.description, "Page title bar with layered, clickable navigation ribbons."],
        [Keys.category.components.breadcrumbShadow.props.pageTitle.name, "Page title"],
        [Keys.category.components.breadcrumbShadow.props.pageTitle.description, "Text displayed as the page heading."],
        [Keys.category.components.breadcrumbShadow.props.pageNav.name, "Navigation items"],
        [Keys.category.components.breadcrumbShadow.props.pageNav.description, "Ordered items with a stable name and visible title."],
        [Keys.category.components.breadcrumbShadow.props.colorNav.name, "Navigation text color"],
        [Keys.category.components.breadcrumbShadow.props.colorNav.description, "Text and outer ribbon color for navigation items."],
        [Keys.category.components.breadcrumbShadow.props.backgroundColorNav.name, "Navigation background"],
        [Keys.category.components.breadcrumbShadow.props.backgroundColorNav.description, "Background and inner ribbon color for navigation items."],
        [Keys.category.components.breadcrumbShadow.props.colorHeader.name, "Heading color"],
        [Keys.category.components.breadcrumbShadow.props.colorHeader.description, "Page title text color."],
        [Keys.category.components.breadcrumbShadow.props.backgroundColorRoot.name, "Header background"],
        [Keys.category.components.breadcrumbShadow.props.backgroundColorRoot.description, "Background color of the breadcrumb header root."],
        [Keys.category.components.breadcrumbShadow.props.backIconPrimaryColor.name, "Back icon primary color"],
        [Keys.category.components.breadcrumbShadow.props.backIconPrimaryColor.description, "Primary color of the back icon."],
        [Keys.category.components.breadcrumbShadow.props.backIconSecondaryColor.name, "Back icon secondary color"],
        [Keys.category.components.breadcrumbShadow.props.backIconSecondaryColor.description, "Secondary color of the back icon."],
        [Keys.category.components.breadcrumbShadow.props.hasDivider.name, "Show divider"],
        [Keys.category.components.breadcrumbShadow.props.hasDivider.description, "Show a separator beside the title region."],
        [Keys.category.components.breadcrumbShadow.props.widthTitle.name, "Title region width"],
        [Keys.category.components.breadcrumbShadow.props.widthTitle.description, "Width allocated to the title region."],
        [Keys.category.components.breadcrumbShadow.props.hideNavigationBelow.name, "Navigation breakpoint"],
        [Keys.category.components.breadcrumbShadow.props.hideNavigationBelow.description, "Hide navigation at or below this viewport width, in pixels."],
        [Keys.category.components.breadcrumbShadow.props.size.name, "Size"],
        [Keys.category.components.breadcrumbShadow.props.size.description, "System size used for ribbon height, spacing and typography."],
        [Keys.category.components.breadcrumbShadow.schemas.root.name, "Breadcrumb shadow header"],
        [Keys.category.components.breadcrumbShadow.schemas.root.description, "Header row containing page title and navigation."],
        [Keys.category.components.breadcrumbShadow.schemas.title.name, "Page title"],
        [Keys.category.components.breadcrumbShadow.schemas.title.description, "Responsive title region."],
        [Keys.category.components.breadcrumbShadow.schemas.navigation.name, "Navigation"],
        [Keys.category.components.breadcrumbShadow.schemas.navigation.description, "Ribbon navigation hidden on narrow screens."],
        [Keys.category.components.breadcrumbShadow.schemas.navigationItem.name, "Navigation item"],
        [Keys.category.components.breadcrumbShadow.schemas.navigationItem.description, "Clickable ribbon item with layered triangular edge."],
        [Keys.category.components.breadcrumbShadow.methods.selectItem.name, "Select navigation item"],
        [Keys.category.components.breadcrumbShadow.methods.selectItem.description, "Called with the selected item's name and original object."],
        [Keys.category.components.breadcrumbShadow.examples.default.name, "Title only"],
        [Keys.category.components.breadcrumbShadow.examples.default.description, "Page heading without navigation items."],
        [Keys.category.components.breadcrumbShadow.examples.navigation.name, "Title with navigation"],
        [Keys.category.components.breadcrumbShadow.examples.navigation.description, "Page heading with two clickable ribbon items."],
        [Keys.category.components.breadcrumbShadow.examples.withoutBackButton.name, "Navigation without back button"],
        [Keys.category.components.breadcrumbShadow.examples.withoutBackButton.description, "Page heading with navigation items and no back button."],

        /// Components -> Pages -> Header -> PageHeader
        [Keys.category.components.pages.name, "Pages Components"],
        [Keys.category.components.pages.description, "Components used to compose page-level layouts."],
        [Keys.category.components.pages.header.name, "Header"],
        [Keys.category.components.pages.header.description, "Page header components."],
        [Keys.category.components.pages.sections.name, "Sections"],
        [Keys.category.components.pages.sections.description, "Page section components."],
        [Keys.category.components.pageHeader.name, "Page header"],
        [Keys.category.components.pageHeader.description, "Responsive page header composed from breadcrumb navigation and a hierarchical action menu."],
        [Keys.category.components.pageHeader.props.size.name, "Size"],
        [Keys.category.components.pageHeader.props.size.description, "Optional size override; null uses the system size."],
        [Keys.category.components.pageHeader.props.backgroundForm.name, "Header background"],
        [Keys.category.components.pageHeader.props.backgroundForm.description, "Background color of the page header form."],
        [Keys.category.components.pageHeader.props.formClass.name, "Form classes"],
        [Keys.category.components.pageHeader.props.formClass.description, "Additional classes for the header form."],
        [Keys.category.components.pageHeader.props.formStyles.name, "Form styles"],
        [Keys.category.components.pageHeader.props.formStyles.description, "Additional inline styles for the header form."],
        [Keys.category.components.pageHeader.props.colorIconPrimary.name, "Primary icon color"],
        [Keys.category.components.pageHeader.props.colorIconPrimary.description, "Fallback primary color for the back and menu icons."],
        [Keys.category.components.pageHeader.props.colorIconSecondary.name, "Secondary icon color"],
        [Keys.category.components.pageHeader.props.colorIconSecondary.description, "Fallback secondary color for the back and menu icons."],
        [Keys.category.components.pageHeader.props.hasIconBack.name, "Show back icon"],
        [Keys.category.components.pageHeader.props.hasIconBack.description, "Legacy-compatible fallback for the back icon and title divider."],
        [Keys.category.components.pageHeader.props.pageTitle.name, "Page title"],
        [Keys.category.components.pageHeader.props.pageTitle.description, "Text shown as the page title."],
        [Keys.category.components.pageHeader.props.pageNav.name, "Navigation items"],
        [Keys.category.components.pageHeader.props.pageNav.description, "Ordered breadcrumb navigation items with name and title."],
        [Keys.category.components.pageHeader.props.colorNav.name, "Navigation text color"],
        [Keys.category.components.pageHeader.props.colorNav.description, "Text color for navigation items."],
        [Keys.category.components.pageHeader.props.backgroundColorNav.name, "Navigation background"],
        [Keys.category.components.pageHeader.props.backgroundColorNav.description, "Background color for navigation items."],
        [Keys.category.components.pageHeader.props.colorHeader.name, "Title color"],
        [Keys.category.components.pageHeader.props.colorHeader.description, "Text color for the page title."],
        [Keys.category.components.pageHeader.props.optionsList.name, "Menu items"],
        [Keys.category.components.pageHeader.props.optionsList.description, "Hierarchical menu entries; menuItems overrides this compatibility prop when provided."],
        [Keys.category.components.pageHeader.props.hasBtnBack.name, "Show back button"],
        [Keys.category.components.pageHeader.props.hasBtnBack.description, "Overrides the legacy back icon visibility when provided."],
        [Keys.category.components.pageHeader.props.hasDivider.name, "Show title divider"],
        [Keys.category.components.pageHeader.props.hasDivider.description, "Overrides the legacy divider visibility when provided."],
        [Keys.category.components.pageHeader.props.widthTitle.name, "Title region width"],
        [Keys.category.components.pageHeader.props.widthTitle.description, "Width allocated to the title region."],
        [Keys.category.components.pageHeader.props.hideNavigationBelow.name, "Navigation breakpoint"],
        [Keys.category.components.pageHeader.props.hideNavigationBelow.description, "Hide navigation at or below this viewport width, in pixels."],
        [Keys.category.components.pageHeader.props.backgroundColorRoot.name, "Breadcrumb background"],
        [Keys.category.components.pageHeader.props.backgroundColorRoot.description, "Overrides the background color of the breadcrumb header."],
        [Keys.category.components.pageHeader.props.backIconPrimaryColor.name, "Back icon primary color"],
        [Keys.category.components.pageHeader.props.backIconPrimaryColor.description, "Overrides the primary back icon color."],
        [Keys.category.components.pageHeader.props.backIconSecondaryColor.name, "Back icon secondary color"],
        [Keys.category.components.pageHeader.props.backIconSecondaryColor.description, "Overrides the secondary back icon color."],
        [Keys.category.components.pageHeader.props.menuOrientation.name, "Menu orientation"],
        [Keys.category.components.pageHeader.props.menuOrientation.description, "Arranges first-level menu entries horizontally or vertically."],
        [Keys.category.components.pageHeader.props.menuDirection.name, "Menu direction"],
        [Keys.category.components.pageHeader.props.menuDirection.description, "Direction used by the hierarchical action menu."],
        [Keys.category.components.pageHeader.props.menuItems.name, "Menu item override"],
        [Keys.category.components.pageHeader.props.menuItems.description, "When non-null, these entries override optionsList."],
        [Keys.category.components.pageHeader.props.menuBackgroundColor.name, "Menu background"],
        [Keys.category.components.pageHeader.props.menuBackgroundColor.description, "Overrides the background color of the menu and submenus."],
        [Keys.category.components.pageHeader.props.menuItemBackgroundColorHover.name, "Menu hover background"],
        [Keys.category.components.pageHeader.props.menuItemBackgroundColorHover.description, "Background color for a hovered menu item."],
        [Keys.category.components.pageHeader.props.menuIconColor.name, "Menu icon primary color"],
        [Keys.category.components.pageHeader.props.menuIconColor.description, "Overrides the primary color of menu icons."],
        [Keys.category.components.pageHeader.props.menuIconSecondaryColor.name, "Menu icon secondary color"],
        [Keys.category.components.pageHeader.props.menuIconSecondaryColor.description, "Overrides the secondary color of menu icons."],
        [Keys.category.components.pageHeader.props.menuBorderRadius.name, "Menu border radius"],
        [Keys.category.components.pageHeader.props.menuBorderRadius.description, "Border radius forwarded to the menu."],
        [Keys.category.components.pageHeader.props.menuBorderWidth.name, "Menu border width"],
        [Keys.category.components.pageHeader.props.menuBorderWidth.description, "Border width forwarded to the menu."],
        [Keys.category.components.pageHeader.props.menuBorder.name, "Show menu border"],
        [Keys.category.components.pageHeader.props.menuBorder.description, "Controls menu border visibility."],
        [Keys.category.components.pageHeader.schemas.root.name, "Page header"],
        [Keys.category.components.pageHeader.schemas.root.description, "Root wrapper for the responsive page header."],
        [Keys.category.components.pageHeader.schemas.form.name, "Header form"],
        [Keys.category.components.pageHeader.schemas.form.description, "Flex row containing the breadcrumb header and action menu."],
        [Keys.category.components.pageHeader.schemas.main.name, "Breadcrumb region"],
        [Keys.category.components.pageHeader.schemas.main.description, "Main region that hosts ComponentBreadcrumbShadow."],
        [Keys.category.components.pageHeader.schemas.options.name, "Actions region"],
        [Keys.category.components.pageHeader.schemas.options.description, "Trailing region that hosts ComponentMenuMore."],
        [Keys.category.components.pageHeader.methods.back.name, "Back"],
        [Keys.category.components.pageHeader.methods.back.description, "Called when the back icon is activated."],
        [Keys.category.components.pageHeader.methods.selectNavItem.name, "Select navigation item"],
        [Keys.category.components.pageHeader.methods.selectNavItem.description, "Called with the selected navigation item."],
        [Keys.category.components.pageHeader.methods.selectOption.name, "Select menu option"],
        [Keys.category.components.pageHeader.methods.selectOption.description, "Called with the selected menu action name and item."],
        [Keys.category.components.pageHeader.examples.default.name, "Basic page header"],
        [Keys.category.components.pageHeader.examples.default.description, "Page title and header actions."],
        [Keys.category.components.pageHeader.examples.navigation.name, "Header with navigation"],
        [Keys.category.components.pageHeader.examples.navigation.description, "Page title with breadcrumb navigation items."],
        [Keys.category.components.pageHeader.examples.options.name, "Header with nested actions"],
        [Keys.category.components.pageHeader.examples.options.description, "Header with grouped menu entries and nested submenus."],
        [Keys.category.components.pageHeader.examples.withoutBack.name, "Header without back button"],
        [Keys.category.components.pageHeader.examples.withoutBack.description, "Page header with navigation and actions without a back icon."],

        /// Components -> Inputs
        [
            Keys.category.components.inputs.name,
            "Input Components"
        ],
        [
            Keys.category.components.inputs.description,
            "A list of user input components"
        ],

        /// Components -> InputCheckBox
        [
            Keys.category.components.inputCheckBox.name,
            "Input CheckBox"
        ],
        [
            Keys.category.components.inputCheckBox.description,
            "Checkbox component with select and disable capability"
        ],
        [
            Keys.category.components.inputCheckBox.props.value.name,
            "Value"
        ],
        [
            Keys.category.components.inputCheckBox.props.value.description,
            "Boolean value of the checkbox (checked or not)"
        ],
        [
            Keys.category.components.inputCheckBox.props.isDisable.name,
            "Is Disable"
        ],
        [
            Keys.category.components.inputCheckBox.props.isDisable.description,
            "Whether the checkbox is disabled"
        ],
        [
            Keys.category.components.inputCheckBox.props.name.name,
            "Name"
        ],
        [
            Keys.category.components.inputCheckBox.props.name.description,
            "Internal name of the checkbox"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelShow.name,
            "Label Show"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelShow.description,
            "Show or hide the checkbox label"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelBackground.name,
            "Label Background"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelBackground.description,
            "Background color of the checkbox label"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelRadius.name,
            "Label Radius"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelRadius.description,
            "Border radius of the checkbox label corners"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelMinWidth.name,
            "Label Min Width"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelMinWidth.description,
            "Minimum width of the checkbox label"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTitle.name,
            "Label Title"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTitle.description,
            "Title of the checkbox label"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelFor.name,
            "Label For"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelFor.description,
            "Label for attribute to connect to input"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelStyle.name,
            "Label Style"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelStyle.description,
            "CSS styles for the checkbox label"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelClass.name,
            "Label Class"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelClass.description,
            "CSS classes for the checkbox label"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelColor.name,
            "Label Color"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelColor.description,
            "Text color of the checkbox label"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipIcon.name,
            "Label Tooltip Icon"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipIcon.description,
            "Tooltip icon of the checkbox label"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipDescription.name,
            "Label Tooltip"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipDescription.description,
            "Tooltip description of the checkbox label"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipBackground.name,
            "Label Tooltip Background"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipBackground.description,
            "Tooltip background color of the checkbox label"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipColor.name,
            "Label Tooltip Color"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipColor.description,
            "Tooltip text color of the checkbox label"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipPosition.name,
            "Label Tooltip Position"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipPosition.description,
            "Tooltip position of the checkbox label"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipDirection.name,
            "Label Tooltip Direction"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipDirection.description,
            "Tooltip direction of the checkbox label"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconClass.name,
            "Border Icon Class"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconClass.description,
            "CSS classes for the checkbox border icon"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconStyles.name,
            "Border Icon Styles"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconStyles.description,
            "CSS styles for the checkbox border icon"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconColor_selected.name,
            "Border Color Selected"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconColor_selected.description,
            "Border color when checkbox is selected"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconColor_unSelected.name,
            "Border Color Unselected"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconColor_unSelected.description,
            "Border color when checkbox is not selected"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconColor_disable.name,
            "Border Color Disabled"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconColor_disable.description,
            "Border color when checkbox is disabled"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconWidth.name,
            "Border Icon Width"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconWidth.description,
            "Border width of the icon box"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconRadius.name,
            "Border Icon Radius"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconRadius.description,
            "Border radius of the icon box corners"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconOpacity.name,
            "Border Icon Opacity"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconOpacity.description,
            "Opacity level of the icon box"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconBackground_selected.name,
            "Background Selected"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconBackground_selected.description,
            "Background color when checkbox is selected"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconBackground_unSelected.name,
            "Background Unselected"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconBackground_unSelected.description,
            "Background color when checkbox is not selected"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconBackground_disable.name,
            "Background Disabled"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconBackground_disable.description,
            "Background color when checkbox is disabled"
        ],
        [
            Keys.category.components.inputCheckBox.props.icon.name,
            "Icon"
        ],
        [
            Keys.category.components.inputCheckBox.props.icon.description,
            "Icon displayed inside the checkbox box"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconClass.name,
            "Icon Class"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconClass.description,
            "CSS classes for the icon"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconStyles.name,
            "Icon Styles"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconStyles.description,
            "CSS styles for the icon"
        ],
        [
            Keys.category.components.inputCheckBox.props.title.name,
            "Title"
        ],
        [
            Keys.category.components.inputCheckBox.props.title.description,
            "Title text of the checkbox"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleShow.name,
            "Show Title"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleShow.description,
            "Whether to show the title"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleClass.name,
            "Title Class"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleClass.description,
            "CSS classes for the title"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleStyles.name,
            "Title Styles"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleStyles.description,
            "CSS styles for the title"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleColor_selected.name,
            "Title Color Selected"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleColor_selected.description,
            "Title color when checkbox is selected"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleColor_unSelected.name,
            "Title Color Unselected"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleColor_unSelected.description,
            "Title color when checkbox is not selected"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleColor_disable.name,
            "Title Color Disabled"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleColor_disable.description,
            "Title color when checkbox is disabled"
        ],
        [
            Keys.category.components.inputCheckBox.props.listRules.name,
            "Rules List"
        ],
        [
            Keys.category.components.inputCheckBox.props.listRules.description,
            "Array of validation rules to check the checkbox value"
        ],
        [
            Keys.category.components.inputCheckBox.props.msgRules.name,
            "Custom Messages"
        ],
        [
            Keys.category.components.inputCheckBox.props.msgRules.description,
            "Dictionary of alternative messages for rules"
        ],
        [
            Keys.category.components.inputCheckBox.props.validateSize.name,
            "Validate Size"
        ],
        [
            Keys.category.components.inputCheckBox.props.validateSize.description,
            "Size of validation rule icons and fonts"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconSuccess.name,
            "Success Icon"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconSuccess.description,
            "Icon displayed when validation passes"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconError.name,
            "Error Icon"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconError.description,
            "Icon displayed when validation fails"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.main.name,
            "Main"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.main.description,
            "Main section of the checkbox"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.label.name,
            "Label"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.label.description,
            "Label section of the checkbox"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.mainIcon.name,
            "Icon Box"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.mainIcon.description,
            "Icon box of the checkbox"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.mainIconCheckbox.name,
            "Check Icon"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.mainIconCheckbox.description,
            "Check icon inside the box"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.mainTitle.name,
            "Title"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.mainTitle.description,
            "Title section of the checkbox"
        ],
        [
            Keys.category.components.inputCheckBox.methods.click.description,
            "Callback when the checkbox is clicked"
        ],
        [
            Keys.category.components.inputCheckBox.examples.default.name,
            "Default"
        ],
        [
            Keys.category.components.inputCheckBox.examples.default.description,
            "Display a simple checkbox"
        ],

        /// Components -> InputRadioBox
        [Keys.category.components.inputRadioBox.name, "Input Radio Box"],
        [Keys.category.components.inputRadioBox.description, "Radio option group with selected state, vertical or horizontal layout, and validation"],
        [Keys.category.components.inputRadioBox.props.name.name, "Name"],
        [Keys.category.components.inputRadioBox.props.name.description, "Name submitted with the selected option"],
        [Keys.category.components.inputRadioBox.props.title.name, "Title"],
        [Keys.category.components.inputRadioBox.props.title.description, "Validation title, independent of the visible label"],
        [Keys.category.components.inputRadioBox.props.options.name, "Options"],
        [Keys.category.components.inputRadioBox.props.options.description, "Options with an id, title, and optional body"],
        [Keys.category.components.inputRadioBox.props.itemSelected.name, "Selected item"],
        [Keys.category.components.inputRadioBox.props.itemSelected.description, "Selected option id; accepts an observable value"],
        [Keys.category.components.inputRadioBox.props.direction.name, "Direction"],
        [Keys.category.components.inputRadioBox.props.direction.description, "Arrange options vertically or horizontally"],
        [Keys.category.components.inputRadioBox.props.firstCallback.name, "Initial callback"],
        [Keys.category.components.inputRadioBox.props.firstCallback.description, "Call selection callback once for the initial selected option"],
        [Keys.category.components.inputRadioBox.props.borderIconClass.name, "Control classes"],
        [Keys.category.components.inputRadioBox.props.borderIconClass.description, "Classes for each radio control"],
        [Keys.category.components.inputRadioBox.props.borderIconStyles.name, "Control styles"],
        [Keys.category.components.inputRadioBox.props.borderIconStyles.description, "Inline styles for each radio control"],
        [Keys.category.components.inputRadioBox.props.borderIconColorSelected.name, "Selected border color"],
        [Keys.category.components.inputRadioBox.props.borderIconColorSelected.description, "Radio control border color when selected"],
        [Keys.category.components.inputRadioBox.props.borderIconColorUnSelected.name, "Unselected border color"],
        [Keys.category.components.inputRadioBox.props.borderIconColorUnSelected.description, "Radio control border color when unselected"],
        [Keys.category.components.inputRadioBox.props.borderIconColorDisable.name, "Disabled border color"],
        [Keys.category.components.inputRadioBox.props.borderIconColorDisable.description, "Radio control border color when disabled"],
        [Keys.category.components.inputRadioBox.props.borderIconWidth.name, "Control border width"],
        [Keys.category.components.inputRadioBox.props.borderIconWidth.description, "Radio control border width"],
        [Keys.category.components.inputRadioBox.props.borderIconRadius.name, "Control border radius"],
        [Keys.category.components.inputRadioBox.props.borderIconRadius.description, "Radio control border radius"],
        [Keys.category.components.inputRadioBox.props.borderIconOpacity.name, "Control opacity"],
        [Keys.category.components.inputRadioBox.props.borderIconOpacity.description, "Radio control opacity"],
        [Keys.category.components.inputRadioBox.props.borderIconBackgroundSelected.name, "Selected background"],
        [Keys.category.components.inputRadioBox.props.borderIconBackgroundSelected.description, "Radio control background when selected"],
        [Keys.category.components.inputRadioBox.props.borderIconBackgroundUnSelected.name, "Unselected background"],
        [Keys.category.components.inputRadioBox.props.borderIconBackgroundUnSelected.description, "Radio control background when unselected"],
        [Keys.category.components.inputRadioBox.props.borderIconBackgroundDisable.name, "Disabled background"],
        [Keys.category.components.inputRadioBox.props.borderIconBackgroundDisable.description, "Radio control background when disabled"],
        [Keys.category.components.inputRadioBox.props.icon.name, "Selected icon"],
        [Keys.category.components.inputRadioBox.props.icon.description, "Icon shown in the selected control"],
        [Keys.category.components.inputRadioBox.props.iconClass.name, "Icon classes"],
        [Keys.category.components.inputRadioBox.props.iconClass.description, "Classes for the selected icon"],
        [Keys.category.components.inputRadioBox.props.iconStyles.name, "Icon styles"],
        [Keys.category.components.inputRadioBox.props.iconStyles.description, "Inline styles for the selected icon"],
        [Keys.category.components.inputRadioBox.props.titleShow.name, "Show option title"],
        [Keys.category.components.inputRadioBox.props.titleShow.description, "Show or hide each option title"],
        [Keys.category.components.inputRadioBox.props.titleClass.name, "Title classes"],
        [Keys.category.components.inputRadioBox.props.titleClass.description, "Classes for option titles"],
        [Keys.category.components.inputRadioBox.props.titleStyles.name, "Title styles"],
        [Keys.category.components.inputRadioBox.props.titleStyles.description, "Inline styles for option titles"],
        [Keys.category.components.inputRadioBox.props.titleColorSelected.name, "Selected title color"],
        [Keys.category.components.inputRadioBox.props.titleColorSelected.description, "Title color for the selected option"],
        [Keys.category.components.inputRadioBox.props.titleColorUnSelected.name, "Unselected title color"],
        [Keys.category.components.inputRadioBox.props.titleColorUnSelected.description, "Title color for unselected options"],
        [Keys.category.components.inputRadioBox.props.titleColorDisable.name, "Disabled title color"],
        [Keys.category.components.inputRadioBox.props.titleColorDisable.description, "Title color when the component is disabled"],
        [Keys.category.components.inputRadioBox.props.isAbsoluteRule.name, "Absolute validation"],
        [Keys.category.components.inputRadioBox.props.isAbsoluteRule.description, "Position validation messages absolutely"],
        [Keys.category.components.inputRadioBox.props.listRules.name, "Validation rules"],
        [Keys.category.components.inputRadioBox.props.listRules.description, "Rules used to validate the selected value"],
        [Keys.category.components.inputRadioBox.props.msgRules.name, "Validation messages"],
        [Keys.category.components.inputRadioBox.props.msgRules.description, "Custom validation messages"],
        [Keys.category.components.inputRadioBox.props.isDisable.name, "Disabled"],
        [Keys.category.components.inputRadioBox.props.isDisable.description, "Disable option selection"],
        [Keys.category.components.inputRadioBox.schemas.form.name, "Form"],
        [Keys.category.components.inputRadioBox.schemas.form.description, "Radio box form"],
        [Keys.category.components.inputRadioBox.schemas.options.name, "Options"],
        [Keys.category.components.inputRadioBox.schemas.options.description, "Option list"],
        [Keys.category.components.inputRadioBox.schemas.option.name, "Option"],
        [Keys.category.components.inputRadioBox.schemas.option.description, "A single radio option"],
        [Keys.category.components.inputRadioBox.schemas.optionControl.name, "Option control"],
        [Keys.category.components.inputRadioBox.schemas.optionControl.description, "Radio selection control"],
        [Keys.category.components.inputRadioBox.schemas.optionIcon.name, "Selection icon"],
        [Keys.category.components.inputRadioBox.schemas.optionIcon.description, "Icon inside the selected control"],
        [Keys.category.components.inputRadioBox.schemas.optionTitle.name, "Option title"],
        [Keys.category.components.inputRadioBox.schemas.optionTitle.description, "Visible option title"],
        [Keys.category.components.inputRadioBox.schemas.optionBody.name, "Option body"],
        [Keys.category.components.inputRadioBox.schemas.optionBody.description, "Body shown for a selected option"],
        [Keys.category.components.inputRadioBox.schemas.sharedBody.name, "Shared body"],
        [Keys.category.components.inputRadioBox.schemas.sharedBody.description, "Shared selected body in horizontal layout"],
        [Keys.category.components.inputRadioBox.schemas.validate.name, "Validation"],
        [Keys.category.components.inputRadioBox.schemas.validate.description, "Selected value validation"],
        [Keys.category.components.inputRadioBox.methods.selectItem.description, "Called after an option is selected, with its id and index"],
        [Keys.category.components.inputRadioBox.examples.default.name, "Default radio box"],
        [Keys.category.components.inputRadioBox.examples.default.description, "Radio box with observable selection, label, options, and selected option body"],

        [Keys.category.components.inputRadioBox.examples.horizontal.name, "Horizontal radio group"],
        [Keys.category.components.inputRadioBox.examples.horizontal.description, "Radio options arranged horizontally with a shared selected body"],
        [Keys.category.components.inputRadioBox.examples.validation.name, "Validation example"],
        [Keys.category.components.inputRadioBox.examples.validation.description, "Radio box with required selection validation"],

        [Keys.category.components.inputRadioBox.methods.itemIndex.name, "Option index"],
        [Keys.category.components.inputRadioBox.methods.itemIndex.description, "Zero-based position of the selected option"],
        /// Components -> InputSelectOption
        [Keys.category.components.inputSelectOption.name, "Option select input"],
        [Keys.category.components.inputSelectOption.description, "Input for selecting one option from a list"],
        [Keys.category.components.inputSelectOption.props.name.name, "Field name"],
        [Keys.category.components.inputSelectOption.props.name.description, "Form field name"],
        [Keys.category.components.inputSelectOption.props.itemSelected.name, "Selected option"],
        [Keys.category.components.inputSelectOption.props.itemSelected.description, "Selected option ID; an Observable value is also accepted"],
        [Keys.category.components.inputSelectOption.props.options.name, "Options"],
        [Keys.category.components.inputSelectOption.props.options.description, "Options with an ID and display name"],
        [Keys.category.components.inputSelectOption.props.placeholder.name, "Placeholder"],
        [Keys.category.components.inputSelectOption.props.placeholder.description, "Text shown when no option is selected"],
        [Keys.category.components.inputSelectOption.props.isDisable.name, "Disabled"],
        [Keys.category.components.inputSelectOption.props.isDisable.description, "Prevent changing the selected option"],
        [Keys.category.components.inputSelectOption.props.inputClass.name, "Input classes"],
        [Keys.category.components.inputSelectOption.props.inputClass.description, "CSS classes for the select input"],
        [Keys.category.components.inputSelectOption.props.inputStyles.name, "Input styles"],
        [Keys.category.components.inputSelectOption.props.inputStyles.description, "Inline styles for the select input"],
        [Keys.category.components.inputSelectOption.schemas.form.name, "Select form"],
        [Keys.category.components.inputSelectOption.schemas.form.description, "Main structure for the option select input"],
        [Keys.category.components.inputSelectOption.schemas.select.name, "Option selector"],
        [Keys.category.components.inputSelectOption.schemas.select.description, "Control for selecting one option"],
        [Keys.category.components.inputSelectOption.methods.selectChange.description, "Called with the value after the selected option changes"],
        [Keys.category.components.inputSelectOption.examples.default.name, "Simple option selector"],
        [Keys.category.components.inputSelectOption.examples.default.description, "Option selector without an icon or button"],
        [Keys.category.components.inputSelectOption.examples.withIconAndButton.name, "Option selector with icon and button"],
        [Keys.category.components.inputSelectOption.examples.withIconAndButton.description, "Option selector with an icon and add button"],
        [Keys.category.components.inputSelectOption.examples.withIcon.name, "Option selector with icon"],
        [Keys.category.components.inputSelectOption.examples.withIcon.description, "Option selector with an icon and no button"],
        [Keys.category.components.inputSelectOption.examples.withButton.name, "Option selector with button"],
        [Keys.category.components.inputSelectOption.examples.withButton.description, "Option selector with an add button and no icon"],

        /// Components -> InputOtp
        [Keys.category.components.inputOtp.name, "One-time code input"],
        [Keys.category.components.inputOtp.description, "Multi-field one-time code input with a countdown"],
        [Keys.category.components.inputOtp.props.name.name, "Field name"],
        [Keys.category.components.inputOtp.props.name.description, "Base name used to identify the code fields"],
        [Keys.category.components.inputOtp.props.input.name, "Delivery destination"],
        [Keys.category.components.inputOtp.props.input.description, "Phone number or email address that received the code"],
        [Keys.category.components.inputOtp.props.langs.name, "Language text"],
        [Keys.category.components.inputOtp.props.langs.description, "Title and tooltip text for the code input"],
        [Keys.category.components.inputOtp.props.length.name, "Field count"],
        [Keys.category.components.inputOtp.props.length.description, "Number of one-character code fields"],
        [Keys.category.components.inputOtp.schemas.otpStructure.name, "OTP structure"],
        [Keys.category.components.inputOtp.schemas.otpStructure.description, "Root structure for the one-time code input"],
        [Keys.category.components.inputOtp.schemas.value.name, "Hidden value"],
        [Keys.category.components.inputOtp.schemas.value.description, "Hidden input holding the combined code"],
        [Keys.category.components.inputOtp.schemas.elements.name, "OTP elements"],
        [Keys.category.components.inputOtp.schemas.elements.description, "Destination label, code fields, and countdown"],
        [Keys.category.components.inputOtp.schemas.label.name, "Destination label"],
        [Keys.category.components.inputOtp.schemas.label.description, "Text describing where the code was sent"],
        [Keys.category.components.inputOtp.schemas.inputs.name, "Code fields"],
        [Keys.category.components.inputOtp.schemas.inputs.description, "One-character fields with keyboard navigation"],
        [Keys.category.components.inputOtp.schemas.timerDown.name, "Countdown"],
        [Keys.category.components.inputOtp.schemas.timerDown.description, "Tooltip, retry action, and countdown completion"],
        [Keys.category.components.inputOtp.methods.getNewToken.description, "Request a new one-time code"],
        [Keys.category.components.inputOtp.methods.finishToken.description, "The code validity countdown finished"],
        [Keys.category.components.inputOtp.methods.completeInputOtp.description, "All one-time code fields are filled"],
        [Keys.category.components.inputOtp.methods.change.description, "The combined code value changed"],
        [Keys.category.components.inputOtp.examples.default.name, "Default"],
        [Keys.category.components.inputOtp.examples.default.description, "Display a six-field one-time code input"],

        /// Components -> Input
        [Keys.category.components.inputGroup.name, "Input group"],
        [Keys.category.components.inputGroup.description, "A group of simple input components arranged in a shared form."],
        [Keys.category.components.inputGroup.props.inputs.name, "Inputs"],
        [Keys.category.components.inputGroup.props.inputs.description, "Named form groups containing LABEL and INPUT items with Bootstrap column widths."],
        [Keys.category.components.inputGroup.props.groupSelected.name, "Selected form group"],
        [Keys.category.components.inputGroup.props.groupSelected.description, "Id of the selected form group; defaults to the first group when empty or invalid."],
        [Keys.category.components.inputGroup.methods.changeGroup.name, "Form group changed"],
        [Keys.category.components.inputGroup.methods.changeGroup.description, "Fires when a different form group is selected; receives the selected id and group."],
        [Keys.category.components.inputGroup.schemas.form.name, "Form"],
        [Keys.category.components.inputGroup.schemas.form.description, "Labels and simple input components arranged in the form."],
        [Keys.category.components.inputGroup.examples.default.name, "Default"],
        [Keys.category.components.inputGroup.examples.default.description, "Switches between Edit profile and Create profile groups from the header menu."],
        [Keys.category.components.input.name, "Input"],
        [Keys.category.components.input.description, "A form input with optional icon, add button, and validation"],
        [Keys.category.components.input.props.name.name, "Field name"], [Keys.category.components.input.props.name.description, "Form name for the input"],
        [Keys.category.components.input.props.value.name, "Value"], [Keys.category.components.input.props.value.description, "Current input value"],
        [Keys.category.components.input.props.isDisable.name, "Disabled"], [Keys.category.components.input.props.isDisable.description, "Disables the input"],
        [Keys.category.components.input.props.labelTitle.name, "Label title"], [Keys.category.components.input.props.labelTitle.description, "Text displayed above the input"],
        [Keys.category.components.input.props.title.name, "Validation title"], [Keys.category.components.input.props.title.description, "Title used by validation messages"],
        [Keys.category.components.input.props.backgroundColorForm.name, "Background color"], [Keys.category.components.input.props.backgroundColorForm.description, "Background color of the input frame"],
        [Keys.category.components.input.props.formBorderRadius.name, "Frame radius"], [Keys.category.components.input.props.formBorderRadius.description, "Corner radius of the input frame"],
        [Keys.category.components.input.props.colorIcon.name, "Icon color"], [Keys.category.components.input.props.colorIcon.description, "Color of the input icon"],
        [Keys.category.components.input.props.inputClass.name, "Input classes"], [Keys.category.components.input.props.inputClass.description, "Additional CSS classes for the input"],
        [Keys.category.components.input.props.inputStyles.name, "Input styles"], [Keys.category.components.input.props.inputStyles.description, "Additional CSS styles for the input"],
        [Keys.category.components.input.props.inputBorderColor.name, "Input border color"], [Keys.category.components.input.props.inputBorderColor.description, "Border color when the input is not focused"],
        [Keys.category.components.input.props.inputBorderColorFocus.name, "Focused border color"], [Keys.category.components.input.props.inputBorderColorFocus.description, "Border color while the input is focused"],
        [Keys.category.components.input.props.inputBorderWidth.name, "Input border width"], [Keys.category.components.input.props.inputBorderWidth.description, "System border width for the input"],
        [Keys.category.components.input.props.inputBorderRadius.name, "Input border radius"], [Keys.category.components.input.props.inputBorderRadius.description, "System border radius for the input; null removes the radius"],
        [Keys.category.components.input.props.type.name, "Input type"], [Keys.category.components.input.props.type.description, "Standard input element type"],
        [Keys.category.components.input.props.placeholder.name, "Placeholder"], [Keys.category.components.input.props.placeholder.description, "Text shown while the input is empty"],
        [Keys.category.components.input.props.icon.name, "Icon"], [Keys.category.components.input.props.icon.description, "Optional icon beside the input"],
        [Keys.category.components.input.props.btnAddStatus.name, "Show add button"], [Keys.category.components.input.props.btnAddStatus.description, "Displays the add button"],
        [Keys.category.components.input.props.btnAddWidth.name, "Add button width"], [Keys.category.components.input.props.btnAddWidth.description, "Button width in pixels"],
        [Keys.category.components.input.props.btnAddIcon.name, "Button icon"], [Keys.category.components.input.props.btnAddIcon.description, "Legacy compatibility value; ignored by the new component"],
        [Keys.category.components.input.props.btnAddTitle.name, "Button title"], [Keys.category.components.input.props.btnAddTitle.description, "Add button text"],
        [Keys.category.components.input.props.btnAddClass.name, "Button classes"], [Keys.category.components.input.props.btnAddClass.description, "Additional CSS classes for the button"],
        [Keys.category.components.input.props.btnColor.name, "Button color"], [Keys.category.components.input.props.btnColor.description, "Semantic color of the add button"],
        [Keys.category.components.input.props.hasRules.name, "Validation"], [Keys.category.components.input.props.hasRules.description, "Enables input validation"],
        [Keys.category.components.input.props.isAbsoluteRule.name, "Floating validation"], [Keys.category.components.input.props.isAbsoluteRule.description, "Displays validation messages as a floating element"],
        [Keys.category.components.input.props.listRules.name, "Validation rules"], [Keys.category.components.input.props.listRules.description, "Rules used to validate the input"],
        [Keys.category.components.input.props.msgRules.name, "Validation messages"], [Keys.category.components.input.props.msgRules.description, "Custom messages for validation rules"],
        [Keys.category.components.input.schemas.form.name, "Input form"], [Keys.category.components.input.schemas.form.description, "Main frame containing the input and supporting elements"],
        [Keys.category.components.input.schemas.label.name, "Input label"], [Keys.category.components.input.schemas.label.description, "Input label composed from ComponentLabel"],
        [Keys.category.components.input.schemas.input.name, "Simple input"], [Keys.category.components.input.schemas.input.description, "The actual input rendered by ComponentInputSimple"],
        [Keys.category.components.input.schemas.icon.name, "Input icon"], [Keys.category.components.input.schemas.icon.description, "Optional icon that focuses the input"],
        [Keys.category.components.input.schemas.button.name, "Add button"], [Keys.category.components.input.schemas.button.description, "Optional action button"],
        [Keys.category.components.input.schemas.validate.name, "Validation"], [Keys.category.components.input.schemas.validate.description, "Validation messages for the input"],
        [Keys.category.components.input.methods.inputChange.description, "Input value changed"],
        [Keys.category.components.input.methods.inputFocus.description, "Input received focus"],
        [Keys.category.components.input.methods.inputBlur.description, "Input lost focus"],
        [Keys.category.components.input.methods.clickButton.description, "Add button clicked"],
        [Keys.category.components.input.examples.default.name, "Default"],
        [Keys.category.components.input.examples.default.description, "Standard form input without an icon"],
        [Keys.category.components.input.examples.withIcon.name, "With icon"],
        [Keys.category.components.input.examples.withIcon.description, "Input with a leading icon"],
        [Keys.category.components.input.examples.withAddButton.name, "With add button"],
        [Keys.category.components.input.examples.withAddButton.description, "Input with an add action"],
        [Keys.category.components.input.examples.withValidation.name, "With validation"],
        [Keys.category.components.input.examples.withValidation.description, "Input with validation rules"],

        [Keys.category.components.inputDescription.name, "Description input"],
        [Keys.category.components.inputDescription.description, "Multiline form input composed from ComponentInputDescriptionSimple"],
        [Keys.category.components.inputDescription.props.name.name, "Field name"], [Keys.category.components.inputDescription.props.name.description, "Form name for the textarea"],
        [Keys.category.components.inputDescription.props.value.name, "Value"], [Keys.category.components.inputDescription.props.value.description, "Current multiline value"],
        [Keys.category.components.inputDescription.props.isDisable.name, "Disabled"], [Keys.category.components.inputDescription.props.isDisable.description, "Disables editing and clearing the description"],
        [Keys.category.components.inputDescription.props.placeholder.name, "Placeholder"], [Keys.category.components.inputDescription.props.placeholder.description, "Hint shown while the description is empty"],
        [Keys.category.components.inputDescription.props.rows.name, "Rows"], [Keys.category.components.inputDescription.props.rows.description, "Initial visible row count"],
        [Keys.category.components.inputDescription.props.resize.name, "Resize mode"], [Keys.category.components.inputDescription.props.resize.description, "Native textarea resize behavior"],
        [Keys.category.components.inputDescription.props.inputClass.name, "Textarea classes"], [Keys.category.components.inputDescription.props.inputClass.description, "Additional CSS classes for the textarea"],
        [Keys.category.components.inputDescription.props.inputStyles.name, "Textarea styles"], [Keys.category.components.inputDescription.props.inputStyles.description, "Additional inline styles for the textarea"],
        [Keys.category.components.inputDescription.props.inputBorderColor.name, "Border color"], [Keys.category.components.inputDescription.props.inputBorderColor.description, "Textarea border color while not focused"],
        [Keys.category.components.inputDescription.props.inputBorderColorFocus.name, "Focused border color"], [Keys.category.components.inputDescription.props.inputBorderColorFocus.description, "Textarea border color while focused"],
        [Keys.category.components.inputDescription.props.inputBorderWidth.name, "Border width"], [Keys.category.components.inputDescription.props.inputBorderWidth.description, "System border width for the textarea"],
        [Keys.category.components.inputDescription.props.inputBorderRadius.name, "Border radius"], [Keys.category.components.inputDescription.props.inputBorderRadius.description, "System border radius for the textarea"],
        [Keys.category.components.inputDescription.props.backgroundColorForm.name, "Form background"], [Keys.category.components.inputDescription.props.backgroundColorForm.description, "Background color of the description form wrapper"],
        [Keys.category.components.inputDescription.props.formBorderRadius.name, "Form radius"], [Keys.category.components.inputDescription.props.formBorderRadius.description, "System radius of the description form wrapper"],
        [Keys.category.components.inputDescription.props.title.name, "Validation title"], [Keys.category.components.inputDescription.props.title.description, "Title used by validation messages"],
        [Keys.category.components.inputDescription.props.hasRules.name, "Validation"], [Keys.category.components.inputDescription.props.hasRules.description, "Enables description validation"],
        [Keys.category.components.inputDescription.props.isAbsoluteRule.name, "Floating validation"], [Keys.category.components.inputDescription.props.isAbsoluteRule.description, "Displays validation messages as a floating element"],
        [Keys.category.components.inputDescription.props.listRules.name, "Validation rules"], [Keys.category.components.inputDescription.props.listRules.description, "Validation rules applied to the description"],
        [Keys.category.components.inputDescription.props.msgRules.name, "Validation messages"], [Keys.category.components.inputDescription.props.msgRules.description, "Custom validation messages"],
        [Keys.category.components.inputDescription.schemas.form.name, "Description form"], [Keys.category.components.inputDescription.schemas.form.description, "Wrapper containing the multiline input component"],
        [Keys.category.components.inputDescription.schemas.description.name, "Description textarea"], [Keys.category.components.inputDescription.schemas.description.description, "Textarea rendered by ComponentInputDescriptionSimple"],
        [Keys.category.components.inputDescription.schemas.validate.name, "Validation"], [Keys.category.components.inputDescription.schemas.validate.description, "Validation messages for the description"],
        [Keys.category.components.inputDescription.methods.inputChange.description, "Description value changed"],
        [Keys.category.components.inputDescription.methods.inputFocus.description, "Description received focus"],
        [Keys.category.components.inputDescription.methods.inputBlur.description, "Description lost focus"],
        [Keys.category.components.inputDescription.examples.default.name, "Default"], [Keys.category.components.inputDescription.examples.default.description, "Multiline description with a label and placeholder"],
        [Keys.category.components.inputDescription.examples.disabled.name, "Disabled"], [Keys.category.components.inputDescription.examples.disabled.description, "Description value displayed in a disabled state"],
        [Keys.category.components.inputDescription.examples.withValidation.name, "With validation"], [Keys.category.components.inputDescription.examples.withValidation.description, "Required validation for a multiline description"],

        [Keys.category.components.inputJson.name, "JSON input"], [Keys.category.components.inputJson.description, "Edit JSON source with a live tree preview"],
        [Keys.category.components.inputJson.props.name.name, "Field name"], [Keys.category.components.inputJson.props.name.description, "Name of the JSON input field"],
        [Keys.category.components.inputJson.props.value.name, "JSON source"], [Keys.category.components.inputJson.props.value.description, "Raw JSON text in the editor"],
        [Keys.category.components.inputJson.props.isDisable.name, "Disabled"], [Keys.category.components.inputJson.props.isDisable.description, "Makes the JSON editor read-only"],
        [Keys.category.components.inputJson.props.placeholder.name, "Placeholder"], [Keys.category.components.inputJson.props.placeholder.description, "Hint displayed in the JSON editor"],
        [Keys.category.components.inputJson.props.title.name, "Validation title"], [Keys.category.components.inputJson.props.title.description, "Title used in validation messages"],
        [Keys.category.components.inputJson.props.hasHeader.name, "Show header"], [Keys.category.components.inputJson.props.hasHeader.description, "Renders the editor header when enabled"],
        [Keys.category.components.inputJson.props.headerTitle.name, "Header title"], [Keys.category.components.inputJson.props.headerTitle.description, "Visible title in the editor header"],
        [Keys.category.components.inputJson.props.numbersBackgroundColor.name, "Line number background"], [Keys.category.components.inputJson.props.numbersBackgroundColor.description, "Background color of the line number gutter"],
        [Keys.category.components.inputJson.props.numbersColor.name, "Line number color"], [Keys.category.components.inputJson.props.numbersColor.description, "Text color of line numbers"],
        [Keys.category.components.inputJson.props.numberActiveBackgroundColor.name, "Active line number background"], [Keys.category.components.inputJson.props.numberActiveBackgroundColor.description, "Background color of the active line number"],
        [Keys.category.components.inputJson.props.lineActiveBackgroundColor.name, "Active line background"], [Keys.category.components.inputJson.props.lineActiveBackgroundColor.description, "Background color of the active editor line"],
        [Keys.category.components.inputJson.props.themeLightBackgroundColor.name, "Light editor background"], [Keys.category.components.inputJson.props.themeLightBackgroundColor.description, "Editor background used in light theme"],
        [Keys.category.components.inputJson.props.themeDarkBackgroundColor.name, "Dark editor background"], [Keys.category.components.inputJson.props.themeDarkBackgroundColor.description, "Editor background used in dark theme"],
        [Keys.category.components.inputJson.props.isDarkTheme.name, "Dark theme"], [Keys.category.components.inputJson.props.isDarkTheme.description, "Uses the dark editor theme and its background color"],
        [Keys.category.components.inputJson.props.editorHeight.name, "Editor height"], [Keys.category.components.inputJson.props.editorHeight.description, "Shared height of the editor and JSON preview"],
        [Keys.category.components.inputJson.props.backgroundColorForm.name, "Form background"], [Keys.category.components.inputJson.props.backgroundColorForm.description, "Background color of the JSON input form"],
        [Keys.category.components.inputJson.props.formBorderRadius.name, "Form radius"], [Keys.category.components.inputJson.props.formBorderRadius.description, "System border radius of the form"],
        [Keys.category.components.inputJson.props.hasRules.name, "Validation"], [Keys.category.components.inputJson.props.hasRules.description, "Enables validation rules for the JSON input"],
        [Keys.category.components.inputJson.props.isAbsoluteRule.name, "Floating validation"], [Keys.category.components.inputJson.props.isAbsoluteRule.description, "Displays validation messages as a floating element"],
        [Keys.category.components.inputJson.props.listRules.name, "Validation rules"], [Keys.category.components.inputJson.props.listRules.description, "Rules applied to the raw JSON text"],
        [Keys.category.components.inputJson.props.msgRules.name, "Validation messages"], [Keys.category.components.inputJson.props.msgRules.description, "Custom validation messages"],
        [Keys.category.components.inputJson.schemas.form.name, "JSON input form"], [Keys.category.components.inputJson.schemas.form.description, "Form containing the header, editor, and JSON preview"],
        [Keys.category.components.inputJson.schemas.header.name, "Header"], [Keys.category.components.inputJson.schemas.header.description, "Header rendered with the PageHeader component"],
        [Keys.category.components.inputJson.schemas.editor.name, "Editor and preview"], [Keys.category.components.inputJson.schemas.editor.description, "Two-pane layout for source editing and live tree preview"],
        [Keys.category.components.inputJson.schemas.code.name, "JSON editor"], [Keys.category.components.inputJson.schemas.code.description, "Raw source editor using CodeMirror JSON mode"],
        [Keys.category.components.inputJson.schemas.error.name, "JSON error"], [Keys.category.components.inputJson.schemas.error.description, "Parse error shown when the JSON source is invalid"],
        [Keys.category.components.inputJson.schemas.preview.name, "JSON preview"], [Keys.category.components.inputJson.schemas.preview.description, "Live display of valid data using ComponentJsonTree"],
        [Keys.category.components.inputJson.schemas.validate.name, "Validation"], [Keys.category.components.inputJson.schemas.validate.description, "Validation rules applied to raw JSON text"],
        [Keys.category.components.inputJson.methods.inputChange.description, "JSON source changed"],
        [Keys.category.components.inputJson.methods.inputFocus.description, "JSON editor received focus"],
        [Keys.category.components.inputJson.methods.inputBlur.description, "JSON editor lost focus"],
        [Keys.category.components.inputJson.examples.default.name, "Default"], [Keys.category.components.inputJson.examples.default.description, "Edit JSON and inspect its live tree preview"],
        [Keys.category.components.inputJson.examples.nested.name, "Nested data"], [Keys.category.components.inputJson.examples.nested.description, "Preview nested objects and arrays in the tree"],
        [Keys.category.components.inputJson.examples.invalidJson.name, "Invalid JSON"], [Keys.category.components.inputJson.examples.invalidJson.description, "Show a parse error and restore the preview after correction"],
        [Keys.category.components.inputJson.texts.editorTitle, "JSON editor"],
        [Keys.category.components.inputJson.texts.invalidJson, "Invalid JSON"],
        [Keys.category.components.inputJson.texts.emptyPreview, "JSON preview"],

        [Keys.category.components.inputPrice.name, "Price input"],
        [Keys.category.components.inputPrice.description, "Input for formatted prices with optional calculations and information"],
        [Keys.category.components.inputPrice.props.calculator.name, "Price calculations"],
        [Keys.category.components.inputPrice.props.calculator.description, "Calculated values derived from the entered price"],
        [Keys.category.components.inputPrice.props.calculatorColor.name, "Calculation color"],
        [Keys.category.components.inputPrice.props.calculatorColor.description, "Text color for calculated values"],
        [Keys.category.components.inputPrice.props.information.name, "Price information"],
        [Keys.category.components.inputPrice.props.information.description, "Additional title and value rows shown while editing"],
        [Keys.category.components.inputPrice.schemas.form.name, "Price input form"],
        [Keys.category.components.inputPrice.schemas.form.description, "Input form composed from the standard Input component"],
        [Keys.category.components.inputPrice.schemas.calculator.name, "Price calculator"],
        [Keys.category.components.inputPrice.schemas.calculator.description, "Derived price calculation rows"],
        [Keys.category.components.inputPrice.schemas.information.name, "Price information"],
        [Keys.category.components.inputPrice.schemas.information.description, "Optional information rows shown during focus"],
        [Keys.category.components.inputPrice.methods.input.description, "Price value changed"],
        [Keys.category.components.inputPrice.methods.focus.description, "Price input focused"],
        [Keys.category.components.inputPrice.methods.blur.description, "Price input blurred"],
        [Keys.category.components.inputPrice.methods.clickButton.description, "Price add button clicked"],
        [Keys.category.components.inputPrice.examples.default.name, "Default"],
        [Keys.category.components.inputPrice.examples.default.description, "Price input using the standard input structure"],
        [Keys.category.components.inputPrice.examples.calculator.name, "With calculator"],
        [Keys.category.components.inputPrice.examples.calculator.description, "Price input with derived calculation rows"],
        [Keys.category.components.inputPrice.examples.addButton.name, "With add button"],
        [Keys.category.components.inputPrice.examples.addButton.description, "Price input with an add action"],

        [Keys.category.components.inputAcl.name,"Access control selector"],[Keys.category.components.inputAcl.description,"Searchable remote multi-select for access control entries"],
        [Keys.category.components.inputAcl.props.name.name,"Field name"],[Keys.category.components.inputAcl.props.name.description,"Form field name"],[Keys.category.components.inputAcl.props.value.name,"Selected entries"],[Keys.category.components.inputAcl.props.value.description,"Committed entries with id and name"],[Keys.category.components.inputAcl.props.title.name,"Title"],[Keys.category.components.inputAcl.props.title.description,"Text shown when no entries are selected"],[Keys.category.components.inputAcl.props.isDisable.name,"Disabled"],[Keys.category.components.inputAcl.props.isDisable.description,"Disables the selector"],[Keys.category.components.inputAcl.props.requestUrl.name,"Request URL"],[Keys.category.components.inputAcl.props.requestUrl.description,"Endpoint returning an array of entries with id and name"],[Keys.category.components.inputAcl.props.requestCount.name,"Page size"],[Keys.category.components.inputAcl.props.requestCount.description,"Number of entries requested per page"],[Keys.category.components.inputAcl.props.requestTimout.name,"Search delay"],[Keys.category.components.inputAcl.props.requestTimout.description,"Debounce delay in milliseconds"],[Keys.category.components.inputAcl.props.bodyHeight.name,"Menu height"],[Keys.category.components.inputAcl.props.bodyHeight.description,"Maximum menu body height in pixels"],[Keys.category.components.inputAcl.props.bodyTop.name,"Menu offset"],[Keys.category.components.inputAcl.props.bodyTop.description,"Vertical menu offset in pixels"],
        [Keys.category.components.inputAcl.props.icon.name,"Icon"],[Keys.category.components.inputAcl.props.icon.description,"Selector icon"],[Keys.category.components.inputAcl.props.backgroundColorHeaderList.name,"Header background"],[Keys.category.components.inputAcl.props.backgroundColorHeaderList.description,"Selector header background color"],[Keys.category.components.inputAcl.props.backgroundColorBodyHeader.name,"Menu header background"],[Keys.category.components.inputAcl.props.backgroundColorBodyHeader.description,"Menu header background color"],[Keys.category.components.inputAcl.props.backgroundColorBodyFoter.name,"Menu footer background"],[Keys.category.components.inputAcl.props.backgroundColorBodyFoter.description,"Menu footer background color"],[Keys.category.components.inputAcl.props.borderColorSelector.name,"Selector border color"],[Keys.category.components.inputAcl.props.borderColorSelector.description,"Selector border color"],[Keys.category.components.inputAcl.props.btnColor.name,"Action color"],[Keys.category.components.inputAcl.props.btnColor.description,"Menu action icon color"],
        [Keys.category.components.inputAcl.props.itemAclColorUnSelected.name,"Available item text"],[Keys.category.components.inputAcl.props.itemAclColorUnSelected.description,"Text color for unselected entries"],[Keys.category.components.inputAcl.props.itemAclIconColorUnSelected.name,"Available item icon"],[Keys.category.components.inputAcl.props.itemAclIconColorUnSelected.description,"Icon color for unselected entries"],[Keys.category.components.inputAcl.props.itemAclBorderColorUnSelected.name,"Available item border"],[Keys.category.components.inputAcl.props.itemAclBorderColorUnSelected.description,"Border color for unselected entries"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorUnSelected.name,"Available item background"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorUnSelected.description,"Background for unselected entries"],[Keys.category.components.inputAcl.props.itemAclColorUnSelectedHover.name,"Available item hover text"],[Keys.category.components.inputAcl.props.itemAclColorUnSelectedHover.description,"Hover text color for unselected entries"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorUnSelectedHover.name,"Available item hover background"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorUnSelectedHover.description,"Hover background for unselected entries"],
        [Keys.category.components.inputAcl.props.itemAclColorSelected.name,"Selected item text"],[Keys.category.components.inputAcl.props.itemAclColorSelected.description,"Text color for selected entries"],[Keys.category.components.inputAcl.props.itemAclIconColorSelected.name,"Selected item icon"],[Keys.category.components.inputAcl.props.itemAclIconColorSelected.description,"Icon color for selected entries"],[Keys.category.components.inputAcl.props.itemAclBorderColorSelected.name,"Selected item border"],[Keys.category.components.inputAcl.props.itemAclBorderColorSelected.description,"Border color for selected entries"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorSelected.name,"Selected item background"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorSelected.description,"Background for selected entries"],[Keys.category.components.inputAcl.props.itemAclColorSelectedHover.name,"Selected item hover text"],[Keys.category.components.inputAcl.props.itemAclColorSelectedHover.description,"Hover text color for selected entries"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorSelectedHover.name,"Selected item hover background"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorSelectedHover.description,"Hover background for selected entries"],
        [Keys.category.components.inputAcl.props.hasRules.name,"Enable validation"],[Keys.category.components.inputAcl.props.hasRules.description,"Show validation rules for selected entries"],[Keys.category.components.inputAcl.props.isAbsoluteRule.name,"Absolute validation position"],[Keys.category.components.inputAcl.props.isAbsoluteRule.description,"Position validation messages absolutely"],[Keys.category.components.inputAcl.props.listRules.name,"Validation rules"],[Keys.category.components.inputAcl.props.listRules.description,"Rules applied to selected entries"],[Keys.category.components.inputAcl.props.msgRules.name,"Validation messages"],[Keys.category.components.inputAcl.props.msgRules.description,"Custom validation messages"],
        [Keys.category.components.inputAcl.schemas.main.name,"Selector"],[Keys.category.components.inputAcl.schemas.main.description,"Input selector shell"],[Keys.category.components.inputAcl.schemas.menu.name,"Selection menu"],[Keys.category.components.inputAcl.schemas.menu.description,"Popup menu and actions"],[Keys.category.components.inputAcl.schemas.search.name,"Search"],[Keys.category.components.inputAcl.schemas.search.description,"Debounced search input"],[Keys.category.components.inputAcl.schemas.availableList.name,"Available entries"],[Keys.category.components.inputAcl.schemas.availableList.description,"Remote paginated entries"],[Keys.category.components.inputAcl.schemas.selectedList.name,"Selected entries"],[Keys.category.components.inputAcl.schemas.selectedList.description,"Staged selected entries"],[Keys.category.components.inputAcl.schemas.validate.name,"Validation"],[Keys.category.components.inputAcl.schemas.validate.description,"Selected entry validation"],
        [Keys.category.components.inputAcl.methods.change.description,"Committed selection changed"],[Keys.category.components.inputAcl.methods.open.description,"Selection menu opened"],[Keys.category.components.inputAcl.methods.accept.description,"Staged selection accepted"],[Keys.category.components.inputAcl.methods.cancel.description,"Staged selection canceled"],[Keys.category.components.inputAcl.methods.clear.description,"Committed selection cleared"],[Keys.category.components.inputAcl.examples.default.name,"Default"],[Keys.category.components.inputAcl.examples.default.description,"Remote access control selector"],
        [Keys.category.components.inputAcl.examples.staticMulti.name,"Static multi-select"],[Keys.category.components.inputAcl.examples.staticMulti.description,"Select and confirm multiple entries from a local list"],[Keys.category.components.inputAcl.examples.staticSingle.name,"Static single-select"],[Keys.category.components.inputAcl.examples.staticSingle.description,"Replace the current value with one entry from a local list"],[Keys.category.components.inputAcl.examples.serverNested.name,"Nested server response"],[Keys.category.components.inputAcl.examples.serverNested.description,"Read paginated entries from data.result.list with custom request headers and data"],
        [Keys.category.components.inputAcl.texts.accept,"Accept"],[Keys.category.components.inputAcl.texts.cancel,"Cancel"],[Keys.category.components.inputAcl.texts.selectAll,"Select all"],[Keys.category.components.inputAcl.texts.clearAll,"Clear all"],[Keys.category.components.inputAcl.texts.search,"Search"],[Keys.category.components.inputAcl.texts.loading,"Loading…"],

        [Keys.category.components.inputDate.name, "Date input"],
        [Keys.category.components.inputDate.description, "Date input structure with a positioned menu"],
        [Keys.category.components.inputDate.schemas.main.name, "Main"],
        [Keys.category.components.inputDate.schemas.main.description, "Root content containing the position menu"],
        [Keys.category.components.inputDate.schemas.header.name, "Header"],
        [Keys.category.components.inputDate.schemas.header.description, "Position menu selector header"],
        [Keys.category.components.inputDate.schemas.headerControls.name, "Header controls"],
        [Keys.category.components.inputDate.schemas.headerControls.description, "A borderless ComponentBorder containing a section with the date icon, simple input, and checkbox"],
        [Keys.category.components.inputDate.schemas.menuPlaceholder.name, "Calendar body"],
        [Keys.category.components.inputDate.schemas.menuPlaceholder.description, "Menu body containing year, month, and day selection"],
        [Keys.category.components.inputDate.texts.label, "Date"],
        [Keys.category.components.inputDate.props.labelTitle.name, "Label"],
        [Keys.category.components.inputDate.props.labelTitle.description, "Optional label override; when null, the translated default title is used."],
        [Keys.category.components.inputDate.props.status.name, "Date filter enabled"],
        [Keys.category.components.inputDate.props.status.description, "Controls the date filter checkbox. When false, the date input is disabled and its value becomes null; re-enabling restores the previous value."],
        [Keys.category.components.inputDate.props.name.name, "Field name"],
        [Keys.category.components.inputDate.props.name.description, "Name of the hidden form field that submits the accepted date timestamp."],
        [Keys.category.components.inputDate.props.value.name, "Date value"],
        [Keys.category.components.inputDate.props.value.description, "Date as a Unix timestamp in seconds. When enabled, null selects today's local date; while disabled, the value is null."],
        [Keys.category.components.inputDate.props.initialValuePreset.name, "Initial date preset"],
        [Keys.category.components.inputDate.props.initialValuePreset.description, "Used only when prop_value is null. Resolves once during creation to a Unix timestamp; seasons are three-month calendar quarters, with Sunday-start Gregorian weeks and Saturday-start Solar weeks."],
        [Keys.category.components.inputDate.props.prevYears.name, "Previous years"],
        [Keys.category.components.inputDate.props.prevYears.description, "How many past years are available in the year selector."],
        [Keys.category.components.inputDate.props.nextYears.name, "Next years"],
        [Keys.category.components.inputDate.props.nextYears.description, "How many future years are available in the year selector."],
        [Keys.category.components.inputDate.props.iconShow.name, "Show calendar icon"],
        [Keys.category.components.inputDate.props.iconShow.description, "Displays the calendar icon in the input header; defaults to true"],
        [Keys.category.components.inputDate.texts.year, "Year"],
        [Keys.category.components.inputDate.texts.month, "Month"],
        [Keys.category.components.inputDate.props.type.name, "Calendar type"],
        [Keys.category.components.inputDate.props.type.description, "Selects the calendar system. When null, LTR uses Gregorian and RTL uses Solar."],
        [Keys.category.components.inputDate.methods.change.description, "Runs after a date is accepted, with the new value and selected date."],
        [Keys.category.components.inputDate.examples.withIcon.name, "With calendar icon"],
        [Keys.category.components.inputDate.examples.withIcon.description, "Select a date with the calendar icon, today's initial value, and a form timestamp"],
        [Keys.category.components.inputDate.examples.withoutIcon.name, "Without calendar icon"],
        [Keys.category.components.inputDate.examples.withoutIcon.description, "Select a date without the calendar icon and with a configurable year range"],
        [Keys.category.components.inputDate.examples.solarCalendar.name, "Solar calendar"],
        [Keys.category.components.inputDate.examples.solarCalendar.description, "Select a date using the Solar calendar regardless of page direction"],

        /// Components -> InputSimple
        [Keys.category.components.inputSimple.name, "Simple input"],
        [Keys.category.components.inputSimple.description, "A simple text input with a border, focus state, and clear action"],
        [Keys.category.components.inputSimple.props.inputName.name, "Field name"],
        [Keys.category.components.inputSimple.props.inputName.description, "Form name for the input"],
        [Keys.category.components.inputSimple.props.inputDisable.name, "Disabled"],
        [Keys.category.components.inputSimple.props.inputDisable.description, "Disables the input and its clear action"],
        [Keys.category.components.inputSimple.props.inputReadOnly.name, "Read only"],
        [Keys.category.components.inputSimple.props.inputReadOnly.description, "Prevents direct text editing while keeping the input focusable and clickable."],
        [Keys.category.components.inputSimple.props.inputValue.name, "Value"],
        [Keys.category.components.inputSimple.props.inputValue.description, "Current input value"],
        [Keys.category.components.inputSimple.props.inputClass.name, "Input classes"],
        [Keys.category.components.inputSimple.props.inputClass.description, "Additional CSS classes for the input"],
        [Keys.category.components.inputSimple.props.inputStyles.name, "Input styles"],
        [Keys.category.components.inputSimple.props.inputStyles.description, "Additional CSS styles for the input"],
        [Keys.category.components.inputSimple.props.inputBorderColor.name, "Input border color"], [Keys.category.components.inputSimple.props.inputBorderColor.description, "Border color when the input is not focused"],
        [Keys.category.components.inputSimple.props.inputBorderColorFocus.name, "Focused border color"], [Keys.category.components.inputSimple.props.inputBorderColorFocus.description, "Border color while the input is focused"],
        [Keys.category.components.inputSimple.props.inputBorderWidth.name, "Input border width"], [Keys.category.components.inputSimple.props.inputBorderWidth.description, "System border width for the input"],
        [Keys.category.components.inputSimple.props.inputBorderRadius.name, "Input border radius"], [Keys.category.components.inputSimple.props.inputBorderRadius.description, "System border radius for the input; null removes the radius"],
        [Keys.category.components.inputSimple.props.inputType.name, "Input type"],
        [Keys.category.components.inputSimple.props.inputType.description, "Standard input element type"],
        [Keys.category.components.inputSimple.props.inputPlaceholder.name, "Placeholder"],
        [Keys.category.components.inputSimple.props.inputPlaceholder.description, "Placeholder shown while the input is empty"],
        [Keys.category.components.inputSimple.props.inputFor.name, "Related element ID"],
        [Keys.category.components.inputSimple.props.inputFor.description, "ID of the element associated with this input"],
        [Keys.category.components.inputSimple.props.inputMin.name, "Minimum value"],
        [Keys.category.components.inputSimple.props.inputMin.description, "Minimum allowed number for numeric inputs"],
        [Keys.category.components.inputSimple.props.inputMax.name, "Maximum value"],
        [Keys.category.components.inputSimple.props.inputMax.description, "Maximum allowed number for numeric inputs"],
        [Keys.category.components.inputSize.name, "Number step input"],
        [Keys.category.components.inputSize.description, "Numeric input with increment and decrement controls"],
        [Keys.category.components.inputSize.props.name.name, "Field name"], [Keys.category.components.inputSize.props.name.description, "Form name for the input"],
        [Keys.category.components.inputSize.props.value.name, "Value"], [Keys.category.components.inputSize.props.value.description, "Current numeric value"],
        [Keys.category.components.inputSize.props.isDisable.name, "Disabled"], [Keys.category.components.inputSize.props.isDisable.description, "Disables the input and its controls"],
        [Keys.category.components.inputSize.props.title.name, "Validation title"], [Keys.category.components.inputSize.props.title.description, "Title passed to validation messages"],
        [Keys.category.components.inputSize.props.backgroundColorForm.name, "Form background"], [Keys.category.components.inputSize.props.backgroundColorForm.description, "Background color of the input frame"],
        [Keys.category.components.inputSize.props.formBorderRadius.name, "Form corner radius"], [Keys.category.components.inputSize.props.formBorderRadius.description, "Corner radius size from the system configuration"],
        [Keys.category.components.inputSize.props.colorIcon.name, "Leading icon color"], [Keys.category.components.inputSize.props.colorIcon.description, "Optional color override for the leading icon"],
        [Keys.category.components.inputSize.props.inputClass.name, "Input classes"], [Keys.category.components.inputSize.props.inputClass.description, "Additional input classes"],
        [Keys.category.components.inputSize.props.inputStyles.name, "Input styles"], [Keys.category.components.inputSize.props.inputStyles.description, "Additional input styles"],
        [Keys.category.components.inputSize.props.placeholder.name, "Placeholder"], [Keys.category.components.inputSize.props.placeholder.description, "Text shown while the input is empty"],
        [Keys.category.components.inputSize.props.icon.name, "Leading icon"], [Keys.category.components.inputSize.props.icon.description, "Optional icon displayed before the input"],
        [Keys.category.components.inputSize.props.buttonsWidth.name, "Control width"], [Keys.category.components.inputSize.props.buttonsWidth.description, "Width in pixels of each increment or decrement button"],
        [Keys.category.components.inputSize.props.iconIncrement.name, "Increment icon"], [Keys.category.components.inputSize.props.iconIncrement.description, "Icon used by the increment button"],
        [Keys.category.components.inputSize.props.iconDecrement.name, "Decrement icon"], [Keys.category.components.inputSize.props.iconDecrement.description, "Icon used by the decrement button"],
        [Keys.category.components.inputSize.props.min.name, "Minimum value"], [Keys.category.components.inputSize.props.min.description, "Lower numeric bound"],
        [Keys.category.components.inputSize.props.max.name, "Maximum value"], [Keys.category.components.inputSize.props.max.description, "Upper numeric bound"],
        [Keys.category.components.inputSize.props.hasRules.name, "Enable validation"], [Keys.category.components.inputSize.props.hasRules.description, "Show validation for the current value"],
        [Keys.category.components.inputSize.props.isAbsoluteRule.name, "Absolute validation"], [Keys.category.components.inputSize.props.isAbsoluteRule.description, "Position validation messages absolutely"],
        [Keys.category.components.inputSize.props.listRules.name, "Validation rules"], [Keys.category.components.inputSize.props.listRules.description, "Rules checked against the current value"],
        [Keys.category.components.inputSize.props.msgRules.name, "Validation messages"], [Keys.category.components.inputSize.props.msgRules.description, "Custom messages for validation rules"],
        [Keys.category.components.inputSize.schemas.form.name, "Form"], [Keys.category.components.inputSize.schemas.form.description, "Frame containing the numeric input and controls"],
        [Keys.category.components.inputSize.schemas.icon.name, "Leading icon"], [Keys.category.components.inputSize.schemas.icon.description, "Optional icon that focuses the input"],
        [Keys.category.components.inputSize.schemas.input.name, "Numeric input"], [Keys.category.components.inputSize.schemas.input.description, "Number input and its attributes"],
        [Keys.category.components.inputSize.schemas.decrement.name, "Decrement button"], [Keys.category.components.inputSize.schemas.decrement.description, "Button that subtracts one from the value"],
        [Keys.category.components.inputSize.schemas.increment.name, "Increment button"], [Keys.category.components.inputSize.schemas.increment.description, "Button that adds one to the value"],
        [Keys.category.components.inputSize.schemas.validate.name, "Validation"], [Keys.category.components.inputSize.schemas.validate.description, "Validation messages for the input value"],
        [Keys.category.components.inputSize.methods.inputChange.name, "Input changed"], [Keys.category.components.inputSize.methods.inputChange.description, "Called when the numeric value changes"],
        [Keys.category.components.inputSize.methods.inputFocus.name, "Input focused"], [Keys.category.components.inputSize.methods.inputFocus.description, "Called when the input receives focus"],
        [Keys.category.components.inputSize.methods.inputBlur.name, "Input blurred"], [Keys.category.components.inputSize.methods.inputBlur.description, "Called when the input loses focus"],
        [Keys.category.components.inputSize.examples.default.name, "Default"], [Keys.category.components.inputSize.examples.default.description, "Numeric input with increment and decrement controls"],
        [Keys.category.components.inputSize.examples.withBounds.name, "With bounds"], [Keys.category.components.inputSize.examples.withBounds.description, "Numeric input constrained by minimum and maximum values"],
        [Keys.category.components.inputSize.examples.withIcon.name, "With icon"], [Keys.category.components.inputSize.examples.withIcon.description, "Numeric input with a leading icon"],
        [Keys.category.components.inputSize.examples.withValidation.name, "With validation"], [Keys.category.components.inputSize.examples.withValidation.description, "Numeric input with validation rules"],
        [Keys.category.components.inputSimple.props.inputMin.name, "Minimum value"],
        [Keys.category.components.inputSimple.props.inputMin.description, "Minimum allowed number for numeric inputs"],
        [Keys.category.components.inputSimple.props.inputMax.name, "Maximum value"],
        [Keys.category.components.inputSimple.props.inputMax.description, "Maximum allowed number for numeric inputs"],
        [Keys.category.components.inputSimple.props.inputBorderTopLeftRadiusHas.name, "Top-left corner"],
        [Keys.category.components.inputSimple.props.inputBorderTopLeftRadiusHas.description, "Show the frame's top-left corner radius"],
        [Keys.category.components.inputSimple.props.inputBorderTopRightRadiusHas.name, "Top-right corner"],
        [Keys.category.components.inputSimple.props.inputBorderTopRightRadiusHas.description, "Show the frame's top-right corner radius"],
        [Keys.category.components.inputSimple.props.inputBorderBottomLeftRadiusHas.name, "Bottom-left corner"],
        [Keys.category.components.inputSimple.props.inputBorderBottomLeftRadiusHas.description, "Show the frame's bottom-left corner radius"],
        [Keys.category.components.inputSimple.props.inputBorderBottomRightRadiusHas.name, "Bottom-right corner"],
        [Keys.category.components.inputSimple.props.inputBorderBottomRightRadiusHas.description, "Show the frame's bottom-right corner radius"],
        [Keys.category.components.inputSimple.props.inputBorderTopHas.name, "Top edge"],
        [Keys.category.components.inputSimple.props.inputBorderTopHas.description, "Show the frame's top edge"],
        [Keys.category.components.inputSimple.props.inputBorderRightHas.name, "Right edge"],
        [Keys.category.components.inputSimple.props.inputBorderRightHas.description, "Show the frame's right edge"],
        [Keys.category.components.inputSimple.props.inputBorderBottomHas.name, "Bottom edge"],
        [Keys.category.components.inputSimple.props.inputBorderBottomHas.description, "Show the frame's bottom edge"],
        [Keys.category.components.inputSimple.props.inputBorderLeftHas.name, "Left edge"],
        [Keys.category.components.inputSimple.props.inputBorderLeftHas.description, "Show the frame's left edge"],
        [Keys.category.components.inputSimple.schemas.form.name, "Input form"],
        [Keys.category.components.inputSimple.schemas.form.description, "Main frame for the simple input"],
        [Keys.category.components.inputSimple.schemas.input.name, "Input element"],
        [Keys.category.components.inputSimple.schemas.input.description, "Input element and its attributes"],
        [Keys.category.components.inputSimple.schemas.clearIcon.name, "Clear icon"],
        [Keys.category.components.inputSimple.schemas.clearIcon.description, "Icon that clears the input value"],
        [Keys.category.components.inputSimple.methods.inputChange.description, "The input value changed"],
        [Keys.category.components.inputSimple.methods.inputFocus.description, "The input received focus"],
        [Keys.category.components.inputSimple.methods.inputBlur.description, "The input lost focus"],
        [Keys.category.components.inputSimple.examples.default.name, "Default"],
        [Keys.category.components.inputSimple.examples.default.description, "Simple input with value, focus, and clear behavior"],

        /// Components -> SimpleComponent -> InputDescriptionSimple
        [Keys.category.components.simpleComponent.inputDescriptionSimple.name, "Description input"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.description, "Multiline text input built with a native textarea"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputName.name, "Field name"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputName.description, "Form field name for the textarea"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputDisable.name, "Disabled"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputDisable.description, "Disables the textarea and its clear action"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputValue.name, "Value"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputValue.description, "Current multiline text value"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputClass.name, "Textarea classes"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputClass.description, "Additional CSS classes for the textarea"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputStyles.name, "Textarea styles"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputStyles.description, "Additional inline styles for the textarea"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputPlaceholder.name, "Placeholder"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputPlaceholder.description, "Hint shown while the textarea is empty"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputRows.name, "Rows"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputRows.description, "Initial visible row count"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputResize.name, "Resize mode"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputResize.description, "Native textarea resize behavior"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderColor.name, "Border color"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderColor.description, "Border color while the textarea is not focused"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderColorFocus.name, "Focused border color"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderColorFocus.description, "Border color while the textarea is focused"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderWidth.name, "Border width"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderWidth.description, "System border width for the textarea"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderRadius.name, "Border radius"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderRadius.description, "System border radius for the textarea"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderTopLeftRadiusHas.name, "Top-left corner"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderTopLeftRadiusHas.description, "Show the top-left corner radius"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderTopRightRadiusHas.name, "Top-right corner"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderTopRightRadiusHas.description, "Show the top-right corner radius"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderBottomLeftRadiusHas.name, "Bottom-left corner"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderBottomLeftRadiusHas.description, "Show the bottom-left corner radius"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderBottomRightRadiusHas.name, "Bottom-right corner"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderBottomRightRadiusHas.description, "Show the bottom-right corner radius"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderTopHas.name, "Top edge"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderTopHas.description, "Show the top border edge"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderRightHas.name, "Right edge"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderRightHas.description, "Show the right border edge"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderBottomHas.name, "Bottom edge"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderBottomHas.description, "Show the bottom border edge"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderLeftHas.name, "Left edge"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderLeftHas.description, "Show the left border edge"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.schemas.form.name, "Textarea form"], [Keys.category.components.simpleComponent.inputDescriptionSimple.schemas.form.description, "Main border frame containing the textarea and clear action"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.schemas.textarea.name, "Textarea"], [Keys.category.components.simpleComponent.inputDescriptionSimple.schemas.textarea.description, "Native multiline textarea element"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.schemas.clearIcon.name, "Clear icon"], [Keys.category.components.simpleComponent.inputDescriptionSimple.schemas.clearIcon.description, "Icon that clears the textarea value"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.methods.inputChange.description, "The textarea value changed"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.methods.inputFocus.description, "The textarea received focus"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.methods.inputBlur.description, "The textarea lost focus"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.examples.default.name, "Default"], [Keys.category.components.simpleComponent.inputDescriptionSimple.examples.default.description, "Multiline textarea with change events and clear action"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.examples.disabled.name, "Disabled"], [Keys.category.components.simpleComponent.inputDescriptionSimple.examples.disabled.description, "Textarea displaying a value in disabled state"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.examples.customRows.name, "Custom rows"], [Keys.category.components.simpleComponent.inputDescriptionSimple.examples.customRows.description, "Textarea with a custom row count and resize mode"],

        [Keys.category.components.inputFile.name, "File input"], [Keys.category.components.inputFile.description, "File picker with drag and drop, validation, list, and confirmed deletion"],
        [Keys.category.components.inputFile.props.accept.name, "Accepted file types"], [Keys.category.components.inputFile.props.accept.description, "File types accepted by the picker"],
        [Keys.category.components.inputFile.props.maxCount.name, "Maximum file count"], [Keys.category.components.inputFile.props.maxCount.description, "Maximum number of accepted files"],
        [Keys.category.components.inputFile.props.maxSize.name, "Maximum file size"], [Keys.category.components.inputFile.props.maxSize.description, "Maximum file size in the legacy units"],
        [Keys.category.components.inputFile.props.textValidateSize.name, "File size validation text"], [Keys.category.components.inputFile.props.textValidateSize.description, "Message shown when a file is too large"],
        [Keys.category.components.inputFile.props.textValidateAccept.name, "File type validation text"], [Keys.category.components.inputFile.props.textValidateAccept.description, "Message shown for an unsupported file type"],
        [Keys.category.components.inputFile.props.borderColor.name, "Drop zone border color"], [Keys.category.components.inputFile.props.borderColor.description, "Default drop zone border color"],
        [Keys.category.components.inputFile.props.borderColorHover.name, "Drop zone hover color"], [Keys.category.components.inputFile.props.borderColorHover.description, "Drop zone border color while dragging files"],
        [Keys.category.components.inputFile.props.borderHeight.name, "Drop zone height"], [Keys.category.components.inputFile.props.borderHeight.description, "Minimum height of the drop zone"],
        [Keys.category.components.inputFile.props.textColor.name, "Drop zone text color"], [Keys.category.components.inputFile.props.textColor.description, "Color of the drop zone hint"],
        [Keys.category.components.inputFile.props.text.name, "Drop zone text"], [Keys.category.components.inputFile.props.text.description, "Hint displayed in the drop zone"],
        [Keys.category.components.inputFile.props.showListFiles.name, "Show file list"], [Keys.category.components.inputFile.props.showListFiles.description, "Show or hide selected file rows"],
        [Keys.category.components.inputFile.props.deleteBody.name, "Delete confirmation message"], [Keys.category.components.inputFile.props.deleteBody.description, "Message shown before deleting a file"],
        [Keys.category.components.inputFile.props.deleteBtnCancel.name, "Cancel button text"], [Keys.category.components.inputFile.props.deleteBtnCancel.description, "Text on the cancel button"],
        [Keys.category.components.inputFile.props.deleteBtnAccept.name, "Delete button text"], [Keys.category.components.inputFile.props.deleteBtnAccept.description, "Text on the delete button"],
        [Keys.category.components.inputFile.props.backgroundColorItemFile.name, "Accepted file background"], [Keys.category.components.inputFile.props.backgroundColorItemFile.description, "Background of accepted file rows"],
        [Keys.category.components.inputFile.props.backgroundColorItemFileInvalid.name, "Rejected file background"], [Keys.category.components.inputFile.props.backgroundColorItemFileInvalid.description, "Background of rejected file rows"],
        [Keys.category.components.inputFile.props.colorItemFile.name, "File text color"], [Keys.category.components.inputFile.props.colorItemFile.description, "Text color of accepted file rows"],
        [Keys.category.components.inputFile.props.colorItemFileIcons.name, "File action icon color"], [Keys.category.components.inputFile.props.colorItemFileIcons.description, "Color of file action icons"],
        [Keys.category.components.inputFile.texts.dropHint, "Choose files or drag them here"], [Keys.category.components.inputFile.texts.validateSize, "File exceeds the maximum size ({{fileMaxSize}} KB)"],
        [Keys.category.components.inputFile.texts.validateAccept, "File type is not accepted ({{fileAccept}})"], [Keys.category.components.inputFile.texts.deleteTitle, "Delete file"], [Keys.category.components.inputFile.texts.deleteQuestion, "Are you sure you want to delete this file?"],
        [Keys.category.components.inputFile.texts.accept, "Delete"], [Keys.category.components.inputFile.texts.cancel, "Cancel"], [Keys.category.components.inputFile.texts.fileSizeUnit, "KB"],
        [Keys.category.components.inputFile.schemas.form.name, "Form"], [Keys.category.components.inputFile.schemas.form.description, "File picker form"],
        [Keys.category.components.inputFile.schemas.value.name, "File input"], [Keys.category.components.inputFile.schemas.value.description, "Hidden native file input"],
        [Keys.category.components.inputFile.schemas.dropZone.name, "Drop zone"], [Keys.category.components.inputFile.schemas.dropZone.description, "Clickable and droppable file area"],
        [Keys.category.components.inputFile.schemas.dropZoneText.name, "Drop zone text"], [Keys.category.components.inputFile.schemas.dropZoneText.description, "Instruction shown in the drop zone"],
        [Keys.category.components.inputFile.schemas.files.name, "Files"], [Keys.category.components.inputFile.schemas.files.description, "Selected and rejected file list"],
        [Keys.category.components.inputFile.schemas.fileItem.name, "Accepted file"], [Keys.category.components.inputFile.schemas.fileItem.description, "A valid file row"],
        [Keys.category.components.inputFile.schemas.fileItemInvalid.name, "Rejected file"], [Keys.category.components.inputFile.schemas.fileItemInvalid.description, "A file row with validation errors"],
        [Keys.category.components.inputFile.schemas.deleteConfirm.name, "Delete confirmation"], [Keys.category.components.inputFile.schemas.deleteConfirm.description, "Confirmation dialog for file deletion"],
        [Keys.category.components.inputFile.schemas.validate.name, "Validation"], [Keys.category.components.inputFile.schemas.validate.description, "File input validation messages"],
        [Keys.category.components.inputFile.methods.changeFiles.description, "Called after a selection or drop is processed"], [Keys.category.components.inputFile.methods.deleteFile.description, "Called after a file is confirmed and removed"],
        [Keys.category.components.inputFile.examples.default.name, "Default"], [Keys.category.components.inputFile.examples.default.description, "Single file picker with validation"],
        [Keys.category.components.inputFile.examples.multipleFiles.name, "Multiple files"], [Keys.category.components.inputFile.examples.multipleFiles.description, "Multiple files with type and count limits"],
        [Keys.category.components.inputColor.name, "Color input"], [Keys.category.components.inputColor.description, "Color picker with hue, saturation, lightness, and opacity controls"],
        [Keys.category.components.inputColor.props.colorSelected.name, "Selected color"], [Keys.category.components.inputColor.props.colorSelected.description, "Controlled selected color"],
        [Keys.category.components.inputColor.props.showTitleFront.name, "Show color value"], [Keys.category.components.inputColor.props.showTitleFront.description, "Display hex beside the swatch"],
        [Keys.category.components.inputColor.props.colorSelector.name, "Color selector display"], [Keys.category.components.inputColor.props.colorSelector.description, "Choose full form, color swatch only, or color swatch with value"],
        [Keys.category.components.inputColor.props.borderColor.name, "Swatch border"], [Keys.category.components.inputColor.props.borderColor.description, "Border color of the swatch"],
        [Keys.category.components.inputColor.props.formClass.name, "Swatch classes"], [Keys.category.components.inputColor.props.formClass.description, "Extra CSS classes for the swatch"],
        [Keys.category.components.inputColor.props.formStyles.name, "Swatch styles"], [Keys.category.components.inputColor.props.formStyles.description, "Extra styles for the swatch"],
        [Keys.category.components.inputColor.props.optionHeight.name, "Picker height"], [Keys.category.components.inputColor.props.optionHeight.description, "Picker height in pixels"],
        [Keys.category.components.inputColor.props.optionWidth.name, "Picker width"], [Keys.category.components.inputColor.props.optionWidth.description, "Picker width in pixels"],
        [Keys.category.components.inputColor.props.optionStyles.name, "Picker styles"], [Keys.category.components.inputColor.props.optionStyles.description, "Extra styles for the picker panel"],
        [Keys.category.components.inputColor.props.backgroundColorBody.name, "Picker background"], [Keys.category.components.inputColor.props.backgroundColorBody.description, "Background color of the picker"],
        [Keys.category.components.inputColor.props.colorBody.name, "Picker text color"], [Keys.category.components.inputColor.props.colorBody.description, "Text color of picker details"],
        [Keys.category.components.inputColor.props.colorIconClear.name, "Clear icon color"], [Keys.category.components.inputColor.props.colorIconClear.description, "Color of the clear icon"],
        [Keys.category.components.inputColor.props.colorIconEmpty.name, "Empty icon color"], [Keys.category.components.inputColor.props.colorIconEmpty.description, "Color of the empty-state icon"],
        [Keys.category.components.inputColor.props.hasRules.name, "Enable validation"], [Keys.category.components.inputColor.props.hasRules.description, "Show validation for the selected color"],
        [Keys.category.components.inputColor.props.isAbsoluteRule.name, "Absolute validation"], [Keys.category.components.inputColor.props.isAbsoluteRule.description, "Position validation messages absolutely"],
        [Keys.category.components.inputColor.props.listRules.name, "Validation rules"], [Keys.category.components.inputColor.props.listRules.description, "Rules for the selected color"],
        [Keys.category.components.inputColor.props.msgRules.name, "Validation messages"], [Keys.category.components.inputColor.props.msgRules.description, "Custom validation messages"],
        [Keys.category.components.inputColor.schemas.form.name, "Form"], [Keys.category.components.inputColor.schemas.form.description, "Swatch and picker trigger"],
        [Keys.category.components.inputColor.schemas.formColorBox.name, "Color box"], [Keys.category.components.inputColor.schemas.formColorBox.description, "Clickable color swatch that opens the picker"],
        [Keys.category.components.inputColor.schemas.formColorText.name, "Color text"], [Keys.category.components.inputColor.schemas.formColorText.description, "Current color value shown beside the swatch"],
        [Keys.category.components.inputColor.schemas.formIcon.name, "Color form icon"], [Keys.category.components.inputColor.schemas.formIcon.description, "Icon control for clearing the selected color"],
        [Keys.category.components.inputColor.schemas.swatch.name, "Swatch"], [Keys.category.components.inputColor.schemas.swatch.description, "Current color and picker trigger"],
        [Keys.category.components.inputColor.schemas.title.name, "Color value"], [Keys.category.components.inputColor.schemas.title.description, "Selected color in hex notation"],
        [Keys.category.components.inputColor.schemas.iconEmpty.name, "Empty icon"], [Keys.category.components.inputColor.schemas.iconEmpty.description, "Icon shown when no color is selected"],
        [Keys.category.components.inputColor.schemas.iconClear.name, "Clear icon"], [Keys.category.components.inputColor.schemas.iconClear.description, "Control for clearing the selected color"],
        [Keys.category.components.inputColor.schemas.picker.name, "Picker"], [Keys.category.components.inputColor.schemas.picker.description, "Floating color selection panel"],
        [Keys.category.components.inputColor.schemas.slArea.name, "Saturation and lightness"], [Keys.category.components.inputColor.schemas.slArea.description, "Canvas for selecting saturation and lightness"],
        [Keys.category.components.inputColor.schemas.hue.name, "Hue"], [Keys.category.components.inputColor.schemas.hue.description, "Hue selection control"],
        [Keys.category.components.inputColor.schemas.opacity.name, "Opacity"], [Keys.category.components.inputColor.schemas.opacity.description, "Opacity selection control"],
        [Keys.category.components.inputColor.schemas.infoHex.name, "Hex value"], [Keys.category.components.inputColor.schemas.infoHex.description, "Hex value with copy action"],
        [Keys.category.components.inputColor.schemas.infoOpacity.name, "Opacity value"], [Keys.category.components.inputColor.schemas.infoOpacity.description, "Current opacity percentage"],
        [Keys.category.components.inputColor.schemas.infoFormats.name, "Color formats"], [Keys.category.components.inputColor.schemas.infoFormats.description, "Selected color represented in common formats"],
        [Keys.category.components.inputColor.schemas.validate.name, "Validation"], [Keys.category.components.inputColor.schemas.validate.description, "Validation messages for the selected color"],
        [Keys.category.components.inputColor.methods.change.description, "Called when the selected color changes"],
        [Keys.category.components.inputColor.examples.default.name, "Default"], [Keys.category.components.inputColor.examples.default.description, "Color picker with a label and change callback"],
        [Keys.category.components.inputColor.examples.color.name, "Color only"], [Keys.category.components.inputColor.examples.color.description, "Color swatch that opens the picker without a value title"],
        [Keys.category.components.inputColor.examples.colorText.name, "Color with value"], [Keys.category.components.inputColor.examples.colorText.description, "Color swatch that opens the picker beside the selected value"],
        /// Components -> SelectCustomSimple
        [Keys.category.components.inputPhone.name, "Phone input"], [Keys.category.components.inputPhone.description, "Phone number input with optional country and city selectors"],
        [Keys.category.components.inputPhone.props.countryHas.name, "Show country selector"], [Keys.category.components.inputPhone.props.countryHas.description, "Display the country selector"],
        [Keys.category.components.inputPhone.props.countryWidth.name, "Country selector width"], [Keys.category.components.inputPhone.props.countryWidth.description, "Width in pixels of the country selector"],
        [Keys.category.components.inputPhone.props.countryValue.name, "Selected country"], [Keys.category.components.inputPhone.props.countryValue.description, "ID of the selected country"],
        [Keys.category.components.inputPhone.props.countryOptions.name, "Countries"], [Keys.category.components.inputPhone.props.countryOptions.description, "Country options with id, name, and calling code"],
        [Keys.category.components.inputPhone.props.cityHas.name, "Show city selector"], [Keys.category.components.inputPhone.props.cityHas.description, "Display the city selector"],
        [Keys.category.components.inputPhone.props.cityWidth.name, "City selector width"], [Keys.category.components.inputPhone.props.cityWidth.description, "Width in pixels of the city selector"],
        [Keys.category.components.inputPhone.props.cityValue.name, "Selected city"], [Keys.category.components.inputPhone.props.cityValue.description, "ID of the selected city"],
        [Keys.category.components.inputPhone.props.cityOptions.name, "Cities"], [Keys.category.components.inputPhone.props.cityOptions.description, "City options with id, name, area code, and country ID"],
        [Keys.category.components.inputPhone.props.selectWidth.name, "Selector menu width"], [Keys.category.components.inputPhone.props.selectWidth.description, "Width of the country and city option menus"],
        [Keys.category.components.inputPhone.schemas.countrySelect.name, "Country selector"], [Keys.category.components.inputPhone.schemas.countrySelect.description, "Country selection control"],
        [Keys.category.components.inputPhone.schemas.citySelect.name, "City selector"], [Keys.category.components.inputPhone.schemas.citySelect.description, "City selection control filtered by country"],
        [Keys.category.components.inputPhone.methods.selectCountryChange.description, "Called after the selected country changes"],
        [Keys.category.components.inputPhone.methods.selectCityChange.description, "Called after the selected city changes"],
        [Keys.category.components.inputPhone.examples.withoutLocationSelectors.name, "Without location selectors"], [Keys.category.components.inputPhone.examples.withoutLocationSelectors.description, "Phone input without country or city selectors"],
        [Keys.category.components.inputColor.name, "Color input"], [Keys.category.components.inputColor.description, "Color picker with saturation, hue, and opacity controls"],
        [Keys.category.components.inputColor.props.colorSelected.name, "Selected color"], [Keys.category.components.inputColor.props.colorSelected.description, "Controlled selected color value"],
        [Keys.category.components.inputColor.props.showTitleFront.name, "Show color value"], [Keys.category.components.inputColor.props.showTitleFront.description, "Display the selected hex value beside the swatch"],
        [Keys.category.components.inputColor.props.colorSelector.name, "Color selector display"], [Keys.category.components.inputColor.props.colorSelector.description, "Choose full form, color swatch only, or color swatch with value"],
        [Keys.category.components.inputColor.props.borderColor.name, "Swatch border color"], [Keys.category.components.inputColor.props.borderColor.description, "Border color for the color swatch"],
        [Keys.category.components.inputColor.props.formClass.name, "Swatch classes"], [Keys.category.components.inputColor.props.formClass.description, "Additional CSS classes for the color swatch"],
        [Keys.category.components.inputColor.props.formStyles.name, "Swatch styles"], [Keys.category.components.inputColor.props.formStyles.description, "Additional styles for the color swatch"],
        [Keys.category.components.inputColor.props.optionHeight.name, "Picker height"], [Keys.category.components.inputColor.props.optionHeight.description, "Height of the color picker in pixels"],
        [Keys.category.components.inputColor.props.optionWidth.name, "Picker width"], [Keys.category.components.inputColor.props.optionWidth.description, "Width of the color picker in pixels"],
        [Keys.category.components.inputColor.props.optionStyles.name, "Picker styles"], [Keys.category.components.inputColor.props.optionStyles.description, "Additional styles for the picker panel"],
        [Keys.category.components.inputColor.props.backgroundColorBody.name, "Picker background"], [Keys.category.components.inputColor.props.backgroundColorBody.description, "Background color of the picker panel"],
        [Keys.category.components.inputColor.props.colorBody.name, "Picker text color"], [Keys.category.components.inputColor.props.colorBody.description, "Text color for picker information"],
        [Keys.category.components.inputColor.props.colorIconClear.name, "Clear icon color"], [Keys.category.components.inputColor.props.colorIconClear.description, "Color of the clear icon"],
        [Keys.category.components.inputColor.props.colorIconEmpty.name, "Empty icon color"], [Keys.category.components.inputColor.props.colorIconEmpty.description, "Color of the empty-state icon"],
        [Keys.category.components.inputColor.props.hasRules.name, "Enable validation"], [Keys.category.components.inputColor.props.hasRules.description, "Show validation messages for the selected color"],
        [Keys.category.components.inputColor.props.isAbsoluteRule.name, "Absolute validation"], [Keys.category.components.inputColor.props.isAbsoluteRule.description, "Position validation messages absolutely"],
        [Keys.category.components.inputColor.props.listRules.name, "Validation rules"], [Keys.category.components.inputColor.props.listRules.description, "Rules to validate the current color"],
        [Keys.category.components.inputColor.props.msgRules.name, "Validation messages"], [Keys.category.components.inputColor.props.msgRules.description, "Custom messages for validation rules"],
        [Keys.category.components.inputColor.schemas.form.name, "Form"], [Keys.category.components.inputColor.schemas.form.description, "Color input and picker trigger"],
        [Keys.category.components.inputColor.schemas.swatch.name, "Color swatch"], [Keys.category.components.inputColor.schemas.swatch.description, "Current color and picker trigger"],
        [Keys.category.components.inputColor.schemas.title.name, "Color title"], [Keys.category.components.inputColor.schemas.title.description, "Current color in hexadecimal notation"],
        [Keys.category.components.inputColor.schemas.iconEmpty.name, "Empty icon"], [Keys.category.components.inputColor.schemas.iconEmpty.description, "Icon shown when no color is selected"],
        [Keys.category.components.inputColor.schemas.iconClear.name, "Clear icon"], [Keys.category.components.inputColor.schemas.iconClear.description, "Control for clearing the selected color"],
        [Keys.category.components.inputColor.schemas.picker.name, "Picker"], [Keys.category.components.inputColor.schemas.picker.description, "Floating color selection panel"],
        [Keys.category.components.inputColor.schemas.slArea.name, "Saturation and lightness"], [Keys.category.components.inputColor.schemas.slArea.description, "Canvas for choosing saturation and lightness"],
        [Keys.category.components.inputColor.schemas.hue.name, "Hue"], [Keys.category.components.inputColor.schemas.hue.description, "Hue selection control"],
        [Keys.category.components.inputColor.schemas.opacity.name, "Opacity"], [Keys.category.components.inputColor.schemas.opacity.description, "Opacity selection control"],
        [Keys.category.components.inputColor.schemas.infoHex.name, "Hex value"], [Keys.category.components.inputColor.schemas.infoHex.description, "Hex value with copy action"],
        [Keys.category.components.inputColor.schemas.infoOpacity.name, "Opacity value"], [Keys.category.components.inputColor.schemas.infoOpacity.description, "Current opacity percentage"],
        [Keys.category.components.inputColor.schemas.recent, "Recent"],
        [Keys.category.components.inputColor.schemas.themeColors, "Theme colors"],
        [Keys.category.components.inputColor.schemas.confirm, "Apply"],
        [Keys.category.components.inputColor.schemas.cancel, "Cancel"],
        [Keys.category.components.inputColor.schemas.validate.name, "Validation"], [Keys.category.components.inputColor.schemas.validate.description, "Validation messages for the selected color"],
        [Keys.category.components.inputColor.methods.change.description, "Called when the selected color changes"],
        [Keys.category.components.inputColor.examples.default.name, "Default"], [Keys.category.components.inputColor.examples.default.description, "Color picker with a label and change callback"],
        [Keys.category.components.inputColor.examples.color.name, "Color only"], [Keys.category.components.inputColor.examples.color.description, "Color swatch that opens the picker without a value title"],
        [Keys.category.components.inputColor.examples.colorText.name, "Color with value"], [Keys.category.components.inputColor.examples.colorText.description, "Color swatch that opens the picker beside the selected value"],
        [Keys.category.components.selectCustomSimple.name, "Custom select"],
        [Keys.category.components.selectCustomSimple.description, "Select an option with name and prefix search"],
        [Keys.category.components.selectCustomSimple.props.selectName.name, "Field name"],
        [Keys.category.components.selectCustomSimple.props.selectName.description, "Form field name for the selected value"],
        [Keys.category.components.selectCustomSimple.props.selectDisable.name, "Disabled"],
        [Keys.category.components.selectCustomSimple.props.selectDisable.description, "Disables interaction with the selector"],
        [Keys.category.components.selectCustomSimple.props.selectValue.name, "Selected ID"],
        [Keys.category.components.selectCustomSimple.props.selectValue.description, "ID of the selected option"],
        [Keys.category.components.selectCustomSimple.props.selectClass.name, "Selector classes"],
        [Keys.category.components.selectCustomSimple.props.selectClass.description, "Additional CSS classes for the selector frame"],
        [Keys.category.components.selectCustomSimple.props.selectStyles.name, "Selector styles"],
        [Keys.category.components.selectCustomSimple.props.selectStyles.description, "Additional CSS styles for the selector frame"],
        [Keys.category.components.selectCustomSimple.props.selectHeaderStylesEnabled.name, "Header default styles"],
        [Keys.category.components.selectCustomSimple.props.selectHeaderStylesEnabled.description, "Apply the default layout styles to the selector header"],
        [Keys.category.components.selectCustomSimple.props.selectPlaceholder.name, "Placeholder"],
        [Keys.category.components.selectCustomSimple.props.selectPlaceholder.description, "Text shown when no option is selected"],
        [Keys.category.components.selectCustomSimple.props.selectOptions.name, "Options"],
        [Keys.category.components.selectCustomSimple.props.selectOptions.description, "Options with an ID, name, and prefix"],
        [Keys.category.components.selectCustomSimple.props.prefixItemsWidth.name, "Option prefix width"],
        [Keys.category.components.selectCustomSimple.props.prefixItemsWidth.description, "CSS width reserved for the prefix in each option"],
        [Keys.category.components.selectCustomSimple.props.selectTypeShow.name, "Selected option display"],
        [Keys.category.components.selectCustomSimple.props.selectTypeShow.description, "Show the name, prefix, or both"],
        [Keys.category.components.selectCustomSimple.props.selectBorderTopLeftRadiusHas.name, "Top-left corner"],
        [Keys.category.components.selectCustomSimple.props.selectBorderTopLeftRadiusHas.description, "Show the frame's top-left corner radius"],
        [Keys.category.components.selectCustomSimple.props.selectBorderTopRightRadiusHas.name, "Top-right corner"],
        [Keys.category.components.selectCustomSimple.props.selectBorderTopRightRadiusHas.description, "Show the frame's top-right corner radius"],
        [Keys.category.components.selectCustomSimple.props.selectBorderBottomLeftRadiusHas.name, "Bottom-left corner"],
        [Keys.category.components.selectCustomSimple.props.selectBorderBottomLeftRadiusHas.description, "Show the frame's bottom-left corner radius"],
        [Keys.category.components.selectCustomSimple.props.selectBorderBottomRightRadiusHas.name, "Bottom-right corner"],
        [Keys.category.components.selectCustomSimple.props.selectBorderBottomRightRadiusHas.description, "Show the frame's bottom-right corner radius"],
        [Keys.category.components.selectCustomSimple.props.selectBorderTopHas.name, "Top edge"],
        [Keys.category.components.selectCustomSimple.props.selectBorderTopHas.description, "Show the frame's top edge"],
        [Keys.category.components.selectCustomSimple.props.selectBorderRightHas.name, "Right edge"],
        [Keys.category.components.selectCustomSimple.props.selectBorderRightHas.description, "Show the frame's right edge"],
        [Keys.category.components.selectCustomSimple.props.selectBorderBottomHas.name, "Bottom edge"],
        [Keys.category.components.selectCustomSimple.props.selectBorderBottomHas.description, "Show the frame's bottom edge"],
        [Keys.category.components.selectCustomSimple.props.selectBorderLeftHas.name, "Left edge"],
        [Keys.category.components.selectCustomSimple.props.selectBorderLeftHas.description, "Show the frame's left edge"],
        [Keys.category.components.selectCustomSimple.schemas.form.name, "Selector form"],
        [Keys.category.components.selectCustomSimple.schemas.form.description, "Main selector content"],
        [Keys.category.components.selectCustomSimple.schemas.formValue.name, "Form value"],
        [Keys.category.components.selectCustomSimple.schemas.formValue.description, "Hidden input for the selected value"],
        [Keys.category.components.selectCustomSimple.schemas.select.name, "Selector"],
        [Keys.category.components.selectCustomSimple.schemas.select.description, "Main option selection control"],
        [Keys.category.components.selectCustomSimple.schemas.selectHeader.name, "Selector header"],
        [Keys.category.components.selectCustomSimple.schemas.selectHeader.description, "Frame containing the selected value and menu icon"],
        [Keys.category.components.selectCustomSimple.schemas.selectHeaderText.name, "Selected text"],
        [Keys.category.components.selectCustomSimple.schemas.selectHeaderText.description, "Name or prefix of the selected option"],
        [Keys.category.components.selectCustomSimple.schemas.selectHeaderIcon.name, "Menu icon"],
        [Keys.category.components.selectCustomSimple.schemas.selectHeaderIcon.description, "Indicates whether the menu is open or closed"],
        [Keys.category.components.selectCustomSimple.schemas.selectBody.name, "Menu body"],
        [Keys.category.components.selectCustomSimple.schemas.selectBody.description, "Search input and option list"],
        [Keys.category.components.selectCustomSimple.schemas.selectSearch.name, "Search"],
        [Keys.category.components.selectCustomSimple.schemas.selectSearch.description, "Filter options by name and prefix"],
        [Keys.category.components.selectCustomSimple.schemas.selectOptions.name, "Option list"],
        [Keys.category.components.selectCustomSimple.schemas.selectOptions.description, "List of selectable options"],
        [Keys.category.components.selectCustomSimple.schemas.selectOption.name, "Option"],
        [Keys.category.components.selectCustomSimple.schemas.selectOption.description, "Display and select one option"],
        [Keys.category.components.selectCustomSimple.methods.selectChange.description, "The selected option changed"],
        [Keys.category.components.selectCustomSimple.methods.selectSearch.description, "The search text changed"],
        [Keys.category.components.selectCustomSimple.methods.selectOpen.description, "The options list opened"],
        [Keys.category.components.selectCustomSimple.methods.selectClose.description, "The options list closed"],
        [Keys.category.components.selectCustomSimple.examples.default.name, "Default"],
        [Keys.category.components.selectCustomSimple.examples.default.description, "Selector with search and sample options"],

        /// Components -> InputAgreementCheckBox
        [
            Keys.category.components.inputAgreementCheckBox.name,
            "Agreement Checkbox"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.description,
            "Agreement checkbox component with select-all and ordering support"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.value.name,
            "Value"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.value.description,
            "Array of selected item IDs"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.isDisable.name,
            "Disabled"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.isDisable.description,
            "Whether all checkboxes are disabled"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.name.name,
            "Name"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.name.description,
            "Internal name of the component"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.labelShow.name,
            "Label Show"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.labelShow.description,
            "Whether the component label is visible"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.labelTitle.name,
            "Label Title"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.labelTitle.description,
            "Title of the component label"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.labelTooltipDescription.name,
            "Label Tooltip Description"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.labelTooltipDescription.description,
            "Tooltip description of the component label"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxAllTitle.name,
            "Select All Title"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxAllTitle.description,
            "Title for the 'select all' checkbox"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxList.name,
            "Checkbox List"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxList.description,
            "Array of checkbox items with id and title"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxOrderStatus.name,
            "Order Status"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxOrderStatus.description,
            "Whether checkbox ordering is enabled"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxOrder.name,
            "Checkbox Order"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxOrder.description,
            "Array of IDs to determine display order"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.maxHeightItems.name,
            "Max Height Items"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.maxHeightItems.description,
            "Maximum height of the checkbox list section"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.main.name,
            "Main Section"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.main.description,
            "Main container of the component"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainInputOrder.name,
            "Order Input"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainInputOrder.description,
            "Hidden input for submitting order to form"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainCheckBoxAll.name,
            "Select All Checkbox"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainCheckBoxAll.description,
            "Checkbox for selecting all items"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainCheckBoxList.name,
            "Checkbox List"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainCheckBoxList.description,
            "Section for displaying individual checkboxes"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainCheckBoxListCheckBoxItem.name,
            "Checkbox Item"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainCheckBoxListCheckBoxItem.description,
            "A single checkbox item in the list"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.methods.clickAll.description,
            "Callback when the select-all checkbox is clicked"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.methods.clickItem.description,
            "Callback when an individual checkbox is clicked"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.examples.default.name,
            "Default"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.examples.default.description,
            "Display an agreement checkbox with several items"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.texts.checkBoxAllTitle,
            "Select All"
        ],

        [
            Keys.category.components.inputAgreementCheckBox.texts.checkBoxAllLabel,
            "Select All (label)"
        ],

        [ Keys.category.components.draggableOrdersY.name, "Draggable Orders Y" ],
        [ Keys.category.components.draggableOrdersY.description, "Vertical list with pin support and drag reordering" ],

        [ Keys.category.components.draggableOrdersY.props.draggableOrderStatus.name, "Order Status" ],
        [ Keys.category.components.draggableOrdersY.props.draggableOrderStatus.description, "Enable drag to reorder" ],
        [ Keys.category.components.draggableOrdersY.props.draggablePinStatus.name, "Pin Status" ],
        [ Keys.category.components.draggableOrdersY.props.draggablePinStatus.description, "Show pin icon and support pin behavior" ],
        [ Keys.category.components.draggableOrdersY.props.draggableItems.name, "Items" ],
        [ Keys.category.components.draggableOrdersY.props.draggableItems.description, "List of items with id/body/pin" ],
        [ Keys.category.components.draggableOrdersY.props.draggableOrders.name, "Orders" ],
        [ Keys.category.components.draggableOrdersY.props.draggableOrders.description, "Explicit order of item ids (unpinned appended)" ],

        [ Keys.category.components.draggableOrdersY.schemas.main.name, "Main" ],
        [ Keys.category.components.draggableOrdersY.schemas.main.description, "Main container" ],
        [ Keys.category.components.draggableOrdersY.schemas.mainListItem.name, "Item" ],
        [ Keys.category.components.draggableOrdersY.schemas.mainListItem.description, "Single list item" ],

        [ Keys.category.components.draggableOrdersY.methods.update.description, "Triggered when order is updated" ],

        [ Keys.category.components.draggableOrdersY.examples.default.name, "Default" ],
        [ Keys.category.components.draggableOrdersY.examples.default.description, "Basic vertical list with a pinned item" ],

        // DraggableOrdersY helper texts
        [ Keys.category.components.draggableOrdersY.texts.placeholderInsertHere, "Drop here" ],

        /// Components -> InputListSelector
        [ Keys.category.components.inputListSelector.name, "Input List Selector" ],
        [ Keys.category.components.inputListSelector.description, "Select columns via float menu with checkboxes" ],

        [ Keys.category.components.inputListSelector.props.inputBackgroundColor.name, "Input Background Color" ],
        [ Keys.category.components.inputListSelector.props.inputBackgroundColor.description, "Background color of the main selector" ],
        [ Keys.category.components.inputListSelector.props.menuBackgroundColor.name, "Menu Background Color" ],
        [ Keys.category.components.inputListSelector.props.menuBackgroundColor.description, "Background color of the float menu" ],
        [ Keys.category.components.inputListSelector.props.menuBorderColor.name, "Menu Border Color" ],
        [ Keys.category.components.inputListSelector.props.menuBorderColor.description, "Border color of the float menu" ],
        [ Keys.category.components.inputListSelector.props.columns.name, "Columns" ],
        [ Keys.category.components.inputListSelector.props.columns.description, "List of selectable columns" ],
        [ Keys.category.components.inputListSelector.props.icon.name, "Icon" ],
        [ Keys.category.components.inputListSelector.props.icon.description, "Icon displayed to open the menu" ],
        [ Keys.category.components.inputListSelector.props.showListSelected.name, "Show Selected List" ],
        [ Keys.category.components.inputListSelector.props.showListSelected.description, "Whether to show the selected items list" ],
        [ Keys.category.components.inputListSelector.props.labelShow.name, "Show Label" ],
        [ Keys.category.components.inputListSelector.props.labelShow.description, "Whether to show the label" ],
        [ Keys.category.components.inputListSelector.props.widthBody.name, "Body Width" ],
        [ Keys.category.components.inputListSelector.props.widthBody.description, "Width of the float menu" ],
        [ Keys.category.components.inputListSelector.props.heightBody.name, "Body Height" ],
        [ Keys.category.components.inputListSelector.props.heightBody.description, "Height of the float menu" ],
        [ Keys.category.components.inputListSelector.props.heightItems.name, "Items Height" ],
        [ Keys.category.components.inputListSelector.props.heightItems.description, "Height of each checkbox item" ],
        [ Keys.category.components.inputListSelector.props.titleAll.name, "Select All Title" ],
        [ Keys.category.components.inputListSelector.props.titleAll.description, "Text for the select all button" ],
        [ Keys.category.components.inputListSelector.props.draggable.name, "Draggable" ],
        [ Keys.category.components.inputListSelector.props.draggable.description, "Whether items can be reordered by dragging" ],
        [ Keys.category.components.inputListSelector.props.backgroundColorIcon.name, "Icon Background Color" ],
        [ Keys.category.components.inputListSelector.props.backgroundColorIcon.description, "Background color of the selector icon" ],
        [ Keys.category.components.inputListSelector.props.colorIcon.name, "Icon Color" ],
        [ Keys.category.components.inputListSelector.props.colorIcon.description, "Color of the selector icon" ],

        [ Keys.category.components.inputListSelector.schemas.main.name, "Main" ],
        [ Keys.category.components.inputListSelector.schemas.main.description, "Main selector section" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormFloatMenu.name, "Float Menu" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormFloatMenu.description, "Float menu for column selection" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormFloatMenuIconList.name, "Menu Icon" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormFloatMenuIconList.description, "Icon to open the float menu" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormFloatMenuCheckBoxes.name, "Checkboxes" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormFloatMenuCheckBoxes.description, "List of checkboxes for column selection" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormListSelected.name, "Selected List" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormListSelected.description, "Scroller of selected items" ],

        [ Keys.category.components.inputListSelector.methods.clickIcon.description, "Click on selector icon" ],
        [ Keys.category.components.inputListSelector.methods.clickAccept.description, "Accept column selection" ],
        [ Keys.category.components.inputListSelector.methods.clickReject.description, "Reject column selection" ],
        [ Keys.category.components.inputListSelector.methods.callbackColSelector.description, "Callback after column order is finalized" ],
        [ Keys.category.components.inputListSelector.methods.deleteSelectedItem.description, "Delete item from selected list" ],

        [ Keys.category.components.inputListSelector.examples.default.name, "Default" ],
        [ Keys.category.components.inputListSelector.examples.default.description, "Default input list selector example" ],

        /// Components -> ListSelectedScroller
        [ Keys.category.components.listSelectedScroller.name, "List Selected Scroller" ],
        [ Keys.category.components.listSelectedScroller.description, "Display selected items list with scroll and delete support" ],

        [ Keys.category.components.listSelectedScroller.props.value.name, "Selected Values" ],
        [ Keys.category.components.listSelectedScroller.props.value.description, "Array of selected item IDs" ],
        [ Keys.category.components.listSelectedScroller.props.name.name, "Name" ],
        [ Keys.category.components.listSelectedScroller.props.name.description, "Input field name" ],
        [ Keys.category.components.listSelectedScroller.props.borderBackgroundColor.name, "Border Background Color" ],
        [ Keys.category.components.listSelectedScroller.props.borderBackgroundColor.description, "Outer border background color" ],
        [ Keys.category.components.listSelectedScroller.props.borderColor.name, "Border Color" ],
        [ Keys.category.components.listSelectedScroller.props.borderColor.description, "Outer border color" ],
        [ Keys.category.components.listSelectedScroller.props.borderClass.name, "Border Class" ],
        [ Keys.category.components.listSelectedScroller.props.borderClass.description, "CSS classes for outer border" ],
        [ Keys.category.components.listSelectedScroller.props.borderStyles.name, "Border Styles" ],
        [ Keys.category.components.listSelectedScroller.props.borderStyles.description, "Inline styles for outer border" ],
        [ Keys.category.components.listSelectedScroller.props.borderWidth.name, "Border Width" ],
        [ Keys.category.components.listSelectedScroller.props.borderWidth.description, "Outer border width" ],
        [ Keys.category.components.listSelectedScroller.props.borderRadius.name, "Border Radius" ],
        [ Keys.category.components.listSelectedScroller.props.borderRadius.description, "Outer border corner radius" ],
        [ Keys.category.components.listSelectedScroller.props.list.name, "List" ],
        [ Keys.category.components.listSelectedScroller.props.list.description, "Full list of items" ],
        [ Keys.category.components.listSelectedScroller.props.listMaxShow.name, "Max Show" ],
        [ Keys.category.components.listSelectedScroller.props.listMaxShow.description, "Maximum number of items to display" ],
        [ Keys.category.components.listSelectedScroller.props.listType.name, "List Type" ],
        [ Keys.category.components.listSelectedScroller.props.listType.description, "Display type (active or freeze)" ],
        [ Keys.category.components.listSelectedScroller.props.listFreezeSeparator.name, "Freeze Separator" ],
        [ Keys.category.components.listSelectedScroller.props.listFreezeSeparator.description, "Text separator in freeze mode" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderBackgroundColor.name, "Item Border Background" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderBackgroundColor.description, "Background color of each item border" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderColor.name, "Item Border Color" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderColor.description, "Border color of each item" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderClass.name, "Item Border Class" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderClass.description, "CSS classes for each item border" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderStyles.name, "Item Border Styles" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderStyles.description, "Inline styles for each item border" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderWidth.name, "Item Border Width" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderWidth.description, "Border width of each item" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderRadius.name, "Item Border Radius" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderRadius.description, "Border corner radius of each item" ],
        [ Keys.category.components.listSelectedScroller.props.listTitleColor.name, "Item Title Color" ],
        [ Keys.category.components.listSelectedScroller.props.listTitleColor.description, "Text color of each item title" ],
        [ Keys.category.components.listSelectedScroller.props.listTitleClass.name, "Item Title Class" ],
        [ Keys.category.components.listSelectedScroller.props.listTitleClass.description, "CSS classes for each item title" ],
        [ Keys.category.components.listSelectedScroller.props.listTitleStyles.name, "Item Title Styles" ],
        [ Keys.category.components.listSelectedScroller.props.listTitleStyles.description, "Inline styles for each item title" ],
        [ Keys.category.components.listSelectedScroller.props.listIconCloseClass.name, "Close Icon Class" ],
        [ Keys.category.components.listSelectedScroller.props.listIconCloseClass.description, "CSS classes for close icon" ],
        [ Keys.category.components.listSelectedScroller.props.listIconCloseStyles.name, "Close Icon Styles" ],
        [ Keys.category.components.listSelectedScroller.props.listIconCloseStyles.description, "Inline styles for close icon" ],

        [ Keys.category.components.listSelectedScroller.schemas.border.name, "Border" ],
        [ Keys.category.components.listSelectedScroller.schemas.border.description, "Outer scroller border" ],
        [ Keys.category.components.listSelectedScroller.schemas.borderList.name, "List" ],
        [ Keys.category.components.listSelectedScroller.schemas.borderList.description, "Scrollable list content" ],
        [ Keys.category.components.listSelectedScroller.schemas.listItem.name, "Item" ],
        [ Keys.category.components.listSelectedScroller.schemas.listItem.description, "A single list item" ],
        [ Keys.category.components.listSelectedScroller.schemas.itemTitle.name, "Item Title" ],
        [ Keys.category.components.listSelectedScroller.schemas.itemTitle.description, "Title of each list item" ],
        [ Keys.category.components.listSelectedScroller.schemas.itemIconClose.name, "Close Icon" ],
        [ Keys.category.components.listSelectedScroller.schemas.itemIconClose.description, "Close icon for each item" ],

        [ Keys.category.components.listSelectedScroller.methods.deleteItem.description, "Delete item from list" ],

        [ Keys.category.components.listSelectedScroller.examples.default.name, "Default" ],
        [ Keys.category.components.listSelectedScroller.examples.default.description, "Display a scrollable list with several items" ],

        /// Components -> Positions
        [
            Keys.category.components.positions.name,
            "Position Components"
        ],
        [
            Keys.category.components.positions.description,
            "A list of position and layout components"
        ],
        [Keys.category.components.menus.name, "Menus"],
        [Keys.category.components.menus.description, "Menu and navigation components"],
        [Keys.category.components.menuMore.name, "More menu"],
        [Keys.category.components.menuMore.description, "Tree menu with horizontal or vertical root options and floating submenus."],
        [Keys.category.components.menuMore.props.orientation.name, "Menu orientation"],
        [Keys.category.components.menuMore.props.orientation.description, "Arranges first-level options horizontally or vertically."],
        [Keys.category.components.menuMore.props.isFullWidth.name, "Full width"],
        [Keys.category.components.menuMore.props.isFullWidth.description, "When enabled, a vertical menu fills the available width."],
        [Keys.category.components.menuMore.props.direction.name, "Menu direction"],
        [Keys.category.components.menuMore.props.direction.description, "Sets the start edge and opposite end edge of the menu layout."],
        [Keys.category.components.menuMore.props.directionRtl.name, "Right-to-left layout"],
        [Keys.category.components.menuMore.props.directionRtl.description, "Overrides the system direction for item alignment and submenu placement; null follows the current system direction."],
        [Keys.category.components.menuMore.props.items.name, "Menu items"],
        [Keys.category.components.menuMore.props.items.description, "A recursive menu tree with groups, actions, icons, nested submenus, and fixed-size custom render panels."],
        [Keys.category.components.menuMore.props.backgroundColor.name, "Menu background color"],
        [Keys.category.components.menuMore.props.backgroundColor.description, "Background color for the root menu and floating submenus."],
        [Keys.category.components.menuMore.props.itemBackgroundColorHover.name, "Item hover background color"],
        [Keys.category.components.menuMore.props.itemBackgroundColorHover.description, "Background color applied to an enabled menu item while hovered."],
        [Keys.category.components.menuMore.props.iconColor.name, "Menu icon color"],
        [Keys.category.components.menuMore.props.iconColor.description, "Primary color for menu icons; the menu background is used as their secondary color."],
        [Keys.category.components.menuMore.props.iconSecondaryColor.name, "Menu icon secondary color"],
        [Keys.category.components.menuMore.props.iconSecondaryColor.description, "Optional secondary icon color; null uses the menu background."],
        [Keys.category.components.menuMore.props.borderRadius.name, "Menu border radius"],
        [Keys.category.components.menuMore.props.borderRadius.description, "Border radius for menu borders; null removes rounded corners."],
        [Keys.category.components.menuMore.props.borderWidth.name, "Menu border width"],
        [Keys.category.components.menuMore.props.borderWidth.description, "Border width for menu borders; null uses the configured size."],
        [Keys.category.components.menuMore.props.border.name, "Show menu border"],
        [Keys.category.components.menuMore.props.border.description, "Controls whether menu borders are shown."],
        [Keys.category.components.menuMore.schemas.root.name, "Menu"],
        [Keys.category.components.menuMore.schemas.root.description, "Root border containing first-level options and their floating submenus."],
        [Keys.category.components.menuMore.methods.selectItem.name, "Select item"],
        [Keys.category.components.menuMore.methods.selectItem.description, "Called when an enabled menu item is selected."],
        [Keys.category.components.menuMore.examples.default.name, "Action menu"],
        [Keys.category.components.menuMore.examples.default.description, "Horizontal menu with an action and nested copy and export menus."],
        [Keys.category.components.menuMore.examples.vertical.name, "Vertical action menu"],
        [Keys.category.components.menuMore.examples.vertical.description, "Vertical root menu with an adjacent floating submenu."],
        [Keys.category.components.menuMore.examples.oppositeDirection.name, "Opposite system direction"],
        [Keys.category.components.menuMore.examples.oppositeDirection.description, "Vertical nested menu laid out opposite to the current system direction."],
        [Keys.category.components.menuMore.examples.customProfile.name, "Custom profile panel"],
        [Keys.category.components.menuMore.examples.customProfile.description, "A fixed-size submenu rendered from custom reactive content."],
        [Keys.category.components.menuMore.examples.customSearch.name, "Custom search panel"],
        [Keys.category.components.menuMore.examples.customSearch.description, "A custom submenu with an input and an action that closes the panel."],
        [Keys.category.components.menuMore.examples.customScrollable.name, "Scrollable custom panel"],
        [Keys.category.components.menuMore.examples.customScrollable.description, "A fixed-height custom submenu that scrolls when its content is longer."],

        /// Components -> FloatMenu
        [
            Keys.category.components.floatMenu.name,
            "Float Menu"
        ],
        [
            Keys.category.components.floatMenu.description,
            "Floating menu component with selector and float panel"
        ],
        [
            Keys.category.components.floatMenu.props.selectorContent.name,
            "Selector Content"
        ],
        [
            Keys.category.components.floatMenu.props.selectorContent.description,
            "Content of the selector (trigger) section"
        ],
        [
            Keys.category.components.floatMenu.props.selectorClass.name,
            "Selector Class"
        ],
        [
            Keys.category.components.floatMenu.props.selectorClass.description,
            "CSS classes for the selector section"
        ],
        [
            Keys.category.components.floatMenu.props.selectorStyles.name,
            "Selector Styles"
        ],
        [
            Keys.category.components.floatMenu.props.selectorStyles.description,
            "Inline styles for the selector section"
        ],
        [
            Keys.category.components.floatMenu.props.selectorShowType.name,
            "Selector Show Type"
        ],
        [
            Keys.category.components.floatMenu.props.selectorShowType.description,
            "Show trigger type: hover or click"
        ],
        [
            Keys.category.components.floatMenu.props.floatClass.name,
            "Float Class"
        ],
        [
            Keys.category.components.floatMenu.props.floatClass.description,
            "CSS classes for the float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatStyles.name,
            "Float Styles"
        ],
        [
            Keys.category.components.floatMenu.props.floatStyles.description,
            "Inline styles for the float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatUsePortal.name,
            "Render Outside Container"
        ],
        [
            Keys.category.components.floatMenu.props.floatUsePortal.description,
            "Render the floating panel outside its parent so scroll containers do not clip it or gain overflow"
        ],
        [
            Keys.category.components.floatMenu.props.floatContent.name,
            "Float Content"
        ],
        [
            Keys.category.components.floatMenu.props.floatContent.description,
            "Content inside the float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderPadding.name,
            "Float Border Padding"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderPadding.description,
            "Whether the float panel border adds internal padding"
        ],
        [
            Keys.category.components.floatMenu.props.floatDirectionType.name,
            "Float Direction"
        ],
        [
            Keys.category.components.floatMenu.props.floatDirectionType.description,
            "Direction of float panel: top, right, bottom, left"
        ],
        [
            Keys.category.components.floatMenu.props.floatArrowWidth.name,
            "Arrow Width"
        ],
        [
            Keys.category.components.floatMenu.props.floatArrowWidth.description,
            "Width of the float panel arrow in pixels"
        ],
        [
            Keys.category.components.floatMenu.props.floatDistance.name,
            "Float Distance"
        ],
        [
            Keys.category.components.floatMenu.props.floatDistance.description,
            "Distance of float panel from selector in pixels"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderWidth.name,
            "Float Border Width"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderWidth.description,
            "Border width of the float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderColor.name,
            "Float Border Color"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderColor.description,
            "Border color of the float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderRadius.name,
            "Float Border Radius"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderRadius.description,
            "Border radius of the float panel corners"
        ],
        [
            Keys.category.components.floatMenu.props.floatWidth.name,
            "Float Width"
        ],
        [
            Keys.category.components.floatMenu.props.floatWidth.description,
            "Width of the float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatMinWidth.name,
            "Float Min Width"
        ],
        [
            Keys.category.components.floatMenu.props.floatMinWidth.description,
            "Minimum width of the float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatPosition.name,
            "Float Position"
        ],
        [
            Keys.category.components.floatMenu.props.floatPosition.description,
            "Position offset of the float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatArrowPosition.name,
            "Arrow Position"
        ],
        [
            Keys.category.components.floatMenu.props.floatArrowPosition.description,
            "Position of the arrow on the float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatBackground.name,
            "Float Background"
        ],
        [
            Keys.category.components.floatMenu.props.floatBackground.description,
            "Background color of the float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatColor.name,
            "Float Color"
        ],
        [
            Keys.category.components.floatMenu.props.floatColor.description,
            "Text color inside the float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatShowControlWithSelf.name,
            "Show Control With Self"
        ],
        [
            Keys.category.components.floatMenu.props.floatShowControlWithSelf.description,
            "If true, visibility is controlled by prop_floatIsShow"
        ],
        [
            Keys.category.components.floatMenu.props.floatIsShow.name,
            "Float Is Show"
        ],
        [
            Keys.category.components.floatMenu.props.floatIsShow.description,
            "Visibility state of the float panel"
        ],
        [
            Keys.category.components.floatMenu.schemas.selector.name,
            "Selector Section"
        ],
        [
            Keys.category.components.floatMenu.schemas.selector.description,
            "Render of the selector (trigger) section"
        ],
        [
            Keys.category.components.floatMenu.schemas.selectorPosition.name,
            "Position Section"
        ],
        [
            Keys.category.components.floatMenu.schemas.selectorPosition.description,
            "Render of the positioning section with direction-based offsets"
        ],
        [
            Keys.category.components.floatMenu.schemas.selectorPositionBorder.name,
            "Border Section"
        ],
        [
            Keys.category.components.floatMenu.schemas.selectorPositionBorder.description,
            "Render of the border section with arrow (Composition with ComponentBorder)"
        ],
        [
            Keys.category.components.floatMenu.examples.default.name,
            "Default Float Menu"
        ],
        [
            Keys.category.components.floatMenu.examples.default.description,
            "Display a float menu with default settings"
        ],

        /// Components -> PositionMenu
        [
            Keys.category.components.positionMenu.name,
            "Position Menu"
        ],
        [
            Keys.category.components.positionMenu.description,
            "Position menu component with selector, body and Accept/Reject buttons"
        ],
        [
            Keys.category.components.positionMenu.props.menuBackgroundColor.name,
            "Menu Background Color"
        ],
        [
            Keys.category.components.positionMenu.props.menuBackgroundColor.description,
            "Background color of the main menu panel"
        ],
        [
            Keys.category.components.positionMenu.props.menuBackgroundColor_body.name,
            "Menu Body Background Color"
        ],
        [
            Keys.category.components.positionMenu.props.menuBackgroundColor_body.description,
            "Background color of the menu body content"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderColor.name,
            "Menu Border Color"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderColor.description,
            "Border color of the main menu panel"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderColor_body.name,
            "Menu Body Border Color"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderColor_body.description,
            "Border color of the menu body container"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderWidth_body.name,
            "Menu Body Border Width"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderWidth_body.description,
            "Border width of the menu body container; null or 0 disables the border width"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusTopLeft_body.name,
            "Menu Body Top-Left Border Radius"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusTopLeft_body.description,
            "Top-left corner radius; null follows the configured size"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusBottomLeft_body.name,
            "Menu Body Bottom-Left Border Radius"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusBottomLeft_body.description,
            "Bottom-left corner radius; null follows the configured size"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusTopRight_body.name,
            "Menu Body Top-Right Border Radius"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusTopRight_body.description,
            "Top-right corner radius; null follows the configured size"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusBottomRight_body.name,
            "Menu Body Bottom-Right Border Radius"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusBottomRight_body.description,
            "Bottom-right corner radius; null follows the configured size"
        ],
        [
            Keys.category.components.positionMenu.props.menuSelector.name,
            "Selector Content"
        ],
        [
            Keys.category.components.positionMenu.props.menuSelector.description,
            "Content of the trigger (selector) section of the position menu"
        ],
        [
            Keys.category.components.positionMenu.props.menuBody.name,
            "Body Content"
        ],
        [
            Keys.category.components.positionMenu.props.menuBody.description,
            "Content inside the menu body"
        ],
        [
            Keys.category.components.positionMenu.props.menuBodyWidth.name,
            "Body Width"
        ],
        [
            Keys.category.components.positionMenu.props.menuBodyWidth.description,
            "Width of the menu body"
        ],
        [
            Keys.category.components.positionMenu.props.menuBodyHeight.name,
            "Body Height"
        ],
        [
            Keys.category.components.positionMenu.props.menuBodyHeight.description,
            "Height of the menu body"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderWidth.name,
            "Menu Border Width"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderWidth.description,
            "Border width of the main menu panel"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnRejectHas.name,
            "Show Reject Button"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnRejectHas.description,
            "Whether to show the Reject button"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnRejectIcon.name,
            "Reject Button Icon"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnRejectIcon.description,
            "Icon for the Reject button"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnRejectTitle.name,
            "Reject Button Title"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnRejectTitle.description,
            "Title for the Reject button"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnAcceptHas.name,
            "Show Accept Button"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnAcceptHas.description,
            "Whether to show the Accept button"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnAcceptIcon.name,
            "Accept Button Icon"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnAcceptIcon.description,
            "Icon for the Accept button"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnAcceptTitle.name,
            "Accept Button Title"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnAcceptTitle.description,
            "Title for the Accept button"
        ],
        [
            Keys.category.components.positionMenu.props.menuIsOpen.name,
            "Menu Is Open"
        ],
        [
            Keys.category.components.positionMenu.props.menuIsOpen.description,
            "Whether the menu is currently open"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenu.name,
            "Float Menu Section"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenu.description,
            "Render of the main float menu section (Composition with ComponentFloatMenu)"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuSelector.name,
            "Selector Section"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuSelector.description,
            "Render of the selector (trigger) section of the position menu"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBody.name,
            "Body Section"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBody.description,
            "Render of the body container section"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyContent.name,
            "Body Content Section"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyContent.description,
            "Render of the body content with scroll"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyButtons.name,
            "Buttons Section"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyButtons.description,
            "Render of the Accept/Reject buttons bar"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyButtonsAccept.name,
            "Accept Button Section"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyButtonsAccept.description,
            "Render of the Accept button (Composition with ComponentButton)"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyButtonsReject.name,
            "Reject Button Section"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyButtonsReject.description,
            "Render of the Reject button (Composition with ComponentButton)"
        ],
        [
            Keys.category.components.positionMenu.examples.default.name,
            "Default Position Menu"
        ],
        [
            Keys.category.components.positionMenu.examples.default.description,
            "Display a position menu with default settings"
        ],
        [
            Keys.category.components.positionMenu.texts.btnAcceptTitle,
            "Confirm"
        ],
        [
            Keys.category.components.positionMenu.texts.btnRejectTitle,
            "Cancel"
        ],

        /// Components -> Simples
        [
            Keys.category.components.simples.name,
            "Simple Components"
        ],
        [
            Keys.category.components.simples.description,
            "A list of simple and basic components"
        ],


        /// Components -> Button
        [
            Keys.category.components.button.name,
            "Button Component"
        ],
        [
            Keys.category.components.button.description,
            "Clickable button with variants, semantic types, icon and hover effects"
        ],

        /// Components -> Button -> Props
        [
            Keys.category.components.button.props.btnTitle.name,
            "Button Title"
        ],
        [
            Keys.category.components.button.props.btnTitle.description,
            "Text displayed inside the button"
        ],
        [
            Keys.category.components.button.props.btnType.name,
            "Action Type"
        ],
        [
            Keys.category.components.button.props.btnType.description,
            "HTML button behavior: submit or button"
        ],
        [
            Keys.category.components.button.props.btnClass.name,
            "Button Classes"
        ],
        [
            Keys.category.components.button.props.btnClass.description,
            "List of CSS classes applied to the button element"
        ],
        [
            Keys.category.components.button.props.btnStyles.name,
            "Button Styles"
        ],
        [
            Keys.category.components.button.props.btnStyles.description,
            "CSS styles applied to the button element"
        ],
        [
            Keys.category.components.button.props.btnDisabled.name,
            "Disabled"
        ],
        [
            Keys.category.components.button.props.btnDisabled.description,
            "Disables the button when enabled"
        ],
        [
            Keys.category.components.button.props.btnVariant.name,
            "Variant"
        ],
        [
            Keys.category.components.button.props.btnVariant.description,
            "Button variant: primary, secondary, ghost or icon"
        ],
        [
            Keys.category.components.button.props.btnSemantic.name,
            "Semantic Type"
        ],
        [
            Keys.category.components.button.props.btnSemantic.description,
            "Semantic type controlling default colors: submit, back, cancel or custom"
        ],
        [
            Keys.category.components.button.props.btnWidth.name,
            "Button Width"
        ],
        [
            Keys.category.components.button.props.btnWidth.description,
            "CSS width value of the button (e.g. 120px)"
        ],
        [
            Keys.category.components.button.props.btnHeight.name,
            "Button Height"
        ],
        [
            Keys.category.components.button.props.btnHeight.description,
            "CSS height value of the button (e.g. 40px)"
        ],
        [
            Keys.category.components.button.props.btnBorderColor.name,
            "Border Color"
        ],
        [
            Keys.category.components.button.props.btnBorderColor.description,
            "Border color of the button (custom)"
        ],
        [
            Keys.category.components.button.props.btnBorderWidth.name,
            "Border Width"
        ],
        [
            Keys.category.components.button.props.btnBorderWidth.description,
            "Border width of the button (e.g. 1px)"
        ],
        [
            Keys.category.components.button.props.btnBackgroundColor.name,
            "Background Color"
        ],
        [
            Keys.category.components.button.props.btnBackgroundColor.description,
            "Background color of the button (custom)"
        ],
        [
            Keys.category.components.button.props.btnBackgroundColorHover.name,
            "Background Color (Hover)"
        ],
        [
            Keys.category.components.button.props.btnBackgroundColorHover.description,
            "Background color of the button on hover (custom)"
        ],
        [
            Keys.category.components.button.props.btnTitleStyles.name,
            "Title Styles"
        ],
        [
            Keys.category.components.button.props.btnTitleStyles.description,
            "CSS styles applied to the button title"
        ],
        [
            Keys.category.components.button.props.btnTitleClass.name,
            "Title Classes"
        ],
        [
            Keys.category.components.button.props.btnTitleClass.description,
            "List of CSS classes applied to the button title"
        ],
        [
            Keys.category.components.button.props.btnTitleColor.name,
            "Title Color"
        ],
        [
            Keys.category.components.button.props.btnTitleColor.description,
            "Text color of the button title (custom)"
        ],
        [
            Keys.category.components.button.props.btnTitleColorHover.name,
            "Title Color (Hover)"
        ],
        [
            Keys.category.components.button.props.btnTitleColorHover.description,
            "Text color of the button title on hover (custom)"
        ],
        [
            Keys.category.components.button.props.btnIcon.name,
            "Button Icon"
        ],
        [
            Keys.category.components.button.props.btnIcon.description,
            "Icon definition rendered inside the button"
        ],
        [
            Keys.category.components.button.props.btnIconStyles.name,
            "Icon Styles"
        ],
        [
            Keys.category.components.button.props.btnIconStyles.description,
            "CSS styles applied to the button icon"
        ],
        [
            Keys.category.components.button.props.btnIconClass.name,
            "Icon Classes"
        ],
        [
            Keys.category.components.button.props.btnIconClass.description,
            "List of CSS classes applied to the button icon"
        ],
        [
            Keys.category.components.button.props.btnBorderRadius.name,
            "Border Radius"
        ],
        [
            Keys.category.components.button.props.btnBorderRadius.description,
            "Overall border radius size name (default follows global size)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusStartTop.name,
            "Border Radius (Start Top)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusStartTop.description,
            "Logical start-top corner border radius (RTL-aware)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusStartBottom.name,
            "Border Radius (Start Bottom)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusStartBottom.description,
            "Logical start-bottom corner border radius (RTL-aware)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusEndTop.name,
            "Border Radius (End Top)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusEndTop.description,
            "Logical end-top corner border radius (RTL-aware)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusEndBottom.name,
            "Border Radius (End Bottom)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusEndBottom.description,
            "Logical end-bottom corner border radius (RTL-aware)"
        ],

        /// Components -> Button -> Schemas
        [
            Keys.category.components.button.schemas.button.name,
            "Button Part"
        ],
        [
            Keys.category.components.button.schemas.button.description,
            "Render the button root element with all behaviors"
        ],
        [
            Keys.category.components.button.schemas.buttonTitle.name,
            "Button Title Part"
        ],
        [
            Keys.category.components.button.schemas.buttonTitle.description,
            "Render the button title element with semantic colors and hover"
        ],
        [
            Keys.category.components.button.schemas.buttonIcon.name,
            "Button Icon Part"
        ],
        [
            Keys.category.components.button.schemas.buttonIcon.description,
            "Render the button icon wrapper when icon is provided"
        ],
        [
            Keys.category.components.button.schemas.wrapper.name,
            "Button Wrapper Part"
        ],
        [
            Keys.category.components.button.schemas.wrapper.description,
            "Wrapper part controlling size and line-height related styles"
        ],

        /// Components -> Button -> Examples
        [
            Keys.category.components.button.examples.default.name,
            "Default"
        ],
        [
            Keys.category.components.button.examples.default.description,
            "Simple primary button"
        ],
        [
            Keys.category.components.button.examples.clickable.name,
            "Clickable"
        ],
        [
            Keys.category.components.button.examples.clickable.description,
            "Button with a real click callback"
        ],
        [
            Keys.category.components.button.examples.variants.name,
            "Semantic & Variants"
        ],
        [
            Keys.category.components.button.examples.variants.description,
            "Showcase of semantic types, variants, corner radius and icons"
        ],

        /// Components -> Messages
         [
             Keys.category.components.messages.name,
            "Messages Component"
        ],
        [
            Keys.category.components.messages.description,
            "Display a list of system messages (success/warning/error)"
        ],
        [
            Keys.category.components.messages.props.type.name,
            "Message Type"
        ],
        [
            Keys.category.components.messages.props.type.description,
            "Type of messages: success, warning, error, or custom"
        ],
        [
            Keys.category.components.messages.props.messages.name,
            "Messages List"
        ],
        [
            Keys.category.components.messages.props.messages.description,
            "Array of message texts"
        ],
        [
            Keys.category.components.messages.props.borderWidth.name,
            "Border Width"
        ],
        [
            Keys.category.components.messages.props.borderWidth.description,
            "Border thickness of messages"
        ],
        [
            Keys.category.components.messages.props.iconColor.name,
            "Icon Color"
        ],
        [
            Keys.category.components.messages.props.iconColor.description,
            "Close icon color (custom)"
        ],
        [
            Keys.category.components.messages.props.borderColor.name,
            "Border Color"
        ],
        [
            Keys.category.components.messages.props.borderColor.description,
            "Border color (custom)"
        ],
        [
            Keys.category.components.messages.props.backgroundColor.name,
            "Background Color"
        ],
        [
            Keys.category.components.messages.props.backgroundColor.description,
            "Background color of messages (custom)"
        ],
        [
            Keys.category.components.messages.props.textColor.name,
            "Text Color"
        ],
        [
            Keys.category.components.messages.props.textColor.description,
            "Text color of messages (custom)"
        ],
        [
            Keys.category.components.messages.schemas.message.name,
            "Message Part"
        ],
        [
            Keys.category.components.messages.schemas.message.description,
            "Render the list of messages"
        ],
        [
            Keys.category.components.messages.schemas.icon.name,
            "Icon Part"
        ],
        [
            Keys.category.components.messages.schemas.icon.description,
            "Render the close icon for each message"
        ],
        [
            Keys.category.components.messages.examples.success.name,
            "Success Messages"
        ],
        [
            Keys.category.components.messages.examples.success.description,
            "Display a list of success messages"
        ],
        [
            Keys.category.components.messages.examples.warning.name,
            "Warning Messages"
        ],
        [
            Keys.category.components.messages.examples.warning.description,
            "Display a list of warning messages"
        ],
        [
            Keys.category.components.messages.examples.error.name,
            "Error Messages"
        ],
        [
            Keys.category.components.messages.examples.error.description,
            "Display a list of error messages"
        ],

        /// Components -> Border
        [
            Keys.category.components.border.name,
            "Border Component"
        ],
        [
            Keys.category.components.border.description,
            "Display a border with arrow support, hover colors and controllable corners"
        ],
        [
            Keys.category.components.border.props.content.name,
            "Content"
        ],
        [
            Keys.category.components.border.props.content.description,
            "Content inside the border (text or reactive elements)"
        ],
        [
            Keys.category.components.border.props.contentSize.name,
            "Content Size"
        ],
        [
            Keys.category.components.border.props.contentSize.description,
            "Standard size of the content"
        ],
        [
            Keys.category.components.border.props.contentColor.name,
            "Content Color"
        ],
        [
            Keys.category.components.border.props.contentColor.description,
            "Color of the content text"
        ],
        [
            Keys.category.components.border.props.contentColor_hover.name,
            "Content Color (hover)"
        ],
        [
            Keys.category.components.border.props.contentColor_hover.description,
            "Color of the content text on hover"
        ],
        [
            Keys.category.components.border.props.contentBackgroundColor.name,
            "Content Background Color"
        ],
        [
            Keys.category.components.border.props.contentBackgroundColor.description,
            "Background color of the content inside the border"
        ],
        [
            Keys.category.components.border.props.contentBackgroundColor_hover.name,
            "Content Background Color (hover)"
        ],
        [
            Keys.category.components.border.props.contentBackgroundColor_hover.description,
            "Background color of the content on hover"
        ],
        [
            Keys.category.components.border.props.borderColor.name,
            "Border Color"
        ],
        [
            Keys.category.components.border.props.borderColor.description,
            "Color of the main border"
        ],
        [
            Keys.category.components.border.props.borderColor_hover.name,
            "Border Color (hover)"
        ],
        [
            Keys.category.components.border.props.borderColor_hover.description,
            "Color of the border on hover"
        ],
        [
            Keys.category.components.border.props.borderClass.name,
            "Border Class"
        ],
        [
            Keys.category.components.border.props.borderClass.description,
            "Additional CSS classes for the border"
        ],
        [
            Keys.category.components.border.props.borderStyles.name,
            "Border Styles"
        ],
        [
            Keys.category.components.border.props.borderStyles.description,
            "Additional CSS styles for the border"
        ],
        [
            Keys.category.components.border.props.borderType.name,
            "Border Type"
        ],
        [
            Keys.category.components.border.props.borderType.description,
            "Border line style: solid or dashed"
        ],
        [
            Keys.category.components.border.props.borderOpacity.name,
            "Border Opacity"
        ],
        [
            Keys.category.components.border.props.borderOpacity.description,
            "Border opacity percentage (0-100)"
        ],
        [
            Keys.category.components.border.props.borderArrowType.name,
            "Arrow Type"
        ],
        [
            Keys.category.components.border.props.borderArrowType.description,
            "Arrow direction: top, right, bottom or left"
        ],
        [
            Keys.category.components.border.props.borderArrowWidth.name,
            "Arrow Width"
        ],
        [
            Keys.category.components.border.props.borderArrowWidth.description,
            "Width of the border arrow in pixels"
        ],
        [
            Keys.category.components.border.props.borderArrowPosition.name,
            "Arrow Position"
        ],
        [
            Keys.category.components.border.props.borderArrowPosition.description,
            "Position of the arrow on the border"
        ],
        [
            Keys.category.components.border.props.minWidth.name,
            "Min Width"
        ],
        [
            Keys.category.components.border.props.minWidth.description,
            "Minimum width of the border"
        ],
        [
            Keys.category.components.border.props.width.name,
            "Width"
        ],
        [
            Keys.category.components.border.props.width.description,
            "Width of the border"
        ],
        [
            Keys.category.components.border.props.borderTopLeftRadiusHas.name,
            "Top-Left Corner"
        ],
        [
            Keys.category.components.border.props.borderTopLeftRadiusHas.description,
            "Enable border radius for top-left corner"
        ],
        [
            Keys.category.components.border.props.borderTopRightRadiusHas.name,
            "Top-Right Corner"
        ],
        [
            Keys.category.components.border.props.borderTopRightRadiusHas.description,
            "Enable border radius for top-right corner"
        ],
        [
            Keys.category.components.border.props.borderBottomLeftRadiusHas.name,
            "Bottom-Left Corner"
        ],
        [
            Keys.category.components.border.props.borderBottomLeftRadiusHas.description,
            "Enable border radius for bottom-left corner"
        ],
        [
            Keys.category.components.border.props.borderBottomRightRadiusHas.name,
            "Bottom-Right Corner"
        ],
        [
            Keys.category.components.border.props.borderBottomRightRadiusHas.description,
            "Enable border radius for bottom-right corner"
        ],
        [
            Keys.category.components.border.props.borderTopHas.name,
            "Top Border"
        ],
        [
            Keys.category.components.border.props.borderTopHas.description,
            "Enable top border"
        ],
        [
            Keys.category.components.border.props.borderRightHas.name,
            "Right Border"
        ],
        [
            Keys.category.components.border.props.borderRightHas.description,
            "Enable right border"
        ],
        [
            Keys.category.components.border.props.borderBottomHas.name,
            "Bottom Border"
        ],
        [
            Keys.category.components.border.props.borderBottomHas.description,
            "Enable bottom border"
        ],
        [
            Keys.category.components.border.props.borderLeftHas.name,
            "Left Border"
        ],
        [
            Keys.category.components.border.props.borderLeftHas.description,
            "Enable left border"
        ],
        [
            Keys.category.components.border.schemas.border.name,
            "Border Part"
        ],
        [
            Keys.category.components.border.schemas.border.description,
            "Main border rendering"
        ],
        [
            Keys.category.components.border.examples.default.name,
            "Default Border"
        ],
        [
            Keys.category.components.border.examples.default.description,
            "Display a border with default settings"
        ],
        [
            Keys.category.components.border.examples.arrow.name,
            "Arrow Border"
        ],
        [
            Keys.category.components.border.examples.arrow.description,
            "Display a border with an upward arrow"
        ],

        /// Components -> RecyclerView
        [
            Keys.category.components.recyclerView.name,
            "Recycler View Component"
        ],
        [
            Keys.category.components.recyclerView.description,
            "Display a list of items with horizontal or vertical direction"
        ],
        [
            Keys.category.components.recyclerView.props.formClass.name,
            "Form Class"
        ],
        [
            Keys.category.components.recyclerView.props.formClass.description,
            "CSS classes applied to the main container"
        ],
        [
            Keys.category.components.recyclerView.props.formStyles.name,
            "Form Styles"
        ],
        [
            Keys.category.components.recyclerView.props.formStyles.description,
            "CSS styles applied to the main container"
        ],
        [
            Keys.category.components.recyclerView.props.formDirection.name,
            "Direction"
        ],
        [
            Keys.category.components.recyclerView.props.formDirection.description,
            "Layout direction: vertical, vertical_reverse, horizontal, horizontal_reverse"
        ],
        [
            Keys.category.components.recyclerView.props.formComponents.name,
            "Components"
        ],
        [
            Keys.category.components.recyclerView.props.formComponents.description,
            "List of child elements to display"
        ],
        [
            Keys.category.components.recyclerView.schemas.components.name,
            "Components Section"
        ],
        [
            Keys.category.components.recyclerView.schemas.components.description,
            "Render main container with direction and items"
        ],
        [
            Keys.category.components.recyclerView.examples.horizontal.name,
            "Horizontal List"
        ],
        [
            Keys.category.components.recyclerView.examples.horizontal.description,
            "Display RecyclerView with horizontal direction (flex-row)"
        ],
        [
            Keys.category.components.recyclerView.examples.vertical.name,
            "Vertical List"
        ],
        [
            Keys.category.components.recyclerView.examples.vertical.description,
            "Display RecyclerView with vertical direction (flex-column)"
        ],


        /// Components -> Tabs
        [
            Keys.category.components.tabs.name,
            "Tabs Component"
        ],
        [
            Keys.category.components.tabs.description,
            "Display tabs with title, icon and body with selection support"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundSelected.name,
            "Selected Tab Background"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundSelected.description,
            "Background color of the active tab"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundUnselected.name,
            "Unselected Tab Background"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundUnselected.description,
            "Background color of unselected tabs"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundBefore.name,
            "Before Background"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundBefore.description,
            "Background color of the shape before the tab"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundAfter.name,
            "After Background"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundAfter.description,
            "Background color of the shape after the tab"
        ],
        [
            Keys.category.components.tabs.props.borderClass.name,
            "Border Class"
        ],
        [
            Keys.category.components.tabs.props.borderClass.description,
            "CSS classes applied to the tab border"
        ],
        [
            Keys.category.components.tabs.props.borderStyles.name,
            "Border Styles"
        ],
        [
            Keys.category.components.tabs.props.borderStyles.description,
            "CSS styles applied to the tab border"
        ],
        [
            Keys.category.components.tabs.props.borderColor.name,
            "Border Color"
        ],
        [
            Keys.category.components.tabs.props.borderColor.description,
            "Color of the tab border"
        ],
        [
            Keys.category.components.tabs.props.borderWidth.name,
            "Border Width"
        ],
        [
            Keys.category.components.tabs.props.borderWidth.description,
            "Width of the tab border"
        ],
        [
            Keys.category.components.tabs.props.borderRadius.name,
            "Border Radius"
        ],
        [
            Keys.category.components.tabs.props.borderRadius.description,
            "Corner radius of the tab border"
        ],
        [
            Keys.category.components.tabs.props.borderMinWidth.name,
            "Border Min Width"
        ],
        [
            Keys.category.components.tabs.props.borderMinWidth.description,
            "Minimum width of the tab border"
        ],
        [
            Keys.category.components.tabs.props.iconClass.name,
            "Icon Class"
        ],
        [
            Keys.category.components.tabs.props.iconClass.description,
            "CSS classes applied to the tab icon"
        ],
        [
            Keys.category.components.tabs.props.iconStyles.name,
            "Icon Styles"
        ],
        [
            Keys.category.components.tabs.props.iconStyles.description,
            "CSS styles applied to the tab icon"
        ],
        [
            Keys.category.components.tabs.props.titleStyles.name,
            "Title Styles"
        ],
        [
            Keys.category.components.tabs.props.titleStyles.description,
            "CSS styles applied to the tab title"
        ],
        [
            Keys.category.components.tabs.props.titleClass.name,
            "Title Class"
        ],
        [
            Keys.category.components.tabs.props.titleClass.description,
            "CSS classes applied to the tab title"
        ],
        [
            Keys.category.components.tabs.props.titleColorSelected.name,
            "Selected Title Color"
        ],
        [
            Keys.category.components.tabs.props.titleColorSelected.description,
            "Text color of the active tab title"
        ],
        [
            Keys.category.components.tabs.props.titleColorUnselected.name,
            "Unselected Title Color"
        ],
        [
            Keys.category.components.tabs.props.titleColorUnselected.description,
            "Text color of the inactive tab title"
        ],
        [
            Keys.category.components.tabs.props.bodyStyles.name,
            "Body Styles"
        ],
        [
            Keys.category.components.tabs.props.bodyStyles.description,
            "CSS styles applied to the tab body"
        ],
        [
            Keys.category.components.tabs.props.bodyClass.name,
            "Body Class"
        ],
        [
            Keys.category.components.tabs.props.bodyClass.description,
            "CSS classes applied to the tab body"
        ],
        [
            Keys.category.components.tabs.props.bodyBackgroundColor.name,
            "Body Background"
        ],
        [
            Keys.category.components.tabs.props.bodyBackgroundColor.description,
            "Background color of the tab body"
        ],
        [
            Keys.category.components.tabs.props.bodyBorderColor.name,
            "Body Border Color"
        ],
        [
            Keys.category.components.tabs.props.bodyBorderColor.description,
            "Border color of the tab body"
        ],
        [
            Keys.category.components.tabs.props.bodyBorderWidth.name,
            "Body Border Width"
        ],
        [
            Keys.category.components.tabs.props.bodyBorderWidth.description,
            "Border width of the tab body"
        ],
        [
            Keys.category.components.tabs.props.bodyBorderRadius.name,
            "Body Border Radius"
        ],
        [
            Keys.category.components.tabs.props.bodyBorderRadius.description,
            "Corner radius of the tab body border"
        ],
        [
            Keys.category.components.tabs.props.tabs.name,
            "Tabs List"
        ],
        [
            Keys.category.components.tabs.props.tabs.description,
            "Array of tabs with id, title, icon and body"
        ],
        [
            Keys.category.components.tabs.props.tabsView.name,
            "View Type"
        ],
        [
            Keys.category.components.tabs.props.tabsView.description,
            "Tab view type: full_width or float"
        ],
        [
            Keys.category.components.tabs.props.tabSelected.name,
            "Selected Tab"
        ],
        [
            Keys.category.components.tabs.props.tabSelected.description,
            "id of the currently selected tab"
        ],
        [
            Keys.category.components.tabs.schemas.form.name,
            "Main Form"
        ],
        [
            Keys.category.components.tabs.schemas.form.description,
            "Main container holding tabs and bodies"
        ],
        [
            Keys.category.components.tabs.schemas.formTabs.name,
            "Tabs Section"
        ],
        [
            Keys.category.components.tabs.schemas.formTabs.description,
            "Render the list of tabs"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorder.name,
            "Tab Border"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorder.description,
            "Render ComponentBorder for each tab"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorderContent.name,
            "Tab Border Content"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorderContent.description,
            "Render content inside the tab border (title + icon)"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorderContentIcon.name,
            "Tab Icon"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorderContentIcon.description,
            "Render ComponentIcon for the tab icon"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorderContentTitle.name,
            "Tab Title"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorderContentTitle.description,
            "Render tab title with reactive color"
        ],
        [
            Keys.category.components.tabs.schemas.formBodys.name,
            "Bodies Section"
        ],
        [
            Keys.category.components.tabs.schemas.formBodys.description,
            "Render the list of bodies"
        ],
        [
            Keys.category.components.tabs.schemas.formBodysBorder.name,
            "Body Border"
        ],
        [
            Keys.category.components.tabs.schemas.formBodysBorder.description,
            "Render ComponentBorder for body with show/hide"
        ],
        [
            Keys.category.components.tabs.methods.clickTab.description,
            "Tab click event"
        ],
        [
            Keys.category.components.tabs.methods.clickBody.description,
            "Body click event"
        ],
        [
            Keys.category.components.tabs.examples.fullWidth.name,
            "Full Width Tabs"
        ],
        [
            Keys.category.components.tabs.examples.fullWidth.description,
            "Display tabs in full_width mode"
        ],
        [
            Keys.category.components.tabs.examples.float.name,
            "Float Tabs"
        ],
        [
            Keys.category.components.tabs.examples.float.description,
            "Display tabs in float mode"
        ],


        /// Components -> Tooltip
        [
            Keys.category.components.tooltip.name,
            "Tooltip Component"
        ],
        [
            Keys.category.components.tooltip.description,
            "Display description as a tooltip with an icon trigger and popup"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIcon.name,
            "Icon"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIcon.description,
            "Trigger icon for showing the tooltip"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconClass.name,
            "Icon Class"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconClass.description,
            "CSS classes applied to the trigger icon"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconStyles.name,
            "Icon Styles"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconStyles.description,
            "CSS styles applied to the trigger icon"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconTitle.name,
            "Icon Title"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconTitle.description,
            "Title text of the icon (attribute)"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconPosition.name,
            "Icon Position"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconPosition.description,
            "Horizontal position of the trigger icon (percentage from right/left)"
        ],
        [
            Keys.category.components.tooltip.props.tooltipDescription.name,
            "Description"
        ],
        [
            Keys.category.components.tooltip.props.tooltipDescription.description,
            "Tooltip text displayed in the popup"
        ],
        [
            Keys.category.components.tooltip.props.tooltipDirection.name,
            "Direction"
        ],
        [
            Keys.category.components.tooltip.props.tooltipDirection.description,
            "Direction of the popup relative to the icon (top/bottom)"
        ],
        [
            Keys.category.components.tooltip.props.tooltipBackground.name,
            "Background"
        ],
        [
            Keys.category.components.tooltip.props.tooltipBackground.description,
            "Background color of the tooltip popup"
        ],
        [
            Keys.category.components.tooltip.props.tooltipColor.name,
            "Border Color"
        ],
        [
            Keys.category.components.tooltip.props.tooltipColor.description,
            "Border color of the tooltip popup"
        ],
        [
            Keys.category.components.tooltip.schemas.floatMenu.name,
            "Float Menu Part"
        ],
        [
            Keys.category.components.tooltip.schemas.floatMenu.description,
            "Render FloatMenu with icon trigger and popup"
        ],
        [
            Keys.category.components.tooltip.schemas.icon.name,
            "Icon Part"
        ],
        [
            Keys.category.components.tooltip.schemas.icon.description,
            "Render trigger icon with absolute position"
        ],
        [
            Keys.category.components.tooltip.examples.default.name,
            "Default Tooltip"
        ],
        [
            Keys.category.components.tooltip.examples.default.description,
            "Display a tooltip with description and bottom direction"
        ],

        /// Components -> Collapse
        [
            Keys.category.components.collapse.name,
            "Collapse Component"
        ],
        [
            Keys.category.components.collapse.description,
            "Collapsible panel with icon, title, MenuMore actions and arrow"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderBackground.name,
            "Border Background"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderBackground.description,
            "Background color of the title border"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderClass.name,
            "Border Class"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderClass.description,
            "CSS classes applied to the title border"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderStyles.name,
            "Border Styles"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderStyles.description,
            "CSS styles applied to the title border"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderColor.name,
            "Border Color"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderColor.description,
            "Border color of the title border"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderWidth.name,
            "Border Width"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderWidth.description,
            "Border width of the title border"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderRadius.name,
            "Border Radius"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderRadius.description,
            "Border radius of the title border corners"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderMinWidth.name,
            "Border Min Width"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderMinWidth.description,
            "Minimum width of the title border"
        ],
        [
            Keys.category.components.collapse.props.collapseIcon.name,
            "Icon"
        ],
        [
            Keys.category.components.collapse.props.collapseIcon.description,
            "Icon displayed in the title"
        ],
        [
            Keys.category.components.collapse.props.collapseIconClass.name,
            "Icon Class"
        ],
        [
            Keys.category.components.collapse.props.collapseIconClass.description,
            "CSS classes applied to the icon"
        ],
        [
            Keys.category.components.collapse.props.collapseIconStyles.name,
            "Icon Styles"
        ],
        [
            Keys.category.components.collapse.props.collapseIconStyles.description,
            "CSS styles applied to the icon"
        ],
        [
            Keys.category.components.collapse.props.collapseMenuItems.name,
            "Header menu items"
        ],
        [
            Keys.category.components.collapse.props.collapseMenuItems.description,
            "MenuMore actions displayed between the title and collapse arrow"
        ],
        [
            Keys.category.components.collapse.props.collapseTitle.name,
            "Title"
        ],
        [
            Keys.category.components.collapse.props.collapseTitle.description,
            "Title text of the collapse panel"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleWidth.name,
            "Title Width"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleWidth.description,
            "Width reserved for the collapse title in the header"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleStyles.name,
            "Title Styles"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleStyles.description,
            "CSS styles applied to the title"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleClass.name,
            "Title Class"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleClass.description,
            "CSS classes applied to the title"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleColor.name,
            "Title Color"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleColor.description,
            "Color of the title text"
        ],
        [
            Keys.category.components.collapse.props.collapseArrowStyles.name,
            "Arrow Styles"
        ],
        [
            Keys.category.components.collapse.props.collapseArrowStyles.description,
            "CSS styles applied to the arrow"
        ],
        [
            Keys.category.components.collapse.props.collapseArrowClass.name,
            "Arrow Class"
        ],
        [
            Keys.category.components.collapse.props.collapseArrowClass.description,
            "CSS classes applied to the arrow"
        ],
        [
            Keys.category.components.collapse.props.collapseBody.name,
            "Body Content"
        ],
        [
            Keys.category.components.collapse.props.collapseBody.description,
            "Content displayed in the collapse body"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyStyles.name,
            "Body Styles"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyStyles.description,
            "CSS styles applied to the body"
        ],
        [
            Keys.category.components.collapse.props.bodyBackgroundColor.name,
            "Body Background Color"
        ],
        [
            Keys.category.components.collapse.props.bodyBackgroundColor.description,
            "Background color applied to the collapse body"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyClass.name,
            "Body Class"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyClass.description,
            "CSS classes applied to the body"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyIsOpen.name,
            "Body Is Open"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyIsOpen.description,
            "Open/closed state of the collapse body"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyBorderColor.name,
            "Body Border Color"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyBorderColor.description,
            "Border color of the collapse body"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyBorderWidth.name,
            "Body Border Width"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyBorderWidth.description,
            "Border width of the collapse body"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyBorderRadius.name,
            "Body Border Radius"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyBorderRadius.description,
            "Border radius of the collapse body corners"
        ],
        [
            Keys.category.components.collapse.schemas.form.name,
            "Form Section"
        ],
        [
            Keys.category.components.collapse.schemas.form.description,
            "Main container of the collapse including border and body"
        ],
        [
            Keys.category.components.collapse.schemas.formBorder.name,
            "Form Border Section"
        ],
        [
            Keys.category.components.collapse.schemas.formBorder.description,
            "Clickable title border"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContent.name,
            "Form Border Content"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContent.description,
            "Container for icon, title and arrow"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentIcon.name,
            "Icon Section"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentIcon.description,
            "Icon displayed in the title"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentTitle.name,
            "Title Section"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentTitle.description,
            "Title text of the collapse panel"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentMenuMore.name,
            "Header MenuMore"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentMenuMore.description,
            "MenuMore actions placed after the title in the header content"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentArrow.name,
            "Arrow Section"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentArrow.description,
            "Arrow indicating open/closed direction"
        ],
        [
            Keys.category.components.collapse.schemas.formBody.name,
            "Body Section"
        ],
        [
            Keys.category.components.collapse.schemas.formBody.description,
            "Content of the collapse body"
        ],
        [
            Keys.category.components.collapse.methods.click.name,
            "Click"
        ],
        [
            Keys.category.components.collapse.methods.click.description,
            "Callback when collapse title is clicked"
        ],
        [
            Keys.category.components.collapse.methods.selectMenuItem.name,
            "Header Menu Item Selected"
        ],
        [
            Keys.category.components.collapse.methods.selectMenuItem.description,
            "Called when a header MenuMore action is selected"
        ],
        [
            Keys.category.components.collapse.examples.default.name,
            "Default Collapse"
        ],
        [
            Keys.category.components.collapse.examples.default.description,
            "Display a collapse with title and body"
        ],
        [
            Keys.category.components.collapse.examples.clickable.name,
            "Clickable Collapse"
        ],
        [
            Keys.category.components.collapse.examples.clickable.description,
            "Display a collapse with click callback and icon"
        ],
        [
            Keys.category.components.collapse.examples.initiallyOpen.name,
            "Initially Open Collapse"
        ],
        [
            Keys.category.components.collapse.examples.initiallyOpen.description,
            "Display a collapse with its body open on first render"
        ],
        [
            Keys.category.components.collapse.examples.titleOnly.name,
            "Title Only Collapse"
        ],
        [
            Keys.category.components.collapse.examples.titleOnly.description,
            "Display a collapse header without an optional leading icon or menu"
        ],
        [
            Keys.category.components.collapse.examples.styled.name,
            "Styled Collapse"
        ],
        [
            Keys.category.components.collapse.examples.styled.description,
            "Display a collapse with custom border, title, and body styles"
        ],

        [Keys.category.components.collapseLine.name, "Collapsible Divider"],
        [Keys.category.components.collapseLine.description, "A line divider with an optional title, body, and collapsible behavior"],
        [Keys.category.components.collapseLine.props.canCollapse.name, "Can Collapse"], [Keys.category.components.collapseLine.props.canCollapse.description, "Enables the body toggle control"],
        [Keys.category.components.collapseLine.props.bodyIsOpen.name, "Body Open"], [Keys.category.components.collapseLine.props.bodyIsOpen.description, "Controls whether the body is initially visible when collapsible"],
        [Keys.category.components.collapseLine.props.title.name, "Divider Title"], [Keys.category.components.collapseLine.props.title.description, "Optional title between the two line segments"],
        [Keys.category.components.collapseLine.props.body.name, "Body"], [Keys.category.components.collapseLine.props.body.description, "Content displayed below the divider"],
        [Keys.category.components.collapseLine.props.lineBackground.name, "Line and Arrow Color"], [Keys.category.components.collapseLine.props.lineBackground.description, "Color shared by the divider strokes and collapse arrow"],
        [Keys.category.components.collapseLine.props.isCenter.name, "Center Content"], [Keys.category.components.collapseLine.props.isCenter.description, "Centers the title and arrow when enabled; otherwise aligns them to the configured text direction"],
        [Keys.category.components.collapseLine.props.thickness.name, "Line Thickness"], [Keys.category.components.collapseLine.props.thickness.description, "Thickness of the divider strokes"],
        [Keys.category.components.collapseLine.props.class.name, "Divider Classes"], [Keys.category.components.collapseLine.props.class.description, "Classes applied to the divider container"],
        [Keys.category.components.collapseLine.props.styles.name, "Divider Styles"], [Keys.category.components.collapseLine.props.styles.description, "Styles applied to the divider container"],
        [Keys.category.components.collapseLine.props.titleClass.name, "Title Classes"], [Keys.category.components.collapseLine.props.titleClass.description, "Classes applied to the title or toggle control"],
        [Keys.category.components.collapseLine.props.titleStyles.name, "Title Styles"], [Keys.category.components.collapseLine.props.titleStyles.description, "Styles applied to the title or toggle control"],
        [Keys.category.components.collapseLine.props.bodyClass.name, "Body Classes"], [Keys.category.components.collapseLine.props.bodyClass.description, "Classes applied to the body container"],
        [Keys.category.components.collapseLine.props.bodyStyles.name, "Body Styles"], [Keys.category.components.collapseLine.props.bodyStyles.description, "Styles applied to the body container"],
        [Keys.category.components.collapseLine.props.arrowClass.name, "Arrow Classes"], [Keys.category.components.collapseLine.props.arrowClass.description, "Classes applied to the open/close arrow"],
        [Keys.category.components.collapseLine.props.arrowStyles.name, "Arrow Styles"], [Keys.category.components.collapseLine.props.arrowStyles.description, "Styles applied to the open/close arrow"],
        [Keys.category.components.collapseLine.schemas.root.name, "Root"], [Keys.category.components.collapseLine.schemas.root.description, "Container for the divider and body"],
        [Keys.category.components.collapseLine.schemas.divider.name, "Divider"], [Keys.category.components.collapseLine.schemas.divider.description, "Line segments and optional title"],
        [Keys.category.components.collapseLine.schemas.lineStart.name, "Starting Line"], [Keys.category.components.collapseLine.schemas.lineStart.description, "First segment of the divider"],
        [Keys.category.components.collapseLine.schemas.title.name, "Title"], [Keys.category.components.collapseLine.schemas.title.description, "Static title in non-interactive mode"],
        [Keys.category.components.collapseLine.schemas.toggle.name, "Toggle Control"], [Keys.category.components.collapseLine.schemas.toggle.description, "Button that opens and closes the body"],
        [Keys.category.components.collapseLine.schemas.arrow.name, "Arrow"], [Keys.category.components.collapseLine.schemas.arrow.description, "Arrow indicating the body state"],
        [Keys.category.components.collapseLine.schemas.lineEnd.name, "Ending Line"], [Keys.category.components.collapseLine.schemas.lineEnd.description, "Second segment of the divider"],
        [Keys.category.components.collapseLine.schemas.body.name, "Body"], [Keys.category.components.collapseLine.schemas.body.description, "Optional content below the line"],
        [Keys.category.components.collapseLine.methods.click.name, "Click"], [Keys.category.components.collapseLine.methods.click.description, "Called when the body open state changes"],
        [Keys.category.components.collapseLine.texts.toggle, "Toggle content"],
        [Keys.category.components.collapseLine.examples.default.name, "Simple Divider"], [Keys.category.components.collapseLine.examples.default.description, "Full-width line without a title or interaction"],
        [Keys.category.components.collapseLine.examples.labeled.name, "Labeled Divider"], [Keys.category.components.collapseLine.examples.labeled.description, "Title displayed between two line segments"],
        [Keys.category.components.collapseLine.examples.bodyAlwaysVisible.name, "Always-visible Body"], [Keys.category.components.collapseLine.examples.bodyAlwaysVisible.description, "Body displayed without collapse behavior"],
        [Keys.category.components.collapseLine.examples.collapsible.name, "Collapsible Divider"], [Keys.category.components.collapseLine.examples.collapsible.description, "Divider with an expandable body"],
        [Keys.category.components.collapseLine.examples.directionAligned.name, "Direction-aligned Content"], [Keys.category.components.collapseLine.examples.directionAligned.description, "With centering disabled, the title and arrow align to the leading corner for the active text direction"],


        /// Components -> Label
        [
            Keys.category.components.label.name,
            "Label Component"
        ],
        [
            Keys.category.components.label.description,
            "Clickable label with input binding (for) and tooltip support"
        ],
        [Keys.category.components.label.groups.content.name, "Content and Display"],
        [Keys.category.components.label.groups.content.description, "Label text and visibility settings"],
        [Keys.category.components.label.groups.appearance.name, "Appearance"],
        [Keys.category.components.label.groups.appearance.description, "Label color and sizing"],
        [Keys.category.components.label.groups.tooltip.name, "Tooltip"],
        [Keys.category.components.label.groups.tooltip.description, "Tooltip text and display settings"],
        [
            Keys.category.components.label.props.labelShow.name,
            "Show Label"
        ],
        [
            Keys.category.components.label.props.labelShow.description,
            "Show or hide the entire label"
        ],
        [
            Keys.category.components.label.props.labelBackground.name,
            "Background Color"
        ],
        [
            Keys.category.components.label.props.labelBackground.description,
            "Background color of the label border"
        ],
        [
            Keys.category.components.label.props.labelRadius.name,
            "Corner Radius Size"
        ],
        [
            Keys.category.components.label.props.labelRadius.description,
            "Standard corner radius size of the label; null removes the radius"
        ],
        [Keys.category.components.label.props.labelBorderTopLeftRadiusHas.name, "Round top-left corner"],
        [Keys.category.components.label.props.labelBorderTopLeftRadiusHas.description, "Enable the label's top-left corner radius"],
        [Keys.category.components.label.props.labelBorderTopRightRadiusHas.name, "Round top-right corner"],
        [Keys.category.components.label.props.labelBorderTopRightRadiusHas.description, "Enable the label's top-right corner radius"],
        [Keys.category.components.label.props.labelBorderBottomLeftRadiusHas.name, "Round bottom-left corner"],
        [Keys.category.components.label.props.labelBorderBottomLeftRadiusHas.description, "Enable the label's bottom-left corner radius"],
        [Keys.category.components.label.props.labelBorderBottomRightRadiusHas.name, "Round bottom-right corner"],
        [Keys.category.components.label.props.labelBorderBottomRightRadiusHas.description, "Enable the label's bottom-right corner radius"],
        [
            Keys.category.components.label.props.labelMinWidth.name,
            "Min Width"
        ],
        [
            Keys.category.components.label.props.labelMinWidth.description,
            "Minimum width of the label"
        ],
        [
            Keys.category.components.label.props.labelTitle.name,
            "Title"
        ],
        [
            Keys.category.components.label.props.labelTitle.description,
            "Title text of the label"
        ],
        [
            Keys.category.components.label.props.labelFor.name,
            "For (input id)"
        ],
        [
            Keys.category.components.label.props.labelFor.description,
            "Id of the associated input element (for accessibility)"
        ],
        [
            Keys.category.components.label.props.labelGroups.name,
            "Header Menu Groups"
        ],
        [
            Keys.category.components.label.props.labelGroups.description,
            "Selectable groups shown in the label header menu"
        ],
        [
            Keys.category.components.label.props.labelGroupSelected.name,
            "Selected Header Group"
        ],
        [
            Keys.category.components.label.props.labelGroupSelected.description,
            "Id of the selected group; defaults to the first group when empty"
        ],
        [
            Keys.category.components.label.props.labelStyle.name,
            "Title Styles"
        ],
        [
            Keys.category.components.label.props.labelStyle.description,
            "Additional CSS styles for the title"
        ],
        [
            Keys.category.components.label.props.labelClass.name,
            "Title Class"
        ],
        [
            Keys.category.components.label.props.labelClass.description,
            "Additional CSS classes for the title"
        ],
        [
            Keys.category.components.label.props.labelColor.name,
            "Title Color"
        ],
        [
            Keys.category.components.label.props.labelColor.description,
            "Color of the title text"
        ],
        [
            Keys.category.components.label.props.labelTooltipIcon.name,
            "Tooltip Icon"
        ],
        [
            Keys.category.components.label.props.labelTooltipIcon.description,
            "Icon definition displayed next to the title"
        ],
        [
            Keys.category.components.label.props.labelTooltipDescription.name,
            "Tooltip Description"
        ],
        [
            Keys.category.components.label.props.labelTooltipDescription.description,
            "Tooltip content; null hides the tooltip"
        ],
        [
            Keys.category.components.label.props.labelTooltipBackground.name,
            "Tooltip Background"
        ],
        [
            Keys.category.components.label.props.labelTooltipBackground.description,
            "Background color of the tooltip popup"
        ],
        [
            Keys.category.components.label.props.labelTooltipColor.name,
            "Tooltip Color"
        ],
        [
            Keys.category.components.label.props.labelTooltipColor.description,
            "Text color of the tooltip popup"
        ],
        [
            Keys.category.components.label.props.labelTooltipPosition.name,
            "Tooltip Position"
        ],
        [
            Keys.category.components.label.props.labelTooltipPosition.description,
            "Vertical offset of the tooltip icon"
        ],
        [
            Keys.category.components.label.props.labelTooltipDirection.name,
            "Tooltip Direction"
        ],
        [
            Keys.category.components.label.props.labelTooltipDirection.description,
            "Direction of the tooltip popup: top or bottom"
        ],
        [
            Keys.category.components.label.schemas.border.name,
            "Border Part"
        ],
        [
            Keys.category.components.label.schemas.border.description,
            "Main label border rendering"
        ],
        [
            Keys.category.components.label.schemas.borderContent.name,
            "Border Content Part"
        ],
        [
            Keys.category.components.label.schemas.borderContent.description,
            "Container of the title, optional menu, and tooltip"
        ],
        [
            Keys.category.components.label.schemas.borderContentTitle.name,
            "Title Part"
        ],
        [
            Keys.category.components.label.schemas.borderContentTitle.description,
            "Title with input binding (for) and styles"
        ],
        [
            Keys.category.components.label.schemas.borderContentMenuMore.name,
            "Header Menu Part"
        ],
        [
            Keys.category.components.label.schemas.borderContentMenuMore.description,
            "Optional MenuMore displayed between the title and tooltip"
        ],
        [
            Keys.category.components.label.schemas.borderContentTooltip.name,
            "Tooltip Part"
        ],
        [
            Keys.category.components.label.schemas.borderContentTooltip.description,
            "Conditional tooltip icon and popup"
        ],
        [
            Keys.category.components.label.methods.click.name,
            "On Click Label"
        ],
        [
            Keys.category.components.label.methods.click.description,
            "Fires when the label is clicked; receives FOR (componentArgs) and IS_DISABLE (dataArgs)"
        ],
        [
            Keys.category.components.label.methods.changeGroup.name,
            "Label group changed"
        ],
        [
            Keys.category.components.label.methods.changeGroup.description,
            "Fires when a different header group is selected; receives its id and group"
        ],
        [
            Keys.category.components.label.methods.selectMenuItem.name,
            "Select menu child"
        ],
        [
            Keys.category.components.label.methods.selectMenuItem.description,
            "Fires with the selected child, its parent, and the selected value"
        ],
        [
            Keys.category.components.label.examples.default.name,
            "Default Label"
        ],
        [
            Keys.category.components.label.examples.default.description,
            "Label with title, input binding and tooltip"
        ],
        [
            Keys.category.components.label.examples.clickable.name,
            "Clickable Label"
        ],
        [
            Keys.category.components.label.examples.clickable.description,
            "Label with a real click callback"
        ],
        [
            Keys.category.components.label.examples.withMenuMore.name,
            "Label with Header Menu"
        ],
        [
            Keys.category.components.label.examples.withMenuMore.description,
            "A parent menu option whose selected child updates the parent title and selected value"
        ],


        /// Components -> Validate
        [
            Keys.category.components.validate.name,
            "Validate Component"
        ],
        [
            Keys.category.components.validate.description,
            "Input validation with configurable rules and message display"
        ],
        [
            Keys.category.components.validate.props.listRules.name,
            "Rules List"
        ],
        [
            Keys.category.components.validate.props.listRules.description,
            "Array of validation rules (AbstractValidatorRule or legacy object)"
        ],
        [
            Keys.category.components.validate.props.msgRules.name,
            "Custom Messages"
        ],
        [
            Keys.category.components.validate.props.msgRules.description,
            "Dictionary of override messages for rules"
        ],
        [
            Keys.category.components.validate.props.reference.name,
            "Reference ID"
        ],
        [
            Keys.category.components.validate.props.reference.description,
            "ID of the input element to validate"
        ],
        [
            Keys.category.components.validate.props.referenceComponent.name,
            "Reference Component"
        ],
        [
            Keys.category.components.validate.props.referenceComponent.description,
            "Input component instance to read value from"
        ],
        [
            Keys.category.components.validate.props.isAbsolute.name,
            "Absolute Position"
        ],
        [
            Keys.category.components.validate.props.isAbsolute.description,
            "Whether the rules form is positioned absolutely"
        ],
        [
            Keys.category.components.validate.props.title.name,
            "Title"
        ],
        [
            Keys.category.components.validate.props.title.description,
            "Title displayed in validation data"
        ],
        [
            Keys.category.components.validate.props.iconSuccess.name,
            "Success Icon"
        ],
        [
            Keys.category.components.validate.props.iconSuccess.description,
            "Icon shown when validation passes"
        ],
        [
            Keys.category.components.validate.props.iconError.name,
            "Error Icon"
        ],
        [
            Keys.category.components.validate.props.iconError.description,
            "Icon shown when validation fails"
        ],
        [
            Keys.category.components.validate.props.size.name,
            "Size"
        ],
        [
            Keys.category.components.validate.props.size.description,
            "Icon and font size for rules (xs, s, m, l, xl)"
        ],
        [
            Keys.category.components.validate.props.value.name,
            "Value"
        ],
        [
            Keys.category.components.validate.props.value.description,
            "Input value to validate (string or Observable)"
        ],
        [
            Keys.category.components.validate.schemas.form.name,
            "Form Part"
        ],
        [
            Keys.category.components.validate.schemas.form.description,
            "Main container with rules and validation data"
        ],
        [
            Keys.category.components.validate.schemas.rulesHtml.name,
            "Rules HTML Part"
        ],
        [
            Keys.category.components.validate.schemas.rulesHtml.description,
            "Renders validation rules as HTML with status icons"
        ],
        [
            Keys.category.components.validate.schemas.validatesData.name,
            "Validates Data Part"
        ],
        [
            Keys.category.components.validate.schemas.validatesData.description,
            "Renders validation data as JSON script tag"
        ],
        [
            Keys.category.components.validate.schemas.statusIcon.name,
            "Status Icon Part"
        ],
        [
            Keys.category.components.validate.schemas.statusIcon.description,
            "Success/error icon based on validation state"
        ],
        [
            Keys.category.components.validate.methods.change.description,
            "Triggered on value change; receives IS_VALID, MESSAGES, VALUE"
        ],
        [
            Keys.category.components.validate.examples.default.name,
            "Default Validate"
        ],
        [
            Keys.category.components.validate.examples.default.description,
            "Validate with input and not_empty + text_length rules"
        ],

        /// Components -> ErrorIsEmpty
        [
            Keys.category.components.errorIsEmpty.name,
            "Error Is Empty"
        ],
        [
            Keys.category.components.errorIsEmpty.description,
            "Component for displaying empty error message with icon, title and retry button"
        ],
        [
            Keys.category.components.errorIsEmpty.props.borderClass.name,
            "Border Class"
        ],
        [
            Keys.category.components.errorIsEmpty.props.borderClass.description,
            "CSS classes applied to the border"
        ],
        [
            Keys.category.components.errorIsEmpty.props.borderStyles.name,
            "Border Styles"
        ],
        [
            Keys.category.components.errorIsEmpty.props.borderStyles.description,
            "CSS styles applied to the border"
        ],
        [
            Keys.category.components.errorIsEmpty.props.borderColor.name,
            "Border Color"
        ],
        [
            Keys.category.components.errorIsEmpty.props.borderColor.description,
            "Color of the border"
        ],
        [
            Keys.category.components.errorIsEmpty.props.icon.name,
            "Icon"
        ],
        [
            Keys.category.components.errorIsEmpty.props.icon.description,
            "Icon displayed in the center of the component"
        ],
        [
            Keys.category.components.errorIsEmpty.props.iconClass.name,
            "Icon Class"
        ],
        [
            Keys.category.components.errorIsEmpty.props.iconClass.description,
            "CSS classes applied to the icon"
        ],
        [
            Keys.category.components.errorIsEmpty.props.iconStyles.name,
            "Icon Styles"
        ],
        [
            Keys.category.components.errorIsEmpty.props.iconStyles.description,
            "CSS styles applied to the icon"
        ],
        [
            Keys.category.components.errorIsEmpty.props.title.name,
            "Title"
        ],
        [
            Keys.category.components.errorIsEmpty.props.title.description,
            "Title text displayed in the component"
        ],
        [
            Keys.category.components.errorIsEmpty.props.titleColor.name,
            "Title Color"
        ],
        [
            Keys.category.components.errorIsEmpty.props.titleColor.description,
            "Color of the title text"
        ],
        [
            Keys.category.components.errorIsEmpty.props.titleClass.name,
            "Title Class"
        ],
        [
            Keys.category.components.errorIsEmpty.props.titleClass.description,
            "CSS classes applied to the title"
        ],
        [
            Keys.category.components.errorIsEmpty.props.titleStyles.name,
            "Title Styles"
        ],
        [
            Keys.category.components.errorIsEmpty.props.titleStyles.description,
            "CSS styles applied to the title"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnHas.name,
            "Show Button"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnHas.description,
            "Whether to show the retry button"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnClass.name,
            "Button Class"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnClass.description,
            "CSS classes applied to the button"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnStyles.name,
            "Button Styles"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnStyles.description,
            "CSS styles applied to the button"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnTitle.name,
            "Button Title"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnTitle.description,
            "Text of the retry button"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnIcon.name,
            "Button Icon"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnIcon.description,
            "Icon displayed on the button"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.form.name,
            "Form"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.form.description,
            "Main form section of the component"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.border.name,
            "Border"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.border.description,
            "Border around the content"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContent.name,
            "Border Content"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContent.description,
            "Content section inside the border"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContentIcon.name,
            "Content Icon"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContentIcon.description,
            "Icon section inside the content"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContentTitle.name,
            "Content Title"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContentTitle.description,
            "Title section inside the content"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContentBtn.name,
            "Content Button"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContentBtn.description,
            "Button section inside the content"
        ],
        [
            Keys.category.components.errorIsEmpty.methods.btnClick.name,
            "Button Click"
        ],
        [
            Keys.category.components.errorIsEmpty.methods.btnClick.description,
            "Triggered when the retry button is clicked"
        ],
        [
            Keys.category.components.errorIsEmpty.examples.default.name,
            "Default Error Is Empty"
        ],
        [
            Keys.category.components.errorIsEmpty.examples.default.description,
            "Display empty error message with warning icon and retry button"
        ],
        [
            Keys.category.components.errorIsEmpty.texts.btnTitle,
            "Retry"
        ],

        /// Components -> WebCode
        [
            Keys.category.components.webCode.name,
            "Web Code"
        ],
        [
            Keys.category.components.webCode.description,
            "Component for displaying web error code with icon and retry button"
        ],
        [
            Keys.category.components.webCode.props.icon.name,
            "Icon"
        ],
        [
            Keys.category.components.webCode.props.icon.description,
            "Icon displayed in the center of the component"
        ],
        [
            Keys.category.components.webCode.props.iconClass.name,
            "Icon Class"
        ],
        [
            Keys.category.components.webCode.props.iconClass.description,
            "CSS classes applied to the icon"
        ],
        [
            Keys.category.components.webCode.props.iconStyles.name,
            "Icon Styles"
        ],
        [
            Keys.category.components.webCode.props.iconStyles.description,
            "CSS styles applied to the icon"
        ],
        [
            Keys.category.components.webCode.props.background.name,
            "Background"
        ],
        [
            Keys.category.components.webCode.props.background.description,
            "Background color of the blur layer"
        ],
        [
            Keys.category.components.webCode.props.btnRetryHas.name,
            "Show Retry Button"
        ],
        [
            Keys.category.components.webCode.props.btnRetryHas.description,
            "Whether to show the retry button"
        ],
        [
            Keys.category.components.webCode.props.btnRetryTitle.name,
            "Retry Button Title"
        ],
        [
            Keys.category.components.webCode.props.btnRetryTitle.description,
            "Text of the retry button"
        ],
        [
            Keys.category.components.webCode.props.btnRetryClass.name,
            "Retry Button Class"
        ],
        [
            Keys.category.components.webCode.props.btnRetryClass.description,
            "CSS classes applied to the retry button"
        ],
        [
            Keys.category.components.webCode.props.btnRetryIcon.name,
            "Retry Button Icon"
        ],
        [
            Keys.category.components.webCode.props.btnRetryIcon.description,
            "Icon displayed on the retry button"
        ],
        [
            Keys.category.components.webCode.props.hasBtnClose.name,
            "Show Close Button"
        ],
        [
            Keys.category.components.webCode.props.hasBtnClose.description,
            "Whether to show a button that closes the error overlay"
        ],
        [
            Keys.category.components.webCode.schemas.content.name,
            "Content"
        ],
        [
            Keys.category.components.webCode.schemas.content.description,
            "Main content section of the component"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlur.name,
            "Content Blur"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlur.description,
            "Blur background layer of the content"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlurPosition.name,
            "Content Blur Position"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlurPosition.description,
            "Positioning section inside the blur"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlurPositionIcon.name,
            "Content Blur Position Icon"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlurPositionIcon.description,
            "Icon section inside the blur position"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlurPositionRetry.name,
            "Content Blur Position Retry"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlurPositionRetry.description,
            "Retry button section inside the blur position"
        ],
        [
            Keys.category.components.webCode.methods.retryClick.name,
            "Retry Click"
        ],
        [
            Keys.category.components.webCode.methods.retryClick.description,
            "Triggered when the retry button is clicked"
        ],
        [
            Keys.category.components.webCode.examples.default.name,
            "Default Web Code"
        ],
        [
            Keys.category.components.webCode.examples.default.description,
            "Display web code 404 error with icon and retry button"
        ],

        /// Components -> CodeMirror
        [Keys.category.components.codeMirror.name, "CodeMirror"],
        [Keys.category.components.codeMirror.description, "Edit or view HTML and JavaScript source code."],
        [Keys.category.components.codeMirror.props.title.name, "Title"],
        [Keys.category.components.codeMirror.props.title.description, "Optional title shown beside the selected language icon. Defaults to the language name."],
        [Keys.category.components.codeMirror.props.canRun.name, "Enable Run"],
        [Keys.category.components.codeMirror.props.canRun.description, "Show a Run action and a live output pane beside the editor."],
        [Keys.category.components.codeMirror.props.run.name, "Run handler"],
        [Keys.category.components.codeMirror.props.run.description, "Executes the edited source and renders its result in the run panel."],
        [Keys.category.components.codeMirror.props.value.name, "Code"],
        [Keys.category.components.codeMirror.props.value.description, "Source text shown in the editor."],
        [Keys.category.components.codeMirror.props.language.name, "Language"],
        [Keys.category.components.codeMirror.props.language.description, "Syntax highlighting language: HTML or JavaScript."],
        [Keys.category.components.codeMirror.props.isReadOnly.name, "Read Only"],
        [Keys.category.components.codeMirror.props.isReadOnly.description, "Prevents editing while keeping the source selectable."],
        [Keys.category.components.codeMirror.props.placeholder.name, "Placeholder"],
        [Keys.category.components.codeMirror.props.placeholder.description, "Hint shown while the editor is empty."],
        [Keys.category.components.codeMirror.props.lineWrapping.name, "Line Wrapping"],
        [Keys.category.components.codeMirror.props.lineWrapping.description, "Wrap long lines instead of scrolling horizontally."],
        [Keys.category.components.codeMirror.props.editorHeight.name, "Editor Height"],
        [Keys.category.components.codeMirror.props.editorHeight.description, "CSS height of the editor. When omitted, height is based on the configured system size."],
        [Keys.category.components.codeMirror.props.numbersBackgroundColor.name, "Line Numbers Background"],
        [Keys.category.components.codeMirror.props.numbersBackgroundColor.description, "Background color of the line number gutter."],
        [Keys.category.components.codeMirror.props.numbersColor.name, "Line Numbers Color"],
        [Keys.category.components.codeMirror.props.numbersColor.description, "Text color of the line numbers."],
        [Keys.category.components.codeMirror.props.numberActiveBackgroundColor.name, "Active Line Number Background"],
        [Keys.category.components.codeMirror.props.numberActiveBackgroundColor.description, "Background color behind the active line number."],
        [Keys.category.components.codeMirror.props.lineActiveBackgroundColor.name, "Active Line Background"],
        [Keys.category.components.codeMirror.props.lineActiveBackgroundColor.description, "Background color of the active editor line."],
        [Keys.category.components.codeMirror.props.themeLightBackgroundColor.name, "Light Theme Background"],
        [Keys.category.components.codeMirror.props.themeLightBackgroundColor.description, "Editor background color used by the light theme."],
        [Keys.category.components.codeMirror.props.themeDarkBackgroundColor.name, "Dark Theme Background"],
        [Keys.category.components.codeMirror.props.themeDarkBackgroundColor.description, "Editor background color used by the dark theme."],
        [Keys.category.components.codeMirror.schemas.root.name, "Editor Container"],
        [Keys.category.components.codeMirror.schemas.root.description, "Bordered container for the code editor."],
        [Keys.category.components.codeMirror.schemas.editor.name, "Editor"],
        [Keys.category.components.codeMirror.schemas.editor.description, "CodeMirror editor host and reactive editor settings."],
        [Keys.category.components.codeMirror.methods.change.name, "Code Change"],
        [Keys.category.components.codeMirror.methods.change.description, "Called when the source document changes."],
        [Keys.category.components.codeMirror.texts.preview, "Preview"],
        [Keys.category.components.codeMirror.examples.default.name, "HTML Editor"],
        [Keys.category.components.codeMirror.examples.default.description, "Editable HTML source with a change callback."],
        [Keys.category.components.codeMirror.examples.javascript.name, "JavaScript Editor"],
        [Keys.category.components.codeMirror.examples.javascript.description, "JavaScript syntax highlighting, placeholder, and line wrapping."],
        [Keys.category.components.codeMirror.examples.readOnly.name, "Read Only Editor"],
        [Keys.category.components.codeMirror.examples.readOnly.description, "Selectable source code that cannot be edited."],

        /// Components -> Console
        [Keys.category.components.console.name, "Console"],
        [Keys.category.components.console.description, "Browser-style console output with message levels and expandable values."],
        [Keys.category.components.console.props.entries.name, "Entries"],
        [Keys.category.components.console.props.entries.description, "Console records to display."],
        [Keys.category.components.console.props.maxEntries.name, "Maximum Entries"],
        [Keys.category.components.console.props.maxEntries.description, "Maximum number of records kept visible."],
        [Keys.category.components.console.props.autoScroll.name, "Auto Scroll"],
        [Keys.category.components.console.props.autoScroll.description, "Scroll to the newest record when the output is already at the bottom."],
        [Keys.category.components.console.props.showLevelFilter.name, "Show Level Filter"],
        [Keys.category.components.console.props.showLevelFilter.description, "Show buttons for filtering messages by level."],
        [Keys.category.components.console.props.showClearButton.name, "Show Clear Button"],
        [Keys.category.components.console.props.showClearButton.description, "Show the clear action in the console toolbar."],
        [Keys.category.components.console.props.placeholder.name, "Empty Message"],
        [Keys.category.components.console.props.placeholder.description, "Text shown when there are no matching console records."],
        [Keys.category.components.console.schemas.root.name, "Console"],
        [Keys.category.components.console.schemas.root.description, "Bordered console container."],
        [Keys.category.components.console.schemas.toolbar.name, "Toolbar"],
        [Keys.category.components.console.schemas.toolbar.description, "Clear action and message-level filters."],
        [Keys.category.components.console.schemas.output.name, "Output"],
        [Keys.category.components.console.schemas.output.description, "Scrollable console records and expandable values."],
        [Keys.category.components.console.methods.clear.name, "Clear"],
        [Keys.category.components.console.methods.clear.description, "Called after the console output is cleared."],
        [Keys.category.components.console.methods.entry.name, "New Entry"],
        [Keys.category.components.console.methods.entry.description, "Called when a new console entry is added."],
        [Keys.category.components.console.methods.filterChange.name, "Filter Change"],
        [Keys.category.components.console.methods.filterChange.description, "Called when the active message-level filter changes."],
        [Keys.category.components.console.texts.clear, "Clear"],
        [Keys.category.components.console.texts.search, "Search console..."],
        [Keys.category.components.console.texts.all, "All"],
        [Keys.category.components.console.texts.empty, "Console is empty"],
        [Keys.category.components.console.examples.default.name, "Console Output"],
        [Keys.category.components.console.examples.default.description, "A console with sample log and info records."],
        [Keys.category.components.console.examples.levels.name, "Message Levels"],
        [Keys.category.components.console.examples.levels.description, "Filter log, info, warning, error, and debug records."],
        [Keys.category.components.console.examples.objects.name, "Inspectable Values"],
        [Keys.category.components.console.examples.objects.description, "Expandable object values and an error stack."],

        /// Components -> Tools -> Data Types -> JSON Tree
        [Keys.category.components.jsonTree.name, "JSON Tree"],
        [Keys.category.components.jsonTree.description, "A polished, expandable tree viewer for structured JSON data."],
        [Keys.category.components.jsonTree.props.data.name, "JSON Data"],
        [Keys.category.components.jsonTree.props.data.description, "JSON value rendered as an interactive tree."],
        [Keys.category.components.jsonTree.props.initialExpandDepth.name, "Initial Expand Depth"],
        [Keys.category.components.jsonTree.props.initialExpandDepth.description, "Number of tree levels expanded when the data is first rendered."],
        [Keys.category.components.jsonTree.props.maxDepth.name, "Maximum Depth"],
        [Keys.category.components.jsonTree.props.maxDepth.description, "Maximum depth rendered to keep large trees responsive."],
        [Keys.category.components.jsonTree.props.maxNodes.name, "Maximum Nodes"],
        [Keys.category.components.jsonTree.props.maxNodes.description, "Maximum number of nodes rendered at once."],
        [Keys.category.components.jsonTree.props.showSearch.name, "Show Search"],
        [Keys.category.components.jsonTree.props.showSearch.description, "Show search for JSON keys and primitive values."],
        [Keys.category.components.jsonTree.props.showExpandControls.name, "Show Expand Controls"],
        [Keys.category.components.jsonTree.props.showExpandControls.description, "Show controls to expand or collapse the tree."],
        [Keys.category.components.jsonTree.props.showCopyButton.name, "Show Copy Button"],
        [Keys.category.components.jsonTree.props.showCopyButton.description, "Show the action that copies the complete JSON value."],
        [Keys.category.components.jsonTree.props.treeHorizontalScroll.name, "Horizontal Tree Scroll"],
        [Keys.category.components.jsonTree.props.treeHorizontalScroll.description, "Allow horizontal scrolling when the tree content is wider than its viewport."],
        [Keys.category.components.jsonTree.props.treeFillHeight.name, "Fill Available Height"],
        [Keys.category.components.jsonTree.props.treeFillHeight.description, "Let the tree occupy the full height provided by its container."],
        [Keys.category.components.jsonTree.props.searchPlaceholder.name, "Search Placeholder"],
        [Keys.category.components.jsonTree.props.searchPlaceholder.description, "Placeholder shown in the tree search field."],
        [Keys.category.components.jsonTree.props.emptyText.name, "Empty Text"],
        [Keys.category.components.jsonTree.props.emptyText.description, "Message shown when no JSON value was provided."],
        [Keys.category.components.jsonTree.props.headerBackgroundColor.name, "Toolbar Background Color"],
        [Keys.category.components.jsonTree.props.headerBackgroundColor.description, "Background color of the JSON tree toolbar."],
        [Keys.category.components.jsonTree.schemas.root.name, "JSON Tree"],
        [Keys.category.components.jsonTree.schemas.root.description, "Bordered JSON tree viewer."],
        [Keys.category.components.jsonTree.schemas.toolbar.name, "Toolbar"],
        [Keys.category.components.jsonTree.schemas.toolbar.description, "Search, expand, collapse, and copy controls."],
        [Keys.category.components.jsonTree.schemas.tree.name, "Tree"],
        [Keys.category.components.jsonTree.schemas.tree.description, "Hierarchical JSON keys, values, and expandable branches."],
        [Keys.category.components.jsonTree.methods.nodeToggle.name, "Toggle Node"],
        [Keys.category.components.jsonTree.methods.nodeToggle.description, "Called when an object or array node is expanded or collapsed."],
        [Keys.category.components.jsonTree.methods.searchChange.name, "Search Change"],
        [Keys.category.components.jsonTree.methods.searchChange.description, "Called when the search query changes."],
        [Keys.category.components.jsonTree.methods.expandAll.name, "Expand All"],
        [Keys.category.components.jsonTree.methods.expandAll.description, "Called after expanding all available branches."],
        [Keys.category.components.jsonTree.methods.collapseAll.name, "Collapse All"],
        [Keys.category.components.jsonTree.methods.collapseAll.description, "Called after collapsing all branches."],
        [Keys.category.components.jsonTree.methods.copy.name, "Copy JSON"],
        [Keys.category.components.jsonTree.methods.copy.description, "Called after a JSON node value is copied."],
        [Keys.category.components.jsonTree.texts.search, "Search keys and values..."],
        [Keys.category.components.jsonTree.texts.expand, "Expand"],
        [Keys.category.components.jsonTree.texts.collapse, "Collapse"],
        [Keys.category.components.jsonTree.texts.expandAll, "Expand all"],
        [Keys.category.components.jsonTree.texts.collapseAll, "Collapse all"],
        [Keys.category.components.jsonTree.texts.copy, "Copy JSON"],
        [Keys.category.components.jsonTree.texts.empty, "No JSON data provided"],
        [Keys.category.components.jsonTree.texts.noResults, "No matching keys or values"],
        [Keys.category.components.jsonTree.texts.truncated, "More nodes were omitted to keep the tree responsive."],
        [Keys.category.components.jsonTree.texts.keys, "keys"],
        [Keys.category.components.jsonTree.texts.items, "items"],
        [Keys.category.components.jsonTree.texts.copySuccess, "JSON copied"],
        [Keys.category.components.jsonTree.texts.copyFailure, "Could not copy JSON"],
        [Keys.category.components.jsonTree.examples.default.name, "Structured JSON"],
        [Keys.category.components.jsonTree.examples.default.description, "A compact tree with representative JSON values."],
        [Keys.category.components.jsonTree.examples.nested.name, "Nested Data"],
        [Keys.category.components.jsonTree.examples.nested.description, "A deeper tree showing indentation and initial expansion."],
        [Keys.category.components.jsonTree.examples.searchAndControls.name, "Search and Controls"],
        [Keys.category.components.jsonTree.examples.searchAndControls.description, "Search, expand, collapse, and copy a larger JSON object."],

        /// Window
        [
            Keys.category.components.window.name,
            "Window"
        ],
        [
            Keys.category.components.window.description,
            "Window component for displaying content in a popup"
        ],
        [
            Keys.category.components.window.props.blurBackgroundColor.name,
            "Blur Background Color"
        ],
        [
            Keys.category.components.window.props.blurBackgroundColor.description,
            "Background color of the blur layer behind the window"
        ],
        [
            Keys.category.components.window.props.windowBackgroundColor.name,
            "Window Background Color"
        ],
        [
            Keys.category.components.window.props.windowBackgroundColor.description,
            "Background color of the window body"
        ],
        [
            Keys.category.components.window.props.windowWidth.name,
            "Window Width"
        ],
        [
            Keys.category.components.window.props.windowWidth.description,
            "Width of the window in pixels"
        ],
        [
            Keys.category.components.window.props.windowHeight.name,
            "Window Height"
        ],
        [
            Keys.category.components.window.props.windowHeight.description,
            "Height of the window in pixels"
        ],
        [
            Keys.category.components.window.props.windowRound.name,
            "Window Border Radius"
        ],
        [
            Keys.category.components.window.props.windowRound.description,
            "Border radius of the window corners"
        ],
        [
            Keys.category.components.window.props.headerBackgroundColor.name,
            "Header Background Color"
        ],
        [
            Keys.category.components.window.props.headerBackgroundColor.description,
            "Background color of the window header bar"
        ],
        [
            Keys.category.components.window.props.headerTitleColor.name,
            "Header Title Color"
        ],
        [
            Keys.category.components.window.props.headerTitleColor.description,
            "Text color of the title in the header bar"
        ],
        [
            Keys.category.components.window.props.header.name,
            "Header"
        ],
        [
            Keys.category.components.window.props.header.description,
            "Custom content for the window header"
        ],
        [
            Keys.category.components.window.props.body.name,
            "Body"
        ],
        [
            Keys.category.components.window.props.body.description,
            "Custom content for the window body"
        ],
        [
            Keys.category.components.window.props.footer.name,
            "Footer"
        ],
        [
            Keys.category.components.window.props.footer.description,
            "Custom content for the window footer"
        ],
        [
            Keys.category.components.window.props.showBtnResize.name,
            "Show Resize Button"
        ],
        [
            Keys.category.components.window.props.showBtnResize.description,
            "Show or hide the window resize button"
        ],
        [
            Keys.category.components.window.props.showBtnClose.name,
            "Show Close Button"
        ],
        [
            Keys.category.components.window.props.showBtnClose.description,
            "Show or hide the window close button"
        ],
        [
            Keys.category.components.window.props.isVisible.name,
            "Is Visible"
        ],
        [
            Keys.category.components.window.props.isVisible.description,
            "Whether the window is visible"
        ],
        [
            Keys.category.components.window.props.isFullSize.name,
            "Is Full Size"
        ],
        [
            Keys.category.components.window.props.isFullSize.description,
            "Whether the window opens in full size"
        ],
        [
            Keys.category.components.window.props.title.name,
            "Title"
        ],
        [
            Keys.category.components.window.props.title.description,
            "Title of the window"
        ],
        [
            Keys.category.components.window.props.content.name,
            "Content"
        ],
        [
            Keys.category.components.window.props.content.description,
            "Text content of the window"
        ],
        [
            Keys.category.components.window.props.acceptText.name,
            "Accept Text"
        ],
        [
            Keys.category.components.window.props.acceptText.description,
            "Text for the accept button in the footer"
        ],
        [
            Keys.category.components.window.props.cancelText.name,
            "Cancel Text"
        ],
        [
            Keys.category.components.window.props.cancelText.description,
            "Text for the cancel button in the footer"
        ],
        [
            Keys.category.components.window.props.showCancel.name,
            "Show Cancel"
        ],
        [
            Keys.category.components.window.props.showCancel.description,
            "Show or hide the cancel button"
        ],
        [
            Keys.category.components.window.props.showAccept.name,
            "Show Accept"
        ],
        [
            Keys.category.components.window.props.showAccept.description,
            "Show or hide the accept button"
        ],
        [
            Keys.category.components.window.props.closeOnOverlay.name,
            "Close On Overlay"
        ],
        [
            Keys.category.components.window.props.closeOnOverlay.description,
            "Close the window when clicking on the blur layer"
        ],
        [
            Keys.category.components.window.schemas.structure.name,
            "Structure"
        ],
        [
            Keys.category.components.window.schemas.structure.description,
            "Main structure of the window"
        ],
        [
            Keys.category.components.window.schemas.blur.name,
            "Blur"
        ],
        [
            Keys.category.components.window.schemas.blur.description,
            "Blur layer behind the window"
        ],
        [
            Keys.category.components.window.schemas.window.name,
            "Window"
        ],
        [
            Keys.category.components.window.schemas.window.description,
            "Window body"
        ],
        [
            Keys.category.components.window.schemas.windowHeader.name,
            "Window Header"
        ],
        [
            Keys.category.components.window.schemas.windowHeader.description,
            "Window title bar"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderTitle.name,
            "Header Title"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderTitle.description,
            "Title text in the header bar"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderIcons.name,
            "Header Icons"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderIcons.description,
            "Close and resize icons"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderIconsClose.name,
            "Close Icon"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderIconsClose.description,
            "Window close icon"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderIconsResize.name,
            "Resize Icon"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderIconsResize.description,
            "Window resize icon"
        ],
        [
            Keys.category.components.window.schemas.windowBody.name,
            "Window Body"
        ],
        [
            Keys.category.components.window.schemas.windowBody.description,
            "Window body content"
        ],
        [
            Keys.category.components.window.schemas.windowFooter.name,
            "Window Footer"
        ],
        [
            Keys.category.components.window.schemas.windowFooter.description,
            "Window footer with accept and cancel buttons"
        ],
        [
            Keys.category.components.window.methods.close.name,
            "Close"
        ],
        [
            Keys.category.components.window.methods.close.description,
            "Callback when window is closed"
        ],
        [
            Keys.category.components.window.methods.open.name,
            "Open"
        ],
        [
            Keys.category.components.window.methods.open.description,
            "Callback when window is opened"
        ],
        [
            Keys.category.components.window.methods.resize.name,
            "Resize"
        ],
        [
            Keys.category.components.window.methods.resize.description,
            "Callback when window is resized"
        ],
        [
            Keys.category.components.window.methods.minimize.name,
            "Minimize"
        ],
        [
            Keys.category.components.window.methods.minimize.description,
            "Callback when window is minimized"
        ],
        [
            Keys.category.components.window.methods.clickWindow.name,
            "Click Window"
        ],
        [
            Keys.category.components.window.methods.clickWindow.description,
            "Callback when clicking on the window body"
        ],
        [
            Keys.category.components.window.methods.clickOverlay.name,
            "Click Overlay"
        ],
        [
            Keys.category.components.window.methods.clickOverlay.description,
            "Callback when clicking on the blur layer"
        ],
        [
            Keys.category.components.window.methods.accept.name,
            "Accept"
        ],
        [
            Keys.category.components.window.methods.accept.description,
            "Callback when window is accepted"
        ],
        [
            Keys.category.components.window.methods.cancel.name,
            "Cancel"
        ],
        [
            Keys.category.components.window.methods.cancel.description,
            "Callback when window is cancelled"
        ],
        [
            Keys.category.components.window.examples.default.name,
            "Default"
        ],
        [
            Keys.category.components.window.examples.default.description,
            "Display a simple window"
        ],
        [
            Keys.category.components.window.examples.confirm.name,
            "Confirm"
        ],
        [
            Keys.category.components.window.examples.confirm.description,
            "Display a confirm window"
        ],

        // ── WindowConfirm ──
        [
            Keys.category.components.windowConfirm.name,
            "Window Confirm Component"
        ],
        [
            Keys.category.components.windowConfirm.description,
            "Confirm window for getting user confirmation or cancellation"
        ],
        [
            Keys.category.components.windowConfirm.props.icon.name,
            "Icon"
        ],
        [
            Keys.category.components.windowConfirm.props.icon.description,
            "Icon displayed in the confirm window"
        ],
        [
            Keys.category.components.windowConfirm.props.message.name,
            "Message"
        ],
        [
            Keys.category.components.windowConfirm.props.message.description,
            "Message displayed in the confirm window"
        ],
        [
            Keys.category.components.windowConfirm.props.title.name,
            "Title"
        ],
        [
            Keys.category.components.windowConfirm.props.title.description,
            "Title of the confirm window"
        ],
        [
            Keys.category.components.windowConfirm.props.acceptText.name,
            "Accept Text"
        ],
        [
            Keys.category.components.windowConfirm.props.acceptText.description,
            "Text for the accept button"
        ],
        [
            Keys.category.components.windowConfirm.props.cancelText.name,
            "Cancel Text"
        ],
        [
            Keys.category.components.windowConfirm.props.cancelText.description,
            "Text for the cancel button"
        ],
        [
            Keys.category.components.windowConfirm.props.showCancel.name,
            "Show Cancel"
        ],
        [
            Keys.category.components.windowConfirm.props.showCancel.description,
            "Show or hide the cancel button"
        ],
        [
            Keys.category.components.windowConfirm.props.showAccept.name,
            "Show Accept"
        ],
        [
            Keys.category.components.windowConfirm.props.showAccept.description,
            "Show or hide the accept button"
        ],
        [
            Keys.category.components.windowConfirm.props.closeOnOverlay.name,
            "Close On Overlay"
        ],
        [
            Keys.category.components.windowConfirm.props.closeOnOverlay.description,
            "Close the window when clicking on the overlay"
        ],
        [
            Keys.category.components.windowConfirm.props.windowWidth.name,
            "Window Width"
        ],
        [
            Keys.category.components.windowConfirm.props.windowWidth.description,
            "Width of the window in pixels"
        ],
        [
            Keys.category.components.windowConfirm.props.windowHeight.name,
            "Window Height"
        ],
        [
            Keys.category.components.windowConfirm.props.windowHeight.description,
            "Height of the window in pixels"
        ],
        [
            Keys.category.components.windowConfirm.schemas.structure.name,
            "Structure"
        ],
        [
            Keys.category.components.windowConfirm.schemas.structure.description,
            "Main structure of the confirm window"
        ],
        [
            Keys.category.components.windowConfirm.methods.confirm.description,
            "Callback when confirmed"
        ],
        [
            Keys.category.components.windowConfirm.methods.cancel.description,
            "Callback when cancelled"
        ],
        [
            Keys.category.components.windowConfirm.examples.default.name,
            "Default"
        ],
        [
            Keys.category.components.windowConfirm.examples.default.description,
            "Display a simple confirm window"
        ],

        // ── Table ──
        [
            Keys.category.components.table.name,
            "Table Component"
        ],
        [
            Keys.category.components.table.description,
            "Table for displaying data with row and column selection"
        ],
        [
            Keys.category.components.table.props.size.name,
            "Size"
        ],
        [
            Keys.category.components.table.props.size.description,
            "Size of the table"
        ],
        [
            Keys.category.components.table.props.hasColNumber.name,
            "Has Column Number"
        ],
        [
            Keys.category.components.table.props.hasColNumber.description,
            "Show row number in the first column"
        ],
        [
            Keys.category.components.table.props.tableClass.name,
            "Table Class"
        ],
        [
            Keys.category.components.table.props.tableClass.description,
            "CSS classes applied to the table"
        ],
        [
            Keys.category.components.table.props.tableStyles.name,
            "Table Styles"
        ],
        [
            Keys.category.components.table.props.tableStyles.description,
            "CSS styles applied to the table"
        ],
        [
            Keys.category.components.table.props.tableBordered.name,
            "Table Bordered"
        ],
        [
            Keys.category.components.table.props.tableBordered.description,
            "Show table borders"
        ],
        [
            Keys.category.components.table.props.tableStriped.name,
            "Table Striped"
        ],
        [
            Keys.category.components.table.props.tableStriped.description,
            "Alternate row coloring of the table"
        ],
        [
            Keys.category.components.table.props.tableHover.name,
            "Table Hover"
        ],
        [
            Keys.category.components.table.props.tableHover.description,
            "Change row color on hover"
        ],
        [
            Keys.category.components.table.props.tableBorderless.name,
            "Table Borderless"
        ],
        [
            Keys.category.components.table.props.tableBorderless.description,
            "Remove table borders"
        ],
        [
            Keys.category.components.table.props.tableHeadClass.name,
            "Table Head Class"
        ],
        [
            Keys.category.components.table.props.tableHeadClass.description,
            "CSS classes applied to the table header"
        ],
        [
            Keys.category.components.table.props.tableHeadStyles.name,
            "Table Head Styles"
        ],
        [
            Keys.category.components.table.props.tableHeadStyles.description,
            "CSS styles applied to the table header"
        ],
        [
            Keys.category.components.table.props.tableItemHeadClass.name,
            "Table Item Head Class"
        ],
        [
            Keys.category.components.table.props.tableItemHeadClass.description,
            "CSS classes applied to each header item"
        ],
        [
            Keys.category.components.table.props.tableItemHeadStyles.name,
            "Table Item Head Styles"
        ],
        [
            Keys.category.components.table.props.tableItemHeadStyles.description,
            "CSS styles applied to each header item"
        ],
        [
            Keys.category.components.table.props.order.name,
            "Column Order"
        ],
        [
            Keys.category.components.table.props.order.description,
            "Display order of columns by id"
        ],
        [
            Keys.category.components.table.props.header.name,
            "Table Header"
        ],
        [
            Keys.category.components.table.props.header.description,
            "Table header items"
        ],
        [
            Keys.category.components.table.props.headerIconSize.name,
            "Header Icon Size"
        ],
        [
            Keys.category.components.table.props.headerIconSize.description,
            "Size of header icons"
        ],
        [
            Keys.category.components.table.props.headerIconColor.name,
            "Header Icon Color"
        ],
        [
            Keys.category.components.table.props.headerIconColor.description,
            "Color of header icons"
        ],
        [
            Keys.category.components.table.props.tableBodyClass.name,
            "Table Body Class"
        ],
        [
            Keys.category.components.table.props.tableBodyClass.description,
            "CSS classes applied to the table body"
        ],
        [
            Keys.category.components.table.props.tableBodyStyles.name,
            "Table Body Styles"
        ],
        [
            Keys.category.components.table.props.tableBodyStyles.description,
            "CSS styles applied to the table body"
        ],
        [
            Keys.category.components.table.props.tableItemBodyClass.name,
            "Table Item Body Class"
        ],
        [
            Keys.category.components.table.props.tableItemBodyClass.description,
            "CSS classes applied to each body item"
        ],
        [
            Keys.category.components.table.props.tableItemBodyStyles.name,
            "Table Item Body Styles"
        ],
        [
            Keys.category.components.table.props.tableItemBodyStyles.description,
            "CSS styles applied to each body item"
        ],
        [
            Keys.category.components.table.props.data.name,
            "Data"
        ],
        [
            Keys.category.components.table.props.data.description,
            "Table data as an array of objects"
        ],
        [
            Keys.category.components.table.props.pageSize.name,
            "Page Size"
        ],
        [
            Keys.category.components.table.props.pageSize.description,
            "Maximum rows per page; null or an invalid size disables pagination"
        ],
        [
            Keys.category.components.table.props.pageSelected.name,
            "Selected Page"
        ],
        [
            Keys.category.components.table.props.pageSelected.description,
            "One-based page number; rendering is clamped to available data while row indices remain global"
        ],
        [
            Keys.category.components.table.props.valueType.name,
            "Value Type"
        ],
        [
            Keys.category.components.table.props.valueType.description,
            "Selection type (none, row, col, both)"
        ],
        [
            Keys.category.components.table.props.valueRow.name,
            "Value Row"
        ],
        [
            Keys.category.components.table.props.valueRow.description,
            "Index of the selected row"
        ],
        [
            Keys.category.components.table.props.valueCol.name,
            "Value Col"
        ],
        [
            Keys.category.components.table.props.valueCol.description,
            "Index of the selected column"
        ],
        [
            Keys.category.components.table.props.valueRowBackgroundColor.name,
            "Value Row Background Color"
        ],
        [
            Keys.category.components.table.props.valueRowBackgroundColor.description,
            "Background color of the selected row"
        ],
        [
            Keys.category.components.table.props.valueColBackgroundColor.name,
            "Value Col Background Color"
        ],
        [
            Keys.category.components.table.props.valueColBackgroundColor.description,
            "Background color of the selected column"
        ],
        [
            Keys.category.components.table.props.valueColTextColor.name,
            "Value Col Text Color"
        ],
        [
            Keys.category.components.table.props.valueColTextColor.description,
            "Text color of the selected column"
        ],
        [
            Keys.category.components.table.props.rowOptions.name,
            "Row Options"
        ],
        [
            Keys.category.components.table.props.rowOptions.description,
            "Clickable options for each row"
        ],
        [
            Keys.category.components.table.props.marginAfterHoverRow.name,
            "Margin after row hover"
        ],
        [
            Keys.category.components.table.props.marginAfterHoverRow.description,
            "Reserve space after the last cell for row options while hovering"
        ],
        [
            Keys.category.components.table.props.rowOptionsColor.name,
            "Row Options Color"
        ],
        [
            Keys.category.components.table.props.rowOptionsColor.description,
            "Overall color of row options"
        ],
        [
            Keys.category.components.table.props.rowOptionsItemColor.name,
            "Row Options Item Color"
        ],
        [
            Keys.category.components.table.props.rowOptionsItemColor.description,
            "Color of each row option item"
        ],
        [
            Keys.category.components.table.props.hasColSelector.name,
            "Column Selector"
        ],
        [
            Keys.category.components.table.props.hasColSelector.description,
            "Show column selector for the table"
        ],
        [
            Keys.category.components.table.props.doColSelector.name,
            "Apply Column Selection"
        ],
        [
            Keys.category.components.table.props.doColSelector.description,
            "Apply column selection changes to display order"
        ],
        [
            Keys.category.components.table.schemas.table.name,
            "Table"
        ],
        [
            Keys.category.components.table.schemas.table.description,
            "Main table structure"
        ],
        [
            Keys.category.components.table.schemas.header.name,
            "Header"
        ],
        [
            Keys.category.components.table.schemas.header.description,
            "Table header"
        ],
        [
            Keys.category.components.table.schemas.body.name,
            "Body"
        ],
        [
            Keys.category.components.table.schemas.body.description,
            "Table body"
        ],
        [
            Keys.category.components.table.methods.selectCol.description,
            "Callback when a column is selected"
        ],
        [
            Keys.category.components.table.methods.clickOptionCard.description,
            "Callback when a row option is clicked"
        ],
        [
            Keys.category.components.table.methods.callbackColSelector.description,
            "Callback after column selection order is finalized"
        ],
        [Keys.category.components.table.props.columnSelectorBackgroundColor.name, "Column selector icon background"],
        [Keys.category.components.table.props.columnSelectorBackgroundColor.description, "Background color of the column selector control"],
        [Keys.category.components.table.props.columnSelectorColor.name, "Column selector icon color"],
        [Keys.category.components.table.props.columnSelectorColor.description, "Icon color of the column selector control"],
        [Keys.category.components.table.props.tableItemBodyHoverStyles.name, "Cell hover styles"],
        [Keys.category.components.table.props.tableItemBodyHoverStyles.description, "Styles applied to data cells while their row is hovered"],
        [
            Keys.category.components.table.examples.default.name,
            "Default"
        ],
        [
            Keys.category.components.table.examples.default.description,
            "Display a simple table with sample data"
        ],

        /// Components -> TableResponsible
        [Keys.category.components.tableResponsible.name, "Responsive Table"],
        [Keys.category.components.tableResponsible.description, "Shows a table on wide screens and ComponentCardRowInfo cards on mobile"],
        [Keys.category.components.tableResponsible.props.viewMode.name, "View mode"],
        [Keys.category.components.tableResponsible.props.viewMode.description, "Choose automatic, table, or card presentation"],
        [Keys.category.components.tableResponsible.props.mobileBreakpoint.name, "Mobile breakpoint"],
        [Keys.category.components.tableResponsible.props.mobileBreakpoint.description, "Minimum width for table mode; null uses the standard Medium breakpoint"],
        [Keys.category.components.tableResponsible.props.formClass.name, "Content container classes"],
        [Keys.category.components.tableResponsible.props.formClass.description, "Classes for the inner table or card container"],
        [Keys.category.components.tableResponsible.props.formStyles.name, "Content container styles"],
        [Keys.category.components.tableResponsible.props.formStyles.description, "Styles for the inner table or card container"],
        [Keys.category.components.tableResponsible.props.size.name, "Size"],
        [Keys.category.components.tableResponsible.props.size.description, "Size used by the table and cards"],
        [Keys.category.components.tableResponsible.props.order.name, "Column order"],
        [Keys.category.components.tableResponsible.props.order.description, "Column identifiers in display order"],
        [Keys.category.components.tableResponsible.props.header.name, "Column headers"],
        [Keys.category.components.tableResponsible.props.header.description, "Column title, icon, and mobile card visibility"],
        [Keys.category.components.tableResponsible.props.data.name, "Data"],
        [Keys.category.components.tableResponsible.props.data.description, "Records displayed in the table or cards"],
        [Keys.category.components.tableResponsible.props.rowKey.name, "Stable row key"],
        [Keys.category.components.tableResponsible.props.rowKey.description, "Unique record field used to name card workflow children"],
        [Keys.category.components.tableResponsible.props.rowOptions.name, "Row actions"],
        [Keys.category.components.tableResponsible.props.rowOptions.description, "Actions for each record and the field value sent to the callback"],
        [Keys.category.components.tableResponsible.props.marginAfterHoverRow.name, "Margin after row hover"],
        [Keys.category.components.tableResponsible.props.marginAfterHoverRow.description, "Reserve space after the last cell for row options while hovering"],
        [Keys.category.components.tableResponsible.props.doColSelector.name, "Apply column selection"],
        [Keys.category.components.tableResponsible.props.doColSelector.description, "Save the selected order to prop_order"],
        [Keys.category.components.tableResponsible.props.headerBackgroundColor.name, "Header background"],
        [Keys.category.components.tableResponsible.props.headerBackgroundColor.description, "Background color for table header cells"],
        [Keys.category.components.tableResponsible.props.headerColor.name, "Header text color"],
        [Keys.category.components.tableResponsible.props.headerColor.description, "Text color for table header cells"],
        [Keys.category.components.tableResponsible.props.bodyBackgroundColor.name, "Body background"],
        [Keys.category.components.tableResponsible.props.bodyBackgroundColor.description, "Background color for data cells"],
        [Keys.category.components.tableResponsible.props.bodyColor.name, "Body text color"],
        [Keys.category.components.tableResponsible.props.bodyColor.description, "Text color for data cells"],
        [Keys.category.components.tableResponsible.props.bodyHoverBackgroundColor.name, "Hover background"],
        [Keys.category.components.tableResponsible.props.bodyHoverBackgroundColor.description, "Cell background while a record is hovered"],
        [Keys.category.components.tableResponsible.props.bodyHoverColor.name, "Hover text color"],
        [Keys.category.components.tableResponsible.props.bodyHoverColor.description, "Cell text color while a record is hovered"],
        [Keys.category.components.tableResponsible.props.columnSelectorBackgroundColor.name, "Column selector background"],
        [Keys.category.components.tableResponsible.props.columnSelectorBackgroundColor.description, "Background for the column selector control"],
        [Keys.category.components.tableResponsible.props.columnSelectorColor.name, "Column selector color"],
        [Keys.category.components.tableResponsible.props.columnSelectorColor.description, "Icon color for the column selector control"],
        [Keys.category.components.tableResponsible.props.cardIconColor.name, "Card icon color"],
        [Keys.category.components.tableResponsible.props.cardIconColor.description, "Icon color for rows in mobile cards"],
        [Keys.category.components.tableResponsible.props.headerIconSize.name, "Header icon size"],
        [Keys.category.components.tableResponsible.props.headerIconSize.description, "Size of header and card row icons"],
        [Keys.category.components.tableResponsible.schemas.content.name, "Content"],
        [Keys.category.components.tableResponsible.schemas.content.description, "Desktop table view or mobile card list"],
        [Keys.category.components.tableResponsible.methods.clickRowOption.name, "Select row action"],
        [Keys.category.components.tableResponsible.methods.clickRowOption.description, "Sends the record and its configured field value after an action is clicked"],
        [Keys.category.components.tableResponsible.methods.callbackColSelector.name, "Column order changed"],
        [Keys.category.components.tableResponsible.methods.callbackColSelector.description, "Runs after the column selection is accepted"],
        [Keys.category.components.tableResponsible.methods.changeViewMode.name, "View mode changed"],
        [Keys.category.components.tableResponsible.methods.changeViewMode.description, "Runs when the active table or card presentation actually changes"],
        [Keys.category.components.tableResponsible.examples.default.name, "Default"],
        [Keys.category.components.tableResponsible.examples.default.description, "Responsive table with ComponentCardRowInfo cards on mobile"],
        [Keys.category.components.tableResponsible.examples.responsive.name, "Responsive"],
        [Keys.category.components.tableResponsible.examples.responsive.description, "Automatically switches between table and cards based on viewport width"],
        [Keys.category.components.tableResponsible.examples.tableOnly.name, "Table only"],
        [Keys.category.components.tableResponsible.examples.tableOnly.description, "Force table presentation at every viewport width"],
        [Keys.category.components.tableResponsible.examples.cardsOnly.name, "Cards only"],
        [Keys.category.components.tableResponsible.examples.cardsOnly.description, "Display each record in its own ComponentCardRowInfo"],
        [Keys.category.components.tableResponsible.examples.rowOptions.name, "Row actions"],
        [Keys.category.components.tableResponsible.examples.rowOptions.description, "Dispatch an action with the value from the matching record"],


        /// Components -> Loading
        [
            Keys.category.components.loading.name,
            "Loading"
        ],
        [
            Keys.category.components.loading.description,
            "Loading and spinner component with circular animation and cancel button"
        ],
        [
            Keys.category.components.loading.props.type.name,
            "Loading Type"
        ],
        [
            Keys.category.components.loading.props.type.description,
            "Type of loading animation (circle)"
        ],
        [
            Keys.category.components.loading.props.icon.name,
            "Loading Icon"
        ],
        [
            Keys.category.components.loading.props.icon.description,
            "Custom icon displayed instead of default animation"
        ],
        [
            Keys.category.components.loading.props.backgroundLoading.name,
            "Loading Background Color"
        ],
        [
            Keys.category.components.loading.props.backgroundLoading.description,
            "Color of the loading animation or icon"
        ],
        [
            Keys.category.components.loading.props.backgroundShadow.name,
            "Shadow Background Color"
        ],
        [
            Keys.category.components.loading.props.backgroundShadow.description,
            "Background color of the loading overlay layer"
        ],
        [
            Keys.category.components.loading.props.loadingWidth.name,
            "Loading Width"
        ],
        [
            Keys.category.components.loading.props.loadingWidth.description,
            "Width of the loading animation or icon in pixels"
        ],
        [
            Keys.category.components.loading.props.loadingHeight.name,
            "Loading Height"
        ],
        [
            Keys.category.components.loading.props.loadingHeight.description,
            "Height of the loading animation or icon in pixels"
        ],
        [
            Keys.category.components.loading.props.showCancel.name,
            "Show Cancel Button"
        ],
        [
            Keys.category.components.loading.props.showCancel.description,
            "Whether to show the cancel button"
        ],
        [
            Keys.category.components.loading.props.cancelDelay.name,
            "Cancel Button Delay"
        ],
        [
            Keys.category.components.loading.props.cancelDelay.description,
            "Delay before showing the cancel button in milliseconds"
        ],
        [
            Keys.category.components.loading.schemas.loading.name,
            "Loading"
        ],
        [
            Keys.category.components.loading.schemas.loading.description,
            "Main loading animation section"
        ],
        [
            Keys.category.components.loading.schemas.cancelBtn.name,
            "Cancel Button"
        ],
        [
            Keys.category.components.loading.schemas.cancelBtn.description,
            "Loading cancel button section"
        ],
        [
            Keys.category.components.loading.methods.cancel.name,
            "Cancel Loading"
        ],
        [
            Keys.category.components.loading.methods.cancel.description,
            "Triggered when the cancel button is clicked"
        ],
        [
            Keys.category.components.loading.examples.default.name,
            "Default"
        ],
        [
            Keys.category.components.loading.examples.default.description,
            "Display a circular loading with cancel button"
        ],


        /// Components -> Sidebar
        [
            Keys.category.components.sidebar.name,
            "Sidebar"
        ],
        [
            Keys.category.components.sidebar.description,
            "Sliding sidebar component with multiple directions and open/close button"
        ],
        [
            Keys.category.components.sidebar.props.blurBackground.name,
            "Blur background color"
        ],
        [
            Keys.category.components.sidebar.props.blurBackground.description,
            "Background color of the sidebar blur layer"
        ],
        [
            Keys.category.components.sidebar.props.blurHas.name,
            "Show blur"
        ],
        [
            Keys.category.components.sidebar.props.blurHas.description,
            "Whether to show the blur layer"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBackground.name,
            "Sidebar background"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBackground.description,
            "Background color of the sidebar body"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBorderRadius.name,
            "Sidebar border radius"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBorderRadius.description,
            "Border radius of the sidebar corners"
        ],
        [
            Keys.category.components.sidebar.props.sidebarWidth.name,
            "Sidebar width"
        ],
        [
            Keys.category.components.sidebar.props.sidebarWidth.description,
            "Width of the sidebar in pixels"
        ],
        [
            Keys.category.components.sidebar.props.sidebarDirection.name,
            "Sidebar direction"
        ],
        [
            Keys.category.components.sidebar.props.sidebarDirection.description,
            "Direction of sidebar opening (RTL, LTR, TTB, BTT)"
        ],
        [
            Keys.category.components.sidebar.props.sidebarIsOpen.name,
            "Sidebar is open"
        ],
        [
            Keys.category.components.sidebar.props.sidebarIsOpen.description,
            "Whether the sidebar is open or closed"
        ],
        [
            Keys.category.components.sidebar.props.sidebarDuration.name,
            "Animation duration"
        ],
        [
            Keys.category.components.sidebar.props.sidebarDuration.description,
            "Duration of sidebar open/close animation in milliseconds"
        ],
        [
            Keys.category.components.sidebar.props.delayOpen.name,
            "Open delay"
        ],
        [
            Keys.category.components.sidebar.props.delayOpen.description,
            "Delay before the sidebar opens, in milliseconds"
        ],
        [
            Keys.category.components.sidebar.props.delayClose.name,
            "Close delay"
        ],
        [
            Keys.category.components.sidebar.props.delayClose.description,
            "Delay before the sidebar closes, in milliseconds"
        ],
        [
            Keys.category.components.sidebar.props.sidebarContent.name,
            "Sidebar content"
        ],
        [
            Keys.category.components.sidebar.props.sidebarContent.description,
            "Content inside the sidebar"
        ],
        [
            Keys.category.components.sidebar.props.sidebarPositionStart.name,
            "Start position"
        ],
        [
            Keys.category.components.sidebar.props.sidebarPositionStart.description,
            "Start position of the sidebar relative to the start edge"
        ],
        [
            Keys.category.components.sidebar.props.sidebarPositionEnd.name,
            "End position"
        ],
        [
            Keys.category.components.sidebar.props.sidebarPositionEnd.description,
            "End position of the sidebar relative to the end edge"
        ],
        [
            Keys.category.components.sidebar.props.sidebarMargin.name,
            "Sidebar margin"
        ],
        [
            Keys.category.components.sidebar.props.sidebarMargin.description,
            "Margin of the sidebar from the screen edge"
        ],
        [
            Keys.category.components.sidebar.props.sidebarOpacity.name,
            "Sidebar opacity"
        ],
        [
            Keys.category.components.sidebar.props.sidebarOpacity.description,
            "Opacity of the sidebar in percent"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnOpenHas.name,
            "Show toggle button"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnOpenHas.description,
            "Whether to show the open/close toggle button"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnOpenAtStart.name,
            "Toggle button on the inner edge"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnOpenAtStart.description,
            "Place the open/close button on the logical start edge when the sidebar is open"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnOpenSize.name,
            "Toggle button size"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnOpenSize.description,
            "Size of the toggle button in pixels"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnColor.name,
            "Toggle button color"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnColor.description,
            "Color of the toggle button"
        ],
        [
            Keys.category.components.sidebar.schemas.content.name,
            "Content"
        ],
        [
            Keys.category.components.sidebar.schemas.content.description,
            "Main content section of the sidebar"
        ],
        [
            Keys.category.components.sidebar.schemas.contentBlur.name,
            "Blur layer"
        ],
        [
            Keys.category.components.sidebar.schemas.contentBlur.description,
            "Blur background section of the sidebar"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebar.name,
            "Sidebar body"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebar.description,
            "Main body section of the sidebar"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContent.name,
            "Sidebar inner content"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContent.description,
            "Inner content section of the sidebar"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContentPosition.name,
            "Button position"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContentPosition.description,
            "Toggle button position section"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContentPositionButton.name,
            "Toggle button"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContentPositionButton.description,
            "Open/close toggle button section"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContentPositionButtonIcon.name,
            "Button icon"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContentPositionButtonIcon.description,
            "Toggle button icon section"
        ],
        [
            Keys.category.components.sidebar.methods.toggle.name,
            "Toggle"
        ],
        [
            Keys.category.components.sidebar.methods.toggle.description,
            "Triggered when the toggle button is clicked"
        ],
        [
            Keys.category.components.sidebar.examples.default.name,
            "Default"
        ],
        [
            Keys.category.components.sidebar.examples.default.description,
            "Display a sidebar with LTR direction and sample content"
        ],


        /// Components -> CardViewInfo
        [Keys.category.components.cardViewInfo.name, "Card View Info"],
        [Keys.category.components.cardViewInfo.description, "A simple informational card with an optional title and text content"],
        [Keys.category.components.cardViewInfo.props.title.name, "Title"],
        [Keys.category.components.cardViewInfo.props.title.description, "Optional card heading"],
        [Keys.category.components.cardViewInfo.props.content.name, "Content"],
        [Keys.category.components.cardViewInfo.props.content.description, "Text displayed inside the card"],
        [Keys.category.components.cardViewInfo.schemas.card.name, "Card"],
        [Keys.category.components.cardViewInfo.schemas.card.description, "Card heading and content"],
        [Keys.category.components.cardViewInfo.examples.default.name, "Default"],
        [Keys.category.components.cardViewInfo.examples.default.description, "A basic informational card with title and content"],

        /// Components -> CardRowInfo
        [Keys.category.components.cardRowInfo.name, "Card Row Info"],
        [Keys.category.components.cardRowInfo.description, "An informational card with a ComponentMenuMore action menu"],
        [Keys.category.components.cardRowInfo.props.borderClass.name, "Border classes"],
        [Keys.category.components.cardRowInfo.props.borderClass.description, "Classes applied to the card border"],
        [Keys.category.components.cardRowInfo.props.borderStyles.name, "Border styles"],
        [Keys.category.components.cardRowInfo.props.borderStyles.description, "Styles applied to the card border"],
        [Keys.category.components.cardRowInfo.props.titleWidth.name, "Title width"],
        [Keys.category.components.cardRowInfo.props.titleWidth.description, "Width of the title column"],
        [Keys.category.components.cardRowInfo.props.rows.name, "Rows"],
        [Keys.category.components.cardRowInfo.props.rows.description, "Vertically stacked rows containing an icon and text"],
        [Keys.category.components.cardRowInfo.props.options.name, "Options"],
        [Keys.category.components.cardRowInfo.props.options.description, "MenuMore items displayed in the card header"],
        [Keys.category.components.cardRowInfo.props.optionsOpacity.name, "Options opacity"],
        [Keys.category.components.cardRowInfo.props.optionsOpacity.description, "Initial menu opacity, from 0 to 100 percent"],
        [Keys.category.components.cardRowInfo.props.menuBackgroundColor.name, "Menu background"],
        [Keys.category.components.cardRowInfo.props.menuBackgroundColor.description, "Background color used by the options menu"],
        [Keys.category.components.cardRowInfo.props.itemBackgroundColorHover.name, "Menu item hover background"],
        [Keys.category.components.cardRowInfo.props.itemBackgroundColorHover.description, "Background color for a hovered menu item"],
        [Keys.category.components.cardRowInfo.schemas.card.name, "Card"],
        [Keys.category.components.cardRowInfo.schemas.card.description, "Vertically stacked card rows and optional ComponentMenuMore actions"],
        [Keys.category.components.cardRowInfo.methods.selectOption.name, "Select option"],
        [Keys.category.components.cardRowInfo.methods.selectOption.description, "Called when an action-menu item is selected"],
        [Keys.category.components.cardRowInfo.examples.default.name, "Default"],
        [Keys.category.components.cardRowInfo.examples.default.description, "A simple content card without an options menu"],
        [Keys.category.components.cardRowInfo.examples.withOptions.name, "With options"],
        [Keys.category.components.cardRowInfo.examples.withOptions.description, "A card with horizontal ComponentMenuMore actions"],
        [Keys.category.components.cardRowInfo.examples.customContent.name, "Icon rows"],
        [Keys.category.components.cardRowInfo.examples.customContent.description, "A card with vertically stacked icon and text rows"],

        /// Components -> PageCardInfo
        [Keys.category.components.pageCardInfo.name, "Page Card Info"],
        [Keys.category.components.pageCardInfo.description, "Page introduction card with an optional icon, description, and action button"],
        [Keys.category.components.pageCardInfo.props.formClass.name, "Card Classes"],
        [Keys.category.components.pageCardInfo.props.formClass.description, "Additional classes for the card structure"],
        [Keys.category.components.pageCardInfo.props.formStyles.name, "Card Styles"],
        [Keys.category.components.pageCardInfo.props.formStyles.description, "Custom styles for the card structure"],
        [Keys.category.components.pageCardInfo.props.description.name, "Description"],
        [Keys.category.components.pageCardInfo.props.description.description, "Text displayed in the page introduction card"],
        [Keys.category.components.pageCardInfo.props.icon.name, "Icon"],
        [Keys.category.components.pageCardInfo.props.icon.description, "Optional page icon"],
        [Keys.category.components.pageCardInfo.props.iconColor.name, "Icon Color"],
        [Keys.category.components.pageCardInfo.props.iconColor.description, "Color of the page icon"],
        [Keys.category.components.pageCardInfo.props.iconSize.name, "Icon Size"],
        [Keys.category.components.pageCardInfo.props.iconSize.description, "Page icon size in pixels"],
        [Keys.category.components.pageCardInfo.props.hasBtn.name, "Show Action Button"],
        [Keys.category.components.pageCardInfo.props.hasBtn.description, "Whether to show the action button"],
        [Keys.category.components.pageCardInfo.props.titleBtn.name, "Button Title"],
        [Keys.category.components.pageCardInfo.props.titleBtn.description, "Text shown on the action button"],
        [Keys.category.components.pageCardInfo.props.iconBtn.name, "Button Icon"],
        [Keys.category.components.pageCardInfo.props.iconBtn.description, "Optional icon shown on the action button"],
        [Keys.category.components.pageCardInfo.props.colorIconBtn.name, "Button Icon Color"],
        [Keys.category.components.pageCardInfo.props.colorIconBtn.description, "Color of the action button icon"],
        [Keys.category.components.pageCardInfo.schemas.root.name, "Page Card"],
        [Keys.category.components.pageCardInfo.schemas.root.description, "Bordered page introduction card"],
        [Keys.category.components.pageCardInfo.schemas.layout.name, "Card Layout"],
        [Keys.category.components.pageCardInfo.schemas.layout.description, "Responsive icon and content layout"],
        [Keys.category.components.pageCardInfo.schemas.icon.name, "Page Icon"],
        [Keys.category.components.pageCardInfo.schemas.icon.description, "Optional page icon area"],
        [Keys.category.components.pageCardInfo.schemas.description.name, "Description"],
        [Keys.category.components.pageCardInfo.schemas.description.description, "Page description text"],
        [Keys.category.components.pageCardInfo.schemas.button.name, "Action Button"],
        [Keys.category.components.pageCardInfo.schemas.button.description, "Optional page action button"],
        [Keys.category.components.pageCardInfo.methods.click.name, "Action Click"],
        [Keys.category.components.pageCardInfo.methods.click.description, "Triggered when the action button is clicked"],
        [Keys.category.components.pageCardInfo.examples.default.name, "Default"],
        [Keys.category.components.pageCardInfo.examples.default.description, "Page introduction card with an icon and action button"],
        [Keys.category.components.pageCardInfo.examples.withoutButton.name, "Without Button"],
        [Keys.category.components.pageCardInfo.examples.withoutButton.description, "Page introduction card without an action button"],
        [Keys.category.components.pageCardInfo.texts.newOrder, "New Order"],

        /// Components -> Pages -> Page
        [Keys.category.components.page.name, "Page"],
        [Keys.category.components.page.description, "Page layout with a settings region beside the current page, which contains optional header, navigation, main content, aside, and footer regions."],
        [Keys.category.components.page.props.setting.name, "Settings Area"],
        [Keys.category.components.page.props.setting.description, "Optional content rendered beside the current page and reserved for page settings."],
        [Keys.category.components.page.props.header.name, "Header"],
        [Keys.category.components.page.props.header.description, "Optional page header content; accepts text or a reactive Component node."],
        [Keys.category.components.page.props.navigation.name, "Navigation"],
        [Keys.category.components.page.props.navigation.description, "Optional page navigation content."],
        [Keys.category.components.page.props.content.name, "Main Content"],
        [Keys.category.components.page.props.content.description, "Main page content, which fills the available body space."],
        [Keys.category.components.page.props.contentBackgroundColor.name, "Page Background Color"],
        [Keys.category.components.page.props.contentBackgroundColor.description, "Background color applied to the main ComponentPage structure."],
        [Keys.category.components.page.props.isFullHeight.name, "Full Page Height"],
        [Keys.category.components.page.props.isFullHeight.description, "When enabled, the page has a minimum height of 100vh."],
        [Keys.category.components.page.props.aside.name, "Aside"],
        [Keys.category.components.page.props.aside.description, "Optional content beside the main content; it stacks below on narrow screens."],
        [Keys.category.components.page.props.asideWidth.name, "Aside Width"],
        [Keys.category.components.page.props.asideWidth.description, "CSS width of the aside on wide layouts; its sidebar fills the same width. Use a size returned by the utility size helper. Defaults to 25 percent."],
        [Keys.category.components.page.props.footer.name, "Footer"],
        [Keys.category.components.page.props.footer.description, "Optional page footer content."],
        [Keys.category.components.page.schemas.root.name, "Page"],
        [Keys.category.components.page.schemas.root.description, "Horizontal layout containing the settings area and current page."],
        [Keys.category.components.page.schemas.setting.name, "Settings Area"],
        [Keys.category.components.page.schemas.setting.description, "Region reserved for page settings; its width reduces the current page area."],
        [Keys.category.components.page.schemas.current.name, "Current Page"],
        [Keys.category.components.page.schemas.current.description, "Current page content, including header, navigation, body, and footer."],
        [Keys.category.components.page.schemas.header.name, "Page Header"],
        [Keys.category.components.page.schemas.header.description, "Optional header region."],
        [Keys.category.components.page.schemas.navigation.name, "Page Navigation"],
        [Keys.category.components.page.schemas.navigation.description, "Optional navigation region."],
        [Keys.category.components.page.schemas.body.name, "Page Body"],
        [Keys.category.components.page.schemas.body.description, "Layout for main content and the aside."],
        [Keys.category.components.page.schemas.content.name, "Main Content"],
        [Keys.category.components.page.schemas.content.description, "Main page content region."],
        [Keys.category.components.page.schemas.aside.name, "Aside"],
        [Keys.category.components.page.schemas.aside.description, "Optional aside region."],
        [Keys.category.components.page.schemas.footer.name, "Page Footer"],
        [Keys.category.components.page.schemas.footer.description, "Optional footer region."],
        [Keys.category.components.page.examples.default.name, "Default"],
        [Keys.category.components.page.examples.default.description, "Page layout with all regions and an aside."],
        [Keys.category.components.page.examples.withNavigationAndAside.name, "Navigation and Aside"],
        [Keys.category.components.page.examples.withNavigationAndAside.description, "Compose a header and navigation with responsive content and an aside."],
        [Keys.category.components.page.examples.contentOnly.name, "Content Only"],
        [Keys.category.components.page.examples.contentOnly.description, "A page with only its main content provided."],
        [Keys.category.components.page.examples.coreEventSetting.name, "CoreEvent Settings"],
        [Keys.category.components.page.examples.coreEventSetting.description, "A workflow request supplies settings content to the page and opens its sidebar."],
        [Keys.category.components.page.examples.workflowComposition.name, "Composed component workflows"],
        [Keys.category.components.page.examples.workflowComposition.description, "A nested input resolves its nearest layout node by dictionary name and sends it a CoreEvent request."],

        /// Components -> Effects -> Effective
        [Keys.category.components.tools.name, "Tools Components"],
        [Keys.category.components.tools.description, "Utility components for editing and working with source code."],
        [Keys.category.components.tools.code.name, "Code"],
        [Keys.category.components.tools.code.description, "Components for viewing and editing source code."],
        [Keys.category.components.tools.dataType.name, "Data Types"],
        [Keys.category.components.tools.dataType.description, "Components for displaying and inspecting structured data."],
        [Keys.category.components.tools.draggable.name, "Draggable"],
        [Keys.category.components.tools.draggable.description, "Components that support drag-and-drop ordering."],
        [Keys.category.components.tools.effects.name, "Effects"],
        [Keys.category.components.tools.effects.description, "Components that add visual transitions to interface elements."],
        [Keys.category.components.effects.name, "Effects"],
        [Keys.category.components.effects.description, "Components that add visual transitions to interface elements."],
        [Keys.category.components.effective.name, "Effective Border"],
        [Keys.category.components.effective.description, "Controls show and hide transitions for a componentBorder and forwards its configuration."],
        [Keys.category.components.effective.props.isVisible.name, "Visible"],
        [Keys.category.components.effective.props.isVisible.description, "Whether the bordered content is shown."],
        [Keys.category.components.effective.props.showMode.name, "Show Mode"],
        [Keys.category.components.effective.props.showMode.description, "Transition used when the bordered content appears: none, fade, slide, or scale."],
        [Keys.category.components.effective.props.hideMode.name, "Hide Mode"],
        [Keys.category.components.effective.props.hideMode.description, "Transition used when the bordered content disappears: none, fade, slide, or scale."],
        [Keys.category.components.effective.props.showDuration.name, "Show Duration"],
        [Keys.category.components.effective.props.showDuration.description, "Appearance transition duration in milliseconds."],
        [Keys.category.components.effective.props.hideDuration.name, "Hide Duration"],
        [Keys.category.components.effective.props.hideDuration.description, "Disappearance transition duration in milliseconds."],
        [Keys.category.components.effective.props.easing.name, "Easing"],
        [Keys.category.components.effective.props.easing.description, "CSS timing function used by the show and hide transitions."],
        [Keys.category.components.effective.props.collapseSpaceWhenHidden.name, "Collapse Space When Hidden"],
        [Keys.category.components.effective.props.collapseSpaceWhenHidden.description, "When enabled, the component stops occupying layout space after it is hidden; otherwise, its space is retained."],
        [Keys.category.components.effective.schemas.root.name, "Effect Wrapper"],
        [Keys.category.components.effective.schemas.root.description, "Visibility state and transition around the border."],
        [Keys.category.components.effective.schemas.border.name, "Border Content"],
        [Keys.category.components.effective.schemas.border.description, "The componentBorder instance receiving the forwarded border props."],
        [Keys.category.components.effective.examples.default.name, "Default"],
        [Keys.category.components.effective.examples.default.description, "A componentBorder with a fade show and hide transition."],
        [Keys.category.components.effective.examples.separateShowHideModes.name, "Separate Show and Hide Modes"],
        [Keys.category.components.effective.examples.separateShowHideModes.description, "Parent-controlled visibility with different scale and slide transitions."],

        /// Components -> Effects -> Effect Change
        [Keys.category.components.effectChange.name, "Content Change Effect"],
        [Keys.category.components.effectChange.description, "Transitions between content values for page changes, sliders, and other content updates."],
        [Keys.category.components.effectChange.props.content.name, "Content"],
        [Keys.category.components.effectChange.props.content.description, "Current content. Updating this value starts the transition."],
        [Keys.category.components.effectChange.props.mode.name, "Transition Mode"],
        [Keys.category.components.effectChange.props.mode.description, "Content change mode: none, fade, slide, scale, or a loading overlay."],
        [Keys.category.components.effectChange.props.changeDirection.name, "Change Direction"],
        [Keys.category.components.effectChange.props.changeDirection.description, "Logical direction used by slide transitions, adjusted for RTL layout."],
        [Keys.category.components.effectChange.props.duration.name, "Duration"],
        [Keys.category.components.effectChange.props.duration.description, "Transition duration in milliseconds."],
        [Keys.category.components.effectChange.props.easing.name, "Easing"],
        [Keys.category.components.effectChange.props.easing.description, "CSS timing function for the transition."],
        [Keys.category.components.effectChange.props.respectReducedMotion.name, "Respect Reduced Motion"],
        [Keys.category.components.effectChange.props.respectReducedMotion.description, "Disable animation when the system requests reduced motion."],
        [Keys.category.components.effectChange.schemas.root.name, "Content Transition"],
        [Keys.category.components.effectChange.schemas.root.description, "Stable region that contains the content transition slot."],
        [Keys.category.components.effectChange.schemas.content.name, "Content Slot"],
        [Keys.category.components.effectChange.schemas.content.description, "Current content and temporary outgoing content during a transition."],
        [Keys.category.components.effectChange.methods.transitionStart.name, "Transition Start"],
        [Keys.category.components.effectChange.methods.transitionStart.description, "Called when an animated content transition begins."],
        [Keys.category.components.effectChange.methods.transitionEnd.name, "Transition End"],
        [Keys.category.components.effectChange.methods.transitionEnd.description, "Called when the latest content transition finishes."],
        [Keys.category.components.effectChange.examples.default.name, "Default"],
        [Keys.category.components.effectChange.examples.default.description, "Switch between two text values with a fade transition."],
        [Keys.category.components.effectChange.examples.pageChange.name, "Page Change"],
        [Keys.category.components.effectChange.examples.pageChange.description, "Move between page panels with a direction-aware slide transition."],
        [Keys.category.components.effectChange.examples.slider.name, "Slider"],
        [Keys.category.components.effectChange.examples.slider.description, "Change slides repeatedly while keeping the latest transition in control."],
        [Keys.category.components.effectChange.examples.loading.name, "Loading"],
        [Keys.category.components.effectChange.examples.loading.description, "Keep ComponentLoading visible until you stop it; prop_duration is omitted."],
        [Keys.category.components.effectChange.examples.loading.start, "Start loading"],
        [Keys.category.components.effectChange.examples.loading.finish, "Finish loading"],

        /// Components -> CardViewClicable
        [Keys.category.components.cardViewClicable.name, "Clickable Card View"],
        [Keys.category.components.cardViewClicable.description, "A card that responds to click events"],
        [Keys.category.components.cardViewClicable.props.title.name, "Title"],
        [Keys.category.components.cardViewClicable.props.title.description, "Optional card heading"],
        [Keys.category.components.cardViewClicable.props.content.name, "Content"],
        [Keys.category.components.cardViewClicable.props.content.description, "Text displayed inside the card"],
        [Keys.category.components.cardViewClicable.props.imageSrc.name, "Image URL"],
        [Keys.category.components.cardViewClicable.props.imageSrc.description, "Optional image displayed at the top of the card"],
        [Keys.category.components.cardViewClicable.schemas.card.name, "Card"],
        [Keys.category.components.cardViewClicable.schemas.card.description, "Clickable card heading and content"],
        [Keys.category.components.cardViewClicable.schemas.cardTitle.name, "Card Title"],
        [Keys.category.components.cardViewClicable.schemas.cardTitle.description, "Optional bold card title"],
        [Keys.category.components.cardViewClicable.examples.default.name, "Default"],
        [Keys.category.components.cardViewClicable.examples.default.description, "A clickable card with a click callback"],


        /// Components -> MouseScroller
        [
            Keys.category.components.mouseScroller.name,
            "Mouse Scroller"
        ],
        [
            Keys.category.components.mouseScroller.description,
            "Scrollable component with zoom, drag-to-pan and wheel-to-zoom support"
        ],
        [
            Keys.category.components.mouseScroller.props.borderBackgroundColor_light.name,
            "Light Background Color"
        ],
        [
            Keys.category.components.mouseScroller.props.borderBackgroundColor_light.description,
            "Border background color in light mode"
        ],
        [
            Keys.category.components.mouseScroller.props.borderBackgroundColor_dark.name,
            "Dark Background Color"
        ],
        [
            Keys.category.components.mouseScroller.props.borderBackgroundColor_dark.description,
            "Border background color in dark mode"
        ],
        [
            Keys.category.components.mouseScroller.props.borderWidth.name,
            "Border Width"
        ],
        [
            Keys.category.components.mouseScroller.props.borderWidth.description,
            "Border width of the component"
        ],
        [
            Keys.category.components.mouseScroller.props.borderRadius.name,
            "Border Radius"
        ],
        [
            Keys.category.components.mouseScroller.props.borderRadius.description,
            "Border corner radius of the component"
        ],
        [
            Keys.category.components.mouseScroller.props.borderColor.name,
            "Border Color"
        ],
        [
            Keys.category.components.mouseScroller.props.borderColor.description,
            "Border color of the component"
        ],
        [
            Keys.category.components.mouseScroller.props.toolsZoomHas.name,
            "Show Zoom Tools"
        ],
        [
            Keys.category.components.mouseScroller.props.toolsZoomHas.description,
            "Whether to show zoom in/out/refresh tools"
        ],
        [
            Keys.category.components.mouseScroller.props.toolsColorModeHas.name,
            "Show Color Mode Tools"
        ],
        [
            Keys.category.components.mouseScroller.props.toolsColorModeHas.description,
            "Whether to show light/dark mode toggle tools"
        ],
        [
            Keys.category.components.mouseScroller.props.toolsOpacity.name,
            "Tools Opacity"
        ],
        [
            Keys.category.components.mouseScroller.props.toolsOpacity.description,
            "Opacity level of tools in percentage"
        ],
        [
            Keys.category.components.mouseScroller.props.colorMode.name,
            "Color Mode"
        ],
        [
            Keys.category.components.mouseScroller.props.colorMode.description,
            "Color mode of the component (light or dark)"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarsMargin.name,
            "Sidebars Margin"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarsMargin.description,
            "Margin of sidebars from component edges"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarHas.name,
            "Show Sidebar"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarHas.description,
            "Whether to show the side sidebar"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarWidth.name,
            "Sidebar Width"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarWidth.description,
            "Width of the side sidebar in pixels"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBtnOpenHas.name,
            "Show Sidebar Toggle Button"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBtnOpenHas.description,
            "Whether to show the sidebar open/close toggle button"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarContent.name,
            "Sidebar Content"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarContent.description,
            "Content inside the side sidebar"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarTopHas.name,
            "Show Top Sidebar"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarTopHas.description,
            "Whether to show the top sidebar"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarTopWidth.name,
            "Top Sidebar Height"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarTopWidth.description,
            "Height of the top sidebar in pixels"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarTopContent.name,
            "Top Sidebar Content"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarTopContent.description,
            "Content inside the top sidebar"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBottomHas.name,
            "Show Bottom Sidebar"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBottomHas.description,
            "Whether to show the bottom sidebar"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBottomWidth.name,
            "Bottom Sidebar Height"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBottomWidth.description,
            "Height of the bottom sidebar in pixels"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBottomContent.name,
            "Bottom Sidebar Content"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBottomContent.description,
            "Content inside the bottom sidebar"
        ],
        [
            Keys.category.components.mouseScroller.props.zoom.name,
            "Zoom Scale"
        ],
        [
            Keys.category.components.mouseScroller.props.zoom.description,
            "Current zoom value (1 = 100%)"
        ],
        [
            Keys.category.components.mouseScroller.props.zoomMin.name,
            "Min Zoom"
        ],
        [
            Keys.category.components.mouseScroller.props.zoomMin.description,
            "Minimum allowed zoom value"
        ],
        [
            Keys.category.components.mouseScroller.props.zoomMax.name,
            "Max Zoom"
        ],
        [
            Keys.category.components.mouseScroller.props.zoomMax.description,
            "Maximum allowed zoom value"
        ],
        [
            Keys.category.components.mouseScroller.props.zoomStep.name,
            "Zoom Step"
        ],
        [
            Keys.category.components.mouseScroller.props.zoomStep.description,
            "Zoom change step per scroll"
        ],
        [
            Keys.category.components.mouseScroller.props.scrollLeft.name,
            "Scroll Left"
        ],
        [
            Keys.category.components.mouseScroller.props.scrollLeft.description,
            "Horizontal scroll offset of content"
        ],
        [
            Keys.category.components.mouseScroller.props.scrollTop.name,
            "Scroll Top"
        ],
        [
            Keys.category.components.mouseScroller.props.scrollTop.description,
            "Vertical scroll offset of content"
        ],
        [
            Keys.category.components.mouseScroller.props.content.name,
            "Scroller Content"
        ],
        [
            Keys.category.components.mouseScroller.props.content.description,
            "Content that can be zoomed and scrolled"
        ],
        [
            Keys.category.components.mouseScroller.schemas.border.name,
            "Border"
        ],
        [
            Keys.category.components.mouseScroller.schemas.border.description,
            "Main border section of the component"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContent.name,
            "Border Content"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContent.description,
            "Content inside the border"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentView.name,
            "View Area"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentView.description,
            "Zoomable and scrollable area"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentSidebar.name,
            "Side Sidebar"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentSidebar.description,
            "Side sidebar section"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentSidebarTop.name,
            "Top Sidebar"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentSidebarTop.description,
            "Top sidebar section"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentSidebarBottom.name,
            "Bottom Sidebar"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentSidebarBottom.description,
            "Bottom sidebar section"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentPositionZoom.name,
            "Zoom Position"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentPositionZoom.description,
            "Zoom percentage indicator"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentPositionZoomBorder.name,
            "Zoom Border"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentPositionZoomBorder.description,
            "Border displaying zoom percentage"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentTools.name,
            "Tools"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentTools.description,
            "Zoom and color mode tools section"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContent.name,
            "Tools Content"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContent.description,
            "Content inside the tools section"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZooming.name,
            "Zooming Section"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZooming.description,
            "Zoom tools section"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZoomingIn.name,
            "Zoom In"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZoomingIn.description,
            "Zoom in button"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZoomingRefresh.name,
            "Zoom Refresh"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZoomingRefresh.description,
            "Reset zoom to default button"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZoomingOut.name,
            "Zoom Out"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZoomingOut.description,
            "Zoom out button"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentColoring.name,
            "Coloring Section"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentColoring.description,
            "Color mode toggle tools section"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentColoringLight.name,
            "Light Mode"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentColoringLight.description,
            "Switch to light mode button"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentColoringDark.name,
            "Dark Mode"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentColoringDark.description,
            "Switch to dark mode button"
        ],
        [
            Keys.category.components.mouseScroller.methods.zoomIn.name,
            "Zoom In"
        ],
        [
            Keys.category.components.mouseScroller.methods.zoomIn.description,
            "Callback when zoom in button is clicked"
        ],
        [
            Keys.category.components.mouseScroller.methods.zoomOut.name,
            "Zoom Out"
        ],
        [
            Keys.category.components.mouseScroller.methods.zoomOut.description,
            "Callback when zoom out button is clicked"
        ],
        [
            Keys.category.components.mouseScroller.methods.zoomRefresh.name,
            "Zoom Refresh"
        ],
        [
            Keys.category.components.mouseScroller.methods.zoomRefresh.description,
            "Callback when zoom refresh button is clicked"
        ],
        [
            Keys.category.components.mouseScroller.methods.colorModeLight.name,
            "Light Mode"
        ],
        [
            Keys.category.components.mouseScroller.methods.colorModeLight.description,
            "Callback when light mode button is clicked"
        ],
        [
            Keys.category.components.mouseScroller.methods.colorModeDark.name,
            "Dark Mode"
        ],
        [
            Keys.category.components.mouseScroller.methods.colorModeDark.description,
            "Callback when dark mode button is clicked"
        ],
        [
            Keys.category.components.mouseScroller.examples.default.name,
            "Default"
        ],
        [
            Keys.category.components.mouseScroller.examples.default.description,
            "Display a scroller with sample content and zoom tools"
        ],


        [Keys.category.components.qrCode.name, "QR Code"],
        [Keys.category.components.qrCode.description, "QR code generation, camera scanning, and image upload"],
        [Keys.category.components.qrCode.props.value.name, "Value"],
        [Keys.category.components.qrCode.props.value.description, "Text encoded in the QR code or the decoded value"],
        [Keys.category.components.qrCode.props.size.name, "Module size"],
        [Keys.category.components.qrCode.props.size.description, "Pixel scale for each QR code module"],
        [Keys.category.components.qrCode.props.version.name, "QR version"],
        [Keys.category.components.qrCode.props.version.description, "QR code version from 1 to 40"],
        [Keys.category.components.qrCode.props.formClass.name, "Container classes"],
        [Keys.category.components.qrCode.props.formClass.description, "CSS classes for the QR code container"],
        [Keys.category.components.qrCode.props.formStyles.name, "Container styles"],
        [Keys.category.components.qrCode.props.formStyles.description, "Inline styles for the QR code container"],
        [Keys.category.components.qrCode.props.fps.name, "Frames per second"],
        [Keys.category.components.qrCode.props.fps.description, "Camera scan rate"],
        [Keys.category.components.qrCode.props.qrbox.name, "Scan area size"],
        [Keys.category.components.qrCode.props.qrbox.description, "Square scan area size in pixels"],
        [Keys.category.components.qrCode.props.formMinHeight.name, "Reader minimum height"],
        [Keys.category.components.qrCode.props.formMinHeight.description, "Minimum height of the reader panel"],
        [Keys.category.components.qrCode.props.showInput.name, "Show result field"],
        [Keys.category.components.qrCode.props.showInput.description, "Display the read-only decoded value field"],
        [Keys.category.components.qrCode.props.name.name, "Field name"],
        [Keys.category.components.qrCode.props.name.description, "Name used by the decoded result field"],
        [Keys.category.components.qrCode.props.placeholder.name, "Placeholder"],
        [Keys.category.components.qrCode.props.placeholder.description, "Placeholder for the decoded value field"],
        [Keys.category.components.qrCode.props.titleTabCamera.name, "Camera tab title"],
        [Keys.category.components.qrCode.props.titleTabCamera.description, "Custom title for the camera tab"],
        [Keys.category.components.qrCode.props.titleTabFile.name, "File tab title"],
        [Keys.category.components.qrCode.props.titleTabFile.description, "Custom title for the image upload tab"],
        [Keys.category.components.qrCode.props.titleTabInput.name, "Manual input tab title"],
        [Keys.category.components.qrCode.props.titleTabInput.description, "Custom title for the manual input tab"],
        [Keys.category.components.qrCode.props.titleErrorNoCamera.name, "Camera unavailable message"],
        [Keys.category.components.qrCode.props.titleErrorNoCamera.description, "Custom message when no camera can be accessed"],
        [Keys.category.components.qrCode.props.titleErrorCameraPermission.name, "Camera permission message"],
        [Keys.category.components.qrCode.props.titleErrorCameraPermission.description, "Custom message when camera access is denied"],
        [Keys.category.components.qrCode.props.titleErrorScan.name, "Scan error message"],
        [Keys.category.components.qrCode.props.titleErrorScan.description, "Custom message shown when scanning an image fails"],
        [Keys.category.components.qrCode.props.titleBtnRetry.name, "Retry button title"],
        [Keys.category.components.qrCode.props.titleBtnRetry.description, "Custom title for retrying camera access"],
        [Keys.category.components.qrCode.props.titleUpload.name, "Upload title"],
        [Keys.category.components.qrCode.props.titleUpload.description, "Custom title shown with the image picker"],
        [Keys.category.components.qrCode.schemas.code.name, "QR code"],
        [Keys.category.components.qrCode.schemas.code.description, "Generated QR code image"],
        [Keys.category.components.qrCode.schemas.camera.name, "Camera reader"],
        [Keys.category.components.qrCode.schemas.camera.description, "Camera preview and scan status"],
        [Keys.category.components.qrCode.schemas.upload.name, "Image upload"],
        [Keys.category.components.qrCode.schemas.upload.description, "Image picker and QR decoding status"],
        [Keys.category.components.qrCode.schemas.reader.name, "Reader"],
        [Keys.category.components.qrCode.schemas.reader.description, "Camera, image, and manual entry reader"],
        [Keys.category.components.qrCode.schemas.tabs.name, "Reader modes"],
        [Keys.category.components.qrCode.schemas.tabs.description, "Tabs for choosing a QR input method"],
        [Keys.category.components.qrCode.schemas.result.name, "Scan result"],
        [Keys.category.components.qrCode.schemas.result.description, "Decoded text field"],
        [Keys.category.components.qrCode.methods.scanSuccess.name, "QR scan succeeded"],
        [Keys.category.components.qrCode.methods.scanSuccess.description, "Called when a QR code is decoded"],
        [Keys.category.components.qrCode.methods.scanError.name, "QR scan failed"],
        [Keys.category.components.qrCode.methods.scanError.description, "Called when camera or image scanning fails"],
        [Keys.category.components.qrCode.examples.default.name, "Default"],
        [Keys.category.components.qrCode.examples.default.description, "Basic QR code example"],
        [Keys.category.components.qrCode.texts.noCamera, "No camera was found on this device."],
        [Keys.category.components.qrCode.texts.cameraPermission, "Camera access was denied. Check your browser permissions."],
        [Keys.category.components.qrCode.texts.scanFailed, "Could not read a QR code from this image."],
        [Keys.category.components.qrCode.texts.scanCamera, "Scan with camera"],
        [Keys.category.components.qrCode.texts.uploadImage, "Choose an image to scan"],
        [Keys.category.components.qrCode.texts.emptyCode, "Enter text to generate a QR code."],
        [Keys.category.components.qrCode.texts.generatedCode, "Generated QR code"],
        [Keys.category.components.qrCode.texts.scanResult, "QR code result"],
        [Keys.category.components.qrCode.texts.manualInput, "Manual input"],
        [Keys.category.components.timerDown.name, "Countdown timer"],
        [Keys.category.components.timerDown.description, "Countdown timer with tooltip and retry"],
        [Keys.category.components.timerDown.props.backgroundColor_body.name, "Body background"],
        [Keys.category.components.timerDown.props.backgroundColor_body.description, "Configure body background"],
        [Keys.category.components.timerDown.props.backgroundColor_timer.name, "Timer background"],
        [Keys.category.components.timerDown.props.backgroundColor_timer.description, "Configure timer background"],
        [Keys.category.components.timerDown.props.backgroundColor_timerEffect.name, "Timer effect color"],
        [Keys.category.components.timerDown.props.backgroundColor_timerEffect.description, "Configure timer effect color"],
        [Keys.category.components.timerDown.props.color_timer.name, "Timer text color"],
        [Keys.category.components.timerDown.props.color_timer.description, "Configure timer text color"],
        [Keys.category.components.timerDown.props.color_description.name, "Description color"],
        [Keys.category.components.timerDown.props.color_description.description, "Configure description color"],
        [Keys.category.components.timerDown.props.description.name, "Tooltip description"],
        [Keys.category.components.timerDown.props.description.description, "Configure tooltip description"],
        [Keys.category.components.timerDown.props.show_options.name, "Show options"],
        [Keys.category.components.timerDown.props.show_options.description, "Configure show options"],
        [Keys.category.components.timerDown.props.tooltipIcon.name, "Tooltip icon"],
        [Keys.category.components.timerDown.props.tooltipIcon.description, "Configure tooltip icon"],
        [Keys.category.components.timerDown.props.lang_on_progress_duration.name, "Countdown status text"],
        [Keys.category.components.timerDown.props.lang_on_progress_duration.description, "System-translated text shown while the countdown runs"],
        [Keys.category.components.timerDown.props.lang_on_end_duration.name, "Expired status text"],
        [Keys.category.components.timerDown.props.lang_on_end_duration.description, "System-translated text shown when the countdown ends"],
        [Keys.category.components.timerDown.props.lang_btn_resend.name, "Retry button text"],
        [Keys.category.components.timerDown.props.lang_btn_resend.description, "System-translated text shown on the retry button"],
        [Keys.category.components.timerDown.texts.onProgressDuration, "Until resend code"],
        [Keys.category.components.timerDown.texts.onEndDuration, "The code has expired"],
        [Keys.category.components.timerDown.texts.btnResend, "Retry"],
        [Keys.category.components.timerDown.schemas.form.name, "Form"],
        [Keys.category.components.timerDown.schemas.form.description, "Form section"],
        [Keys.category.components.timerDown.schemas.tooltip.name, "Tooltip"],
        [Keys.category.components.timerDown.schemas.tooltip.description, "Tooltip section"],
        [Keys.category.components.timerDown.schemas.timer.name, "Timer"],
        [Keys.category.components.timerDown.schemas.timer.description, "Timer section"],
        [Keys.category.components.timerDown.schemas.text.name, "Status text"],
        [Keys.category.components.timerDown.schemas.text.description, "Status text section"],
        [Keys.category.components.timerDown.schemas.textButton.name, "Retry button"],
        [Keys.category.components.timerDown.schemas.textButton.description, "Retry button section"],
        [Keys.category.components.timerDown.methods.clickRetry.name, "Retry click"],
        [Keys.category.components.timerDown.methods.clickRetry.description, "Callback for retry click"],
        [Keys.category.components.timerDown.methods.finishTimer.name, "Timer finished"],
        [Keys.category.components.timerDown.methods.finishTimer.description, "Callback for timer finished"],
        [Keys.category.components.timerDown.examples.default.name, "Default"],
        [Keys.category.components.timerDown.examples.default.description, "Timer with retry example"],
        [Keys.category.components.elementPosition.name, "Element Position"],
        [Keys.category.components.elementPosition.description, "Position and size wrapper for content"],
        [Keys.category.components.elementPosition.props.content.name, "Content"],
        [Keys.category.components.elementPosition.props.content.description, "Content rendered inside the positioned element"],
        [Keys.category.components.elementPosition.props.positionClass.name, "Position classes"],
        [Keys.category.components.elementPosition.props.positionClass.description, "CSS classes for the positioned element"],
        [Keys.category.components.elementPosition.props.positionStyles.name, "Custom styles"],
        [Keys.category.components.elementPosition.props.positionStyles.description, "Additional inline styles"],
        [Keys.category.components.elementPosition.props.positionWidth.name, "Width"],
        [Keys.category.components.elementPosition.props.positionWidth.description, "CSS width of the element"],
        [Keys.category.components.elementPosition.props.positionHeight.name, "Height"],
        [Keys.category.components.elementPosition.props.positionHeight.description, "CSS height of the element"],
        [Keys.category.components.elementPosition.props.positionBackgroundColor.name, "Background color"],
        [Keys.category.components.elementPosition.props.positionBackgroundColor.description, "CSS background color"],
        [Keys.category.components.elementPosition.props.positionType.name, "Position type"],
        [Keys.category.components.elementPosition.props.positionType.description, "CSS position mode; fix maps to fixed"],
        [Keys.category.components.elementPosition.props.positionTop.name, "Top"],
        [Keys.category.components.elementPosition.props.positionTop.description, "Physical top offset"],
        [Keys.category.components.elementPosition.props.positionBottom.name, "Bottom"],
        [Keys.category.components.elementPosition.props.positionBottom.description, "Physical bottom offset"],
        [Keys.category.components.elementPosition.props.positionLeft.name, "Left"],
        [Keys.category.components.elementPosition.props.positionLeft.description, "Physical left offset, overrides logical offsets"],
        [Keys.category.components.elementPosition.props.positionRight.name, "Right"],
        [Keys.category.components.elementPosition.props.positionRight.description, "Physical right offset, overrides logical offsets"],
        [Keys.category.components.elementPosition.props.positionStart.name, "Start"],
        [Keys.category.components.elementPosition.props.positionStart.description, "Logical start offset resolved using text direction"],
        [Keys.category.components.elementPosition.props.positionEnd.name, "End"],
        [Keys.category.components.elementPosition.props.positionEnd.description, "Logical end offset resolved using text direction"],
        [Keys.category.components.elementPosition.props.positionTranslate.name, "Transform"],
        [Keys.category.components.elementPosition.props.positionTranslate.description, "CSS transform value"],
        [Keys.category.components.elementPosition.props.positionZIndex.name, "Z index"],
        [Keys.category.components.elementPosition.props.positionZIndex.description, "Stacking order"],
        [Keys.category.components.elementPosition.schemas.position.name, "Position"],
        [Keys.category.components.elementPosition.schemas.position.description, "Positioned element content and styles"],
        [Keys.category.components.elementPosition.methods.click.description, "Callback when the positioned element is clicked"],
        [Keys.category.components.elementPosition.examples.default.name, "Default"],
        [Keys.category.components.elementPosition.examples.default.description, "Absolute position in a relative parent"],
        [Keys.category.components.elementPosition.examples.logical.name, "Logical positioning"],
        [Keys.category.components.elementPosition.examples.logical.description, "Start and end follow configured text direction"],
        [Keys.category.components.elementPosition.examples.fixedOverlay.name, "Fixed overlay"],
        [Keys.category.components.elementPosition.examples.fixedOverlay.description, "Fixed positioning with z-index"],
        [Keys.category.components.charts.name, "Chart Components"],
        [Keys.category.components.charts.description, "Components for visualizing data and progress"],
        [Keys.category.components.charts.progress.name, "Progress"],
        [Keys.category.components.charts.progress.description, "Components for showing operation progress"],
        [Keys.category.components.charts.monitor.name, "Monitor"],
        [Keys.category.components.charts.monitor.description, "Components for visualizing measured values"],
        [Keys.category.components.charts.chartsCategory.name, "Charts"],
        [Keys.category.components.charts.chartsCategory.description, "Components for data charts"],
        ...Object.entries({name: "Line chart", description: "Displays multiple data series on categorical axes", axis: "Primary axis", xTitle: "X axis title", yTitle: "Y axis title", direction: "Chart direction", animation: "Display animation", value: "Data series", root: "Line chart", empty: "No data to display", emptyAxis: "Set the primary axis categories to display the chart", derivedAxisTitle: "Derived result", allSeries: "All", tabsShow: "Show series filter tabs", example: "Line chart examples", horizontal: "Horizontal layout", animationDraw: "Draw animation", filter: "Filter series", defaultExample: "Default", horizontalExample: "Horizontal", animationExample: "Animated", filterExample: "Filterable"}).map(([key, text]) => [Keys.category.components.charts.chartLiner[key as keyof typeof Keys.category.components.charts.chartLiner], text] as [TranslationKey, string]),
        ...Object.entries({name: "Status display", description: "Displays a selected status from the supplied status list", status: "Statuses", value: "Selected status id", root: "Statuses", empty: "No statuses to display", example: "Status display examples", goodExample: "Good", veryGoodExample: "Very good", excellentExample: "Excellent", emptyExample: "Empty", reactiveExample: "Reactive"}).map(([key, text]) => [Keys.category.components.charts.monitor.chartStatus[key as keyof typeof Keys.category.components.charts.monitor.chartStatus], text] as [TranslationKey, string]),
        ...Object.entries({name: "Metric gauge", description: "Displays a measured value against configured ranges", value: "Value", title: "Title", unit: "Unit", min: "Minimum", max: "Maximum", bands: "Ranges", valueText: "Formatted value", unavailableText: "Unavailable message", chartClass: "Chart classes", chartStyles: "Chart styles", unavailable: "Unavailable", unclassified: "No assessment criteria", invalid: "Invalid chart configuration", outside: "Outside scale", legendStatus: "Status", legendRange: "Range", root: "Gauge", chart: "Chart", example: "Metric gauge examples"}).map(([key, text]) => [Keys.category.components.charts.monitor.gauge[key as keyof typeof Keys.category.components.charts.monitor.gauge], text] as [TranslationKey, string]),
        ...Object.entries({name: "Linear progress", description: "Shows progress with a linear indicator", value: "Value", min: "Minimum", max: "Maximum", title: "Title", accessibleLabel: "Accessible label", statusText: "Status message", status: "Status", showValue: "Show percentage", trackColor: "Track color", fillColor: "Fill color", progressClass: "Progress classes", progressStyles: "Progress styles", root: "Progress", header: "Header", track: "Track", fill: "Fill", determinate: "Determinate", indeterminate: "Indeterminate", error: "Error", reactive: "Reactive", rtl: "Right to left"}).map(([key, text]) => [Keys.category.components.charts.progressLinear[key as keyof typeof Keys.category.components.charts.progressLinear], text] as [TranslationKey, string]),
        [Keys.category.components.fetch.name, "Fetch Components"],
        [Keys.category.components.fetch.description, "Components for submitting forms and handling requests"],
        [Keys.category.components.fetch.loading.name, "Loading"],
        [Keys.category.components.fetch.loading.description, "Loading indicators and code display components"],
        [Keys.category.components.fetch.inputs.name, "Inputs"],
        [Keys.category.components.fetch.inputs.description, "Input controls for form and data entry"],
        [Keys.category.components.fetch.inputs.v1.name, "V1"],
        [Keys.category.components.fetch.inputs.v1.description, "Version 1 input components"],
        [Keys.category.components.fetch.inputs.simple.name, "Simple"],
        [Keys.category.components.fetch.inputs.simple.description, "Basic input, description, and select controls"],
        [Keys.category.components.fetch.steppers.name, "Steppers"],
        [Keys.category.components.fetch.steppers.description, "Step-by-step progress components for multi-stage flows"],
        [Keys.category.components.fetch.form.name, "Form"],
        [Keys.category.components.fetch.form.description, "A bordered form with validation, request, and response handling"],
        [Keys.category.components.fetch.form.props.forms.name, "Form content"],
        [Keys.category.components.fetch.form.props.forms.description, "Reactive children or DOM elements rendered inside the native form"],
        [Keys.category.components.fetch.form.props.formClass.name, "Form wrapper classes"],
        [Keys.category.components.fetch.form.props.formClass.description, "Classes applied to the form wrapper"],
        [Keys.category.components.fetch.form.props.formStyles.name, "Form wrapper styles"],
        [Keys.category.components.fetch.form.props.formStyles.description, "Inline styles applied to the form wrapper"],
        [Keys.category.components.fetch.form.props.formsMinHeight.name, "Form minimum height"],
        [Keys.category.components.fetch.form.props.formsMinHeight.description, "Minimum height of the native form"],
        [Keys.category.components.fetch.form.props.btnformClass.name, "Submit wrapper classes"],
        [Keys.category.components.fetch.form.props.btnformClass.description, "Classes applied around the submit button"],
        [Keys.category.components.fetch.form.props.btnformStyles.name, "Submit wrapper styles"],
        [Keys.category.components.fetch.form.props.btnformStyles.description, "Inline styles applied around the submit button"],
        [Keys.category.components.fetch.form.props.btnSubmit.name, "Submit button"],
        [Keys.category.components.fetch.form.props.btnSubmit.description, "Title, classes, and styles for the submit button"],
        [Keys.category.components.fetch.form.props.btnSubmitBackground.name, "Submit background color"],
        [Keys.category.components.fetch.form.props.btnSubmitBackground.description, "Background color of the submit button"],
        [Keys.category.components.fetch.form.props.btnSubmitBackgroundHover.name, "Submit hover background color"],
        [Keys.category.components.fetch.form.props.btnSubmitBackgroundHover.description, "Submit button background color on hover"],
        [Keys.category.components.fetch.form.props.btnSubmitColor.name, "Submit text color"],
        [Keys.category.components.fetch.form.props.btnSubmitColor.description, "Title color of the submit button"],
        [Keys.category.components.fetch.form.props.url.name, "Request URL"],
        [Keys.category.components.fetch.form.props.url.description, "URL for automatic POST or the manual submit callback"],
        [Keys.category.components.fetch.form.props.fetchHeaders.name, "Request headers"],
        [Keys.category.components.fetch.form.props.fetchHeaders.description, "Optional HTTP headers sent with the automatic POST request"],
        [Keys.category.components.fetch.form.props.data.name, "Additional request data"],
        [Keys.category.components.fetch.form.props.data.description, "Additional name/value fields appended to FormData"],
        [Keys.category.components.fetch.form.props.showErrorStepper.name, "Stop at first validation error"],
        [Keys.category.components.fetch.form.props.showErrorStepper.description, "Show only the first invalid validator when enabled"],
        [Keys.category.components.fetch.form.props.runFetch.name, "Send request automatically"],
        [Keys.category.components.fetch.form.props.runFetch.description, "Send a POST request with fetch or call the manual submit method"],
        [Keys.category.components.fetch.form.schemas.form.name, "Form root"],
        [Keys.category.components.fetch.form.schemas.form.description, "Root section that contains the ComponentBorder"],
        [Keys.category.components.fetch.form.schemas.border.name, "ComponentBorder"],
        [Keys.category.components.fetch.form.schemas.border.description, "Border wrapper and forwarded border settings"],
        [Keys.category.components.fetch.form.schemas.body.name, "Form body"],
        [Keys.category.components.fetch.form.schemas.body.description, "Native form content, messages, submit button, loading, and request errors"],
        [Keys.category.components.fetch.form.methods.submit.description, "Called when automatic fetch is disabled; receives the form and extra data"],
        [Keys.category.components.fetch.form.methods.getResponse.description, "Called after a request starts and receives its Promise"],
        [Keys.category.components.fetch.form.methods.response.description, "Called after a successful response is parsed"],
        [Keys.category.components.fetch.form.examples.default.name, "Default"],
        [Keys.category.components.fetch.form.examples.default.description, "A reactive form placed inside ComponentBorder"],
        [Keys.category.components.fetch.form.examples.validation.name, "Validation"],
        [Keys.category.components.fetch.form.examples.validation.description, "Submission is blocked while a child validator reports errors"],
        [Keys.category.components.fetch.form.examples.manualSubmit.name, "Manual submit"],
        [Keys.category.components.fetch.form.examples.manualSubmit.description, "Receive the native form and extra data without sending a network request"],
        [Keys.category.components.fetch.form.customForm.name, "Custom form"],
        [Keys.category.components.fetch.form.customForm.description, "Build and display grouped forms in edit and run modes"],
        [Keys.category.components.fetch.form.customForm.props.mode.name, "Form mode"],
        [Keys.category.components.fetch.form.customForm.stepper.name, "Step-by-step input"],
        [Keys.category.components.fetch.form.customForm.stepper.description, "Runtime-only steps with isolated draft data and a final form value"],
        [Keys.category.components.fetch.form.customForm.stepper.next, "Next"],
        [Keys.category.components.fetch.form.customForm.stepper.previous, "Previous"],
        [Keys.category.components.fetch.form.customForm.stepper.finish, "Finish"],
        [Keys.category.components.fetch.form.customForm.stepper.reset, "Reset"],
        [Keys.category.components.fetch.form.customForm.stepper.incomplete, "Complete all steps before submitting."],
        [Keys.category.components.fetch.form.customForm.stepper.exampleName, "Step-by-step form"],
        [Keys.category.components.fetch.form.customForm.stepper.exampleDescription, "Enter an email, confirm the details and submit only the final result"],
        [Keys.category.components.fetch.form.customForm.props.mode.description, "Choose whether the form is shown in edit or run mode"],
        [Keys.category.components.fetch.form.customForm.props.groups.name, "Groups and fields"],
        [Keys.category.components.fetch.form.customForm.props.groups.description, "Define collapsible groups and their fields"],
        [Keys.category.components.fetch.form.customForm.props.values.name, "Form values"],
        [Keys.category.components.fetch.form.customForm.props.values.description, "Initial or controlled values keyed by field name"],
        [Keys.category.components.fetch.form.customForm.props.formOptions.name, "Form submit options"],
        [Keys.category.components.fetch.form.customForm.props.formOptions.description, "Allowed ComponentForm options for run mode; network submission is disabled by default"],
        [Keys.category.components.fetch.form.customForm.props.layoutClass.name, "Layout classes"],
        [Keys.category.components.fetch.form.customForm.props.layoutClass.description, "Classes for the ComponentLayout wrapper"],
        [Keys.category.components.fetch.form.customForm.props.layoutStyles.name, "Layout styles"],
        [Keys.category.components.fetch.form.customForm.props.layoutStyles.description, "Styles for the ComponentLayout wrapper"],
        [Keys.category.components.fetch.form.customForm.schemas.root.name, "Custom form root"],
        [Keys.category.components.fetch.form.customForm.schemas.root.description, "Root wrapper and active view of the custom form"],
        [Keys.category.components.fetch.form.customForm.methods.templateChange.name, "Template change"],
        [Keys.category.components.fetch.form.customForm.methods.templateChange.description, "Provides the updated form definition after a group or field is edited"],
        [Keys.category.components.fetch.form.customForm.methods.valueChange.name, "Value change"],
        [Keys.category.components.fetch.form.customForm.methods.valueChange.description, "Called when a field value changes in run mode"],
        [Keys.category.components.fetch.form.customForm.methods.submit.name, "Submit form"],
        [Keys.category.components.fetch.form.customForm.methods.submit.description, "Called when the form is manually submitted in run mode"],
        [Keys.category.components.fetch.form.customForm.methods.getResponse.name, "Get response"],
        [Keys.category.components.fetch.form.customForm.methods.getResponse.description, "Called when a request starts and provides its Promise in run mode"],
        [Keys.category.components.fetch.form.customForm.methods.response.name, "Response"],
        [Keys.category.components.fetch.form.customForm.methods.response.description, "Called after a request response is received in run mode"],
        [Keys.category.components.fetch.form.customForm.examples.editMode.name, "Edit form"],
        [Keys.category.components.fetch.form.customForm.examples.editMode.description, "Edit form groups, fields, and options"],
        [Keys.category.components.fetch.form.customForm.examples.runMode.name, "Run form"],
        [Keys.category.components.fetch.form.customForm.examples.runMode.description, "Display a grouped form for data entry and submission"],
        [Keys.category.components.fetch.form.customForm.examples.validation.name, "Run mode validation"],
        [Keys.category.components.fetch.form.customForm.examples.validation.description, "Validate username, email, age range and accepted terms with custom messages and preview successfully submitted values"],
        [Keys.category.components.fetch.form.customForm.validation.title, "Field validation"],
        [Keys.category.components.fetch.form.customForm.validation.enabled, "Enable validation rules"],
        [Keys.category.components.fetch.form.customForm.validation.addRule, "Add rule"],
        [Keys.category.components.fetch.form.customForm.validation.removeRule, "Remove rule"],
        [Keys.category.components.fetch.form.customForm.validation.ruleType, "Rule type"],
        [Keys.category.components.fetch.form.customForm.validation.message, "Custom error message"],
        [Keys.category.components.fetch.form.customForm.validation.requiredMessage, "Required field message"],
        [Keys.category.components.fetch.form.customForm.validation.min, "Minimum"],
        [Keys.category.components.fetch.form.customForm.validation.max, "Maximum"],
        [Keys.category.components.fetch.form.customForm.validation.accept, "Accepted extensions or MIME types"],
        [Keys.category.components.fetch.form.customForm.validation.rules.email, "Email"],
        [Keys.category.components.fetch.form.customForm.validation.rules.lowercaseIdentifier, "Lowercase English identifier"],
        [Keys.category.components.fetch.form.customForm.validation.rules.minLength, "Minimum text length"],
        [Keys.category.components.fetch.form.customForm.validation.rules.maxLength, "Maximum text length"],
        [Keys.category.components.fetch.form.customForm.validation.rules.min, "Minimum numeric value"],
        [Keys.category.components.fetch.form.customForm.validation.rules.max, "Maximum numeric value"],
        [Keys.category.components.fetch.form.customForm.validation.rules.accepted, "Must be accepted"],
        [Keys.category.components.fetch.form.customForm.validation.rules.minItems, "Minimum item count"],
        [Keys.category.components.fetch.form.customForm.validation.rules.maxItems, "Maximum item count"],
        [Keys.category.components.fetch.form.customForm.validation.rules.minDate, "Earliest date (Unix seconds)"],
        [Keys.category.components.fetch.form.customForm.validation.rules.maxDate, "Latest date (Unix seconds)"],
        [Keys.category.components.fetch.form.customForm.validation.rules.maxFileSize, "Maximum size per file (bytes)"],
        [Keys.category.components.fetch.form.customForm.validation.rules.fileAccept, "Allowed file types"],
        ...Object.entries(CustomFormValidationMessages.en).map(([type, message]) =>
            [Keys.category.components.fetch.form.customForm.validation.messages[type], message] as [TranslationKey, string]),
        [Keys.category.components.fetch.form.customForm.editor.downloadSchema, "Download form schema (JSON)"],
        [Keys.category.components.fetch.form.customForm.editor.uploadSchema, "Upload form schema (JSON)"],
        [Keys.category.components.fetch.form.customForm.editor.invalidSchema, "Invalid form schema. Select a valid JSON schema file (maximum 2 MB)."],
        [Keys.category.components.fetch.form.customForm.editor.addGroup, "Add group"],
        [Keys.category.components.fetch.form.customForm.editor.removeGroup, "Remove group"],
        [Keys.category.components.fetch.form.customForm.editor.deleteGroupTitle, "Delete group"],
        [Keys.category.components.fetch.form.customForm.editor.deleteGroupMessage, "Are you sure you want to delete this group?"],
        [Keys.category.components.fetch.form.customForm.editor.groupSettings, "Group settings"],
        [Keys.category.components.fetch.form.customForm.editor.addField, "Add field"],
        [Keys.category.components.fetch.form.customForm.editor.removeField, "Remove field"],
        [Keys.category.components.fetch.form.customForm.editor.groupTitle, "Group title"],
        [Keys.category.components.fetch.form.customForm.editor.canDisable, "Allow disabling group"],
        [Keys.category.components.fetch.form.customForm.editor.disableGroup, "Disable group"],
        [Keys.category.components.fetch.form.customForm.editor.enableGroup, "Enable group"],
        [Keys.category.components.fetch.form.customForm.editor.columns, "Columns"],
        [Keys.category.components.fetch.form.customForm.editor.save, "Save"],
        [Keys.category.components.fetch.form.customForm.editor.cancel, "Cancel"],
        [Keys.category.components.fetch.form.customForm.editor.fieldName, "Field name"],
        [Keys.category.components.fetch.form.customForm.editor.fieldLabel, "Label"],
        [Keys.category.components.fetch.form.customForm.editor.fieldType, "Field type"],
        [Keys.category.components.fetch.form.customForm.editor.fieldPlaceholder, "Placeholder"],
        [Keys.category.components.fetch.form.customForm.editor.required, "Required"],
        [Keys.category.components.fetch.form.customForm.editor.options, "Options (comma-separated)"],
        [Keys.category.components.fetch.form.customForm.editor.input, "Input"],
        [Keys.category.components.fetch.form.customForm.editor.textarea, "Textarea"],
        [Keys.category.components.fetch.form.customForm.editor.checkbox, "Checkbox"],
        [Keys.category.components.fetch.form.customForm.editor.radio, "Radio"],
        [Keys.category.components.fetch.form.customForm.editor.select, "Select"],
        [Keys.category.components.fetch.widget.name, "Widget"],
        [Keys.category.components.fetch.widget.description, "A bordered content area with optional request, loading, messages, and retry support"],
        [Keys.category.components.fetch.widget.props.layoutContent.name, "Widget content"],
        [Keys.category.components.fetch.widget.props.layoutContent.description, "Reactive children, DOM element, or component rendered inside the widget"],
        [Keys.category.components.fetch.widget.props.widgetClass.name, "Widget structure classes"],
        [Keys.category.components.fetch.widget.props.widgetClass.description, "Legacy structure classes forwarded to the ComponentBorder structure"],
        [Keys.category.components.fetch.widget.props.widgetStyles.name, "Widget structure styles"],
        [Keys.category.components.fetch.widget.props.widgetStyles.description, "Legacy structure styles forwarded to the ComponentBorder structure"],
        [Keys.category.components.fetch.widget.props.widgetMinHeight.name, "Widget minimum height"],
        [Keys.category.components.fetch.widget.props.widgetMinHeight.description, "Overrides the minimum height on the nested ComponentBorder structure"],
        [Keys.category.components.fetch.widget.props.widgetWidth.name, "Widget width"],
        [Keys.category.components.fetch.widget.props.widgetWidth.description, "Sets the widget and its inner border width using a CSS width value"],
        [Keys.category.components.fetch.widget.props.widgetHeight.name, "Widget height"],
        [Keys.category.components.fetch.widget.props.widgetHeight.description, "Sets the widget and its inner border height using a CSS height value"],
        [Keys.category.components.fetch.widget.props.start.name, "Start automatically"],
        [Keys.category.components.fetch.widget.props.start.description, "Starts the configured controller or HTTP request after construction; set false to start manually with fn_start()"],
        [Keys.category.components.fetch.widget.props.fetch.name, "Fetch configuration"],
        [Keys.category.components.fetch.widget.props.fetch.description, "Request URL and optional request data; an empty URL disables automatic fetching"],
        [Keys.category.components.fetch.widget.props.successMessages.name, "Show success messages"],
        [Keys.category.components.fetch.widget.props.successMessages.description, "When enabled, displays successful response messages; disabled by default so success notices stay separate from error presentation"],
        [Keys.category.components.fetch.widget.props.btnMoreIcon.name, "More icon"],
        [Keys.category.components.fetch.widget.props.btnMoreIcon.description, "Icon shown for an optional link action"],
        [Keys.category.components.fetch.widget.props.btnMoreShow.name, "Show more icon"],
        [Keys.category.components.fetch.widget.props.btnMoreShow.description, "Controls visibility of the optional icon"],
        [Keys.category.components.fetch.widget.props.btnMoreLink.name, "More link"],
        [Keys.category.components.fetch.widget.props.btnMoreLink.description, "Optional URL opened when the more icon is clicked"],
        [Keys.category.components.fetch.widget.schemas.widget.name, "Widget root"],
        [Keys.category.components.fetch.widget.schemas.widget.description, "Root wrapper that contains the nested border"],
        [Keys.category.components.fetch.widget.schemas.border.name, "ComponentBorder"],
        [Keys.category.components.fetch.widget.schemas.border.description, "Border wrapper and forwarded border configuration"],
        [Keys.category.components.fetch.widget.schemas.body.name, "Widget body"],
        [Keys.category.components.fetch.widget.schemas.body.description, "Content, messages, loading overlay, not-found overlay, and optional icon"],
        [Keys.category.components.fetch.widget.methods.beforeFetch.description, "Called immediately before a request starts"],
        [Keys.category.components.fetch.widget.methods.getResponse.description, "Called when a request starts and receives its Promise"],
        [Keys.category.components.fetch.widget.methods.response.description, "Called after a successful parsed response"],
        [Keys.category.components.fetch.widget.methods.renderResponse.description, "Returns content to render in the widget from a successful response"],
        [Keys.category.components.fetch.widget.methods.retryClick.description, "Called when the not-found retry action is selected"],
        [Keys.category.components.fetch.widget.examples.default.name, "Default"],
        [Keys.category.components.fetch.widget.examples.default.description, "Static content rendered inside the ComponentBorder"],
        [Keys.category.components.fetch.widget.examples.testConnect.name, "Test connection"],
        [Keys.category.components.fetch.widget.examples.testConnect.description, "Send a POST request to the local Node endpoint and display its live response"],
        [Keys.category.components.fetch.iframe.name, "Iframe"],
        [Keys.category.components.fetch.iframe.description, "An iframe hosted inside a configurable ComponentBorder"],
        [Keys.category.components.fetch.iframe.props.url.name, "Source URL"],
        [Keys.category.components.fetch.iframe.props.url.description, "URL loaded by the iframe"],
        [Keys.category.components.fetch.iframe.props.width.name, "Iframe width"],
        [Keys.category.components.fetch.iframe.props.width.description, "Width attribute applied to the iframe"],
        [Keys.category.components.fetch.iframe.props.height.name, "Iframe height"],
        [Keys.category.components.fetch.iframe.props.height.description, "Fixed height used when automatic height is disabled"],
        [Keys.category.components.fetch.iframe.props.heightAuto.name, "Automatic height"],
        [Keys.category.components.fetch.iframe.props.heightAuto.description, "Fit the iframe height to the remaining viewport height and update it on resize"],
        [Keys.category.components.fetch.iframe.props.iframeClass.name, "Iframe wrapper classes"],
        [Keys.category.components.fetch.iframe.props.iframeClass.description, "CSS classes applied to the iframe wrapper"],
        [Keys.category.components.fetch.iframe.props.iframeStyles.name, "Iframe wrapper styles"],
        [Keys.category.components.fetch.iframe.props.iframeStyles.description, "Inline styles applied to the iframe wrapper"],
        [Keys.category.components.fetch.iframe.props.widgetWidth.name, "Component width"],
        [Keys.category.components.fetch.iframe.props.widgetWidth.description, "Width of the outer component and its ComponentBorder"],
        [Keys.category.components.fetch.iframe.props.widgetHeight.name, "Component height"],
        [Keys.category.components.fetch.iframe.props.widgetHeight.description, "Height of the outer component and its ComponentBorder; when set, it takes precedence over automatic iframe height"],
        [Keys.category.components.fetch.iframe.schemas.root.name, "Iframe root"],
        [Keys.category.components.fetch.iframe.schemas.root.description, "Root section containing the border"],
        [Keys.category.components.fetch.iframe.schemas.border.name, "ComponentBorder"],
        [Keys.category.components.fetch.iframe.schemas.border.description, "Visual border configured with the ComponentWidget border props"],
        [Keys.category.components.fetch.iframe.schemas.body.name, "Iframe body"],
        [Keys.category.components.fetch.iframe.schemas.body.description, "Body content placed inside ComponentBorder"],
        [Keys.category.components.fetch.iframe.schemas.frame.name, "Iframe frame"],
        [Keys.category.components.fetch.iframe.schemas.frame.description, "Wrapper and native iframe element"],
        [Keys.category.components.fetch.iframe.examples.default.name, "Automatic height"],
        [Keys.category.components.fetch.iframe.examples.default.description, "Iframe inside ComponentBorder with viewport-based height"],
        [Keys.category.components.fetch.iframe.examples.fixedHeight.name, "Fixed height"],
        [Keys.category.components.fetch.iframe.examples.fixedHeight.description, "Iframe using a configured fixed height"],
        [Keys.category.components.layout.name, "Layout"],
        [Keys.category.components.layout.description, "A Bootstrap row layout for static or reactive content with configurable column widths"],
        [Keys.category.components.layout.groups.layout.name, "Layout"],
        [Keys.category.components.layout.groups.layout.description, "Column sizing and layout structure"],
        [Keys.category.components.layout.props.col.name, "Column width"],
        [Keys.category.components.layout.props.col.description, "Apply one Bootstrap col-1 to col-12 width to every content item, or use CUSTOM for per-item widths"],
        [Keys.category.components.layout.props.layoutClass.name, "Layout classes"],
        [Keys.category.components.layout.props.layoutClass.description, "Classes applied to the layout content section"],
        [Keys.category.components.layout.props.layoutStyles.name, "Layout styles"],
        [Keys.category.components.layout.props.layoutStyles.description, "Styles applied to the layout content section"],
        [Keys.category.components.layout.props.layoutContent.name, "Layout content"],
        [Keys.category.components.layout.props.layoutContent.description, "Content items with content, optional col, class, and styles; when null, child content is used instead"],
        [Keys.category.components.layout.schemas.layout.name, "Layout section"],
        [Keys.category.components.layout.schemas.layout.description, "The wrapper section that displays the content"],
        [Keys.category.components.layout.examples.default.name, "Default"],
        [Keys.category.components.layout.examples.default.description, "Display text with custom classes and styles"],
        [Keys.category.components.layout.examples.slottedContent.name, "Child content"],
        [Keys.category.components.layout.examples.slottedContent.description, "Render the child content callback while prop_layoutContent is null"],
        [Keys.category.components.layout.examples.reactiveContent.name, "Reactive content"],
        [Keys.category.components.layout.examples.reactiveContent.description, "Update layout content through an Observable without recreating the component"],
        [Keys.category.components.buttonRound.name, "Round Button"],
        [Keys.category.components.buttonRound.description, "A vertical icon button with a circular icon container and a title below"],
        [Keys.category.components.buttonRound.props.btnTitle.name, "Button title"],
        [Keys.category.components.buttonRound.props.btnTitle.description, "Visible title rendered below the circular icon"],
        [Keys.category.components.buttonRound.props.btnAriaLabel.name, "Accessible label"],
        [Keys.category.components.buttonRound.props.btnAriaLabel.description, "Accessible name used when the visible title is empty"],
        [Keys.category.components.buttonRound.props.btnIcon.name, "Icon"],
        [Keys.category.components.buttonRound.props.btnIcon.description, "Icon definition displayed inside the circular border"],
        [Keys.category.components.buttonRound.props.btnDisabled.name, "Disabled"],
        [Keys.category.components.buttonRound.props.btnDisabled.description, "Disables pointer and keyboard activation"],
        [Keys.category.components.buttonRound.props.buttonPadding.name, "Icon container padding"],
        [Keys.category.components.buttonRound.props.buttonPadding.description, "Padding around the icon inside its circular border"],
        [Keys.category.components.buttonRound.props.btnIconBackgroundColor.name, "Icon background color"],
        [Keys.category.components.buttonRound.props.btnIconBackgroundColor.description, "Background color of the circular icon container"],
        [Keys.category.components.buttonRound.props.btnIconBackgroundColorHover.name, "Icon background hover color"],
        [Keys.category.components.buttonRound.props.btnIconBackgroundColorHover.description, "Circular icon background while hovered"],
        [Keys.category.components.buttonRound.props.btnIconBorderColor.name, "Icon border color"],
        [Keys.category.components.buttonRound.props.btnIconBorderColor.description, "Border color of the circular icon container"],
        [Keys.category.components.buttonRound.props.btnIconBorderColorHover.name, "Icon border hover color"],
        [Keys.category.components.buttonRound.props.btnIconBorderColorHover.description, "Circular icon border while hovered; null keeps the normal color"],
        [Keys.category.components.buttonRound.props.btnIconColor.name, "Icon color"],
        [Keys.category.components.buttonRound.props.btnIconColor.description, "Primary icon color"],
        [Keys.category.components.buttonRound.props.btnTitleColor.name, "Title color"],
        [Keys.category.components.buttonRound.props.btnTitleColor.description, "Color of the visible title"],
        [Keys.category.components.buttonRound.props.btnTitleColorHover.name, "Title hover color"],
        [Keys.category.components.buttonRound.props.btnTitleColorHover.description, "Title color while the button is hovered; null keeps the normal color"],
        [Keys.category.components.buttonRound.props.btnClass.name, "Button classes"],
        [Keys.category.components.buttonRound.props.btnClass.description, "CSS classes applied to the button root"],
        [Keys.category.components.buttonRound.props.btnStyles.name, "Button styles"],
        [Keys.category.components.buttonRound.props.btnStyles.description, "Inline styles applied to the button root"],
        [Keys.category.components.buttonRound.props.btnIconContainerClass.name, "Icon container classes"],
        [Keys.category.components.buttonRound.props.btnIconContainerClass.description, "CSS classes applied to the circular ComponentBorder"],
        [Keys.category.components.buttonRound.props.btnIconContainerStyles.name, "Icon container styles"],
        [Keys.category.components.buttonRound.props.btnIconContainerStyles.description, "Custom styles for the circular ComponentBorder"],
        [Keys.category.components.buttonRound.props.btnIconClass.name, "Icon classes"],
        [Keys.category.components.buttonRound.props.btnIconClass.description, "CSS classes applied to ComponentIcon"],
        [Keys.category.components.buttonRound.props.btnIconStyles.name, "Icon styles"],
        [Keys.category.components.buttonRound.props.btnIconStyles.description, "Custom styles applied to the icon"],
        [Keys.category.components.buttonRound.props.btnTitleClass.name, "Title classes"],
        [Keys.category.components.buttonRound.props.btnTitleClass.description, "CSS classes applied to the title"],
        [Keys.category.components.buttonRound.props.btnTitleStyles.name, "Title styles"],
        [Keys.category.components.buttonRound.props.btnTitleStyles.description, "Custom styles applied to the title"],
        [Keys.category.components.buttonRound.schemas.button.name, "Button root"],
        [Keys.category.components.buttonRound.schemas.button.description, "Accessible interactive button containing the icon and title"],
        [Keys.category.components.buttonRound.schemas.icon.name, "Circular icon"],
        [Keys.category.components.buttonRound.schemas.icon.description, "ComponentBorder with a 100% radius containing ComponentIcon"],
        [Keys.category.components.buttonRound.schemas.title.name, "Button title"],
        [Keys.category.components.buttonRound.schemas.title.description, "Bold title displayed below the circular icon"],
        [Keys.category.components.buttonRound.examples.default.name, "Default"],
        [Keys.category.components.buttonRound.examples.default.description, "Round icon button with a Set up title and click callback"],
        [Keys.category.components.buttonRound.examples.disabled.name, "Disabled"],
        [Keys.category.components.buttonRound.examples.disabled.description, "Round icon button in its disabled state"],
        [Keys.category.components.buttonRound.examples.customColors.name, "Custom colors"],
        [Keys.category.components.buttonRound.examples.customColors.description, "Customize the icon circle and title with theme colors"],
        [Keys.category.components.buttonRound.examples.recyclerView.name, "Button collection with RecyclerView"],
        [Keys.category.components.buttonRound.examples.recyclerView.description, "Arrange several round buttons in a wrapping horizontal list"],
                [Keys.category.components.pageNumber.name, "Page Number"],
        [Keys.category.components.pageNumber.description, "Pagination strip with previous/next arrows and a range of page numbers"],
        [Keys.category.components.pageNumber.props.size.name, "Size"],
        [Keys.category.components.pageNumber.props.size.description, "Controls the height and font size of the pagination strip"],
        [Keys.category.components.pageNumber.props.pageSelected.name, "Selected page"],
        [Keys.category.components.pageNumber.props.pageSelected.description, "Currently active page number (1-based)"],
        [Keys.category.components.pageNumber.props.pageTotal.name, "Total pages"],
        [Keys.category.components.pageNumber.props.pageTotal.description, "Total number of pages available"],
        [Keys.category.components.pageNumber.props.pageGap.name, "Page gap"],
        [Keys.category.components.pageNumber.props.pageGap.description, "How many pages are shown before and after the selected page"],
        [Keys.category.components.pageNumber.props.backgroundColorForm.name, "Form background"],
        [Keys.category.components.pageNumber.props.backgroundColorForm.description, "Background color of the pagination container"],
        [Keys.category.components.pageNumber.props.backgroundColorUnSelected.name, "Unselected background (top)"],
        [Keys.category.components.pageNumber.props.backgroundColorUnSelected.description, "Top color of the unselected page gradient"],
        [Keys.category.components.pageNumber.props.backgroundColorUnSelected2.name, "Unselected background (bottom)"],
        [Keys.category.components.pageNumber.props.backgroundColorUnSelected2.description, "Bottom color of the unselected page gradient"],
        [Keys.category.components.pageNumber.props.backgroundColorSelected.name, "Selected background (top)"],
        [Keys.category.components.pageNumber.props.backgroundColorSelected.description, "Top color of the selected page gradient"],
        [Keys.category.components.pageNumber.props.backgroundColorSelected2.name, "Selected background (bottom)"],
        [Keys.category.components.pageNumber.props.backgroundColorSelected2.description, "Bottom color of the selected page gradient"],
        [Keys.category.components.pageNumber.props.colorUnSelected.name, "Unselected text color"],
        [Keys.category.components.pageNumber.props.colorUnSelected.description, "Text color of unselected page numbers"],
        [Keys.category.components.pageNumber.props.colorSelected.name, "Selected text color"],
        [Keys.category.components.pageNumber.props.colorSelected.description, "Text color of the selected page number"],
        [Keys.category.components.pageNumber.props.colorIcon.name, "Icon color"],
        [Keys.category.components.pageNumber.props.colorIcon.description, "Stroke color of the previous/next arrows"],
        [Keys.category.components.pageNumber.props.backgroundColorIcon.name, "Arrow background (top)"],
        [Keys.category.components.pageNumber.props.backgroundColorIcon.description, "Top color of the arrow button gradient"],
        [Keys.category.components.pageNumber.props.backgroundColorIcon2.name, "Arrow background (bottom)"],
        [Keys.category.components.pageNumber.props.backgroundColorIcon2.description, "Bottom color of the arrow button gradient"],
        [Keys.category.components.pageNumber.schemas.root.name, "Root"],
        [Keys.category.components.pageNumber.schemas.root.description, "Outer component wrapper"],
        [Keys.category.components.pageNumber.schemas.form.name, "Form"],
        [Keys.category.components.pageNumber.schemas.form.description, "Pagination strip container"],
        [Keys.category.components.pageNumber.schemas.prev.name, "Previous"],
        [Keys.category.components.pageNumber.schemas.prev.description, "Previous page arrow"],
        [Keys.category.components.pageNumber.schemas.numbers.name, "Numbers"],
        [Keys.category.components.pageNumber.schemas.numbers.description, "Visible page number buttons"],
        [Keys.category.components.pageNumber.schemas.next.name, "Next"],
        [Keys.category.components.pageNumber.schemas.next.description, "Next page arrow"],
        [Keys.category.components.pageNumber.methods.changePage.name, "Change page"],
        [Keys.category.components.pageNumber.methods.changePage.description, "Called with the new page number after the user selects a page"],
        [Keys.category.components.pageNumber.examples.default.name, "Default"],
        [Keys.category.components.pageNumber.examples.default.description, "Pagination strip with a selected page and full range"],
        [Keys.category.components.pageNumber.examples.fewPages.name, "Few pages"],
        [Keys.category.components.pageNumber.examples.fewPages.description, "Pagination strip with only three pages"],
        [Keys.category.components.pageNumber.examples.customColors.name, "Custom colors"],
        [Keys.category.components.pageNumber.examples.customColors.description, "Pagination strip with custom selected colors"],
        [Keys.category.components.pageNumber.examples.rtl.name, "RTL"],
        [Keys.category.components.pageNumber.examples.rtl.description, "Right-to-left pagination strip"],
        [Keys.category.components.pageNumber.examples.reactive.name, "Reactive"],
        [Keys.category.components.pageNumber.examples.reactive.description, "Pagination strip driven by an observable page value"],
        [Keys.category.components.pageData.name, "Page Data"],
        [Keys.category.components.pageData.description, "Text summary of the visible range and total record count"],
        [Keys.category.components.pageData.props.size.name, "Size"],
        [Keys.category.components.pageData.props.size.description, "Controls the height and font size of the summary"],
        [Keys.category.components.pageData.props.fromData.name, "From"],
        [Keys.category.components.pageData.props.fromData.description, "First record index shown on the current page"],
        [Keys.category.components.pageData.props.toData.name, "To"],
        [Keys.category.components.pageData.props.toData.description, "Last record index shown on the current page"],
        [Keys.category.components.pageData.props.totalData.name, "Total"],
        [Keys.category.components.pageData.props.totalData.description, "Total number of records"],
        [Keys.category.components.pageData.props.colorDescription.name, "Description color"],
        [Keys.category.components.pageData.props.colorDescription.description, "Color of the connecting words and separators"],
        [Keys.category.components.pageData.props.colorData.name, "Data color"],
        [Keys.category.components.pageData.props.colorData.description, "Color of the numeric values"],
        [Keys.category.components.pageData.props.langSelected.name, "Language"],
        [Keys.category.components.pageData.props.langSelected.description, "Language used for the summary labels; defaults to the page direction"],
        [Keys.category.components.pageData.props.langs.name, "Language labels"],
        [Keys.category.components.pageData.props.langs.description, "Label set per language with fromPage, toPage and totalPage texts"],
        [Keys.category.components.pageData.schemas.root.name, "Root"],
        [Keys.category.components.pageData.schemas.root.description, "Outer component wrapper"],
        [Keys.category.components.pageData.schemas.range.name, "Range"],
        [Keys.category.components.pageData.schemas.range.description, "From-to segment of the summary"],
        [Keys.category.components.pageData.schemas.total.name, "Total"],
        [Keys.category.components.pageData.schemas.total.description, "Total record count segment"],
        [Keys.category.components.pageData.examples.default.name, "Default"],
        [Keys.category.components.pageData.examples.default.description, "English summary for the visible range and total"],
        [Keys.category.components.pageData.examples.persian.name, "Persian"],
        [Keys.category.components.pageData.examples.persian.description, "Persian summary using the fa label set"],
        [Keys.category.components.pageData.examples.customColors.name, "Custom colors"],
        [Keys.category.components.pageData.examples.customColors.description, "Summary with custom description and data colors"],
        [Keys.category.components.pageData.examples.reactive.name, "Reactive"],
        [Keys.category.components.pageData.examples.reactive.description, "Summary driven by an observable total value"],
        [Keys.category.components.stepper.name, "Stepper"],
        [Keys.category.components.stepper.description, "Vertical step indicator with active, completed, pending, and error states"],
        [Keys.category.components.stepper.props.steps.name, "Steps"],
        [Keys.category.components.stepper.props.steps.description, "Ordered list of steps with name, title, optional description, body, message, error, status, and condition"],
        [Keys.category.components.stepper.props.current.name, "Current step"],
        [Keys.category.components.stepper.props.current.description, "One-based index of the active step"],
        [Keys.category.components.stepper.props.params.name, "Step parameters"],
        [Keys.category.components.stepper.props.params.description, "Values passed to step condition functions"],
        [Keys.category.components.stepper.props.size.name, "Size"],
        [Keys.category.components.stepper.props.size.description, "Controls the step circle, spacing, and font size"],
        [Keys.category.components.stepper.props.clickable.name, "Clickable"],
        [Keys.category.components.stepper.props.clickable.description, "Use completed to return to previous completed steps by clicking their title or circle, true to select any step, or false to disable clicks"],
        [Keys.category.components.stepper.props.showBody.name, "Show body"],
        [Keys.category.components.stepper.props.showBody.description, "Shows the body of active and completed steps"],
        [Keys.category.components.stepper.props.selectedBackground.name, "Selected background"],
        [Keys.category.components.stepper.props.selectedBackground.description, "Background color of active and completed step circles and connectors"],
        [Keys.category.components.stepper.props.unselectedBackground.name, "Unselected background"],
        [Keys.category.components.stepper.props.unselectedBackground.description, "Background color of pending step circles and connectors"],
        [Keys.category.components.stepper.props.selectedColor.name, "Selected text color"],
        [Keys.category.components.stepper.props.selectedColor.description, "Text and check color inside active and completed step circles"],
        [Keys.category.components.stepper.props.unselectedColor.name, "Unselected text color"],
        [Keys.category.components.stepper.props.unselectedColor.description, "Text color of pending step numbers and descriptions"],
        [Keys.category.components.stepper.props.errorBackground.name, "Error color"],
        [Keys.category.components.stepper.props.errorBackground.description, "Color used for the error step circle, title, and message"],
        [Keys.category.components.stepper.props.class.name, "Root classes"],
        [Keys.category.components.stepper.props.class.description, "Additional classes applied to the stepper root"],
        [Keys.category.components.stepper.props.styles.name, "Root styles"],
        [Keys.category.components.stepper.props.styles.description, "Inline styles applied to the stepper root"],
        [Keys.category.components.stepper.schemas.root.name, "Root"],
        [Keys.category.components.stepper.schemas.root.description, "Outer stepper wrapper"],
        [Keys.category.components.stepper.schemas.list.name, "List"],
        [Keys.category.components.stepper.schemas.list.description, "Container of all steps"],
        [Keys.category.components.stepper.schemas.item.name, "Item"],
        [Keys.category.components.stepper.schemas.item.description, "A single step row"],
        [Keys.category.components.stepper.schemas.rail.name, "Rail"],
        [Keys.category.components.stepper.schemas.rail.description, "Number circle and connector column"],
        [Keys.category.components.stepper.schemas.number.name, "Number"],
        [Keys.category.components.stepper.schemas.number.description, "Step number or completion check"],
        [Keys.category.components.stepper.schemas.connector.name, "Connector"],
        [Keys.category.components.stepper.schemas.connector.description, "Line between two steps"],
        [Keys.category.components.stepper.schemas.content.name, "Content"],
        [Keys.category.components.stepper.schemas.content.description, "Header, body, and message area of a step"],
        [Keys.category.components.stepper.schemas.header.name, "Header"],
        [Keys.category.components.stepper.schemas.header.description, "Clickable title area of a step"],
        [Keys.category.components.stepper.schemas.title.name, "Title"],
        [Keys.category.components.stepper.schemas.title.description, "Step title"],
        [Keys.category.components.stepper.schemas.description.name, "Description"],
        [Keys.category.components.stepper.schemas.description.description, "Optional step description"],
        [Keys.category.components.stepper.schemas.body.name, "Body"],
        [Keys.category.components.stepper.schemas.body.description, "Content shown for active and completed steps"],
        [Keys.category.components.stepper.schemas.message.name, "Message"],
        [Keys.category.components.stepper.schemas.message.description, "Warning or error text attached to a step"],
        [Keys.category.components.stepper.methods.change.name, "Change step"],
        [Keys.category.components.stepper.methods.change.description, "Called when the current step changes through the component helpers or a click"],
        [Keys.category.components.stepper.methods.click.name, "Click step"],
        [Keys.category.components.stepper.methods.click.description, "Called when a clickable step header is clicked"],
        [Keys.category.components.stepper.texts.completed, "Completed"],
        [Keys.category.components.stepper.examples.default.name, "Default"],
        [Keys.category.components.stepper.examples.default.description, "Three steps with the second step active"],
        [Keys.category.components.stepper.examples.clickable.name, "Clickable"],
        [Keys.category.components.stepper.examples.clickable.description, "Step headers select the current step"],
        [Keys.category.components.stepper.examples.withBody.name, "With body"],
        [Keys.category.components.stepper.examples.withBody.description, "Active and completed steps show custom content"],
        [Keys.category.components.stepper.examples.withError.name, "With error"],
        [Keys.category.components.stepper.examples.withError.description, "The next pending step shows a validation error"],
        [Keys.category.components.stepper.examples.reactive.name, "Reactive"],
        [Keys.category.components.stepper.examples.reactive.description, "Current step driven by an observable value"],
        [Keys.category.components.stepper.examples.customColors.name, "Custom colors"],
        [Keys.category.components.stepper.examples.customColors.description, "Stepper with custom selected, unselected, and error colors"],
        [Keys.category.components.progressStepper.name, "Request progress stepper"],
        [Keys.category.components.progressStepper.description, "Runs multi-step requests sequentially and displays each request state"],
        [Keys.category.components.progressStepper.props.steps.name, "Request steps"],
        [Keys.category.components.progressStepper.props.steps.description, "Steps with request URLs, response conditions, attempt counts, and optional descriptions"],
        [Keys.category.components.progressStepper.props.params.name, "Request parameters"],
        [Keys.category.components.progressStepper.props.params.description, "Form data sent with each request; successful responses update matching existing keys"],
        [Keys.category.components.progressStepper.props.size.name, "Size"],
        [Keys.category.components.progressStepper.props.size.description, "Size of step indicators and labels"],
        [Keys.category.components.progressStepper.props.direction.name, "Layout direction"],
        [Keys.category.components.progressStepper.props.direction.description, "Arrange steps horizontally or vertically"],
        [Keys.category.components.progressStepper.props.autoStart.name, "Auto start"],
        [Keys.category.components.progressStepper.props.autoStart.description, "Starts the request sequence immediately after the component is created"],
        [Keys.category.components.progressStepper.props.colorInit.name, "Pending step color"],
        [Keys.category.components.progressStepper.props.colorInit.description, "Color of a step whose request has not started"],
        [Keys.category.components.progressStepper.props.colorProgress.name, "Running step color"],
        [Keys.category.components.progressStepper.props.colorProgress.description, "Color of the indicator while a step request is running"],
        [Keys.category.components.progressStepper.props.colorFailed.name, "Failed step color"],
        [Keys.category.components.progressStepper.props.colorFailed.description, "Color of a step whose response condition was not satisfied"],
        [Keys.category.components.progressStepper.props.colorSuccess.name, "Successful step color"],
        [Keys.category.components.progressStepper.props.colorSuccess.description, "Color of successful step indicators and connectors"],
        [Keys.category.components.progressStepper.props.class.name, "Root classes"],
        [Keys.category.components.progressStepper.props.class.description, "Additional classes applied to the stepper root"],
        [Keys.category.components.progressStepper.props.styles.name, "Root styles"],
        [Keys.category.components.progressStepper.props.styles.description, "Inline styles applied to the stepper root"],
        [Keys.category.components.progressStepper.schemas.root.name, "Root"],
        [Keys.category.components.progressStepper.schemas.root.description, "Outer progress-stepper wrapper"],
        [Keys.category.components.progressStepper.schemas.list.name, "Step list"],
        [Keys.category.components.progressStepper.schemas.list.description, "Horizontal container for request steps"],
        [Keys.category.components.progressStepper.schemas.item.name, "Step"],
        [Keys.category.components.progressStepper.schemas.item.description, "One step in the request sequence"],
        [Keys.category.components.progressStepper.schemas.indicator.name, "Status indicator"],
        [Keys.category.components.progressStepper.schemas.indicator.description, "Step number, spinner, cross, or success check"],
        [Keys.category.components.progressStepper.schemas.title.name, "Title"],
        [Keys.category.components.progressStepper.schemas.title.description, "Display title of the step"],
        [Keys.category.components.progressStepper.schemas.connector.name, "Connector"],
        [Keys.category.components.progressStepper.schemas.connector.description, "Line connecting consecutive step indicators"],
        [Keys.category.components.progressStepper.schemas.description.name, "Description"],
        [Keys.category.components.progressStepper.schemas.description.description, "Optional step description"],
        [Keys.category.components.progressStepper.methods.start.name, "Start sequence"],
        [Keys.category.components.progressStepper.methods.start.description, "Called when the request sequence starts"],
        [Keys.category.components.progressStepper.methods.stepStart.name, "Start step"],
        [Keys.category.components.progressStepper.methods.stepStart.description, "Called before each attempt to send a step request"],
        [Keys.category.components.progressStepper.methods.stepSuccess.name, "Step success"],
        [Keys.category.components.progressStepper.methods.stepSuccess.description, "Called when a step response satisfies its condition"],
        [Keys.category.components.progressStepper.methods.stepFailure.name, "Step failure"],
        [Keys.category.components.progressStepper.methods.stepFailure.description, "Called when all attempts finish without satisfying the response condition"],
        [Keys.category.components.progressStepper.methods.complete.name, "Sequence complete"],
        [Keys.category.components.progressStepper.methods.complete.description, "Called after all steps succeed or the sequence fails"],
        [Keys.category.components.progressStepper.examples.default.name, "Default"],
        [Keys.category.components.progressStepper.examples.default.description, "Shows successful, running, and pending steps without sending requests"],
        [Keys.category.components.progressStepper.examples.statuses.name, "Statuses"],
        [Keys.category.components.progressStepper.examples.statuses.description, "Displays pending, running, failed, and successful states together"],
        [Keys.category.components.progressStepper.examples.vertical.name, "Vertical layout"],
        [Keys.category.components.progressStepper.examples.vertical.description, "Shows centered step indicators in a vertical sequence with vertical connectors"],
[Keys.category.components.titleMagnific.name, "Magnific Title"],
        [Keys.category.components.titleMagnific.description, "A decorative, direction-aware title banner with an icon and SVG accents"],
        [Keys.category.components.titleMagnific.props.title.name, "Title"],
        [Keys.category.components.titleMagnific.props.title.description, "Text displayed in the light title panel"],
        [Keys.category.components.titleMagnific.props.icon.name, "Logo icon"],
        [Keys.category.components.titleMagnific.props.icon.description, "Optional icon displayed in the colored logo panel"],
        [Keys.category.components.titleMagnific.props.direction.name, "Direction"],
        [Keys.category.components.titleMagnific.props.direction.description, "Use the configured page direction or explicitly set LTR or RTL"],
        [Keys.category.components.titleMagnific.props.paddingHeight.name, "Vertical spacing"],
        [Keys.category.components.titleMagnific.props.paddingHeight.description, "Space above and below the banner content; banner height follows the larger of the title and icon plus this spacing"],
        [Keys.category.components.titleMagnific.props.svgAngle.name, "SVG cut angle"],
        [Keys.category.components.titleMagnific.props.svgAngle.description, "Controls the slant of the diagonal SVG cuts in degrees; smaller values make the cuts less slanted"],
        [Keys.category.components.titleMagnific.props.description.name, "Description"],
        [Keys.category.components.titleMagnific.props.description.description, "Optional text displayed in an angled panel beneath the title banner"],
        [Keys.category.components.titleMagnific.props.descriptionWidth.name, "Description width"],
        [Keys.category.components.titleMagnific.props.descriptionWidth.description, "Width of the description panel; defaults to half of the component width"],
        [Keys.category.components.titleMagnific.props.descriptionBackgroundColor.name, "Description background"],
        [Keys.category.components.titleMagnific.props.descriptionBackgroundColor.description, "Background color of the description panel"],
        [Keys.category.components.titleMagnific.props.descriptionColor.name, "Description text color"],
        [Keys.category.components.titleMagnific.props.descriptionColor.description, "Text color used in the description panel"],
        [Keys.category.components.titleMagnific.props.logoBackgroundColor.name, "Logo background"],
        [Keys.category.components.titleMagnific.props.logoBackgroundColor.description, "Background color for the logo panel and SVG accents"],
        [Keys.category.components.titleMagnific.props.titleBackgroundColor.name, "Title background"],
        [Keys.category.components.titleMagnific.props.titleBackgroundColor.description, "Background color for the title panel"],
        [Keys.category.components.titleMagnific.props.titleColor.name, "Title color"],
        [Keys.category.components.titleMagnific.props.titleColor.description, "Text color used for the title"],
        [Keys.category.components.titleMagnific.props.iconColor.name, "Icon color"],
        [Keys.category.components.titleMagnific.props.iconColor.description, "Foreground color used to render the logo icon"],
        [Keys.category.components.titleMagnific.props.iconClass.name, "Icon classes"],
        [Keys.category.components.titleMagnific.props.iconClass.description, "CSS classes applied to the logo icon"],
        [Keys.category.components.titleMagnific.props.iconStyles.name, "Icon styles"],
        [Keys.category.components.titleMagnific.props.iconStyles.description, "Inline styles applied to the logo icon"],
        [Keys.category.components.titleMagnific.props.titleClass.name, "Title classes"],
        [Keys.category.components.titleMagnific.props.titleClass.description, "CSS classes applied to the title text"],
        [Keys.category.components.titleMagnific.props.titleStyles.name, "Title styles"],
        [Keys.category.components.titleMagnific.props.titleStyles.description, "Inline styles applied to the title text"],
        [Keys.category.components.titleMagnific.schemas.banner.name, "Banner"],
        [Keys.category.components.titleMagnific.schemas.banner.description, "Responsive root banner with direction-aware content"],
        [Keys.category.components.titleMagnific.schemas.svg.name, "Decorative SVG"],
        [Keys.category.components.titleMagnific.schemas.svg.description, "Mirrored SVG panels and accents behind the banner content"],
        [Keys.category.components.titleMagnific.schemas.description.name, "Description panel"],
        [Keys.category.components.titleMagnific.schemas.description.description, "Optional description panel whose diagonal edges follow the configured SVG angle"],
        [Keys.category.components.titleMagnific.schemas.logo.name, "Logo panel"],
        [Keys.category.components.titleMagnific.schemas.logo.description, "Colored panel that contains the optional ComponentIcon"],
        [Keys.category.components.titleMagnific.schemas.title.name, "Title panel"],
        [Keys.category.components.titleMagnific.schemas.title.description, "Readable title text rendered with a bold element"],
        [Keys.category.components.titleMagnific.examples.default.name, "Default"],
        [Keys.category.components.titleMagnific.examples.default.description, "Follows the configured direction and uses a site icon"],
        [Keys.category.components.titleMagnific.examples.explicitRtl.name, "Explicit RTL"],
        [Keys.category.components.titleMagnific.examples.explicitRtl.description, "Forces RTL layout regardless of the current page direction"],
        [Keys.category.components.titleMagnific.examples.customColors.name, "Custom colors"],
        [Keys.category.components.titleMagnific.examples.customColors.description, "Uses alternate theme grades for the logo and title panels"],
        [Keys.category.components.titleMagnific.examples.customAngle.name, "Custom SVG angle"],
        [Keys.category.components.titleMagnific.examples.customAngle.description, "Uses a 10-degree angle for less-slanted SVG cuts"],
        [Keys.category.components.titleMagnific.examples.description.name, "Description panel"],
        [Keys.category.components.titleMagnific.examples.description.description, "Displays description text in a colored panel with matching angled edges"],
        [Keys.category.icons.moduleIconGroups.name, "Groups"],
        [Keys.category.icons.moduleIconGroups.description, "Diagram Relations module group icons"],
        [Keys.category.icons.moduleIconModules.name, "Modules"],
        [Keys.category.icons.moduleIconModules.description, "Diagram Relations module icons"],
]);
