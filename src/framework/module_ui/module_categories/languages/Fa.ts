import {Keys} from "./Keys"
import {Fa as SelectionCardFa} from "./keys/components/selectionCard";
import {Fa as TitleBarFa} from "./keys/components/titleBar";
import {Fa as InputColorSimpleFa} from "./keys/components/inputColorSimple";
import {Fa as InputIconFa} from "./keys/components/inputIcon";
import {Fa as WorkflowFa} from "./keys/components/workflow";
import {Fa as MessagePositionFa} from "./keys/components/messagePosition";
import {Fa as TableEditFa} from "./keys/components/tableEdit";
import {CustomFormValidationMessages} from "./keys/components/customFormValidation";
import {TranslationKey} from "@/util_brands"


export const Fa =
    new Map<TranslationKey, string>([
        ...SelectionCardFa,
        ...TitleBarFa,
        ...InputColorSimpleFa,
        ...InputIconFa,
        ...WorkflowFa,
        ...MessagePositionFa,
        ...TableEditFa,





        /// Status
        [
            Keys.category.icons.status.name,
            "ایکون های چند وضعیتی"
        ],
        [
            Keys.category.icons.status.description,
            "لیستی از دسته بندی های ایکون های چند وضعیتی"
        ],
        /// Status -> Boolean
        [
            Keys.category.icons.statusBoolean.name,
            "ایکون های وضعیت"
        ],
        [
            Keys.category.icons.statusBoolean.description,
            "لیستی از ایکون های وضعیت مانند درست و غلط"
        ],
        /// Status -> Status Icon
        [
            Keys.category.icons.statusIcon.name,
            "آیکون وضعیت"
        ],
        [
            Keys.category.icons.statusIcon.description,
            "آیکون‌های چک‌باکس برای حالت انتخاب‌شده و انتخاب‌نشده"
        ],
        /// Status -> visit
        [
            Keys.category.icons.statusVisit.name,
            "ایکون های وضعیت مشاهده پذیری"
        ],
        [
            Keys.category.icons.statusVisit.description,
            "لیستی از  وضعیت مشاهده پذیری مانند قابل مشاهده و غیر قابل مشاهده"
        ],
        /// Status -> light
        [
            Keys.category.icons.statusLight.name,
            "ایکون های نور"
        ],
        [
            Keys.category.icons.statusLight.description,
            "لیستی از ایکون های مربوط به نور مانند ماه و خورشید"
        ],
        /// Status -> Pin
        [
            Keys.category.icons.statusPin.name,
            "ایکون های پین"
        ],
        [
            Keys.category.icons.statusPin.description,
            "لیستی از ایکون های پین و سنجاق"
        ],
        /// Status -> Resize
        [
            Keys.category.icons.statusResize.name,
            "ایکون های تغییر اندازه"
        ],
        [
            Keys.category.icons.statusResize.description,
            "لیستی از ایکون های بزرگ‌نمایی و کوچک‌نمایی"
        ],
        /// Status -> Locked
        [
            Keys.category.icons.statusLocked.name,
            "ایکون های قفل"
        ],
        [
            Keys.category.icons.statusLocked.description,
            "لیستی از ایکون های قفل باز و بسته"
        ],






        /// Workflow

        [

            Keys.category.icons.workflow.name,

            "گردش کار"

        ],

        [

            Keys.category.icons.workflow.description,

            "آیکون‌های گردش کار"

        ],

        /// Module Icons
        [Keys.category.icons.moduleIcons.name, "آیکون‌های ماژول"],
        [Keys.category.icons.moduleIcons.description, "آیکون‌های معرف ماژول‌ها و سایت‌های فریم‌ورک"],
        /// Menu Icons
        [Keys.category.icons.menuIcons.name, "آیکون‌های منو"],
        [Keys.category.icons.menuIcons.description, "آیکون‌های منوهای ناوبری و سایدبار"],

        [Keys.category.icons.languageIcons.name, "آیکون‌های زبان"],
        [Keys.category.icons.languageIcons.description, "آیکون‌های شناسایی زبان رابط کاربری با نوشتهٔ بومی هر زبان"],

        /// Symbols
        [
            Keys.category.icons.symbols.name,
            "ایکون های نمادین"
        ],
        [
            Keys.category.icons.symbols.description,
            "لیستی از ایکون های نمادین مانند فلش ها و نمادها"
        ],
        /// Symbols -> Arrows
        [
            Keys.category.icons.symbolsArrows.name,
            "ایکون های فلش"
        ],
        [
            Keys.category.icons.symbolsArrows.description,
            "لیستی از ایکون های فلش مانند فلش ها و بازگشت و انتخاب همه"
        ],
        /// Symbols -> Exclamation
        [
            Keys.category.icons.symbolsExclumation.name,
            "ایکون های علامت تعجب"
        ],
        [
            Keys.category.icons.symbolsExclumation.description,
            "لیستی از ایکون های علامت تعجب و هشدار"
        ],
        [Keys.category.icons.symbolsShapes.name, "اشکال"],
        [Keys.category.icons.symbolsShapes.description, "آیکون‌های شکل‌های هندسی"],
        [Keys.category.icons.symbolsSeparators.name, "جداکننده‌ها"],
        [Keys.category.icons.symbolsSeparators.description, "آیکون‌های جداکننده افقی و عمودی"],
        [Keys.category.icons.symbolsTreeNodes.name, "گره‌های درخت"],
        [Keys.category.icons.symbolsTreeNodes.description, "آیکون‌های باز و بسته کردن گره‌های درخت"],
        /// Arrows -> Basic
        [
            Keys.category.icons.arrowsBasic.name,
            "ایکون های فلش ساده"
        ],
        [
            Keys.category.icons.arrowsBasic.description,
            "لیستی از ایکون های فلش ساده مانند فلش ها و بازگشت و انتخاب همه"
        ],
        /// Arrows -> Double
        [
            Keys.category.icons.arrowsDouble.name,
            "ایکون های فلش دوبل"
        ],
        [
            Keys.category.icons.arrowsDouble.description,
            "لیستی از ایکون های فلش دوبل مانند فلش ها و بازگشت و انتخاب همه"
        ],
        /// Arrows -> Chevron
        [
            Keys.category.icons.arrowsChevron.name,
            "ایکون های فلش پیکان"
        ],
        [
            Keys.category.icons.arrowsChevron.description,
            "لیستی از ایکون های فلش پیکان مانند فلش ها و بازگشت و انتخاب همه"
        ],








        /// Inputs
        [
            Keys.category.icons.inputs.name,
            "ایکون های ورودی"
        ],
        [
            Keys.category.icons.inputs.description,
            "لیستی از ایکون های ورودی مانند ساعت و ویرایش"
        ],
        /// Inputs -> Time
        [
            Keys.category.icons.inputsTime.name,
            "ایکون های زمان"
        ],
        [
            Keys.category.icons.inputsTime.description,
            "لیستی از ایکون های زمان مانند ساعت و تقویم"
        ],
        /// Inputs -> Tools
        [
            Keys.category.icons.inputsTools.name,
            "ایکون های ابزار"
        ],
        [
            Keys.category.icons.inputsTools.description,
            "لیستی از ایکون های ابزار مانند جاروی پاک‌سازی"
        ],
        /// Inputs -> Qr
        [
            Keys.category.icons.inputsQr.name,
            "ایکون های کد QR"
        ],
        [
            Keys.category.icons.inputsQr.description,
            "لیستی از ایکون های کد QR برای ورودی اطلاعات"
        ],
        /// Inputs -> Select
        [
            Keys.category.icons.inputsSelect.name,
            "ایکون های انتخاب"
        ],
        [
            Keys.category.icons.inputsSelect.description,
            "لیستی از ایکون های کادر انتخاب و انتخاب ستون"
        ],
        /// Inputs -> Color
        [Keys.category.icons.inputsColor.name, "آیکون‌های رنگ"],
        [Keys.category.icons.inputsColor.description, "آیکون‌های مربوط به ورودی رنگ"],
        /// Inputs -> Text
        [
            Keys.category.icons.inputsText.name,
            "ایکون های متن"
        ],
        [
            Keys.category.icons.inputsText.description,
            "لیستی از ایکون های ورودی متن مانند عنوان"
        ],
        /// Inputs -> Number
        [
            Keys.category.icons.inputsNumber.name,
            "ایکون های عدد"
        ],
        [
            Keys.category.icons.inputsNumber.description,
            "لیستی از ایکون های ورودی عدد"
        ],






        /// Files
        [
            Keys.category.icons.files.name,
            "ایکون های مربوط به فایل"
        ],
        [
            Keys.category.icons.files.description,
            "لیستی از ایکون های مربوط به فایل"
        ],
        /// Files -> Toolbars
        [
            Keys.category.icons.filesToolbars.name,
            "ایکون های تول بار فایب"
        ],
        [
            Keys.category.icons.filesToolbars.description,
            "لیستی از ایکون های تول بار فایب"
        ],
        /// Files -> Actions
        [
            Keys.category.icons.filesActions.name,
            "ایکون های عملیات فایل"
        ],
        [
            Keys.category.icons.filesActions.description,
            "لیستی از ایکون های عملیات فایل مانند ویرایش و حذف"
        ],
        /// Files -> Toolbars -> Zoom
        [
            Keys.category.icons.filesToolbarsZoom.name,
            "ایکون های بزرگ نمایی"
        ],
        [
            Keys.category.icons.filesToolbarsZoom.description,
            "لیستی از ایکون های بزرگ نمایی"
        ],
        /// Files -> Toolbars -> Export
        [
            Keys.category.icons.filesToolbarsExport.name,
            "ایکون های استخراج فایب"
        ],
        [
            Keys.category.icons.filesToolbarsExport.description,
            "لیستی از ایکون های استخراج فایب"
        ],
        /// Files -> Toolbars -> Pin
        [
            Keys.category.icons.filesToolbarsPin.name,
            "ایکون های پین نوار ابزار"
        ],
        [
            Keys.category.icons.filesToolbarsPin.description,
            "لیستی از ایکون های پین و سنجاق نوار ابزار"
        ],
        /// Files -> Toolbars -> Window
        [
            Keys.category.icons.filesToolbarsWindow.name,
            "ایکون های پنجره نوار ابزار"
        ],
        [
            Keys.category.icons.filesToolbarsWindow.description,
            "لیستی از ایکون های پنجره مانند بستن و تغییر اندازه"
        ],
        /// Files -> Toolbars -> Header
        [
            Keys.category.icons.filesToolbarsHeader.name,
            "ایکون های هدر نوار ابزار"
        ],
        [
            Keys.category.icons.filesToolbarsHeader.description,
            "لیستی از ایکون های هدر مانند منو و تنظیمات"
        ],
        /// Files -> Logo
        [
            Keys.category.icons.filesLogo.name,
            "ایکون های لوگو"
        ],
        [
            Keys.category.icons.filesLogo.description,
            "لیستی از ایکون های لوگو مانند اپلیکیشن"
        ],
        /// Files -> Category
        [
            Keys.category.icons.filesCategory.name,
            "ایکون های دسته‌بندی"
        ],
        [
            Keys.category.icons.filesCategory.description,
            "لیستی از ایکون های دسته‌بندی و طبقه‌بندی"
        ],
        /// Files -> Type
        [
            Keys.category.icons.filesType.name,
            "ایکون های نوع فایل"
        ],
        [
            Keys.category.icons.filesType.description,
            "لیستی از ایکون های نوع و گونه فایل"
        ],
        /// Files -> Tag
        [
            Keys.category.icons.filesTag.name,
            "ایکون های برچسب"
        ],
        [
            Keys.category.icons.filesTag.description,
            "لیستی از ایکون های برچسب و تگ‌گذاری اطلاعات"
        ],
        /// Files -> Status
        [
            Keys.category.icons.filesStatus.name,
            "ایکون های وضعیت"
        ],
        [
            Keys.category.icons.filesStatus.description,
            "لیستی از ایکون های وضعیت و حالت"
        ],







        /// Calc
        [
            Keys.category.icons.calc.name,
            "ایکون های ماشین حساب"
        ],
        [
            Keys.category.icons.calc.description,
            "لیستی از ایکون های ماشین حساب مانند بعلاوه و منها"
        ],
        /// Calc -> Symbol
        [
            Keys.category.icons.calcSymbol.name,
            "ایکون های عملکردی ماشین حساب"
        ],
        [
            Keys.category.icons.calcSymbol.description,
            "لیستی از ایکون های عملکردی ماشین حساب مانند بعلاوه و منها"
        ],



        /// Payment
        [
            Keys.category.icons.payments.name,
            "ایکون های پرداخت"
        ],
        [
            Keys.category.icons.payments.description,
            "لیستی از ایکون های پرداخت مانند نقدی و ریال و تتر"
        ],
        /// Payment -> Types
        [
            Keys.category.icons.paymentsType.name,
            "ایکون های انواع پرداخت"
        ],
        [
            Keys.category.icons.paymentsType.description,
            "لیستی از ایکون های انواع پرداخت مانند نقدی و ریال و تتر"
        ],
        /// Payment -> Actions
        [
            Keys.category.icons.paymentsActions.name,
            "ایکون های عملیات پرداخت"
        ],
        [
            Keys.category.icons.paymentsActions.description,
            "لیستی از ایکون های عملیات پرداخت مانند برداشت و واریز"
        ],




        [Keys.category.icons.programmingLanguages.name, "زبان‌های برنامه‌نویسی"],
        [Keys.category.icons.programmingLanguages.description, "آیکون زبان‌های رایج برنامه‌نویسی"],

        /// webCodes
        [
            Keys.category.icons.webCodes.name,
            "ایکون های کد خطا"
        ],
        [
            Keys.category.icons.webCodes.description,
            "لیستی از ایکون های کد های خطای وب مانند سری 400 و 500"
        ] ,
        /// webCodes -> 100
        [
            Keys.category.icons.webCodes100.name,
            "ایکون های کدهای وب سری 100"
        ],
        [
            Keys.category.icons.webCodes100.description,
            "لیستی از ایکون های کدهای وب سری 100"
        ] ,
        /// webCodes -> 200
        [
            Keys.category.icons.webCodes200.name,
            "ایکون های کدهای وب سری 200"
        ],
        [
            Keys.category.icons.webCodes200.description,
            "لیستی از ایکون های کدهای وب سری 200"
        ] ,
        /// webCodes -> 300
        [
            Keys.category.icons.webCodes200.name,
            "ایکون های کدهای وب سری 300"
        ],
        [
            Keys.category.icons.webCodes200.description,
            "لیستی از ایکون های کدهای وب سری 300"
        ] ,
        /// webCodes -> 400
        [
            Keys.category.icons.webCodes200.name,
            "ایکون های کدهای وب سری 400"
        ],
        [
            Keys.category.icons.webCodes200.description,
            "لیستی از ایکون های کدهای وب سری 400"
        ] ,
        /// webCodes -> 500
        [
            Keys.category.icons.webCodes200.name,
            "ایکون های کدهای وب سری 500"
        ],
        [
            Keys.category.icons.webCodes200.description,
            "لیستی از ایکون های کدهای وب سری 500"
        ] ,

        /// Loadings
        [
            Keys.category.icons.loadings.name,
            "ایکون های لودینگ"
        ],
        [
            Keys.category.icons.loadings.description,
            "لیستی از ایکون های لودینگ و انتظار"
        ],
        /// Loadings -> Circle
        [
            Keys.category.icons.loadingsCircle.name,
            "ایکون های لودینگ دایره‌ای"
        ],
        [
            Keys.category.icons.loadingsCircle.description,
            "لیستی از ایکون های لودینگ با انیمیشن دایره‌ای"
        ],
        /// Loadings -> Horizontal
        [
            Keys.category.icons.loadingsHorizontal.name,
            "ایکون های لودینگ افقی"
        ],
        [
            Keys.category.icons.loadingsHorizontal.description,
            "لیستی از ایکون های لودینگ با چینش افقی"
        ],
        /// Loadings -> Vertical
        [
            Keys.category.icons.loadingsVertical.name,
            "ایکون های لودینگ عمودی"
        ],
        [
            Keys.category.icons.loadingsVertical.description,
            "لیستی از ایکون های لودینگ با چینش عمودی"
        ],

        /// Users
        [
            Keys.category.icons.users.name,
            "ایکون های کاربران"
        ],
        [
            Keys.category.icons.users.description,
            "لیستی از ایکون های مربوط به کاربران و حساب‌های کاربری"
        ],
        /// Users -> Account
        [
            Keys.category.icons.usersAccount.name,
            "ایکون های حساب کاربری"
        ],
        [
            Keys.category.icons.usersAccount.description,
            "لیستی از ایکون های مربوط به حساب‌های کاربری و مبالغ"
        ],
        /// Users -> Emails
        [
            Keys.category.icons.usersEmails.name,
            "ایکون های ایمیل کاربری"
        ],
        [
            Keys.category.icons.usersEmails.description,
            "لیستی از ایکون های ایمیل و پست الکترونیکی"
        ],
        /// Users -> Phone
        [
            Keys.category.icons.usersPhone.name,
            "ایکون های تلفن کاربری"
        ],
        [
            Keys.category.icons.usersPhone.description,
            "لیستی از ایکون های تلفن و تماس کاربری"
        ],
        /// Users -> Password
        [
            Keys.category.icons.usersPassword.name,
            "ایکون های رمز عبور کاربری"
        ],
        [
            Keys.category.icons.usersPassword.description,
            "لیستی از ایکون های رمز عبور و تغییر رمز"
        ],
        /// Payments -> Cash
        [
            Keys.category.icons.paymentsCash.name,
            "ایکون های پرداخت نقدی"
        ],
        [
            Keys.category.icons.paymentsCash.description,
            "لیستی از ایکون های مربوط به پرداخت‌های نقدی"
        ],
        /// Payments -> Leverage
        [
            Keys.category.icons.paymentsLeverage.name,
            "ایکون های اهرم معاملاتی"
        ],
        [
            Keys.category.icons.paymentsLeverage.description,
            "لیستی از ایکون های مربوط به اهرم و لوریج معاملاتی"
        ],
        /// Payments -> Input
        [
            Keys.category.icons.paymentsInput.name,
            "ایکون های ورودی پرداخت"
        ],
        [
            Keys.category.icons.paymentsInput.description,
            "لیستی از ایکون های کیف پول و شماره کارت"
        ],
        /// Payments -> Rate
        [
            Keys.category.icons.paymentsRate.name,
            "ایکون های نرخ"
        ],
        [
            Keys.category.icons.paymentsRate.description,
            "لیستی از ایکون های مربوط به نرخ و سنجش ارزش"
        ],


        /// Components -> Basic
        [
            Keys.category.components.basic.name,
            "کامپوننت‌های پایه"
        ],
        [
            Keys.category.components.basic.description,
            "لیستی از کامپوننت‌های پایه و ساختاری"
        ],

        [Keys.category.components.basic.builder.name, "سازنده"],
        [Keys.category.components.basic.builder.description, "کامپوننت‌های ساخت و ویرایش کامپوننت و چیدمان"],
        [Keys.category.components.basic.position.name, "موقعیت"],
        [Keys.category.components.basic.position.description, "کامپوننت‌های موقعیت‌دهی و جانمایی"],

        /// Components -> Basic -> Props -> selector
        [
            Keys.category.components.basic.props.selector.name,
            "سلکتور"
        ],
        [
            Keys.category.components.basic.props.selector.description,
            "سلکتور عنصر هدف برای جای‌گذاری کامپوننت"
        ],
        /// Components -> Basic -> Props -> append
        [
            Keys.category.components.basic.props.append.name,
            "افزودن"
        ],
        [
            Keys.category.components.basic.props.append.description,
            "اگر فعال باشد، کامپوننت به عنصر هدف اضافه می‌شود، در غیر این صورت جایگزین می‌کند"
        ],
        /// Components -> Basic -> Props -> classList
        [
            Keys.category.components.basic.props.classList.name,
            "کلاس‌ها"
        ],
        [
            Keys.category.components.basic.props.classList.description,
            "لیست کلاس‌های CSS اعمال شده روی کامپوننت"
        ],
        /// Components -> Basic -> Props -> styles
        [
            Keys.category.components.basic.props.styles.name,
            "استایل‌ها"
        ],
        [
            Keys.category.components.basic.props.styles.description,
            "استایل‌های CSS اعمال شده روی کامپوننت"
        ],
        /// Components -> Basic -> Props -> prop_show
        [
            Keys.category.components.basic.props.prop_show.name,
            "نمایش"
        ],
        [
            Keys.category.components.basic.props.prop_show.description,
            "وضعیت نمایش یا مخفی بودن کامپوننت"
        ],
        /// Components -> Basic -> Props -> prop_structureClass
        [
            Keys.category.components.basic.props.prop_structureClass.name,
            "کلاس‌های ساختار"
        ],
        [
            Keys.category.components.basic.props.prop_structureClass.description,
            "لیست کلاس‌های CSS اعمال شده روی لایه ساختار"
        ],
        /// Components -> Basic -> Props -> prop_structureStyles
        [
            Keys.category.components.basic.props.prop_structureStyles.name,
            "استایل‌های ساختار"
        ],
        [
            Keys.category.components.basic.props.prop_structureStyles.description,
            "استایل‌های CSS اعمال شده روی لایه ساختار"
        ],

        /// Components -> Basic -> Element Creator
        [Keys.category.components.basic.elementCreator.props.mode.name, "حالت"],
        [Keys.category.components.basic.elementCreator.props.mode.description, "حالت رندر، ویرایش یا پنجره تنظیمات را انتخاب می‌کند."],
        [Keys.category.components.basic.elementCreator.props.component.name, "کامپوننت مرجع"],
        [Keys.category.components.basic.elementCreator.props.component.description, "کلاس کامپوننت یا reference کامپوننت دسته‌بندی برای رندر."],
        [Keys.category.components.basic.elementCreator.props.components.name, "کامپوننت‌های مجاز"],
        [Keys.category.components.basic.elementCreator.props.components.description, "گزینه‌های قابل انتخاب در پنجره تنظیمات را محدود می‌کند؛ مقدار null همه کامپوننت‌های ثبت‌شده را مجاز می‌کند."],
        [Keys.category.components.basic.elementCreator.props.componentProperties.name, "ویژگی‌های کامپوننت"],
        [Keys.category.components.basic.elementCreator.props.componentProperties.description, "تنظیماتی که به کامپوننت انتخاب‌شده ارسال می‌شود."],
        [Keys.category.components.basic.elementCreator.props.hasHeaderSetting.name, "نمایش تنظیمات هدر"],
        [Keys.category.components.basic.elementCreator.props.hasHeaderSetting.description, "گزینهٔ تنظیمات را در هدر حالت ویرایش نمایش می‌دهد."],
        [Keys.category.components.basic.elementCreator.props.hasHeaderDelete.name, "نمایش حذف هدر"],
        [Keys.category.components.basic.elementCreator.props.hasHeaderDelete.description, "گزینهٔ حذف را در هدر حالت ویرایش نمایش می‌دهد."],
        [Keys.category.components.basic.elementCreator.props.hasHeaderColumn.name, "نمایش ستون هدر"],
        [Keys.category.components.basic.elementCreator.props.hasHeaderColumn.description, "گزینهٔ عرض ستون را در هدر حالت ویرایش نمایش می‌دهد."],
        [Keys.category.components.basic.elementCreator.props.hasHeaderChildrenMode.name, "نمایش حالت نمایش فرزندان"],
        [Keys.category.components.basic.elementCreator.props.hasHeaderChildrenMode.description, "گزینه‌های حالت ویرایش و رندر فرزندان را در هدر ویرایش نمایش می‌دهد."],
        [Keys.category.components.basic.elementCreator.props.hasTabComponent.name, "نمایش تب کامپوننت"],
        [Keys.category.components.basic.elementCreator.props.hasTabComponent.description, "تب انتخاب کامپوننت را در پنجرهٔ SETTING_EDIT نمایش می‌دهد."],
        [Keys.category.components.basic.elementCreator.props.hasTabProps.name, "نمایش تب ویژگی‌ها"],
        [Keys.category.components.basic.elementCreator.props.hasTabProps.description, "تب ویژگی‌های کامپوننت را در پنجرهٔ SETTING_EDIT نمایش می‌دهد."],
        [Keys.category.components.basic.elementCreator.props.settingsUsePageSetting.name, "باز کردن تنظیمات در پنل صفحه"],
        [Keys.category.components.basic.elementCreator.props.settingsUsePageSetting.description, "تنظیمات کامپوننت را در ComponentPageSetting به‌جای ComponentWindow باز می‌کند."],
        [Keys.category.components.basic.elementCreator.groups.header.name, "گزینه‌های هدر"],
        [Keys.category.components.basic.elementCreator.groups.header.description, "تعیین می‌کند کدام گزینه‌ها در هدر حالت ویرایش نمایش داده شوند."],
        [Keys.category.components.basic.elementCreator.groups.settingsWindow.name, "تب‌های پنجرهٔ تنظیمات"],
        [Keys.category.components.basic.elementCreator.groups.settingsWindow.description, "تعیین می‌کند کدام تب‌ها در پنجرهٔ SETTING_EDIT نمایش داده شوند."],
        [Keys.category.components.basic.elementCreator.editor.addComponent, "افزودن کامپوننت"],
        [Keys.category.components.basic.elementCreator.editor.cancel, "لغو"],
        [Keys.category.components.basic.elementCreator.editor.childrenEditorMode, "مد ویرایش"],
        [Keys.category.components.basic.elementCreator.editor.childrenRenderedMode, "مد رندر شده"],
        [Keys.category.components.basic.elementCreator.schemas.render.name, "کامپوننت رندرشده"],
        [Keys.category.components.basic.elementCreator.schemas.render.description, "تنظیمات و نمونهٔ رندرشدهٔ کامپوننت انتخاب‌شده."],
        [Keys.category.components.basic.elementCreator.examples.render.name, "حالت رندر"],
        [Keys.category.components.basic.elementCreator.examples.render.description, "کامپوننت مرجع را با ویژگی‌های تنظیم‌شده رندر می‌کند."],
        [Keys.category.components.basic.elementCreator.examples.edit.name, "حالت ویرایش"],
        [Keys.category.components.basic.elementCreator.examples.edit.description, "کامپوننت مرجع را همراه کنترل‌های ویرایش رندر می‌کند."],
        [Keys.category.components.basic.elementCreator.examples.setting.name, "حالت تنظیمات"],
        [Keys.category.components.basic.elementCreator.examples.setting.description, "پنجره تنظیمات کامپوننت مرجع را با کلیک روی دکمه باز می‌کند."],
        [Keys.category.components.basic.layoutCreator.name, "سازنده چیدمان"],
        [Keys.category.components.basic.layoutCreator.description, "کامپوننت پایه برای ساخت چیدمان."],
        [Keys.category.components.basic.layoutCreator.props.mode.name, "حالت"],
        [Keys.category.components.basic.layoutCreator.props.mode.description, "انتخاب می‌کند محتوای سازنده چیدمان مستقیم یا در قاب ویرایش نمایش داده شود."],
        [Keys.category.components.basic.layoutCreator.props.components.name, "کامپوننت‌های مجاز"],
        [Keys.category.components.basic.layoutCreator.props.components.description, "کامپوننت‌های قابل انتخاب هنگام افزودن یا ویرایش ستون را محدود می‌کند؛ مقدار null همه کامپوننت‌ها را مجاز می‌کند."],
        [Keys.category.components.basic.layoutCreator.props.defaultColumn.name, "عرض پیش‌فرض ستون"],
        [Keys.category.components.basic.layoutCreator.props.defaultColumn.description, "وقتی عرض مشترکی انتخاب نشده باشد، عرض اولیه ستون‌های تازه را تعیین می‌کند؛ مقدار null به COL_12 برمی‌گردد."],
        [Keys.category.components.basic.layoutCreator.props.initialLayoutContent.name, "محتوای اولیه چیدمان"],
        [Keys.category.components.basic.layoutCreator.props.initialLayoutContent.description, "نمونه‌های اولیهٔ کامپوننت را مستقیم رندر می‌کند یا به ستون‌های قابل‌ویرایش تبدیل می‌کند."],
        [Keys.category.components.basic.layoutCreator.editor.addColumn, "افزودن ستون"],
        [Keys.category.components.basic.layoutCreator.methods.deleteLayout.name, "حذف چیدمان"],
        [Keys.category.components.basic.layoutCreator.methods.deleteLayout.description, "پس از تأیید حذف چیدمان اصلی فراخوانی می‌شود."],
        [Keys.category.components.basic.layoutCreator.methods.deleteColumn.name, "حذف ستون"],
        [Keys.category.components.basic.layoutCreator.methods.deleteColumn.description, "پس از تأیید حذف ستون، همراه با اندیس آن که از صفر شروع می‌شود فراخوانی می‌شود."],
        [Keys.category.components.basic.layoutCreator.methods.contentChange.name, "تغییر محتوای چیدمان"],
        [Keys.category.components.basic.layoutCreator.methods.contentChange.description, "پس از افزودن، حذف، تغییر اندازه یا تنظیم کامپوننت یک ستون فراخوانی می‌شود."],
        [Keys.category.components.basic.layoutCreator.schemas.render.name, "محتوای سازنده چیدمان"],
        [Keys.category.components.basic.layoutCreator.schemas.render.description, "ستون‌های ویرایشگر ComponentLayout و حالت انتخاب‌شده را نمایش می‌دهد."],
        [Keys.category.components.basic.layoutCreator.examples.render.name, "حالت رندر"],
        [Keys.category.components.basic.layoutCreator.examples.render.description, "دو ستون Input را بدون ابزارهای ویرایش نمایش می‌دهد."],
        [Keys.category.components.basic.layoutCreator.examples.edit.name, "حالت ویرایش"],
        [Keys.category.components.basic.layoutCreator.examples.edit.description, "دو ستون Input قابل‌ویرایش و گزینهٔ افزودن ستون را نمایش می‌دهد."],
        [Keys.category.components.basic.layoutCreator.examples.allowedComponents.name, "کامپوننت‌های مجاز"],
        [Keys.category.components.basic.layoutCreator.examples.allowedComponents.description, "پنجره افزودن ستون را با گزینه‌های محدود به Input و Button نمایش می‌دهد."],

        /// Components -> Basic -> Styles
        [Keys.category.components.basic.styles.groups.margin.name, "حاشیه"],
        [Keys.category.components.basic.styles.groups.margin.description, "حاشیهٔ بالا، راست، پایین و چپ را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.groups.padding.name, "فاصلهٔ داخلی"],
        [Keys.category.components.basic.styles.groups.padding.description, "فاصلهٔ داخلی بالا، راست، پایین و چپ را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.groups.border.name, "کادر"],
        [Keys.category.components.basic.styles.groups.border.description, "هر ضلع کادر را با اندازهٔ استاندارد، عدد و واحد، یا CSS دلخواه تنظیم می‌کند."],
        [Keys.category.components.basic.styles.groups.borderRadius.name, "گردی گوشه‌ها"],
        [Keys.category.components.basic.styles.groups.borderRadius.description, "گردی هر گوشه را با اندازهٔ استاندارد، عدد و واحد، یا CSS دلخواه تنظیم می‌کند."],
        [Keys.category.components.basic.styles.groups.colors.name, "رنگ‌ها"],
        [Keys.category.components.basic.styles.groups.colors.description, "رنگ پس‌زمینه و متن را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.groups.elementSize.name, "اندازهٔ عنصر"],
        [Keys.category.components.basic.styles.groups.elementSize.description, "ارتفاع و عرض عنصر را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.groups.text.name, "متن"],
        [Keys.category.components.basic.styles.groups.text.description, "استایل‌های متن را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.groups.height.name, "ارتفاع"],
        [Keys.category.components.basic.styles.groups.height.description, "ارتفاع را با اندازهٔ استاندارد، عدد و واحد، یا CSS دلخواه تنظیم می‌کند."],
        [Keys.category.components.basic.styles.groups.width.name, "عرض"],
        [Keys.category.components.basic.styles.groups.width.description, "عرض را با اندازهٔ استاندارد، عدد و واحد، یا CSS دلخواه تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.marginTop.name, "حاشیهٔ بالا"],
        [Keys.category.components.basic.styles.props.marginTop.description, "اندازهٔ حاشیهٔ بالا را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.marginRight.name, "حاشیهٔ راست"],
        [Keys.category.components.basic.styles.props.marginRight.description, "اندازهٔ حاشیهٔ راست را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.marginBottom.name, "حاشیهٔ پایین"],
        [Keys.category.components.basic.styles.props.marginBottom.description, "اندازهٔ حاشیهٔ پایین را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.marginLeft.name, "حاشیهٔ چپ"],
        [Keys.category.components.basic.styles.props.marginLeft.description, "اندازهٔ حاشیهٔ چپ را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.marginSize.name, "اندازهٔ استاندارد"],
        [Keys.category.components.basic.styles.props.marginNumberUnit.name, "عدد و واحد"],
        [Keys.category.components.basic.styles.props.marginCustom.name, "CSS دلخواه"],
        [Keys.category.components.basic.styles.props.paddingTop.name, "فاصلهٔ داخلی بالا"],
        [Keys.category.components.basic.styles.props.paddingTop.description, "اندازهٔ فاصلهٔ داخلی بالا را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.paddingRight.name, "فاصلهٔ داخلی راست"],
        [Keys.category.components.basic.styles.props.paddingRight.description, "اندازهٔ فاصلهٔ داخلی راست را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.paddingBottom.name, "فاصلهٔ داخلی پایین"],
        [Keys.category.components.basic.styles.props.paddingBottom.description, "اندازهٔ فاصلهٔ داخلی پایین را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.paddingLeft.name, "فاصلهٔ داخلی چپ"],
        [Keys.category.components.basic.styles.props.paddingLeft.description, "اندازهٔ فاصلهٔ داخلی چپ را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.paddingSize.name, "اندازهٔ استاندارد"],
        [Keys.category.components.basic.styles.props.paddingNumberUnit.name, "عدد و واحد"],
        [Keys.category.components.basic.styles.props.paddingCustom.name, "CSS دلخواه"],
        [Keys.category.components.basic.styles.props.borderRadiusTopLeft.name, "گردی گوشهٔ بالا چپ"],
        [Keys.category.components.basic.styles.props.borderRadiusTopLeft.description, "گردی گوشهٔ بالا چپ را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.borderRadiusTopRight.name, "گردی گوشهٔ بالا راست"],
        [Keys.category.components.basic.styles.props.borderRadiusTopRight.description, "گردی گوشهٔ بالا راست را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.borderRadiusBottomRight.name, "گردی گوشهٔ پایین راست"],
        [Keys.category.components.basic.styles.props.borderRadiusBottomRight.description, "گردی گوشهٔ پایین راست را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.borderRadiusBottomLeft.name, "گردی گوشهٔ پایین چپ"],
        [Keys.category.components.basic.styles.props.borderRadiusBottomLeft.description, "گردی گوشهٔ پایین چپ را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.borderRadiusSize.name, "اندازهٔ استاندارد"],
        [Keys.category.components.basic.styles.props.borderRadiusNumberUnit.name, "عدد و واحد"],
        [Keys.category.components.basic.styles.props.borderRadiusCustom.name, "CSS دلخواه"],
        [Keys.category.components.basic.styles.props.heightSize.name, "اندازهٔ استاندارد"],
        [Keys.category.components.basic.styles.props.heightNumberUnit.name, "عدد و واحد"],
        [Keys.category.components.basic.styles.props.heightCustom.name, "CSS دلخواه"],
        [Keys.category.components.basic.styles.props.widthSize.name, "اندازهٔ استاندارد"],
        [Keys.category.components.basic.styles.props.widthNumberUnit.name, "عدد و واحد"],
        [Keys.category.components.basic.styles.props.widthCustom.name, "CSS دلخواه"],
        [Keys.category.components.basic.styles.props.fontSize.name, "اندازهٔ قلم"],
        [Keys.category.components.basic.styles.props.fontSize.description, "اندازهٔ قلم متن را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.fontSizeSize.name, "اندازهٔ استاندارد"],
        [Keys.category.components.basic.styles.props.fontSizeNumberUnit.name, "عدد و واحد"],
        [Keys.category.components.basic.styles.props.fontSizeCustom.name, "CSS دلخواه"],
        [Keys.category.components.basic.styles.props.lineHeight.name, "فاصلهٔ خطوط"],
        [Keys.category.components.basic.styles.props.lineHeight.description, "ارتفاع خطوط متن را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.lineHeightSize.name, "اندازهٔ استاندارد"],
        [Keys.category.components.basic.styles.props.lineHeightNumberUnit.name, "عدد و واحد"],
        [Keys.category.components.basic.styles.props.lineHeightCustom.name, "CSS دلخواه"],
        [Keys.category.components.basic.styles.props.textAlign.name, "تراز متن"],
        [Keys.category.components.basic.styles.props.textAlign.description, "تراز متن پیش‌نمایش را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.fontWeight.name, "وزن قلم"],
        [Keys.category.components.basic.styles.props.fontWeight.description, "ضخامت متن پیش‌نمایش را انتخاب می‌کند."],
        [Keys.category.components.basic.styles.props.textDecoration.name, "تزیین متن"],
        [Keys.category.components.basic.styles.props.textDecoration.description, "تزیین متن پیش‌نمایش را انتخاب می‌کند."],
        [Keys.category.components.basic.styles.props.textTransform.name, "تغییر حالت حروف"],
        [Keys.category.components.basic.styles.props.textTransform.description, "حالت حروف متن پیش‌نمایش را انتخاب می‌کند."],
        [Keys.category.components.basic.styles.props.backgroundColor.name, "رنگ پس‌زمینه"],
        [Keys.category.components.basic.styles.props.backgroundColor.description, "رنگ پس‌زمینهٔ پیش‌نمایش را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.textColor.name, "رنگ متن"],
        [Keys.category.components.basic.styles.props.textColor.description, "رنگ متن پیش‌نمایش را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.styleGroups.name, "ویژگی‌های استایل"],
        [Keys.category.components.basic.styles.props.styleGroups.description, "ویژگی‌های CSS برای نمایش در گروه‌های استاندارد استایل را انتخاب می‌کند."],
        [Keys.category.components.basic.styles.props.value.name, "مقدارهای استایل"],
        [Keys.category.components.basic.styles.props.value.description, "مقدارها را با نام ویژگی CSS تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.borderTop.name, "کادر بالا"],
        [Keys.category.components.basic.styles.props.borderTop.description, "ضخامت کادر بالا را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.borderRight.name, "کادر راست"],
        [Keys.category.components.basic.styles.props.borderRight.description, "ضخامت کادر راست را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.borderBottom.name, "کادر پایین"],
        [Keys.category.components.basic.styles.props.borderBottom.description, "ضخامت کادر پایین را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.borderLeft.name, "کادر چپ"],
        [Keys.category.components.basic.styles.props.borderLeft.description, "ضخامت کادر چپ را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.borderTopColor.name, "رنگ کادر بالا"],
        [Keys.category.components.basic.styles.props.borderTopColor.description, "رنگ کادر بالا را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.borderRightColor.name, "رنگ کادر راست"],
        [Keys.category.components.basic.styles.props.borderRightColor.description, "رنگ کادر راست را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.borderBottomColor.name, "رنگ کادر پایین"],
        [Keys.category.components.basic.styles.props.borderBottomColor.description, "رنگ کادر پایین را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.borderLeftColor.name, "رنگ کادر چپ"],
        [Keys.category.components.basic.styles.props.borderLeftColor.description, "رنگ کادر چپ را تنظیم می‌کند."],
        [Keys.category.components.basic.styles.props.borderTopStyle.name, "نوع کادر بالا"],
        [Keys.category.components.basic.styles.props.borderTopStyle.description, "نوع خط کادر بالا را انتخاب می‌کند."],
        [Keys.category.components.basic.styles.props.borderRightStyle.name, "نوع کادر راست"],
        [Keys.category.components.basic.styles.props.borderRightStyle.description, "نوع خط کادر راست را انتخاب می‌کند."],
        [Keys.category.components.basic.styles.props.borderBottomStyle.name, "نوع کادر پایین"],
        [Keys.category.components.basic.styles.props.borderBottomStyle.description, "نوع خط کادر پایین را انتخاب می‌کند."],
        [Keys.category.components.basic.styles.props.borderLeftStyle.name, "نوع کادر چپ"],
        [Keys.category.components.basic.styles.props.borderLeftStyle.description, "نوع خط کادر چپ را انتخاب می‌کند."],
        [Keys.category.components.basic.styles.props.borderSize.name, "اندازهٔ استاندارد"],
        [Keys.category.components.basic.styles.props.borderNumberUnit.name, "عدد و واحد"],
        [Keys.category.components.basic.styles.props.borderCustom.name, "CSS دلخواه"],
        [Keys.category.components.basic.styles.schemas.styles.name, "پیش‌نمایش استایل"],
        [Keys.category.components.basic.styles.schemas.styles.description, "گروه‌های استاندارد استایل و نتیجهٔ آن‌ها را روی Hello World نمایش می‌دهد."],
        [Keys.category.components.basic.styles.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.basic.styles.examples.default.description, "کنترل‌های حاشیه، فاصلهٔ داخلی، کادر، گردی گوشه‌ها، ارتفاع و عرض را همراه پیش‌نمایش Hello World نمایش می‌دهد."],

        /// Components -> Basic -> Page Setting
        [Keys.category.components.basic.pageSetting.name, "تنظیمات صفحه"],
        [Keys.category.components.basic.pageSetting.description, "پنل تنظیمات متحرکی که در کنار صفحهٔ جاری فضای مستقل دارد."],
        [Keys.category.components.basic.pageSetting.props.content.name, "محتوا"],
        [Keys.category.components.basic.pageSetting.props.content.description, "محتوایی که در نوار کناری تنظیمات صفحه نمایش داده می‌شود."],
        [Keys.category.components.basic.pageSetting.props.contentScrollY.name, "اسکرول عمودی محتوا"],
        [Keys.category.components.basic.pageSetting.props.contentScrollY.description, "اسکرول عمودی محتوای نوار تنظیمات را فعال می‌کند."],
        [Keys.category.components.basic.pageSetting.props.sidebarWidth.name, "عرض نوار کناری"],
        [Keys.category.components.basic.pageSetting.props.sidebarWidth.description, "عرض پنل تنظیمات هنگام باز بودن."],
        [Keys.category.components.basic.pageSetting.props.sidebarIsOpen.name, "نوار کناری باز باشد"],
        [Keys.category.components.basic.pageSetting.props.sidebarIsOpen.description, "تعیین می‌کند نوار تنظیمات در ابتدا باز نمایش داده شود یا بسته."],
        [Keys.category.components.basic.pageSetting.props.sidebarHasOpenIcon.name, "نمایش دکمهٔ باز کردن"],
        [Keys.category.components.basic.pageSetting.props.sidebarHasOpenIcon.description, "تعیین می‌کند دکمهٔ باز کردن نوار کناری نمایش داده شود یا نه."],
        [Keys.category.components.basic.pageSetting.schemas.root.name, "نوار تنظیمات صفحه"],
        [Keys.category.components.basic.pageSetting.schemas.root.description, "پنل تنظیمات متحرک که در ناحیهٔ تنظیمات صفحه نمایش داده می‌شود."],
        [Keys.category.components.basic.pageSetting.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.basic.pageSetting.examples.default.description, "نمایش تنظیمات کنار صفحهٔ جاری؛ با باز شدن پنل، عرض صفحه کاهش می‌یابد."],

        /// Components -> Basic -> Schemas -> component
        [
            Keys.category.components.basic.schemas.component.name,
            "کامپوننت"
        ],
        [
            Keys.category.components.basic.schemas.component.description,
            "لایه خارجی کامپوننت با RTL و کلاس‌ها و استایل‌ها"
        ],
        /// Components -> Basic -> Schemas -> structure
        [
            Keys.category.components.basic.schemas.structure.name,
            "ساختار"
        ],
        [
            Keys.category.components.basic.schemas.structure.description,
            "لایه داخلی ساختار با نمایش/مخفی و کلاس‌ها و استایل‌های ساختار"
        ],

        /// Components -> Basic -> Examples -> default
        [
            Keys.category.components.basic.examples.default.name,
            "پیش‌فرض"
        ],
        [
            Keys.category.components.basic.examples.default.description,
            "ساختار پایه بدون محتوا"
        ],

        /// Components -> Basic -> Examples -> withContent
        [
            Keys.category.components.basic.examples.withContent.name,
            "با محتوا"
        ],
        [
            Keys.category.components.basic.examples.withContent.description,
            "ساختار با محتوای داخلی تزریق‌شده"
        ],

        /// Components -> Basic -> Examples -> hidden
        [
            Keys.category.components.basic.examples.hidden.name,
            "مخفی"
        ],
        [
            Keys.category.components.basic.examples.hidden.description,
            "ساختار با prop_show = false (مخفی)"
        ],

        /// Components -> Contents subcategories
        [Keys.category.components.contents.messages.name, "پیام‌ها"],
        [Keys.category.components.contents.messages.description, "کامپوننت‌های نمایش پیام و هشدار"],
        [Keys.category.components.contents.breadcrumb.name, "مسیر راهنما"],
        [Keys.category.components.contents.breadcrumb.description, "کامپوننت‌های نمایش مسیر و مراحل ناوبری"],
        [Keys.category.components.contents.titles.name, "عنوان‌ها"],
        [Keys.category.components.contents.titles.description, "کامپوننت‌های عنوان و بنر تزئینی"],
        [Keys.category.components.contents.pageInit.name, "صفحه‌بندی"],
        [Keys.category.components.contents.pageInit.description, "کامپوننت‌های صفحه‌بندی و خلاصه‌ی صفحه"],
        [Keys.category.components.contents.qrCode.name, "کد QR"],
        [Keys.category.components.contents.qrCode.description, "کامپوننت‌های تولید و خواندن کد QR"],
        [Keys.category.components.contents.table.name, "جدول"],
        [Keys.category.components.contents.table.description, "کامپوننت‌های جدول و جدول واکنش‌گرا"],
        [Keys.category.components.contents.cards.name, "\u06a9\u0627\u0631\u062a\u200c\u0647\u0627"],
        [Keys.category.components.contents.cards.description, "\u06a9\u0627\u0645\u067e\u0648\u0646\u0646\u062a\u200c\u0647\u0627\u06cc \u0646\u0645\u0627\u06cc\u0634 \u06a9\u0627\u0631\u062a\u06cc"],
        [Keys.category.components.contents.collapse.name, "\u06a9\u0627\u0645\u067e\u0648\u0646\u0646\u062a\u200c\u0647\u0627\u06cc \u0628\u0627\u0632\u0634\u0648\u0646\u062f\u0647"],
        [Keys.category.components.contents.collapse.description, "\u06a9\u0627\u0645\u067e\u0648\u0646\u0646\u062a\u200c\u0647\u0627\u06cc \u0645\u062d\u062a\u0648\u0627\u06cc \u0628\u0627\u0632 \u0648 \u0628\u0633\u062a\u0647\u200c\u0634\u0648\u0646\u062f\u0647"],

        [Keys.category.components.contents.windows.name, "\u067e\u0646\u062c\u0631\u0647\u200c\u0647\u0627"],
        [Keys.category.components.contents.windows.description, "\u06a9\u0627\u0645\u067e\u0648\u0646\u0646\u062a\u200c\u0647\u0627\u06cc \u067e\u0646\u062c\u0631\u0647 \u0648 \u062f\u06cc\u0627\u0644\u0648\u06af \u062a\u0627\u06cc\u06cc\u062f"],

        /// Components -> Contents
        [
            Keys.category.components.contents.name,
            "کامپوننت‌های محتوایی"
        ],
        [
            Keys.category.components.contents.description,
            "لیستی از کامپوننت‌های نمایش محتوا"
        ],

        /// Components -> Breadcrumb
        [Keys.category.components.breadcrumb.name, "مسیر راهنما"],
        [Keys.category.components.breadcrumb.description, "نمایش مسیر افقی و اسکرول‌پذیر با مشخص‌کردن مرحلهٔ فعال و امکان بازگشت."],
        [Keys.category.components.breadcrumb.backButtonLabel, "بازگشت"],
        [Keys.category.components.breadcrumb.props.breadcrumbs.name, "آیتم‌های مسیر"],
        [Keys.category.components.breadcrumb.props.breadcrumbs.description, "فهرست مرتب‌شده‌ای از آیتم‌ها با شناسه و عنوان نمایشی."],
        [Keys.category.components.breadcrumb.props.stepSelected.name, "مرحلهٔ انتخاب‌شده"],
        [Keys.category.components.breadcrumb.props.stepSelected.description, "شناسهٔ آیتمی که به‌صورت فعال نمایش داده می‌شود."],
        [Keys.category.components.breadcrumb.props.showBtn.name, "نمایش دکمهٔ بازگشت"],
        [Keys.category.components.breadcrumb.props.showBtn.description, "تعیین می‌کند دکمهٔ بازگشت رندر شود یا نه."],
        [Keys.category.components.breadcrumb.props.unactiveBreadcrumb.name, "پس‌زمینهٔ غیرفعال"],
        [Keys.category.components.breadcrumb.props.unactiveBreadcrumb.description, "رنگ پس‌زمینهٔ آیتم‌های غیرفعال مسیر."],
        [Keys.category.components.breadcrumb.props.colorUnactive.name, "رنگ متن غیرفعال"],
        [Keys.category.components.breadcrumb.props.colorUnactive.description, "رنگ متن آیتم‌های غیرفعال مسیر."],
        [Keys.category.components.breadcrumb.props.activeBreadcrumb.name, "پس‌زمینهٔ فعال"],
        [Keys.category.components.breadcrumb.props.activeBreadcrumb.description, "رنگ پس‌زمینهٔ آیتم فعال مسیر."],
        [Keys.category.components.breadcrumb.props.colorActive.name, "رنگ متن فعال"],
        [Keys.category.components.breadcrumb.props.colorActive.description, "رنگ متن آیتم فعال مسیر."],
        [Keys.category.components.breadcrumb.schemas.scroller.name, "اسکرولر مسیر"],
        [Keys.category.components.breadcrumb.schemas.scroller.description, "بخش اصلی اسکرول‌پذیر شامل دکمهٔ بازگشت و آیتم‌های مسیر."],
        [Keys.category.components.breadcrumb.schemas.backButton.name, "دکمهٔ بازگشت"],
        [Keys.category.components.breadcrumb.schemas.backButton.description, "دکمهٔ اختیاری بازگشت با آیکون متناسب با جهت زبان."],
        [Keys.category.components.breadcrumb.schemas.breadcrumbs.name, "فهرست مسیر"],
        [Keys.category.components.breadcrumb.schemas.breadcrumbs.description, "فهرست افقی آیتم‌های مسیر."],
        [Keys.category.components.breadcrumb.schemas.breadcrumbItem.name, "آیتم مسیر"],
        [Keys.category.components.breadcrumb.schemas.breadcrumbItem.description, "یک آیتم قابل انتخاب در مسیر راهنما."],
        [Keys.category.components.breadcrumb.methods.selectBreadcrumb.name, "انتخاب آیتم مسیر"],
        [Keys.category.components.breadcrumb.methods.selectBreadcrumb.description, "با آیتم انتخاب‌شدهٔ مسیر فراخوانی می‌شود."],
        [Keys.category.components.breadcrumb.methods.back.name, "بازگشت"],
        [Keys.category.components.breadcrumb.methods.back.description, "با شناسهٔ مرحلهٔ انتخاب‌شدهٔ فعلی فراخوانی می‌شود."],
        [Keys.category.components.breadcrumb.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.breadcrumb.examples.default.description, "مسیر راهنما با مرحلهٔ میانی فعال."],
        [Keys.category.components.breadcrumb.examples.withBackButton.name, "همراه دکمهٔ بازگشت"],
        [Keys.category.components.breadcrumb.examples.withBackButton.description, "مسیر راهنما با دکمهٔ بازگشت فعال."],

        /// Components -> BreadcrumbWithArrow
        [Keys.category.components.breadcrumbWithArrow.name, "مسیر راهنمای پیکانی"],
        [Keys.category.components.breadcrumbWithArrow.description, "مسیر راهنمای SVG واکنش‌گرا با مراحل پیکانی در نمایش عریض و نشانگرهای متصل در نمایش باریک."],
        [Keys.category.components.breadcrumbWithArrow.props.breadcrumbs.name, "مرحله‌ها"],
        [Keys.category.components.breadcrumbWithArrow.props.breadcrumbs.description, "فهرست مرتب‌شدهٔ مرحله‌ها؛ هر مرحله عنوان دارد و شیء اصلی در callback برگردانده می‌شود."],
        [Keys.category.components.breadcrumbWithArrow.props.stepSelected.name, "اندیس مرحلهٔ انتخاب‌شده"],
        [Keys.category.components.breadcrumbWithArrow.props.stepSelected.description, "آخرین اندیس فعال با مبنای صفر؛ مرحله‌های قبل از آن نیز تکمیل‌شده‌اند."],
        [Keys.category.components.breadcrumbWithArrow.props.side.name, "عرض لبهٔ پیکان"],
        [Keys.category.components.breadcrumbWithArrow.props.side.description, "عرض بخش مورب هر پیکان در نمایش عریض، بر اساس واحد SVG."],
        [Keys.category.components.breadcrumbWithArrow.props.length.name, "طول مرحله"],
        [Keys.category.components.breadcrumbWithArrow.props.length.description, "طول بخش مستقیم هر پیکان در نمایش عریض، بر اساس واحد SVG."],
        [Keys.category.components.breadcrumbWithArrow.props.gap.name, "فاصلهٔ مرحله‌ها"],
        [Keys.category.components.breadcrumbWithArrow.props.gap.description, "فاصلهٔ بین پیکان‌ها در نمایش عریض، بر اساس واحد SVG."],
        [Keys.category.components.breadcrumbWithArrow.props.height.name, "ارتفاع مرحله"],
        [Keys.category.components.breadcrumbWithArrow.props.height.description, "ارتفاع پایه برای محاسبهٔ ارتفاع مرحله‌های SVG."],
        [Keys.category.components.breadcrumbWithArrow.props.marginMinPerent.name, "حداقل حاشیهٔ کناری"],
        [Keys.category.components.breadcrumbWithArrow.props.marginMinPerent.description, "حداقل حاشیهٔ کناری در نمایش باریک، به‌صورت درصدی از عرض موجود."],
        [Keys.category.components.breadcrumbWithArrow.props.unactiveBreadcrumb.name, "پس‌زمینهٔ مرحلهٔ غیرفعال"],
        [Keys.category.components.breadcrumbWithArrow.props.unactiveBreadcrumb.description, "رنگ پس‌زمینهٔ مرحله‌های پس از اندیس انتخاب‌شده."],
        [Keys.category.components.breadcrumbWithArrow.props.colorUnactive.name, "متن مرحلهٔ غیرفعال"],
        [Keys.category.components.breadcrumbWithArrow.props.colorUnactive.description, "رنگ متن و نشانگر با حفظ نگاشت فعال/غیرفعال نسخهٔ قدیمی."],
        [Keys.category.components.breadcrumbWithArrow.props.activeBreadcrumb.name, "پس‌زمینهٔ مرحلهٔ فعال"],
        [Keys.category.components.breadcrumbWithArrow.props.activeBreadcrumb.description, "رنگ پس‌زمینهٔ مرحله‌های تا اندیس انتخاب‌شده."],
        [Keys.category.components.breadcrumbWithArrow.props.colorActive.name, "متن مرحلهٔ فعال"],
        [Keys.category.components.breadcrumbWithArrow.props.colorActive.description, "رنگ متن و نشانگر با حفظ نگاشت فعال/غیرفعال نسخهٔ قدیمی."],
        [Keys.category.components.breadcrumbWithArrow.props.colorShadow.name, "رنگ سایه"],
        [Keys.category.components.breadcrumbWithArrow.props.colorShadow.description, "رنگ سایهٔ شکل‌های مرحله در SVG."],
        [Keys.category.components.breadcrumbWithArrow.schemas.root.name, "ظرف مسیر راهنما"],
        [Keys.category.components.breadcrumbWithArrow.schemas.root.description, "ظرف اسکرول‌پذیر برای SVG واکنش‌گرای مسیر راهنما."],
        [Keys.category.components.breadcrumbWithArrow.schemas.svg.name, "SVG واکنش‌گرا"],
        [Keys.category.components.breadcrumbWithArrow.schemas.svg.description, "بوم SVG که بین پیکان‌های عریض و نشانگرهای باریک تغییر می‌کند."],
        [Keys.category.components.breadcrumbWithArrow.schemas.step.name, "مرحلهٔ مسیر راهنما"],
        [Keys.category.components.breadcrumbWithArrow.schemas.step.description, "شکل انتخاب‌پذیر مرحله، عنوان و نشانگر تکمیل."],
        [Keys.category.components.breadcrumbWithArrow.methods.selectBreadcrumb.name, "انتخاب مرحله"],
        [Keys.category.components.breadcrumbWithArrow.methods.selectBreadcrumb.description, "با کلیک یا فعال‌سازی صفحه‌کلید، یک‌بار با شیء اصلی مرحله فراخوانی می‌شود."],
        [Keys.category.components.breadcrumbWithArrow.examples.default.name, "مراحل پیکانی"],
        [Keys.category.components.breadcrumbWithArrow.examples.default.description, "چهار مرحلهٔ SVG با انتخاب مرحلهٔ دوم."],
        [Keys.category.components.breadcrumbWithArrow.examples.responsive.name, "چیدمان واکنش‌گرا"],
        [Keys.category.components.breadcrumbWithArrow.examples.responsive.description, "با تغییر عرض ظرف، نمایش بین پیکان‌های عریض و نشانگرهای باریک جابه‌جا می‌شود."],

        /// Components -> BreadcrumbShadow
        [Keys.category.components.breadcrumbShadow.name, "مسیر راهنمای سایه‌دار"],
        [Keys.category.components.breadcrumbShadow.description, "نوار عنوان صفحه با آیتم‌های ناوبری روبانی و مثلث‌های لایه‌ای."],
        [Keys.category.components.breadcrumbShadow.props.pageTitle.name, "عنوان صفحه"],
        [Keys.category.components.breadcrumbShadow.props.pageTitle.description, "متنی که به‌عنوان عنوان صفحه نمایش داده می‌شود."],
        [Keys.category.components.breadcrumbShadow.props.pageNav.name, "آیتم‌های ناوبری"],
        [Keys.category.components.breadcrumbShadow.props.pageNav.description, "فهرست مرتب آیتم‌ها؛ هر آیتم نام پایدار و عنوان نمایشی دارد."],
        [Keys.category.components.breadcrumbShadow.props.colorNav.name, "رنگ متن ناوبری"],
        [Keys.category.components.breadcrumbShadow.props.colorNav.description, "رنگ متن و لایهٔ بیرونی مثلث آیتم‌های ناوبری."],
        [Keys.category.components.breadcrumbShadow.props.backgroundColorNav.name, "پس‌زمینهٔ ناوبری"],
        [Keys.category.components.breadcrumbShadow.props.backgroundColorNav.description, "رنگ پس‌زمینه و لایهٔ داخلی مثلث آیتم‌های ناوبری."],
        [Keys.category.components.breadcrumbShadow.props.colorHeader.name, "رنگ عنوان"],
        [Keys.category.components.breadcrumbShadow.props.colorHeader.description, "رنگ متن عنوان صفحه."],
        [Keys.category.components.breadcrumbShadow.props.backgroundColorRoot.name, "پس‌زمینهٔ سربرگ"],
        [Keys.category.components.breadcrumbShadow.props.backgroundColorRoot.description, "رنگ پس‌زمینهٔ ریشهٔ سربرگ مسیر راهنما."],
        [Keys.category.components.breadcrumbShadow.props.backIconPrimaryColor.name, "رنگ اصلی آیکون بازگشت"],
        [Keys.category.components.breadcrumbShadow.props.backIconPrimaryColor.description, "رنگ اصلی آیکون بازگشت."],
        [Keys.category.components.breadcrumbShadow.props.backIconSecondaryColor.name, "رنگ ثانویهٔ آیکون بازگشت"],
        [Keys.category.components.breadcrumbShadow.props.backIconSecondaryColor.description, "رنگ ثانویهٔ آیکون بازگشت."],
        [Keys.category.components.breadcrumbShadow.props.hasDivider.name, "نمایش جداکننده"],
        [Keys.category.components.breadcrumbShadow.props.hasDivider.description, "نمایش خط جداکننده کنار بخش عنوان."],
        [Keys.category.components.breadcrumbShadow.props.widthTitle.name, "عرض بخش عنوان"],
        [Keys.category.components.breadcrumbShadow.props.widthTitle.description, "سهمی از عرض نوار که به عنوان صفحه اختصاص دارد."],
        [Keys.category.components.breadcrumbShadow.props.hideNavigationBelow.name, "نقطهٔ شکست ناوبری"],
        [Keys.category.components.breadcrumbShadow.props.hideNavigationBelow.description, "در این عرض یا کمتر، نوار ناوبری پنهان می‌شود؛ بر حسب پیکسل."],
        [Keys.category.components.breadcrumbShadow.props.size.name, "اندازه"],
        [Keys.category.components.breadcrumbShadow.props.size.description, "اندازهٔ سیستم برای ارتفاع روبان، فاصله‌ها و تایپوگرافی."],
        [Keys.category.components.breadcrumbShadow.schemas.root.name, "نوار مسیر راهنمای سایه‌دار"],
        [Keys.category.components.breadcrumbShadow.schemas.root.description, "ردیف عنوان صفحه و نوار ناوبری."],
        [Keys.category.components.breadcrumbShadow.schemas.title.name, "عنوان صفحه"],
        [Keys.category.components.breadcrumbShadow.schemas.title.description, "بخش واکنش‌گرای عنوان صفحه."],
        [Keys.category.components.breadcrumbShadow.schemas.navigation.name, "ناوبری"],
        [Keys.category.components.breadcrumbShadow.schemas.navigation.description, "نوار روبانی که در نمایشگر باریک پنهان می‌شود."],
        [Keys.category.components.breadcrumbShadow.schemas.navigationItem.name, "آیتم ناوبری"],
        [Keys.category.components.breadcrumbShadow.schemas.navigationItem.description, "آیتم روبانی قابل کلیک با لبهٔ مثلثی دولایه."],
        [Keys.category.components.breadcrumbShadow.methods.selectItem.name, "انتخاب آیتم ناوبری"],
        [Keys.category.components.breadcrumbShadow.methods.selectItem.description, "با نام و شیء اصلی آیتم انتخاب‌شده فراخوانی می‌شود."],
        [Keys.category.components.breadcrumbShadow.examples.default.name, "فقط عنوان"],
        [Keys.category.components.breadcrumbShadow.examples.default.description, "عنوان صفحه بدون آیتم ناوبری."],
        [Keys.category.components.breadcrumbShadow.examples.navigation.name, "عنوان همراه ناوبری"],
        [Keys.category.components.breadcrumbShadow.examples.navigation.description, "عنوان صفحه همراه دو آیتم روبانی قابل انتخاب."],
        [Keys.category.components.breadcrumbShadow.examples.withoutBackButton.name, "ناوبری بدون دکمه بازگشت"],
        [Keys.category.components.breadcrumbShadow.examples.withoutBackButton.description, "عنوان صفحه همراه آیتم‌های ناوبری و بدون دکمه بازگشت."],

        /// Components -> Pages -> Header -> PageHeader
        [Keys.category.components.pages.name, "کامپوننت‌های صفحات"],
        [Keys.category.components.pages.description, "کامپوننت‌های مورد استفاده در چیدمان سطح صفحه."],
        [Keys.category.components.pages.header.name, "سربرگ"],
        [Keys.category.components.pages.header.description, "کامپوننت‌های سربرگ صفحه."],
        [Keys.category.components.pages.sections.name, "بخش‌ها"],
        [Keys.category.components.pages.sections.description, "کامپوننت‌های بخش‌های صفحه."],
        [Keys.category.components.pageHeader.name, "سربرگ صفحه"],
        [Keys.category.components.pageHeader.description, "سربرگ واکنش‌گرا با ناوبری مسیر راهنما و منوی عملیات درختی."],
        [Keys.category.components.pageHeader.props.size.name, "اندازه"],
        [Keys.category.components.pageHeader.props.size.description, "بازنویسی اختیاری اندازه؛ مقدار null از اندازهٔ سیستم استفاده می‌کند."],
        [Keys.category.components.pageHeader.props.backgroundForm.name, "پس‌زمینهٔ سربرگ"],
        [Keys.category.components.pageHeader.props.backgroundForm.description, "رنگ پس‌زمینهٔ فرم سربرگ صفحه."],
        [Keys.category.components.pageHeader.props.formClass.name, "کلاس‌های فرم"],
        [Keys.category.components.pageHeader.props.formClass.description, "کلاس‌های اضافی فرم سربرگ."],
        [Keys.category.components.pageHeader.props.formStyles.name, "استایل‌های فرم"],
        [Keys.category.components.pageHeader.props.formStyles.description, "استایل‌های درون‌خطی اضافی فرم سربرگ."],
        [Keys.category.components.pageHeader.props.colorIconPrimary.name, "رنگ اصلی آیکون"],
        [Keys.category.components.pageHeader.props.colorIconPrimary.description, "رنگ اصلی جایگزین برای آیکون بازگشت و آیکون‌های منو."],
        [Keys.category.components.pageHeader.props.colorIconSecondary.name, "رنگ ثانویهٔ آیکون"],
        [Keys.category.components.pageHeader.props.colorIconSecondary.description, "رنگ ثانویهٔ جایگزین برای آیکون بازگشت و آیکون‌های منو."],
        [Keys.category.components.pageHeader.props.hasIconBack.name, "نمایش آیکون بازگشت"],
        [Keys.category.components.pageHeader.props.hasIconBack.description, "مقدار جایگزین سازگار با نسخهٔ قدیمی برای آیکون بازگشت و جداکنندهٔ عنوان."],
        [Keys.category.components.pageHeader.props.pageTitle.name, "عنوان صفحه"],
        [Keys.category.components.pageHeader.props.pageTitle.description, "متنی که به‌عنوان عنوان صفحه نمایش داده می‌شود."],
        [Keys.category.components.pageHeader.props.pageNav.name, "آیتم‌های ناوبری"],
        [Keys.category.components.pageHeader.props.pageNav.description, "فهرست مرتب آیتم‌های مسیر راهنما شامل نام و عنوان."],
        [Keys.category.components.pageHeader.props.colorNav.name, "رنگ متن ناوبری"],
        [Keys.category.components.pageHeader.props.colorNav.description, "رنگ متن آیتم‌های ناوبری."],
        [Keys.category.components.pageHeader.props.backgroundColorNav.name, "پس‌زمینهٔ ناوبری"],
        [Keys.category.components.pageHeader.props.backgroundColorNav.description, "رنگ پس‌زمینهٔ آیتم‌های ناوبری."],
        [Keys.category.components.pageHeader.props.colorHeader.name, "رنگ عنوان"],
        [Keys.category.components.pageHeader.props.colorHeader.description, "رنگ متن عنوان صفحه."],
        [Keys.category.components.pageHeader.props.optionsList.name, "آیتم‌های منو"],
        [Keys.category.components.pageHeader.props.optionsList.description, "آیتم‌های درختی منو؛ در صورت تعیین menuItems، آن مقدار اولویت دارد."],
        [Keys.category.components.pageHeader.props.hasBtnBack.name, "نمایش دکمهٔ بازگشت"],
        [Keys.category.components.pageHeader.props.hasBtnBack.description, "در صورت تعیین، نمایش آیکون بازگشت قدیمی را بازنویسی می‌کند."],
        [Keys.category.components.pageHeader.props.hasDivider.name, "نمایش جداکنندهٔ عنوان"],
        [Keys.category.components.pageHeader.props.hasDivider.description, "در صورت تعیین، نمایش جداکنندهٔ قدیمی را بازنویسی می‌کند."],
        [Keys.category.components.pageHeader.props.widthTitle.name, "عرض محدودهٔ عنوان"],
        [Keys.category.components.pageHeader.props.widthTitle.description, "عرض اختصاص‌یافته به بخش عنوان."],
        [Keys.category.components.pageHeader.props.hideNavigationBelow.name, "نقطهٔ شکست ناوبری"],
        [Keys.category.components.pageHeader.props.hideNavigationBelow.description, "ناوبری در این عرض یا کمتر پنهان می‌شود؛ بر حسب پیکسل."],
        [Keys.category.components.pageHeader.props.backgroundColorRoot.name, "پس‌زمینهٔ مسیر راهنما"],
        [Keys.category.components.pageHeader.props.backgroundColorRoot.description, "رنگ پس‌زمینهٔ سربرگ مسیر راهنما را بازنویسی می‌کند."],
        [Keys.category.components.pageHeader.props.backIconPrimaryColor.name, "رنگ اصلی آیکون بازگشت"],
        [Keys.category.components.pageHeader.props.backIconPrimaryColor.description, "رنگ اصلی آیکون بازگشت را بازنویسی می‌کند."],
        [Keys.category.components.pageHeader.props.backIconSecondaryColor.name, "رنگ ثانویهٔ آیکون بازگشت"],
        [Keys.category.components.pageHeader.props.backIconSecondaryColor.description, "رنگ ثانویهٔ آیکون بازگشت را بازنویسی می‌کند."],
        [Keys.category.components.pageHeader.props.menuOrientation.name, "جهت چیدمان منو"],
        [Keys.category.components.pageHeader.props.menuOrientation.description, "آیتم‌های سطح اول منو را افقی یا عمودی می‌چیند."],
        [Keys.category.components.pageHeader.props.menuDirection.name, "جهت منو"],
        [Keys.category.components.pageHeader.props.menuDirection.description, "جهت منوی عملیات درختی را تعیین می‌کند."],
        [Keys.category.components.pageHeader.props.menuItems.name, "بازنویسی آیتم‌های منو"],
        [Keys.category.components.pageHeader.props.menuItems.description, "وقتی null نباشد، جایگزین optionsList می‌شود."],
        [Keys.category.components.pageHeader.props.menuBackgroundColor.name, "پس‌زمینهٔ منو"],
        [Keys.category.components.pageHeader.props.menuBackgroundColor.description, "رنگ پس‌زمینهٔ منو و زیرمنوها را بازنویسی می‌کند."],
        [Keys.category.components.pageHeader.props.menuItemBackgroundColorHover.name, "پس‌زمینهٔ hover منو"],
        [Keys.category.components.pageHeader.props.menuItemBackgroundColorHover.description, "رنگ پس‌زمینهٔ آیتم منو هنگام hover."],
        [Keys.category.components.pageHeader.props.menuIconColor.name, "رنگ اصلی آیکون منو"],
        [Keys.category.components.pageHeader.props.menuIconColor.description, "رنگ اصلی آیکون‌های منو را بازنویسی می‌کند."],
        [Keys.category.components.pageHeader.props.menuIconSecondaryColor.name, "رنگ ثانویهٔ آیکون منو"],
        [Keys.category.components.pageHeader.props.menuIconSecondaryColor.description, "رنگ ثانویهٔ آیکون‌های منو را بازنویسی می‌کند."],
        [Keys.category.components.pageHeader.props.menuBorderRadius.name, "گردی گوشه‌های منو"],
        [Keys.category.components.pageHeader.props.menuBorderRadius.description, "شعاع گوشه‌های منو."],
        [Keys.category.components.pageHeader.props.menuBorderWidth.name, "عرض کادر منو"],
        [Keys.category.components.pageHeader.props.menuBorderWidth.description, "عرض کادر منو."],
        [Keys.category.components.pageHeader.props.menuBorder.name, "نمایش کادر منو"],
        [Keys.category.components.pageHeader.props.menuBorder.description, "نمایش کادر منو را کنترل می‌کند."],
        [Keys.category.components.pageHeader.schemas.root.name, "سربرگ صفحه"],
        [Keys.category.components.pageHeader.schemas.root.description, "پوشش اصلی سربرگ واکنش‌گرا."],
        [Keys.category.components.pageHeader.schemas.form.name, "فرم سربرگ"],
        [Keys.category.components.pageHeader.schemas.form.description, "ردیف انعطاف‌پذیر شامل مسیر راهنما و منوی عملیات."],
        [Keys.category.components.pageHeader.schemas.main.name, "بخش مسیر راهنما"],
        [Keys.category.components.pageHeader.schemas.main.description, "بخش اصلی میزبان ComponentBreadcrumbShadow."],
        [Keys.category.components.pageHeader.schemas.options.name, "بخش عملیات"],
        [Keys.category.components.pageHeader.schemas.options.description, "بخش انتهایی میزبان ComponentMenuMore."],
        [Keys.category.components.pageHeader.methods.back.name, "بازگشت"],
        [Keys.category.components.pageHeader.methods.back.description, "هنگام فعال‌سازی آیکون بازگشت فراخوانی می‌شود."],
        [Keys.category.components.pageHeader.methods.selectNavItem.name, "انتخاب آیتم ناوبری"],
        [Keys.category.components.pageHeader.methods.selectNavItem.description, "با آیتم انتخاب‌شدهٔ ناوبری فراخوانی می‌شود."],
        [Keys.category.components.pageHeader.methods.selectOption.name, "انتخاب گزینهٔ منو"],
        [Keys.category.components.pageHeader.methods.selectOption.description, "با نام عملیات و آیتم انتخاب‌شدهٔ منو فراخوانی می‌شود."],
        [Keys.category.components.pageHeader.examples.default.name, "سربرگ سادهٔ صفحه"],
        [Keys.category.components.pageHeader.examples.default.description, "عنوان صفحه و عملیات سربرگ."],
        [Keys.category.components.pageHeader.examples.navigation.name, "سربرگ همراه ناوبری"],
        [Keys.category.components.pageHeader.examples.navigation.description, "عنوان صفحه همراه آیتم‌های مسیر راهنما."],
        [Keys.category.components.pageHeader.examples.options.name, "سربرگ با عملیات تو‌در‌تو"],
        [Keys.category.components.pageHeader.examples.options.description, "سربرگ با گروه‌بندی گزینه‌ها و زیرمنوهای تو‌در‌تو."],
        [Keys.category.components.pageHeader.examples.withoutBack.name, "سربرگ بدون دکمهٔ بازگشت"],
        [Keys.category.components.pageHeader.examples.withoutBack.description, "سربرگ صفحه با ناوبری و عملیات، بدون آیکون بازگشت."],

        /// Components -> Inputs
        [
            Keys.category.components.inputs.name,
            "کامپوننت‌های ورودی"
        ],
        [
            Keys.category.components.inputs.description,
            "لیستی از کامپوننت‌های دریافت ورودی کاربر"
        ],

        /// Components -> InputCheckBox
        [
            Keys.category.components.inputCheckBox.name,
            "چک‌باکس ورودی"
        ],
        [
            Keys.category.components.inputCheckBox.description,
            "کامپوننت چک‌باکس با قابلیت انتخاب و غیرفعال‌سازی"
        ],
        [
            Keys.category.components.inputCheckBox.props.value.name,
            "مقدار"
        ],
        [
            Keys.category.components.inputCheckBox.props.value.description,
            "مقدار بولین چک‌باکس (انتخاب‌شده یا نه)"
        ],
        [
            Keys.category.components.inputCheckBox.props.isDisable.name,
            "غیرفعال"
        ],
        [
            Keys.category.components.inputCheckBox.props.isDisable.description,
            "آیا چک‌باکس غیرفعال است"
        ],
        [
            Keys.category.components.inputCheckBox.props.name.name,
            "نام"
        ],
        [
            Keys.category.components.inputCheckBox.props.name.description,
            "نام داخلی چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelShow.name,
            "نمایش برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelShow.description,
            "نمایش یا مخفی‌کردن برچسب چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelBackground.name,
            "پس‌زمینه برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelBackground.description,
            "رنگ پس‌زمینه برچسب چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelRadius.name,
            "شعاع برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelRadius.description,
            "شعاع گوشه‌های برچسب چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelMinWidth.name,
            "حداقل عرض برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelMinWidth.description,
            "حداقل عرض برچسب چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTitle.name,
            "عنوان برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTitle.description,
            "عنوان برچسب چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelFor.name,
            "اتصال برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelFor.description,
            "اتصال برچسب به input با for"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelStyle.name,
            "استایل برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelStyle.description,
            "استایل‌های CSS برچسب چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelClass.name,
            "کلاس برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelClass.description,
            "کلاس‌های CSS برچسب چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelColor.name,
            "رنگ برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelColor.description,
            "رنگ متن برچسب چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipIcon.name,
            "آیکون تول‌تیپ برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipIcon.description,
            "آیکون تول‌تیپ برچسب چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipDescription.name,
            "توضیحات برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipDescription.description,
            "توضیحات تول‌تیپ برچسب چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipBackground.name,
            "پس‌زمینه تول‌تیپ برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipBackground.description,
            "رنگ پس‌زمینه تول‌تیپ برچسب چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipColor.name,
            "رنگ تول‌تیپ برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipColor.description,
            "رنگ متن تول‌تیپ برچسب چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipPosition.name,
            "موقعیت تول‌تیپ برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipPosition.description,
            "موقعیت تول‌تیپ برچسب چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipDirection.name,
            "جهت تول‌تیپ برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.props.labelTooltipDirection.description,
            "جهت نمایش تول‌تیپ برچسب چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconClass.name,
            "کلاس کادر آیکون"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconClass.description,
            "کلاس‌های CSS کادر آیکون چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconStyles.name,
            "استایل کادر آیکون"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconStyles.description,
            "استایل‌های CSS کادر آیکون چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconColor_selected.name,
            "رنگ کادر انتخاب‌شده"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconColor_selected.description,
            "رنگ حاشیه کادر در حالت انتخاب‌شده"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconColor_unSelected.name,
            "رنگ کادر عدم انتخاب"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconColor_unSelected.description,
            "رنگ حاشیه کادر در حالت عدم انتخاب"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconColor_disable.name,
            "رنگ کادر غیرفعال"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconColor_disable.description,
            "رنگ حاشیه کادر در حالت غیرفعال"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconWidth.name,
            "عرض حاشیه کادر"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconWidth.description,
            "ضخامت حاشیه کادر آیکون"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconRadius.name,
            "شعاع کادر"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconRadius.description,
            "شعاع گوشه‌های کادر آیکون"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconOpacity.name,
            "شفافیت کادر"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconOpacity.description,
            "میزان شفافیت کادر آیکون"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconBackground_selected.name,
            "پس‌زمینه انتخاب‌شده"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconBackground_selected.description,
            "رنگ پس‌زمینه کادر در حالت انتخاب‌شده"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconBackground_unSelected.name,
            "پس‌زمینه عدم انتخاب"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconBackground_unSelected.description,
            "رنگ پس‌زمینه کادر در حالت عدم انتخاب"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconBackground_disable.name,
            "پس‌زمینه غیرفعال"
        ],
        [
            Keys.category.components.inputCheckBox.props.borderIconBackground_disable.description,
            "رنگ پس‌زمینه کادر در حالت غیرفعال"
        ],
        [
            Keys.category.components.inputCheckBox.props.icon.name,
            "آیکون"
        ],
        [
            Keys.category.components.inputCheckBox.props.icon.description,
            "آیکون نمایش داده شده در کادر چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconClass.name,
            "کلاس آیکون"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconClass.description,
            "کلاس‌های CSS آیکون"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconStyles.name,
            "استایل آیکون"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconStyles.description,
            "استایل‌های CSS آیکون"
        ],
        [
            Keys.category.components.inputCheckBox.props.title.name,
            "عنوان"
        ],
        [
            Keys.category.components.inputCheckBox.props.title.description,
            "متن عنوان چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleShow.name,
            "نمایش عنوان"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleShow.description,
            "آیا عنوان نمایش داده شود"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleClass.name,
            "کلاس عنوان"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleClass.description,
            "کلاس‌های CSS عنوان"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleStyles.name,
            "استایل عنوان"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleStyles.description,
            "استایل‌های CSS عنوان"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleColor_selected.name,
            "رنگ عنوان انتخاب‌شده"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleColor_selected.description,
            "رنگ عنوان در حالت انتخاب‌شده"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleColor_unSelected.name,
            "رنگ عنوان عدم انتخاب"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleColor_unSelected.description,
            "رنگ عنوان در حالت عدم انتخاب"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleColor_disable.name,
            "رنگ عنوان غیرفعال"
        ],
        [
            Keys.category.components.inputCheckBox.props.titleColor_disable.description,
            "رنگ عنوان در حالت غیرفعال"
        ],
        [
            Keys.category.components.inputCheckBox.props.listRules.name,
            "لیست قوانین"
        ],
        [
            Keys.category.components.inputCheckBox.props.listRules.description,
            "آرایه‌ای از قوانین اعتبارسنجی برای بررسی مقدار چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.props.msgRules.name,
            "پیام‌های سفارشی"
        ],
        [
            Keys.category.components.inputCheckBox.props.msgRules.description,
            "دیکشنری پیام‌های جایگزین برای قوانین"
        ],
        [
            Keys.category.components.inputCheckBox.props.validateSize.name,
            "اندازه اعتبارسنجی"
        ],
        [
            Keys.category.components.inputCheckBox.props.validateSize.description,
            "اندازه آیکون و فونت قوانین اعتبارسنجی"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconSuccess.name,
            "آیکون موفقیت"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconSuccess.description,
            "آیکون نمایش داده شده هنگان عبور موفق اعتبارسنجی"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconError.name,
            "آیکون خطا"
        ],
        [
            Keys.category.components.inputCheckBox.props.iconError.description,
            "آیکون نمایش داده شده هنگان شکست اعتبارسنجی"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.main.name,
            "بخش اصلی"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.main.description,
            "بخش اصلی چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.label.name,
            "برچسب"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.label.description,
            "بخش برچسب چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.mainIcon.name,
            "کادر آیکون"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.mainIcon.description,
            "کادر آیکون چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.mainIconCheckbox.name,
            "آیکون چک"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.mainIconCheckbox.description,
            "آیکون تیک داخل کادر"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.mainTitle.name,
            "عنوان"
        ],
        [
            Keys.category.components.inputCheckBox.schemas.mainTitle.description,
            "بخش عنوان چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.methods.click.description,
            "کالبک هنگام کلیک روی چک‌باکس"
        ],
        [
            Keys.category.components.inputCheckBox.examples.default.name,
            "پیش‌فرض"
        ],
        [
            Keys.category.components.inputCheckBox.examples.default.description,
            "نمایش یک چک‌باکس ساده"
        ],

        /// Components -> InputRadioBox
        [Keys.category.components.inputRadioBox.name, "رادیوباتن گزینه‌ای"],
        [Keys.category.components.inputRadioBox.description, "گروه انتخاب رادیویی با حالت عمودی یا افقی و اعتبارسنجی"],
        [Keys.category.components.inputRadioBox.props.name.name, "نام"],
        [Keys.category.components.inputRadioBox.props.name.description, "نام ارسالی همراه گزینه انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.props.title.name, "عنوان"],
        [Keys.category.components.inputRadioBox.props.title.description, "عنوان اعتبارسنجی مستقل از برچسب نمایشی"],
        [Keys.category.components.inputRadioBox.props.options.name, "گزینه‌ها"],
        [Keys.category.components.inputRadioBox.props.options.description, "گزینه‌ها با شناسه، عنوان و بدنه اختیاری"],
        [Keys.category.components.inputRadioBox.props.itemSelected.name, "گزینه انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.props.itemSelected.description, "شناسه گزینه انتخاب‌شده؛ مقدار Observable نیز پذیرفته می‌شود"],
        [Keys.category.components.inputRadioBox.props.direction.name, "جهت چیدمان"],
        [Keys.category.components.inputRadioBox.props.direction.description, "چیدمان عمودی یا افقی گزینه‌ها"],
        [Keys.category.components.inputRadioBox.props.firstCallback.name, "فراخوانی اولیه"],
        [Keys.category.components.inputRadioBox.props.firstCallback.description, "اجرای یک‌باره callback برای گزینه اولیه انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.props.borderIconClass.name, "کلاس کنترل"],
        [Keys.category.components.inputRadioBox.props.borderIconClass.description, "کلاس‌های قاب هر کنترل رادیویی"],
        [Keys.category.components.inputRadioBox.props.borderIconStyles.name, "استایل کنترل"],
        [Keys.category.components.inputRadioBox.props.borderIconStyles.description, "استایل درون‌خطی هر کنترل رادیویی"],
        [Keys.category.components.inputRadioBox.props.borderIconColorSelected.name, "رنگ قاب انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.props.borderIconColorSelected.description, "رنگ قاب کنترل در حالت انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.props.borderIconColorUnSelected.name, "رنگ قاب انتخاب‌نشده"],
        [Keys.category.components.inputRadioBox.props.borderIconColorUnSelected.description, "رنگ قاب کنترل در حالت انتخاب‌نشده"],
        [Keys.category.components.inputRadioBox.props.borderIconColorDisable.name, "رنگ قاب غیرفعال"],
        [Keys.category.components.inputRadioBox.props.borderIconColorDisable.description, "رنگ قاب کنترل در حالت غیرفعال"],
        [Keys.category.components.inputRadioBox.props.borderIconWidth.name, "ضخامت قاب کنترل"],
        [Keys.category.components.inputRadioBox.props.borderIconWidth.description, "ضخامت قاب کنترل رادیویی"],
        [Keys.category.components.inputRadioBox.props.borderIconRadius.name, "گردی قاب کنترل"],
        [Keys.category.components.inputRadioBox.props.borderIconRadius.description, "گردی قاب کنترل رادیویی"],
        [Keys.category.components.inputRadioBox.props.borderIconOpacity.name, "شفافیت کنترل"],
        [Keys.category.components.inputRadioBox.props.borderIconOpacity.description, "شفافیت کنترل رادیویی"],
        [Keys.category.components.inputRadioBox.props.borderIconBackgroundSelected.name, "پس‌زمینه انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.props.borderIconBackgroundSelected.description, "پس‌زمینه کنترل در حالت انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.props.borderIconBackgroundUnSelected.name, "پس‌زمینه انتخاب‌نشده"],
        [Keys.category.components.inputRadioBox.props.borderIconBackgroundUnSelected.description, "پس‌زمینه کنترل در حالت انتخاب‌نشده"],
        [Keys.category.components.inputRadioBox.props.borderIconBackgroundDisable.name, "پس‌زمینه غیرفعال"],
        [Keys.category.components.inputRadioBox.props.borderIconBackgroundDisable.description, "پس‌زمینه کنترل در حالت غیرفعال"],
        [Keys.category.components.inputRadioBox.props.icon.name, "آیکون انتخاب"],
        [Keys.category.components.inputRadioBox.props.icon.description, "آیکون داخل کنترل انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.props.iconClass.name, "کلاس آیکون"],
        [Keys.category.components.inputRadioBox.props.iconClass.description, "کلاس‌های آیکون انتخاب"],
        [Keys.category.components.inputRadioBox.props.iconStyles.name, "استایل آیکون"],
        [Keys.category.components.inputRadioBox.props.iconStyles.description, "استایل درون‌خطی آیکون انتخاب"],
        [Keys.category.components.inputRadioBox.props.titleShow.name, "نمایش عنوان گزینه"],
        [Keys.category.components.inputRadioBox.props.titleShow.description, "نمایش یا پنهان‌کردن عنوان گزینه‌ها"],
        [Keys.category.components.inputRadioBox.props.titleClass.name, "کلاس عنوان"],
        [Keys.category.components.inputRadioBox.props.titleClass.description, "کلاس‌های عنوان گزینه‌ها"],
        [Keys.category.components.inputRadioBox.props.titleStyles.name, "استایل عنوان"],
        [Keys.category.components.inputRadioBox.props.titleStyles.description, "استایل درون‌خطی عنوان گزینه‌ها"],
        [Keys.category.components.inputRadioBox.props.titleColorSelected.name, "رنگ عنوان انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.props.titleColorSelected.description, "رنگ عنوان گزینه انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.props.titleColorUnSelected.name, "رنگ عنوان انتخاب‌نشده"],
        [Keys.category.components.inputRadioBox.props.titleColorUnSelected.description, "رنگ عنوان گزینه‌های انتخاب‌نشده"],
        [Keys.category.components.inputRadioBox.props.titleColorDisable.name, "رنگ عنوان غیرفعال"],
        [Keys.category.components.inputRadioBox.props.titleColorDisable.description, "رنگ عنوان هنگام غیرفعال‌بودن کامپوننت"],
        [Keys.category.components.inputRadioBox.props.isAbsoluteRule.name, "اعتبارسنجی مطلق"],
        [Keys.category.components.inputRadioBox.props.isAbsoluteRule.description, "نمایش مطلق پیام اعتبارسنجی"],
        [Keys.category.components.inputRadioBox.props.listRules.name, "قواعد اعتبارسنجی"],
        [Keys.category.components.inputRadioBox.props.listRules.description, "قواعد بررسی مقدار انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.props.msgRules.name, "پیام‌های اعتبارسنجی"],
        [Keys.category.components.inputRadioBox.props.msgRules.description, "پیام‌های سفارشی اعتبارسنجی"],
        [Keys.category.components.inputRadioBox.props.isDisable.name, "غیرفعال"],
        [Keys.category.components.inputRadioBox.props.isDisable.description, "جلوگیری از انتخاب گزینه‌ها"],
        [Keys.category.components.inputRadioBox.schemas.form.name, "فرم"],
        [Keys.category.components.inputRadioBox.schemas.form.description, "فرم گروه رادیویی"],
        [Keys.category.components.inputRadioBox.schemas.options.name, "گزینه‌ها"],
        [Keys.category.components.inputRadioBox.schemas.options.description, "فهرست گزینه‌ها"],
        [Keys.category.components.inputRadioBox.schemas.option.name, "گزینه"],
        [Keys.category.components.inputRadioBox.schemas.option.description, "یک گزینه رادیویی"],
        [Keys.category.components.inputRadioBox.schemas.optionControl.name, "کنترل گزینه"],
        [Keys.category.components.inputRadioBox.schemas.optionControl.description, "کنترل انتخاب رادیویی"],
        [Keys.category.components.inputRadioBox.schemas.optionIcon.name, "آیکون انتخاب"],
        [Keys.category.components.inputRadioBox.schemas.optionIcon.description, "آیکون داخل کنترل انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.schemas.optionTitle.name, "عنوان گزینه"],
        [Keys.category.components.inputRadioBox.schemas.optionTitle.description, "عنوان نمایشی گزینه"],
        [Keys.category.components.inputRadioBox.schemas.optionBody.name, "بدنه گزینه"],
        [Keys.category.components.inputRadioBox.schemas.optionBody.description, "بدنه گزینه انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.schemas.sharedBody.name, "بدنه مشترک"],
        [Keys.category.components.inputRadioBox.schemas.sharedBody.description, "بدنه مشترک گزینه انتخاب‌شده در چیدمان افقی"],
        [Keys.category.components.inputRadioBox.schemas.validate.name, "اعتبارسنجی"],
        [Keys.category.components.inputRadioBox.schemas.validate.description, "اعتبارسنجی مقدار انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.methods.selectItem.description, "پس از انتخاب گزینه، همراه شناسه و شماره آن اجرا می‌شود"],
        [Keys.category.components.inputRadioBox.examples.default.name, "نمونه رادیوباتن"],
        [Keys.category.components.inputRadioBox.examples.default.description, "گروه رادیویی با مقدار Observable، برچسب و بدنه گزینه انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.examples.horizontal.name, "رادیوباتن افقی"],
        [Keys.category.components.inputRadioBox.examples.horizontal.description, "گزینه‌های رادیویی افقی با بدنه مشترک برای گزینه انتخاب‌شده"],
        [Keys.category.components.inputRadioBox.examples.validation.name, "اعتبارسنجی رادیوباتن"],
        [Keys.category.components.inputRadioBox.examples.validation.description, "گزینه اجباری همراه پیام اعتبارسنجی سفارشی"],

        [Keys.category.components.inputRadioBox.methods.itemIndex.name, "شماره گزینه"],
        [Keys.category.components.inputRadioBox.methods.itemIndex.description, "جایگاه گزینه انتخاب‌شده از صفر"],
        /// Components -> InputSelectOption
        [Keys.category.components.inputSelectOption.name, "ورودی انتخاب گزینه"],
        [Keys.category.components.inputSelectOption.description, "ورودی انتخاب یک گزینه از فهرست"],
        [Keys.category.components.inputSelectOption.props.name.name, "نام فیلد"],
        [Keys.category.components.inputSelectOption.props.name.description, "نام فیلد ارسالی فرم"],
        [Keys.category.components.inputSelectOption.props.itemSelected.name, "گزینه انتخاب‌شده"],
        [Keys.category.components.inputSelectOption.props.itemSelected.description, "شناسهٔ گزینهٔ انتخاب‌شده؛ مقدار Observable هم پذیرفته می‌شود"],
        [Keys.category.components.inputSelectOption.props.options.name, "گزینه‌ها"],
        [Keys.category.components.inputSelectOption.props.options.description, "فهرست گزینه‌ها با شناسه و عنوان نمایشی"],
        [Keys.category.components.inputSelectOption.props.placeholder.name, "متن راهنما"],
        [Keys.category.components.inputSelectOption.props.placeholder.description, "متنی که وقتی گزینه‌ای انتخاب نشده نمایش داده می‌شود"],
        [Keys.category.components.inputSelectOption.props.isDisable.name, "غیرفعال"],
        [Keys.category.components.inputSelectOption.props.isDisable.description, "جلوگیری از تغییر گزینهٔ انتخاب‌شده"],
        [Keys.category.components.inputSelectOption.props.inputClass.name, "کلاس ورودی"],
        [Keys.category.components.inputSelectOption.props.inputClass.description, "کلاس‌های CSS ورودی انتخاب"],
        [Keys.category.components.inputSelectOption.props.inputStyles.name, "استایل ورودی"],
        [Keys.category.components.inputSelectOption.props.inputStyles.description, "استایل‌های درون‌خطی ورودی انتخاب"],
        [Keys.category.components.inputSelectOption.schemas.form.name, "فرم انتخاب"],
        [Keys.category.components.inputSelectOption.schemas.form.description, "ساختار اصلی ورودی انتخاب گزینه"],
        [Keys.category.components.inputSelectOption.schemas.select.name, "فهرست انتخاب"],
        [Keys.category.components.inputSelectOption.schemas.select.description, "کنترل انتخاب یک گزینه"],
        [Keys.category.components.inputSelectOption.methods.selectChange.description, "پس از تغییر گزینه همراه با مقدار آن اجرا می‌شود"],
        [Keys.category.components.inputSelectOption.examples.default.name, "انتخاب‌گر سادهٔ گزینه"],
        [Keys.category.components.inputSelectOption.examples.default.description, "انتخاب‌گر گزینه بدون آیکون و دکمه"],
        [Keys.category.components.inputSelectOption.examples.withIconAndButton.name, "انتخاب‌گر گزینه با آیکون و دکمه"],
        [Keys.category.components.inputSelectOption.examples.withIconAndButton.description, "انتخاب‌گر گزینه با آیکون و دکمهٔ افزودن"],
        [Keys.category.components.inputSelectOption.examples.withIcon.name, "انتخاب‌گر گزینه با آیکون"],
        [Keys.category.components.inputSelectOption.examples.withIcon.description, "انتخاب‌گر گزینه با آیکون و بدون دکمه"],
        [Keys.category.components.inputSelectOption.examples.withButton.name, "انتخاب‌گر گزینه با دکمه"],
        [Keys.category.components.inputSelectOption.examples.withButton.description, "انتخاب‌گر گزینه با دکمهٔ افزودن و بدون آیکون"],

        /// Components -> InputOtp
        [Keys.category.components.inputOtp.name, "ورودی کد یک‌بارمصرف"],
        [Keys.category.components.inputOtp.description, "ورودی چندخانه‌ای برای کد یک‌بارمصرف همراه با شمارش معکوس"],
        [Keys.category.components.inputOtp.props.name.name, "نام فیلد"],
        [Keys.category.components.inputOtp.props.name.description, "نام پایه برای شناسه‌ی خانه‌های کد"],
        [Keys.category.components.inputOtp.props.input.name, "مقصد ارسال"],
        [Keys.category.components.inputOtp.props.input.description, "شماره یا ایمیلی که کد برای آن ارسال شده است"],
        [Keys.category.components.inputOtp.props.langs.name, "متن‌های زبان"],
        [Keys.category.components.inputOtp.props.langs.description, "متن عنوان و راهنمای ورودی کد"],
        [Keys.category.components.inputOtp.props.length.name, "تعداد خانه‌ها"],
        [Keys.category.components.inputOtp.props.length.description, "تعداد خانه‌های ورودی کد یک‌بارمصرف"],
        [Keys.category.components.inputOtp.schemas.otpStructure.name, "ساختار OTP"],
        [Keys.category.components.inputOtp.schemas.otpStructure.description, "ساختار اصلی ورودی کد یک‌بارمصرف"],
        [Keys.category.components.inputOtp.schemas.value.name, "مقدار مخفی"],
        [Keys.category.components.inputOtp.schemas.value.description, "ورودی مخفی مقدار ترکیبی کد"],
        [Keys.category.components.inputOtp.schemas.elements.name, "اجزای OTP"],
        [Keys.category.components.inputOtp.schemas.elements.description, "عنوان، خانه‌های ورودی و شمارش معکوس"],
        [Keys.category.components.inputOtp.schemas.label.name, "عنوان مقصد"],
        [Keys.category.components.inputOtp.schemas.label.description, "توضیح مقصد دریافت کد"],
        [Keys.category.components.inputOtp.schemas.inputs.name, "خانه‌های کد"],
        [Keys.category.components.inputOtp.schemas.inputs.description, "خانه‌های تک‌کاراکتری و جابه‌جایی focus"],
        [Keys.category.components.inputOtp.schemas.timerDown.name, "شمارش معکوس"],
        [Keys.category.components.inputOtp.schemas.timerDown.description, "راهنما، درخواست دوباره و پایان شمارش"],
        [Keys.category.components.inputOtp.methods.getNewToken.description, "درخواست کد یک‌بارمصرف جدید"],
        [Keys.category.components.inputOtp.methods.finishToken.description, "پایان زمان اعتبار کد"],
        [Keys.category.components.inputOtp.methods.completeInputOtp.description, "همه خانه‌های کد یک‌بارمصرف پر شده‌اند"],
        [Keys.category.components.inputOtp.methods.change.description, "تغییر مقدار ترکیبی کد"],
        [Keys.category.components.inputOtp.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.inputOtp.examples.default.description, "نمایش ورودی شش‌خانه‌ای کد یک‌بارمصرف"],

        /// Components -> Input
        [Keys.category.components.inputGroup.name, "گروه ورودی"],
        [Keys.category.components.inputGroup.description, "گروهی از کامپوننت‌های ورودی ساده با چیدمان مشترک در فرم."],
        [Keys.category.components.inputGroup.props.inputs.name, "ورودی‌ها"],
        [Keys.category.components.inputGroup.props.inputs.description, "گروه‌های فرم نام‌گذاری‌شده که عضوهای LABEL و INPUT را با عرض ستون Bootstrap نگه می‌دارند."],
        [Keys.category.components.inputGroup.props.groupSelected.name, "گروه انتخاب‌شده فرم"],
        [Keys.category.components.inputGroup.props.groupSelected.description, "شناسهٔ گروه فرم انتخاب‌شده؛ در صورت خالی یا نامعتبر بودن، گروه اول انتخاب می‌شود."],
        [Keys.category.components.inputGroup.methods.changeGroup.name, "تغییر گروه فرم"],
        [Keys.category.components.inputGroup.methods.changeGroup.description, "هنگام انتخاب گروه فرم دیگر اجرا می‌شود و شناسه و گروه انتخاب‌شده را دریافت می‌کند."],
        [Keys.category.components.inputGroup.schemas.form.name, "فرم"],
        [Keys.category.components.inputGroup.schemas.form.description, "برچسب‌ها و کامپوننت‌های ورودی ساده با چیدمان مناسب در فرم."],
        [Keys.category.components.inputGroup.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.inputGroup.examples.default.description, "از منوی سربرگ بین گروه‌های ویرایش و ساخت پروفایل جابه‌جا می‌شود."],
        [Keys.category.components.input.name, "ورودی"],
        [Keys.category.components.input.description, "ورودی فرم همراه با آیکون، دکمهٔ افزودن و اعتبارسنجی اختیاری"],
        [Keys.category.components.input.props.name.name, "نام فیلد"], [Keys.category.components.input.props.name.description, "نام فرم ورودی"],
        [Keys.category.components.input.props.value.name, "مقدار"], [Keys.category.components.input.props.value.description, "مقدار فعلی ورودی"],
        [Keys.category.components.input.props.isDisable.name, "غیرفعال"], [Keys.category.components.input.props.isDisable.description, "ورودی را غیرفعال می‌کند"],
        [Keys.category.components.input.props.labelTitle.name, "عنوان"], [Keys.category.components.input.props.labelTitle.description, "عنوان نمایشی بالای ورودی"],
        [Keys.category.components.input.props.title.name, "عنوان اعتبارسنجی"], [Keys.category.components.input.props.title.description, "عنوانی که در پیام‌های اعتبارسنجی استفاده می‌شود"],
        [Keys.category.components.input.props.backgroundColorForm.name, "رنگ پس‌زمینه"], [Keys.category.components.input.props.backgroundColorForm.description, "رنگ پس‌زمینهٔ قاب ورودی"],
        [Keys.category.components.input.props.formBorderRadius.name, "گردی قاب"], [Keys.category.components.input.props.formBorderRadius.description, "اندازهٔ گردی گوشه‌های قاب"],
        [Keys.category.components.input.props.colorIcon.name, "رنگ آیکون"], [Keys.category.components.input.props.colorIcon.description, "رنگ آیکون ورودی"],
        [Keys.category.components.input.props.inputClass.name, "کلاس‌های ورودی"], [Keys.category.components.input.props.inputClass.description, "کلاس‌های CSS اضافی ورودی"],
        [Keys.category.components.input.props.inputStyles.name, "استایل ورودی"], [Keys.category.components.input.props.inputStyles.description, "استایل‌های CSS اضافی ورودی"],
        [Keys.category.components.input.props.inputBorderColor.name, "رنگ بردر ورودی"], [Keys.category.components.input.props.inputBorderColor.description, "رنگ بردر ورودی در حالت عادی"],
        [Keys.category.components.input.props.inputBorderColorFocus.name, "رنگ بردر هنگام focus"], [Keys.category.components.input.props.inputBorderColorFocus.description, "رنگ بردر هنگام تمرکز روی ورودی"],
        [Keys.category.components.input.props.inputBorderWidth.name, "ضخامت بردر ورودی"], [Keys.category.components.input.props.inputBorderWidth.description, "ضخامت بردر بر اساس اندازهٔ سیستم"],
        [Keys.category.components.input.props.inputBorderRadius.name, "گردی گوشهٔ ورودی"], [Keys.category.components.input.props.inputBorderRadius.description, "گردی گوشه بر اساس اندازهٔ سیستم؛ مقدار null گردی را حذف می‌کند"],
        [Keys.category.components.input.props.type.name, "نوع ورودی"], [Keys.category.components.input.props.type.description, "نوع استاندارد عنصر ورودی"],
        [Keys.category.components.input.props.placeholder.name, "متن راهنما"], [Keys.category.components.input.props.placeholder.description, "متنی که هنگام خالی‌بودن ورودی نمایش داده می‌شود"],
        [Keys.category.components.input.props.icon.name, "آیکون"], [Keys.category.components.input.props.icon.description, "آیکون اختیاری کنار ورودی"],
        [Keys.category.components.input.props.btnAddStatus.name, "نمایش دکمهٔ افزودن"], [Keys.category.components.input.props.btnAddStatus.description, "دکمهٔ افزودن را نمایش می‌دهد"],
        [Keys.category.components.input.props.btnAddWidth.name, "عرض دکمهٔ افزودن"], [Keys.category.components.input.props.btnAddWidth.description, "عرض دکمه برحسب پیکسل"],
        [Keys.category.components.input.props.btnAddIcon.name, "آیکون دکمه"], [Keys.category.components.input.props.btnAddIcon.description, "مقدار سازگار با API قدیمی؛ در نسخهٔ جدید نادیده گرفته می‌شود"],
        [Keys.category.components.input.props.btnAddTitle.name, "عنوان دکمه"], [Keys.category.components.input.props.btnAddTitle.description, "متن دکمهٔ افزودن"],
        [Keys.category.components.input.props.btnAddClass.name, "کلاس‌های دکمه"], [Keys.category.components.input.props.btnAddClass.description, "کلاس‌های CSS اضافی دکمه"],
        [Keys.category.components.input.props.btnColor.name, "نوع رنگ دکمه"], [Keys.category.components.input.props.btnColor.description, "رنگ معنایی دکمهٔ افزودن"],
        [Keys.category.components.input.props.hasRules.name, "اعتبارسنجی"], [Keys.category.components.input.props.hasRules.description, "اعتبارسنجی ورودی را فعال می‌کند"],
        [Keys.category.components.input.props.isAbsoluteRule.name, "اعتبارسنجی شناور"], [Keys.category.components.input.props.isAbsoluteRule.description, "پیام‌های اعتبارسنجی را به‌صورت شناور نمایش می‌دهد"],
        [Keys.category.components.input.props.listRules.name, "قواعد اعتبارسنجی"], [Keys.category.components.input.props.listRules.description, "فهرست قواعد اعتبارسنجی ورودی"],
        [Keys.category.components.input.props.msgRules.name, "پیام‌های اعتبارسنجی"], [Keys.category.components.input.props.msgRules.description, "پیام‌های سفارشی قواعد اعتبارسنجی"],
        [Keys.category.components.input.schemas.form.name, "فرم ورودی"], [Keys.category.components.input.schemas.form.description, "قاب اصلی شامل ورودی و اجزای جانبی"],
        [Keys.category.components.input.schemas.label.name, "برچسب ورودی"], [Keys.category.components.input.schemas.label.description, "برچسب ورودی ساخته‌شده با ComponentLabel"],
        [Keys.category.components.input.schemas.input.name, "ورودی ساده"], [Keys.category.components.input.schemas.input.description, "ورودی واقعی ساخته‌شده با ComponentInputSimple"],
        [Keys.category.components.input.schemas.icon.name, "آیکون ورودی"], [Keys.category.components.input.schemas.icon.description, "آیکون اختیاری برای تمرکز روی ورودی"],
        [Keys.category.components.input.schemas.button.name, "دکمهٔ افزودن"], [Keys.category.components.input.schemas.button.description, "دکمهٔ اختیاری افزودن مقدار"],
        [Keys.category.components.input.schemas.validate.name, "اعتبارسنجی"], [Keys.category.components.input.schemas.validate.description, "نمایش پیام‌های اعتبارسنجی ورودی"],
        [Keys.category.components.input.methods.inputChange.description, "تغییر مقدار ورودی"],
        [Keys.category.components.input.methods.inputFocus.description, "تمرکز روی ورودی"],
        [Keys.category.components.input.methods.inputBlur.description, "خروج از ورودی"],
        [Keys.category.components.input.methods.clickButton.description, "کلیک روی دکمهٔ افزودن"],
        [Keys.category.components.input.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.input.examples.default.description, "ورودی استاندارد فرم بدون آیکون"],
        [Keys.category.components.input.examples.withIcon.name, "همراه آیکون"],
        [Keys.category.components.input.examples.withIcon.description, "ورودی با آیکون در کنار آن"],
        [Keys.category.components.input.examples.withAddButton.name, "همراه دکمه افزودن"],
        [Keys.category.components.input.examples.withAddButton.description, "ورودی همراه با دکمهٔ افزودن"],
        [Keys.category.components.input.examples.withValidation.name, "همراه اعتبارسنجی"],
        [Keys.category.components.input.examples.withValidation.description, "ورودی همراه با قواعد اعتبارسنجی"],

        [Keys.category.components.inputDescription.name, "ورودی توضیحات"],
        [Keys.category.components.inputDescription.description, "ورودی چندخطی فرم بر پایهٔ ComponentInputDescriptionSimple"],
        [Keys.category.components.inputDescription.props.name.name, "نام فیلد"], [Keys.category.components.inputDescription.props.name.description, "نام فیلد فرم برای textarea"],
        [Keys.category.components.inputDescription.props.value.name, "مقدار"], [Keys.category.components.inputDescription.props.value.description, "مقدار فعلی متن چندخطی"],
        [Keys.category.components.inputDescription.props.isDisable.name, "غیرفعال"], [Keys.category.components.inputDescription.props.isDisable.description, "ویرایش و پاک‌کردن توضیحات را غیرفعال می‌کند"],
        [Keys.category.components.inputDescription.props.placeholder.name, "متن راهنما"], [Keys.category.components.inputDescription.props.placeholder.description, "راهنمایی که هنگام خالی‌بودن توضیحات نمایش داده می‌شود"],
        [Keys.category.components.inputDescription.props.rows.name, "تعداد سطرها"], [Keys.category.components.inputDescription.props.rows.description, "تعداد سطرهای قابل‌مشاهدهٔ اولیه"],
        [Keys.category.components.inputDescription.props.resize.name, "حالت تغییر اندازه"], [Keys.category.components.inputDescription.props.resize.description, "رفتار تغییر اندازهٔ بومی textarea"],
        [Keys.category.components.inputDescription.props.inputClass.name, "کلاس‌های textarea"], [Keys.category.components.inputDescription.props.inputClass.description, "کلاس‌های CSS اضافی textarea"],
        [Keys.category.components.inputDescription.props.inputStyles.name, "استایل‌های textarea"], [Keys.category.components.inputDescription.props.inputStyles.description, "استایل‌های درون‌خطی اضافی textarea"],
        [Keys.category.components.inputDescription.props.inputBorderColor.name, "رنگ بردر"], [Keys.category.components.inputDescription.props.inputBorderColor.description, "رنگ بردر textarea در حالت عادی"],
        [Keys.category.components.inputDescription.props.inputBorderColorFocus.name, "رنگ بردر هنگام focus"], [Keys.category.components.inputDescription.props.inputBorderColorFocus.description, "رنگ بردر textarea هنگام تمرکز"],
        [Keys.category.components.inputDescription.props.inputBorderWidth.name, "ضخامت بردر"], [Keys.category.components.inputDescription.props.inputBorderWidth.description, "ضخامت بردر textarea بر اساس اندازهٔ سیستم"],
        [Keys.category.components.inputDescription.props.inputBorderRadius.name, "گردی گوشه‌ها"], [Keys.category.components.inputDescription.props.inputBorderRadius.description, "گردی گوشه‌های textarea بر اساس اندازهٔ سیستم"],
        [Keys.category.components.inputDescription.props.backgroundColorForm.name, "پس‌زمینهٔ فرم"], [Keys.category.components.inputDescription.props.backgroundColorForm.description, "رنگ پس‌زمینهٔ wrapper فرم توضیحات"],
        [Keys.category.components.inputDescription.props.formBorderRadius.name, "گردی فرم"], [Keys.category.components.inputDescription.props.formBorderRadius.description, "گردی wrapper فرم بر اساس اندازهٔ سیستم"],
        [Keys.category.components.inputDescription.props.title.name, "عنوان اعتبارسنجی"], [Keys.category.components.inputDescription.props.title.description, "عنوان استفاده‌شده در پیام‌های اعتبارسنجی"],
        [Keys.category.components.inputDescription.props.hasRules.name, "اعتبارسنجی"], [Keys.category.components.inputDescription.props.hasRules.description, "اعتبارسنجی توضیحات را فعال می‌کند"],
        [Keys.category.components.inputDescription.props.isAbsoluteRule.name, "اعتبارسنجی شناور"], [Keys.category.components.inputDescription.props.isAbsoluteRule.description, "پیام‌های اعتبارسنجی را به‌صورت شناور نمایش می‌دهد"],
        [Keys.category.components.inputDescription.props.listRules.name, "قواعد اعتبارسنجی"], [Keys.category.components.inputDescription.props.listRules.description, "قواعد اعتبارسنجی اعمال‌شده روی توضیحات"],
        [Keys.category.components.inputDescription.props.msgRules.name, "پیام‌های اعتبارسنجی"], [Keys.category.components.inputDescription.props.msgRules.description, "پیام‌های سفارشی اعتبارسنجی"],
        [Keys.category.components.inputDescription.schemas.form.name, "فرم توضیحات"], [Keys.category.components.inputDescription.schemas.form.description, "wrapper حاوی کامپوننت ورودی چندخطی"],
        [Keys.category.components.inputDescription.schemas.description.name, "textarea توضیحات"], [Keys.category.components.inputDescription.schemas.description.description, "textarea ساخته‌شده با ComponentInputDescriptionSimple"],
        [Keys.category.components.inputDescription.schemas.validate.name, "اعتبارسنجی"], [Keys.category.components.inputDescription.schemas.validate.description, "پیام‌های اعتبارسنجی توضیحات"],
        [Keys.category.components.inputDescription.methods.inputChange.description, "مقدار توضیحات تغییر کرد"],
        [Keys.category.components.inputDescription.methods.inputFocus.description, "تمرکز روی توضیحات"],
        [Keys.category.components.inputDescription.methods.inputBlur.description, "خروج از توضیحات"],
        [Keys.category.components.inputDescription.examples.default.name, "پیش‌فرض"], [Keys.category.components.inputDescription.examples.default.description, "توضیحات چندخطی همراه برچسب و متن راهنما"],
        [Keys.category.components.inputDescription.examples.disabled.name, "غیرفعال"], [Keys.category.components.inputDescription.examples.disabled.description, "نمایش مقدار توضیحات در حالت غیرفعال"],
        [Keys.category.components.inputDescription.examples.withValidation.name, "همراه اعتبارسنجی"], [Keys.category.components.inputDescription.examples.withValidation.description, "اعتبارسنجی اجباری برای توضیحات چندخطی"],

        [Keys.category.components.inputJson.name, "ورودی JSON"], [Keys.category.components.inputJson.description, "ویرایش متن JSON همراه با پیش‌نمایش زندهٔ درختی"],
        [Keys.category.components.inputJson.props.name.name, "نام فیلد"], [Keys.category.components.inputJson.props.name.description, "نام فیلد ورودی JSON"],
        [Keys.category.components.inputJson.props.value.name, "متن JSON"], [Keys.category.components.inputJson.props.value.description, "متن خام JSON در ویرایشگر"],
        [Keys.category.components.inputJson.props.isDisable.name, "غیرفعال"], [Keys.category.components.inputJson.props.isDisable.description, "ویرایشگر JSON را فقط‌خواندنی می‌کند"],
        [Keys.category.components.inputJson.props.placeholder.name, "متن راهنما"], [Keys.category.components.inputJson.props.placeholder.description, "متن راهنمای ویرایشگر JSON"],
        [Keys.category.components.inputJson.props.title.name, "عنوان اعتبارسنجی"], [Keys.category.components.inputJson.props.title.description, "عنوانی که در پیام‌های اعتبارسنجی استفاده می‌شود"],
        [Keys.category.components.inputJson.props.hasHeader.name, "نمایش سربرگ"], [Keys.category.components.inputJson.props.hasHeader.description, "در صورت فعال بودن، سربرگ ویرایشگر را نمایش می‌دهد"],
        [Keys.category.components.inputJson.props.headerTitle.name, "عنوان سربرگ"], [Keys.category.components.inputJson.props.headerTitle.description, "عنوان نمایشی سربرگ ویرایشگر"],
        [Keys.category.components.inputJson.props.numbersBackgroundColor.name, "پس‌زمینهٔ شماره‌خط‌ها"], [Keys.category.components.inputJson.props.numbersBackgroundColor.description, "رنگ پس‌زمینهٔ ستون شماره‌خط‌ها"],
        [Keys.category.components.inputJson.props.numbersColor.name, "رنگ شماره‌خط‌ها"], [Keys.category.components.inputJson.props.numbersColor.description, "رنگ متن شماره‌خط‌ها"],
        [Keys.category.components.inputJson.props.numberActiveBackgroundColor.name, "پس‌زمینهٔ شماره‌خط فعال"], [Keys.category.components.inputJson.props.numberActiveBackgroundColor.description, "رنگ پس‌زمینهٔ شمارهٔ خط فعال"],
        [Keys.category.components.inputJson.props.lineActiveBackgroundColor.name, "پس‌زمینهٔ خط فعال"], [Keys.category.components.inputJson.props.lineActiveBackgroundColor.description, "رنگ پس‌زمینهٔ خط فعال در ویرایشگر"],
        [Keys.category.components.inputJson.props.themeLightBackgroundColor.name, "پس‌زمینهٔ روشن ویرایشگر"], [Keys.category.components.inputJson.props.themeLightBackgroundColor.description, "رنگ پس‌زمینهٔ ویرایشگر در تم روشن"],
        [Keys.category.components.inputJson.props.themeDarkBackgroundColor.name, "پس‌زمینهٔ تیرهٔ ویرایشگر"], [Keys.category.components.inputJson.props.themeDarkBackgroundColor.description, "رنگ پس‌زمینهٔ ویرایشگر در تم تیره"],
        [Keys.category.components.inputJson.props.isDarkTheme.name, "تم تیره"], [Keys.category.components.inputJson.props.isDarkTheme.description, "تم تیره و رنگ پس‌زمینهٔ تیرهٔ ویرایشگر را فعال می‌کند"],
        [Keys.category.components.inputJson.props.editorHeight.name, "ارتفاع ویرایشگر"], [Keys.category.components.inputJson.props.editorHeight.description, "ارتفاع مشترک ویرایشگر و پیش‌نمایش JSON"],
        [Keys.category.components.inputJson.props.backgroundColorForm.name, "پس‌زمینهٔ فرم"], [Keys.category.components.inputJson.props.backgroundColorForm.description, "رنگ پس‌زمینهٔ فرم ورودی JSON"],
        [Keys.category.components.inputJson.props.formBorderRadius.name, "گردی فرم"], [Keys.category.components.inputJson.props.formBorderRadius.description, "گردی گوشه‌های فرم بر اساس اندازهٔ سیستم"],
        [Keys.category.components.inputJson.props.hasRules.name, "اعتبارسنجی"], [Keys.category.components.inputJson.props.hasRules.description, "قواعد اعتبارسنجی ورودی JSON را فعال می‌کند"],
        [Keys.category.components.inputJson.props.isAbsoluteRule.name, "اعتبارسنجی شناور"], [Keys.category.components.inputJson.props.isAbsoluteRule.description, "پیام اعتبارسنجی را به‌صورت شناور نمایش می‌دهد"],
        [Keys.category.components.inputJson.props.listRules.name, "قواعد اعتبارسنجی"], [Keys.category.components.inputJson.props.listRules.description, "قواعد اعمال‌شده روی متن JSON"],
        [Keys.category.components.inputJson.props.msgRules.name, "پیام‌های اعتبارسنجی"], [Keys.category.components.inputJson.props.msgRules.description, "پیام‌های سفارشی اعتبارسنجی"],
        [Keys.category.components.inputJson.schemas.form.name, "فرم ورودی JSON"], [Keys.category.components.inputJson.schemas.form.description, "فرم شامل سربرگ، ویرایشگر و پیش‌نمایش JSON"],
        [Keys.category.components.inputJson.schemas.header.name, "سربرگ"], [Keys.category.components.inputJson.schemas.header.description, "سربرگ مبتنی بر کامپوننت PageHeader"],
        [Keys.category.components.inputJson.schemas.editor.name, "ویرایشگر و پیش‌نمایش"], [Keys.category.components.inputJson.schemas.editor.description, "چیدمان دو بخشی ویرایش متن و نمایش زندهٔ درخت"],
        [Keys.category.components.inputJson.schemas.code.name, "ویرایشگر JSON"], [Keys.category.components.inputJson.schemas.code.description, "ویرایش متن خام با CodeMirror در حالت JSON"],
        [Keys.category.components.inputJson.schemas.error.name, "خطای JSON"], [Keys.category.components.inputJson.schemas.error.description, "نمایش خطای parse برای JSON نامعتبر"],
        [Keys.category.components.inputJson.schemas.preview.name, "پیش‌نمایش JSON"], [Keys.category.components.inputJson.schemas.preview.description, "نمایش زندهٔ دادهٔ معتبر با ComponentJsonTree"],
        [Keys.category.components.inputJson.schemas.validate.name, "اعتبارسنجی"], [Keys.category.components.inputJson.schemas.validate.description, "قواعد اعتبارسنجی روی مقدار خام JSON"],
        [Keys.category.components.inputJson.methods.inputChange.description, "متن JSON تغییر کرد"],
        [Keys.category.components.inputJson.methods.inputFocus.description, "تمرکز روی ویرایشگر JSON"],
        [Keys.category.components.inputJson.methods.inputBlur.description, "تمرکز از ویرایشگر JSON برداشته شد"],
        [Keys.category.components.inputJson.examples.default.name, "پیش‌فرض"], [Keys.category.components.inputJson.examples.default.description, "ویرایش JSON و مشاهدهٔ پیش‌نمایش زنده"],
        [Keys.category.components.inputJson.examples.nested.name, "دادهٔ تو در تو"], [Keys.category.components.inputJson.examples.nested.description, "نمایش آرایه‌ها و objectهای تودرتو در درخت"],
        [Keys.category.components.inputJson.examples.invalidJson.name, "JSON نامعتبر"], [Keys.category.components.inputJson.examples.invalidJson.description, "نمایش خطا و بازیابی پیش‌نمایش پس از اصلاح JSON"],
        [Keys.category.components.inputJson.texts.editorTitle, "ویرایشگر JSON"],
        [Keys.category.components.inputJson.texts.invalidJson, "JSON معتبر نیست"],
        [Keys.category.components.inputJson.texts.emptyPreview, "پیش‌نمایش JSON"],

        [Keys.category.components.inputPrice.name, "ورودی قیمت"],
        [Keys.category.components.inputPrice.description, "ورودی قیمت قالب‌بندی‌شده با محاسبات و اطلاعات اختیاری"],
        [Keys.category.components.inputPrice.props.calculator.name, "محاسبات قیمت"],
        [Keys.category.components.inputPrice.props.calculator.description, "مقادیر محاسبه‌شده بر اساس قیمت واردشده"],
        [Keys.category.components.inputPrice.props.calculatorColor.name, "رنگ محاسبات"],
        [Keys.category.components.inputPrice.props.calculatorColor.description, "رنگ متن مقادیر محاسبه‌شده"],
        [Keys.category.components.inputPrice.props.information.name, "اطلاعات قیمت"],
        [Keys.category.components.inputPrice.props.information.description, "ردیف‌های عنوان و مقدار که هنگام ویرایش نمایش داده می‌شوند"],
        [Keys.category.components.inputPrice.schemas.form.name, "فرم ورودی قیمت"],
        [Keys.category.components.inputPrice.schemas.form.description, "فرم ورودی ساخته‌شده بر پایهٔ کامپوننت ورودی استاندارد"],
        [Keys.category.components.inputPrice.schemas.calculator.name, "محاسبه‌گر قیمت"],
        [Keys.category.components.inputPrice.schemas.calculator.description, "ردیف‌های محاسبه‌شدهٔ قیمت"],
        [Keys.category.components.inputPrice.schemas.information.name, "اطلاعات قیمت"],
        [Keys.category.components.inputPrice.schemas.information.description, "ردیف‌های اطلاعاتی اختیاری هنگام focus"],
        [Keys.category.components.inputPrice.methods.input.description, "تغییر مقدار قیمت"],
        [Keys.category.components.inputPrice.methods.focus.description, "تمرکز روی ورودی قیمت"],
        [Keys.category.components.inputPrice.methods.blur.description, "خروج از ورودی قیمت"],
        [Keys.category.components.inputPrice.methods.clickButton.description, "کلیک روی دکمهٔ افزودن قیمت"],
        [Keys.category.components.inputPrice.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.inputPrice.examples.default.description, "ورودی قیمت با ساختار استاندارد ورودی"],
        [Keys.category.components.inputPrice.examples.calculator.name, "همراه محاسبه‌گر"],
        [Keys.category.components.inputPrice.examples.calculator.description, "ورودی قیمت با ردیف‌های محاسباتی"],
        [Keys.category.components.inputPrice.examples.addButton.name, "همراه دکمهٔ افزودن"],
        [Keys.category.components.inputPrice.examples.addButton.description, "ورودی قیمت با عملیات افزودن"],

        [Keys.category.components.inputAcl.name,"انتخاب‌گر سطح دسترسی"],[Keys.category.components.inputAcl.description,"انتخاب چندگانه و جست‌وجوی صفحه‌بندی‌شدهٔ موارد دسترسی"],
        [Keys.category.components.inputAcl.props.name.name,"نام فیلد"],[Keys.category.components.inputAcl.props.name.description,"نام فیلد فرم"],[Keys.category.components.inputAcl.props.value.name,"موارد انتخاب‌شده"],[Keys.category.components.inputAcl.props.value.description,"موارد تأییدشده با شناسه و نام"],[Keys.category.components.inputAcl.props.title.name,"عنوان"],[Keys.category.components.inputAcl.props.title.description,"متن جایگزین هنگام نبود انتخاب"],[Keys.category.components.inputAcl.props.isDisable.name,"غیرفعال"],[Keys.category.components.inputAcl.props.isDisable.description,"انتخاب‌گر را غیرفعال می‌کند"],[Keys.category.components.inputAcl.props.requestUrl.name,"نشانی درخواست"],[Keys.category.components.inputAcl.props.requestUrl.description,"نشانی پاسخ‌دهنده به آرایه‌ای از موارد دارای id و name"],[Keys.category.components.inputAcl.props.requestCount.name,"تعداد هر صفحه"],[Keys.category.components.inputAcl.props.requestCount.description,"تعداد موارد درخواستی هر صفحه"],[Keys.category.components.inputAcl.props.requestTimout.name,"تأخیر جست‌وجو"],[Keys.category.components.inputAcl.props.requestTimout.description,"تأخیر مکث جست‌وجو بر حسب میلی‌ثانیه"],[Keys.category.components.inputAcl.props.bodyHeight.name,"ارتفاع منو"],[Keys.category.components.inputAcl.props.bodyHeight.description,"حداکثر ارتفاع بدنهٔ منو بر حسب پیکسل"],[Keys.category.components.inputAcl.props.bodyTop.name,"فاصلهٔ منو"],[Keys.category.components.inputAcl.props.bodyTop.description,"فاصلهٔ عمودی منو بر حسب پیکسل"],
        [Keys.category.components.inputAcl.props.icon.name,"آیکون"],[Keys.category.components.inputAcl.props.icon.description,"آیکون انتخاب‌گر"],[Keys.category.components.inputAcl.props.backgroundColorHeaderList.name,"پس‌زمینهٔ سربرگ"],[Keys.category.components.inputAcl.props.backgroundColorHeaderList.description,"رنگ پس‌زمینهٔ سربرگ انتخاب‌گر"],[Keys.category.components.inputAcl.props.backgroundColorBodyHeader.name,"پس‌زمینهٔ سربرگ منو"],[Keys.category.components.inputAcl.props.backgroundColorBodyHeader.description,"رنگ پس‌زمینهٔ سربرگ منو"],[Keys.category.components.inputAcl.props.backgroundColorBodyFoter.name,"پس‌زمینهٔ پابرگ منو"],[Keys.category.components.inputAcl.props.backgroundColorBodyFoter.description,"رنگ پس‌زمینهٔ پابرگ منو"],[Keys.category.components.inputAcl.props.borderColorSelector.name,"رنگ بردر انتخاب‌گر"],[Keys.category.components.inputAcl.props.borderColorSelector.description,"رنگ بردر انتخاب‌گر"],[Keys.category.components.inputAcl.props.btnColor.name,"رنگ عملیات"],[Keys.category.components.inputAcl.props.btnColor.description,"رنگ آیکون‌های عملیات منو"],
        [Keys.category.components.inputAcl.props.itemAclColorUnSelected.name,"متن مورد در دسترس"],[Keys.category.components.inputAcl.props.itemAclColorUnSelected.description,"رنگ متن مورد انتخاب‌نشده"],[Keys.category.components.inputAcl.props.itemAclIconColorUnSelected.name,"آیکون مورد در دسترس"],[Keys.category.components.inputAcl.props.itemAclIconColorUnSelected.description,"رنگ آیکون مورد انتخاب‌نشده"],[Keys.category.components.inputAcl.props.itemAclBorderColorUnSelected.name,"بردر مورد در دسترس"],[Keys.category.components.inputAcl.props.itemAclBorderColorUnSelected.description,"رنگ بردر مورد انتخاب‌نشده"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorUnSelected.name,"پس‌زمینهٔ مورد در دسترس"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorUnSelected.description,"پس‌زمینهٔ مورد انتخاب‌نشده"],[Keys.category.components.inputAcl.props.itemAclColorUnSelectedHover.name,"متن هنگام hover مورد در دسترس"],[Keys.category.components.inputAcl.props.itemAclColorUnSelectedHover.description,"رنگ متن hover مورد انتخاب‌نشده"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorUnSelectedHover.name,"پس‌زمینه هنگام hover مورد در دسترس"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorUnSelectedHover.description,"پس‌زمینهٔ hover مورد انتخاب‌نشده"],
        [Keys.category.components.inputAcl.props.itemAclColorSelected.name,"متن مورد انتخاب‌شده"],[Keys.category.components.inputAcl.props.itemAclColorSelected.description,"رنگ متن مورد انتخاب‌شده"],[Keys.category.components.inputAcl.props.itemAclIconColorSelected.name,"آیکون مورد انتخاب‌شده"],[Keys.category.components.inputAcl.props.itemAclIconColorSelected.description,"رنگ آیکون مورد انتخاب‌شده"],[Keys.category.components.inputAcl.props.itemAclBorderColorSelected.name,"بردر مورد انتخاب‌شده"],[Keys.category.components.inputAcl.props.itemAclBorderColorSelected.description,"رنگ بردر مورد انتخاب‌شده"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorSelected.name,"پس‌زمینهٔ مورد انتخاب‌شده"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorSelected.description,"پس‌زمینهٔ مورد انتخاب‌شده"],[Keys.category.components.inputAcl.props.itemAclColorSelectedHover.name,"متن هنگام hover مورد انتخاب‌شده"],[Keys.category.components.inputAcl.props.itemAclColorSelectedHover.description,"رنگ متن hover مورد انتخاب‌شده"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorSelectedHover.name,"پس‌زمینه هنگام hover مورد انتخاب‌شده"],[Keys.category.components.inputAcl.props.itemAclBackgroundColorSelectedHover.description,"پس‌زمینهٔ hover مورد انتخاب‌شده"],
        [Keys.category.components.inputAcl.props.hasRules.name,"فعال‌سازی اعتبارسنجی"],[Keys.category.components.inputAcl.props.hasRules.description,"نمایش قواعد اعتبارسنجی انتخاب‌ها"],[Keys.category.components.inputAcl.props.isAbsoluteRule.name,"جایگاه مطلق اعتبارسنجی"],[Keys.category.components.inputAcl.props.isAbsoluteRule.description,"نمایش مطلق پیام‌های اعتبارسنجی"],[Keys.category.components.inputAcl.props.listRules.name,"قواعد اعتبارسنجی"],[Keys.category.components.inputAcl.props.listRules.description,"قواعد اعمال‌شده بر موارد انتخاب‌شده"],[Keys.category.components.inputAcl.props.msgRules.name,"پیام‌های اعتبارسنجی"],[Keys.category.components.inputAcl.props.msgRules.description,"پیام‌های سفارشی اعتبارسنجی"],
        [Keys.category.components.inputAcl.schemas.main.name,"انتخاب‌گر"],[Keys.category.components.inputAcl.schemas.main.description,"ساختار اصلی انتخاب‌گر"],[Keys.category.components.inputAcl.schemas.menu.name,"منوی انتخاب"],[Keys.category.components.inputAcl.schemas.menu.description,"منوی بازشونده و عملیات آن"],[Keys.category.components.inputAcl.schemas.search.name,"جست‌وجو"],[Keys.category.components.inputAcl.schemas.search.description,"ورودی جست‌وجوی دارای تأخیر"],[Keys.category.components.inputAcl.schemas.availableList.name,"موارد موجود"],[Keys.category.components.inputAcl.schemas.availableList.description,"موارد دریافتی صفحه‌بندی‌شده"],[Keys.category.components.inputAcl.schemas.selectedList.name,"موارد انتخاب‌شده"],[Keys.category.components.inputAcl.schemas.selectedList.description,"موارد انتخاب‌شدهٔ موقت"],[Keys.category.components.inputAcl.schemas.validate.name,"اعتبارسنجی"],[Keys.category.components.inputAcl.schemas.validate.description,"اعتبارسنجی موارد انتخاب‌شده"],
        [Keys.category.components.inputAcl.methods.change.description,"تغییر انتخاب تأییدشده"],[Keys.category.components.inputAcl.methods.open.description,"بازشدن منوی انتخاب"],[Keys.category.components.inputAcl.methods.accept.description,"تأیید انتخاب‌های موقت"],[Keys.category.components.inputAcl.methods.cancel.description,"لغو انتخاب‌های موقت"],[Keys.category.components.inputAcl.methods.clear.description,"پاک‌کردن انتخاب‌های تأییدشده"],[Keys.category.components.inputAcl.examples.default.name,"پیش‌فرض"],[Keys.category.components.inputAcl.examples.default.description,"انتخاب‌گر سطح دسترسی از راه دور"],
        [Keys.category.components.inputAcl.examples.staticMulti.name,"انتخاب چندگانهٔ ثابت"],[Keys.category.components.inputAcl.examples.staticMulti.description,"انتخاب و تأیید چند مورد از یک فهرست محلی"],[Keys.category.components.inputAcl.examples.staticSingle.name,"انتخاب تکی ثابت"],[Keys.category.components.inputAcl.examples.staticSingle.description,"جایگزینی مقدار فعلی با یک مورد از فهرست محلی"],[Keys.category.components.inputAcl.examples.serverNested.name,"پاسخ تو در توی سرور"],[Keys.category.components.inputAcl.examples.serverNested.description,"خواندن موارد صفحه‌بندی‌شده از data.result.list همراه سرآیند و دادهٔ درخواست دلخواه"],
        [Keys.category.components.inputAcl.texts.accept,"تأیید"],[Keys.category.components.inputAcl.texts.cancel,"لغو"],[Keys.category.components.inputAcl.texts.selectAll,"انتخاب همه"],[Keys.category.components.inputAcl.texts.clearAll,"پاک‌کردن همه"],[Keys.category.components.inputAcl.texts.search,"جست‌وجو"],[Keys.category.components.inputAcl.texts.loading,"در حال بارگذاری…"],

        [Keys.category.components.inputDate.name, "ورودی تاریخ"],
        [Keys.category.components.inputDate.description, "ساختار ورودی تاریخ با منوی موقعیت‌دار"],
        [Keys.category.components.inputDate.schemas.main.name, "بخش اصلی"],
        [Keys.category.components.inputDate.schemas.main.description, "محتوای ریشه شامل منوی موقعیت‌دار"],
        [Keys.category.components.inputDate.schemas.header.name, "سربرگ"],
        [Keys.category.components.inputDate.schemas.header.description, "سربرگ انتخاب‌گر منوی موقعیت‌دار"],
        [Keys.category.components.inputDate.schemas.headerControls.name, "کنترل‌های سربرگ"],
        [Keys.category.components.inputDate.schemas.headerControls.description, "یک ComponentBorder بدون حاشیه که بخشی شامل آیکون تاریخ، ورودی ساده و چک‌باکس را دربر می‌گیرد"],
        [Keys.category.components.inputDate.schemas.menuPlaceholder.name, "بدنهٔ تقویم"],
        [Keys.category.components.inputDate.schemas.menuPlaceholder.description, "بدنهٔ منو شامل انتخاب سال، ماه و روز"],
        [Keys.category.components.inputDate.texts.label, "تاریخ"],
        [Keys.category.components.inputDate.props.labelTitle.name, "عنوان برچسب"],
        [Keys.category.components.inputDate.props.labelTitle.description, "عنوان دلخواه برچسب؛ اگر null باشد، عنوان پیش‌فرض ترجمه‌شده نمایش داده می‌شود."],
        [Keys.category.components.inputDate.props.status.name, "فعال بودن فیلتر تاریخ"],
        [Keys.category.components.inputDate.props.status.description, "وضعیت چک‌باکس فیلتر تاریخ را کنترل می‌کند؛ با false مقدار تاریخ null و ورودی غیرفعال می‌شود و با فعال‌سازی دوباره مقدار قبلی بازمی‌گردد."],
        [Keys.category.components.inputDate.props.name.name, "نام فیلد"],
        [Keys.category.components.inputDate.props.name.description, "نام فیلد مخفی فرم که timestamp تاریخ تأییدشده را ارسال می‌کند."],
        [Keys.category.components.inputDate.props.value.name, "مقدار تاریخ"],
        [Keys.category.components.inputDate.props.value.description, "تاریخ به‌صورت timestamp یونیکس بر حسب ثانیه؛ هنگام فعال‌بودن، مقدار null تاریخ امروز را انتخاب می‌کند و هنگام غیرفعال‌بودن مقدار null می‌ماند."],
        [Keys.category.components.inputDate.props.initialValuePreset.name, "الگوی مقدار اولیهٔ تاریخ"],
        [Keys.category.components.inputDate.props.initialValuePreset.description, "فقط وقتی prop_value برابر null باشد استفاده می‌شود و هنگام ساخت کامپوننت یک‌بار به timestamp یونیکس تبدیل می‌شود؛ فصل سه ماه تقویمی است، هفتهٔ میلادی از یکشنبه و هفتهٔ شمسی از شنبه آغاز می‌شود."],
        [Keys.category.components.inputDate.props.prevYears.name, "سال‌های گذشته"],
        [Keys.category.components.inputDate.props.prevYears.description, "تعداد سال‌های گذشته که در فهرست سال‌ها قابل انتخاب هستند."],
        [Keys.category.components.inputDate.props.nextYears.name, "سال‌های آینده"],
        [Keys.category.components.inputDate.props.nextYears.description, "تعداد سال‌های آینده که در فهرست سال‌ها قابل انتخاب هستند."],
        [Keys.category.components.inputDate.props.iconShow.name, "نمایش آیکون تقویم"],
        [Keys.category.components.inputDate.props.iconShow.description, "آیکون تقویم را در سربرگ ورودی نمایش می‌دهد؛ مقدار پیش‌فرض true است"],
        [Keys.category.components.inputDate.texts.year, "سال"],
        [Keys.category.components.inputDate.texts.month, "ماه"],
        [Keys.category.components.inputDate.props.type.name, "نوع تقویم"],
        [Keys.category.components.inputDate.props.type.description, "نوع تقویم را مشخص می‌کند؛ اگر null باشد، در LTR میلادی و در RTL شمسی انتخاب می‌شود."],
        [Keys.category.components.inputDate.methods.change.description, "پس از تأیید تاریخ، همراه مقدار جدید و تاریخ انتخاب‌شده اجرا می‌شود."],
        [Keys.category.components.inputDate.examples.withIcon.name, "با آیکون تقویم"],
        [Keys.category.components.inputDate.examples.withIcon.description, "انتخاب تاریخ با آیکون تقویم، مقدار اولیهٔ امروز و ثبت timestamp در فرم"],
        [Keys.category.components.inputDate.examples.withoutIcon.name, "بدون آیکون تقویم"],
        [Keys.category.components.inputDate.examples.withoutIcon.description, "انتخاب تاریخ بدون آیکون تقویم و با بازهٔ قابل تنظیم سال‌ها"],
        [Keys.category.components.inputDate.examples.solarCalendar.name, "تقویم شمسی"],
        [Keys.category.components.inputDate.examples.solarCalendar.description, "انتخاب تاریخ با تقویم شمسی، مستقل از جهت صفحه"],

        /// Components -> InputSimple
        [Keys.category.components.inputSimple.name, "ورودی ساده"],
        [Keys.category.components.inputSimple.description, "ورودی متنی ساده با قاب، پشتیبانی focus و پاک‌کردن مقدار"],
        [Keys.category.components.inputSimple.props.inputName.name, "نام فیلد"],
        [Keys.category.components.inputSimple.props.inputName.description, "نام فرم ورودی"],
        [Keys.category.components.inputSimple.props.inputDisable.name, "غیرفعال"],
        [Keys.category.components.inputSimple.props.inputDisable.description, "ورودی و پاک‌کردن آن را غیرفعال می‌کند"],
        [Keys.category.components.inputSimple.props.inputReadOnly.name, "فقط‌خواندنی"],
        [Keys.category.components.inputSimple.props.inputReadOnly.description, "ویرایش مستقیم متن ورودی را غیرفعال می‌کند ولی امکان فوکوس و کلیک را نگه می‌دارد."],
        [Keys.category.components.inputSimple.props.inputValue.name, "مقدار"],
        [Keys.category.components.inputSimple.props.inputValue.description, "مقدار فعلی ورودی"],
        [Keys.category.components.inputSimple.props.inputClass.name, "کلاس ورودی"],
        [Keys.category.components.inputSimple.props.inputClass.description, "کلاس‌های CSS اضافی ورودی"],
        [Keys.category.components.inputSimple.props.inputStyles.name, "استایل ورودی"],
        [Keys.category.components.inputSimple.props.inputStyles.description, "استایل‌های CSS اضافی ورودی"],
        [Keys.category.components.inputSimple.props.inputBorderColor.name, "رنگ بردر ورودی"], [Keys.category.components.inputSimple.props.inputBorderColor.description, "رنگ بردر ورودی در حالت عادی"],
        [Keys.category.components.inputSimple.props.inputBorderColorFocus.name, "رنگ بردر هنگام focus"], [Keys.category.components.inputSimple.props.inputBorderColorFocus.description, "رنگ بردر هنگام تمرکز روی ورودی"],
        [Keys.category.components.inputSimple.props.inputBorderWidth.name, "ضخامت بردر ورودی"], [Keys.category.components.inputSimple.props.inputBorderWidth.description, "ضخامت بردر بر اساس اندازهٔ سیستم"],
        [Keys.category.components.inputSimple.props.inputBorderRadius.name, "گردی گوشهٔ ورودی"], [Keys.category.components.inputSimple.props.inputBorderRadius.description, "گردی گوشه بر اساس اندازهٔ سیستم؛ مقدار null گردی را حذف می‌کند"],
        [Keys.category.components.inputSimple.props.inputType.name, "نوع ورودی"],
        [Keys.category.components.inputSimple.props.inputType.description, "نوع استاندارد عنصر input"],
        [Keys.category.components.inputSimple.props.inputPlaceholder.name, "متن راهنما"],
        [Keys.category.components.inputSimple.props.inputPlaceholder.description, "متن جایگزین هنگام خالی بودن ورودی"],
        [Keys.category.components.inputSimple.props.inputFor.name, "شناسه مرتبط"],
        [Keys.category.components.inputSimple.props.inputFor.description, "شناسه عنصر مرتبط با ورودی"],
        [Keys.category.components.inputSimple.props.inputMin.name, "حداقل مقدار"],
        [Keys.category.components.inputSimple.props.inputMin.description, "کمترین مقدار مجاز برای ورودی عددی"],
        [Keys.category.components.inputSimple.props.inputMax.name, "حداکثر مقدار"],
        [Keys.category.components.inputSimple.props.inputMax.description, "بیشترین مقدار مجاز برای ورودی عددی"],
        [Keys.category.components.inputSize.name, "ورودی عددی افزایشی"],
        [Keys.category.components.inputSize.description, "ورودی عددی با دکمه‌های افزایش و کاهش"],
        [Keys.category.components.inputSize.props.name.name, "نام فیلد"], [Keys.category.components.inputSize.props.name.description, "نام فرم ورودی"],
        [Keys.category.components.inputSize.props.value.name, "مقدار"], [Keys.category.components.inputSize.props.value.description, "مقدار عددی فعلی"],
        [Keys.category.components.inputSize.props.isDisable.name, "غیرفعال"], [Keys.category.components.inputSize.props.isDisable.description, "ورودی و دکمه‌های آن را غیرفعال می‌کند"],
        [Keys.category.components.inputSize.props.title.name, "عنوان اعتبارسنجی"], [Keys.category.components.inputSize.props.title.description, "عنوانی که به پیام‌های اعتبارسنجی داده می‌شود"],
        [Keys.category.components.inputSize.props.backgroundColorForm.name, "پس‌زمینه فرم"], [Keys.category.components.inputSize.props.backgroundColorForm.description, "رنگ پس‌زمینه قاب ورودی"],
        [Keys.category.components.inputSize.props.formBorderRadius.name, "گردی گوشه فرم"], [Keys.category.components.inputSize.props.formBorderRadius.description, "اندازه گردی گوشه از تنظیمات سیستم"],
        [Keys.category.components.inputSize.props.colorIcon.name, "رنگ آیکون آغازین"], [Keys.category.components.inputSize.props.colorIcon.description, "تغییر اختیاری رنگ آیکون آغازین"],
        [Keys.category.components.inputSize.props.inputClass.name, "کلاس‌های ورودی"], [Keys.category.components.inputSize.props.inputClass.description, "کلاس‌های CSS افزوده برای ورودی"],
        [Keys.category.components.inputSize.props.inputStyles.name, "استایل ورودی"], [Keys.category.components.inputSize.props.inputStyles.description, "استایل‌های افزوده برای ورودی"],
        [Keys.category.components.inputSize.props.placeholder.name, "متن راهنما"], [Keys.category.components.inputSize.props.placeholder.description, "متن هنگام خالی بودن ورودی"],
        [Keys.category.components.inputSize.props.icon.name, "آیکون آغازین"], [Keys.category.components.inputSize.props.icon.description, "آیکون اختیاری پیش از ورودی"],
        [Keys.category.components.inputSize.props.buttonsWidth.name, "عرض دکمه‌ها"], [Keys.category.components.inputSize.props.buttonsWidth.description, "عرض هر دکمه افزایش یا کاهش بر حسب پیکسل"],
        [Keys.category.components.inputSize.props.iconIncrement.name, "آیکون افزایش"], [Keys.category.components.inputSize.props.iconIncrement.description, "آیکون دکمه افزایش مقدار"],
        [Keys.category.components.inputSize.props.iconDecrement.name, "آیکون کاهش"], [Keys.category.components.inputSize.props.iconDecrement.description, "آیکون دکمه کاهش مقدار"],
        [Keys.category.components.inputSize.props.min.name, "حداقل مقدار"], [Keys.category.components.inputSize.props.min.description, "کران پایین مقدار عددی"],
        [Keys.category.components.inputSize.props.max.name, "حداکثر مقدار"], [Keys.category.components.inputSize.props.max.description, "کران بالای مقدار عددی"],
        [Keys.category.components.inputSize.props.hasRules.name, "فعال‌سازی اعتبارسنجی"], [Keys.category.components.inputSize.props.hasRules.description, "اعتبارسنجی مقدار فعلی را نمایش می‌دهد"],
        [Keys.category.components.inputSize.props.isAbsoluteRule.name, "اعتبارسنجی مطلق"], [Keys.category.components.inputSize.props.isAbsoluteRule.description, "پیام‌های اعتبارسنجی را مطلق موقعیت‌دهی می‌کند"],
        [Keys.category.components.inputSize.props.listRules.name, "قواعد اعتبارسنجی"], [Keys.category.components.inputSize.props.listRules.description, "قواعد بررسی مقدار فعلی"],
        [Keys.category.components.inputSize.props.msgRules.name, "پیام‌های اعتبارسنجی"], [Keys.category.components.inputSize.props.msgRules.description, "پیام‌های سفارشی برای قواعد اعتبارسنجی"],
        [Keys.category.components.inputSize.schemas.form.name, "فرم"], [Keys.category.components.inputSize.schemas.form.description, "قاب شامل ورودی عددی و دکمه‌ها"],
        [Keys.category.components.inputSize.schemas.icon.name, "آیکون آغازین"], [Keys.category.components.inputSize.schemas.icon.description, "آیکون اختیاری برای تمرکز روی ورودی"],
        [Keys.category.components.inputSize.schemas.input.name, "ورودی عددی"], [Keys.category.components.inputSize.schemas.input.description, "ورودی عددی و ویژگی‌های آن"],
        [Keys.category.components.inputSize.schemas.decrement.name, "دکمه کاهش"], [Keys.category.components.inputSize.schemas.decrement.description, "دکمه کاهش مقدار به اندازه یک واحد"],
        [Keys.category.components.inputSize.schemas.increment.name, "دکمه افزایش"], [Keys.category.components.inputSize.schemas.increment.description, "دکمه افزایش مقدار به اندازه یک واحد"],
        [Keys.category.components.inputSize.schemas.validate.name, "اعتبارسنجی"], [Keys.category.components.inputSize.schemas.validate.description, "پیام‌های اعتبارسنجی مقدار ورودی"],
        [Keys.category.components.inputSize.methods.inputChange.name, "تغییر ورودی"], [Keys.category.components.inputSize.methods.inputChange.description, "هنگام تغییر مقدار عددی فراخوانی می‌شود"],
        [Keys.category.components.inputSize.methods.inputFocus.name, "تمرکز ورودی"], [Keys.category.components.inputSize.methods.inputFocus.description, "هنگام تمرکز روی ورودی فراخوانی می‌شود"],
        [Keys.category.components.inputSize.methods.inputBlur.name, "خروج از ورودی"], [Keys.category.components.inputSize.methods.inputBlur.description, "هنگام خروج از ورودی فراخوانی می‌شود"],
        [Keys.category.components.inputSize.examples.default.name, "پیش‌فرض"], [Keys.category.components.inputSize.examples.default.description, "ورودی عددی با دکمه‌های افزایش و کاهش"],
        [Keys.category.components.inputSize.examples.withBounds.name, "همراه کران"], [Keys.category.components.inputSize.examples.withBounds.description, "ورودی عددی محدود به حداقل و حداکثر"],
        [Keys.category.components.inputSize.examples.withIcon.name, "همراه آیکون"], [Keys.category.components.inputSize.examples.withIcon.description, "ورودی عددی با آیکون آغازین"],
        [Keys.category.components.inputSize.examples.withValidation.name, "همراه اعتبارسنجی"], [Keys.category.components.inputSize.examples.withValidation.description, "ورودی عددی با قواعد اعتبارسنجی"],
        [Keys.category.components.inputSimple.props.inputMin.name, "حداقل مقدار"],
        [Keys.category.components.inputSimple.props.inputMin.description, "کمترین مقدار مجاز برای ورودی عددی"],
        [Keys.category.components.inputSimple.props.inputMax.name, "حداکثر مقدار"],
        [Keys.category.components.inputSimple.props.inputMax.description, "بیشترین مقدار مجاز برای ورودی عددی"],
        [Keys.category.components.inputSimple.props.inputBorderTopLeftRadiusHas.name, "گوشه بالا-چپ"],
        [Keys.category.components.inputSimple.props.inputBorderTopLeftRadiusHas.description, "نمایش شعاع گوشه بالا-چپ قاب"],
        [Keys.category.components.inputSimple.props.inputBorderTopRightRadiusHas.name, "گوشه بالا-راست"],
        [Keys.category.components.inputSimple.props.inputBorderTopRightRadiusHas.description, "نمایش شعاع گوشه بالا-راست قاب"],
        [Keys.category.components.inputSimple.props.inputBorderBottomLeftRadiusHas.name, "گوشه پایین-چپ"],
        [Keys.category.components.inputSimple.props.inputBorderBottomLeftRadiusHas.description, "نمایش شعاع گوشه پایین-چپ قاب"],
        [Keys.category.components.inputSimple.props.inputBorderBottomRightRadiusHas.name, "گوشه پایین-راست"],
        [Keys.category.components.inputSimple.props.inputBorderBottomRightRadiusHas.description, "نمایش شعاع گوشه پایین-راست قاب"],
        [Keys.category.components.inputSimple.props.inputBorderTopHas.name, "لبه بالا"],
        [Keys.category.components.inputSimple.props.inputBorderTopHas.description, "نمایش لبه بالایی قاب"],
        [Keys.category.components.inputSimple.props.inputBorderRightHas.name, "لبه راست"],
        [Keys.category.components.inputSimple.props.inputBorderRightHas.description, "نمایش لبه سمت راست قاب"],
        [Keys.category.components.inputSimple.props.inputBorderBottomHas.name, "لبه پایین"],
        [Keys.category.components.inputSimple.props.inputBorderBottomHas.description, "نمایش لبه پایینی قاب"],
        [Keys.category.components.inputSimple.props.inputBorderLeftHas.name, "لبه چپ"],
        [Keys.category.components.inputSimple.props.inputBorderLeftHas.description, "نمایش لبه سمت چپ قاب"],
        [Keys.category.components.inputSimple.schemas.form.name, "فرم ورودی"],
        [Keys.category.components.inputSimple.schemas.form.description, "قاب اصلی ورودی ساده"],
        [Keys.category.components.inputSimple.schemas.input.name, "عنصر ورودی"],
        [Keys.category.components.inputSimple.schemas.input.description, "عنصر input و ویژگی‌های آن"],
        [Keys.category.components.inputSimple.schemas.clearIcon.name, "آیکون پاک‌کردن"],
        [Keys.category.components.inputSimple.schemas.clearIcon.description, "آیکون پاک‌کردن مقدار ورودی"],
        [Keys.category.components.inputSimple.methods.inputChange.description, "مقدار ورودی تغییر کرد"],
        [Keys.category.components.inputSimple.methods.inputFocus.description, "ورودی focus شد"],
        [Keys.category.components.inputSimple.methods.inputBlur.description, "focus از ورودی برداشته شد"],
        [Keys.category.components.inputSimple.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.inputSimple.examples.default.description, "ورودی ساده همراه با تغییر مقدار، focus و پاک‌کردن"],

        /// Components -> SimpleComponent -> InputDescriptionSimple
        [Keys.category.components.simpleComponent.inputDescriptionSimple.name, "ورودی توضیحات"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.description, "ورودی چندخطی متن با textarea بومی"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputName.name, "نام فیلد"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputName.description, "نام فیلد فرم برای textarea"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputDisable.name, "غیرفعال"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputDisable.description, "textarea و امکان پاک‌کردن آن را غیرفعال می‌کند"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputValue.name, "مقدار"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputValue.description, "مقدار فعلی متن چندخطی"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputClass.name, "کلاس‌های textarea"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputClass.description, "کلاس‌های CSS اضافی برای textarea"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputStyles.name, "استایل‌های textarea"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputStyles.description, "استایل‌های درون‌خطی اضافی برای textarea"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputPlaceholder.name, "متن راهنما"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputPlaceholder.description, "متنی که هنگام خالی بودن textarea نمایش داده می‌شود"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputRows.name, "تعداد سطرها"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputRows.description, "تعداد سطرهای اولیه قابل مشاهده"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputResize.name, "حالت تغییر اندازه"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputResize.description, "رفتار بومی تغییر اندازه textarea"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderColor.name, "رنگ کادر"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderColor.description, "رنگ کادر در حالت عادی"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderColorFocus.name, "رنگ کادر هنگام تمرکز"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderColorFocus.description, "رنگ کادر هنگام focus شدن textarea"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderWidth.name, "ضخامت کادر"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderWidth.description, "ضخامت کادر بر اساس اندازهٔ سیستم"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderRadius.name, "گردی گوشه‌ها"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderRadius.description, "گردی کادر بر اساس اندازهٔ سیستم"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderTopLeftRadiusHas.name, "گوشهٔ بالا-چپ"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderTopLeftRadiusHas.description, "نمایش گردی گوشهٔ بالا-چپ"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderTopRightRadiusHas.name, "گوشهٔ بالا-راست"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderTopRightRadiusHas.description, "نمایش گردی گوشهٔ بالا-راست"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderBottomLeftRadiusHas.name, "گوشهٔ پایین-چپ"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderBottomLeftRadiusHas.description, "نمایش گردی گوشهٔ پایین-چپ"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderBottomRightRadiusHas.name, "گوشهٔ پایین-راست"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderBottomRightRadiusHas.description, "نمایش گردی گوشهٔ پایین-راست"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderTopHas.name, "لبهٔ بالا"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderTopHas.description, "نمایش لبهٔ بالایی کادر"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderRightHas.name, "لبهٔ راست"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderRightHas.description, "نمایش لبهٔ راست کادر"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderBottomHas.name, "لبهٔ پایین"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderBottomHas.description, "نمایش لبهٔ پایینی کادر"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderLeftHas.name, "لبهٔ چپ"], [Keys.category.components.simpleComponent.inputDescriptionSimple.props.inputBorderLeftHas.description, "نمایش لبهٔ چپ کادر"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.schemas.form.name, "فرم textarea"], [Keys.category.components.simpleComponent.inputDescriptionSimple.schemas.form.description, "قاب اصلی شامل textarea و آیکون پاک‌کردن"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.schemas.textarea.name, "textarea"], [Keys.category.components.simpleComponent.inputDescriptionSimple.schemas.textarea.description, "عنصر بومی ورود متن چندخطی"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.schemas.clearIcon.name, "آیکون پاک‌کردن"], [Keys.category.components.simpleComponent.inputDescriptionSimple.schemas.clearIcon.description, "آیکونی که مقدار textarea را پاک می‌کند"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.methods.inputChange.description, "مقدار textarea تغییر کرد"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.methods.inputFocus.description, "textarea متمرکز شد"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.methods.inputBlur.description, "تمرکز از textarea برداشته شد"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.examples.default.name, "پیش‌فرض"], [Keys.category.components.simpleComponent.inputDescriptionSimple.examples.default.description, "textarea چندخطی با رویداد تغییر مقدار و امکان پاک‌کردن"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.examples.disabled.name, "غیرفعال"], [Keys.category.components.simpleComponent.inputDescriptionSimple.examples.disabled.description, "نمایش مقدار textarea در حالت غیرفعال"],
        [Keys.category.components.simpleComponent.inputDescriptionSimple.examples.customRows.name, "تعداد سطر دلخواه"], [Keys.category.components.simpleComponent.inputDescriptionSimple.examples.customRows.description, "textarea با تعداد سطر و حالت تغییر اندازهٔ سفارشی"],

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
        [Keys.category.components.inputFile.texts.dropHint, "فایل‌ها را انتخاب کنید یا اینجا رها کنید"], [Keys.category.components.inputFile.texts.validateSize, "اندازه فایل از حداکثر مجاز ({{fileMaxSize}} کیلوبایت) بیشتر است"],
        [Keys.category.components.inputFile.texts.validateAccept, "نوع فایل مجاز نیست ({{fileAccept}})"], [Keys.category.components.inputFile.texts.deleteTitle, "حذف فایل"], [Keys.category.components.inputFile.texts.deleteQuestion, "آیا از حذف این فایل مطمئن هستید؟"],
        [Keys.category.components.inputFile.texts.accept, "حذف"], [Keys.category.components.inputFile.texts.cancel, "لغو"], [Keys.category.components.inputFile.texts.fileSizeUnit, "کیلوبایت"],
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
        [Keys.category.components.inputColor.name, "ورودی رنگ"], [Keys.category.components.inputColor.description, "انتخاب‌گر رنگ با کنترل‌های ته‌رنگ، اشباع، روشنایی و شفافیت"],
        [Keys.category.components.inputColor.props.colorSelected.name, "رنگ انتخاب‌شده"], [Keys.category.components.inputColor.props.colorSelected.description, "مقدار کنترل‌شده رنگ انتخاب‌شده"],
        [Keys.category.components.inputColor.props.showTitleFront.name, "نمایش مقدار رنگ"], [Keys.category.components.inputColor.props.showTitleFront.description, "نمایش مقدار hex کنار نمونه رنگ"],
        [Keys.category.components.inputColor.props.colorSelector.name, "???? ????? ???????? ???"], [Keys.category.components.inputColor.props.colorSelector.description, "?????? ??? ??? ????? ??? ????? ??? ?? ????? ????? ????? ???"],
        [Keys.category.components.inputColor.props.borderColor.name, "حاشیه نمونه رنگ"], [Keys.category.components.inputColor.props.borderColor.description, "رنگ حاشیه نمونه رنگ"],
        [Keys.category.components.inputColor.props.formClass.name, "کلاس‌های نمونه رنگ"], [Keys.category.components.inputColor.props.formClass.description, "کلاس‌های CSS اضافی نمونه رنگ"],
        [Keys.category.components.inputColor.props.formStyles.name, "استایل نمونه رنگ"], [Keys.category.components.inputColor.props.formStyles.description, "استایل‌های اضافی نمونه رنگ"],
        [Keys.category.components.inputColor.props.optionHeight.name, "ارتفاع انتخاب‌گر"], [Keys.category.components.inputColor.props.optionHeight.description, "ارتفاع انتخاب‌گر بر حسب پیکسل"],
        [Keys.category.components.inputColor.props.optionWidth.name, "عرض انتخاب‌گر"], [Keys.category.components.inputColor.props.optionWidth.description, "عرض انتخاب‌گر بر حسب پیکسل"],
        [Keys.category.components.inputColor.props.optionStyles.name, "استایل انتخاب‌گر"], [Keys.category.components.inputColor.props.optionStyles.description, "استایل‌های اضافی پنل انتخاب‌گر"],
        [Keys.category.components.inputColor.props.backgroundColorBody.name, "پس‌زمینه انتخاب‌گر"], [Keys.category.components.inputColor.props.backgroundColorBody.description, "رنگ پس‌زمینه پنل انتخاب‌گر"],
        [Keys.category.components.inputColor.props.colorBody.name, "رنگ متن انتخاب‌گر"], [Keys.category.components.inputColor.props.colorBody.description, "رنگ متن اطلاعات انتخاب‌گر"],
        [Keys.category.components.inputColor.props.colorIconClear.name, "رنگ آیکون پاک‌کردن"], [Keys.category.components.inputColor.props.colorIconClear.description, "رنگ آیکون پاک‌کردن"],
        [Keys.category.components.inputColor.props.colorIconEmpty.name, "رنگ آیکون خالی"], [Keys.category.components.inputColor.props.colorIconEmpty.description, "رنگ آیکون حالت خالی"],
        [Keys.category.components.inputColor.props.hasRules.name, "فعال‌سازی اعتبارسنجی"], [Keys.category.components.inputColor.props.hasRules.description, "نمایش اعتبارسنجی رنگ انتخاب‌شده"],
        [Keys.category.components.inputColor.props.isAbsoluteRule.name, "اعتبارسنجی مطلق"], [Keys.category.components.inputColor.props.isAbsoluteRule.description, "موقعیت‌دهی مطلق پیام‌های اعتبارسنجی"],
        [Keys.category.components.inputColor.props.listRules.name, "قواعد اعتبارسنجی"], [Keys.category.components.inputColor.props.listRules.description, "قواعد بررسی رنگ انتخاب‌شده"],
        [Keys.category.components.inputColor.props.msgRules.name, "پیام‌های اعتبارسنجی"], [Keys.category.components.inputColor.props.msgRules.description, "پیام‌های سفارشی اعتبارسنجی"],
        [Keys.category.components.inputColor.schemas.form.name, "فرم"], [Keys.category.components.inputColor.schemas.form.description, "نمونه رنگ و محرک انتخاب‌گر"],
        [Keys.category.components.inputColor.schemas.formColorBox.name, "باکس رنگ"], [Keys.category.components.inputColor.schemas.formColorBox.description, "نمونهٔ رنگ قابل کلیک برای بازکردن انتخاب‌گر"],
        [Keys.category.components.inputColor.schemas.formColorText.name, "متن رنگ"], [Keys.category.components.inputColor.schemas.formColorText.description, "مقدار رنگ در کنار نمونهٔ رنگ"],
        [Keys.category.components.inputColor.schemas.formIcon.name, "آیکون فرم رنگ"], [Keys.category.components.inputColor.schemas.formIcon.description, "آیکون پاک‌کردن رنگ انتخاب‌شده"],
        [Keys.category.components.inputColor.schemas.swatch.name, "نمونه رنگ"], [Keys.category.components.inputColor.schemas.swatch.description, "رنگ فعلی و محرک انتخاب‌گر"],
        [Keys.category.components.inputColor.schemas.title.name, "مقدار رنگ"], [Keys.category.components.inputColor.schemas.title.description, "نمایش رنگ انتخاب‌شده با قالب hex"],
        [Keys.category.components.inputColor.schemas.iconEmpty.name, "آیکون خالی"], [Keys.category.components.inputColor.schemas.iconEmpty.description, "آیکون هنگام انتخاب‌نشدن رنگ"],
        [Keys.category.components.inputColor.schemas.iconClear.name, "آیکون پاک‌کردن"], [Keys.category.components.inputColor.schemas.iconClear.description, "کنترل پاک‌کردن رنگ انتخاب‌شده"],
        [Keys.category.components.inputColor.schemas.picker.name, "انتخاب‌گر"], [Keys.category.components.inputColor.schemas.picker.description, "پنل شناور انتخاب رنگ"],
        [Keys.category.components.inputColor.schemas.slArea.name, "اشباع و روشنایی"], [Keys.category.components.inputColor.schemas.slArea.description, "سطح انتخاب اشباع و روشنایی"],
        [Keys.category.components.inputColor.schemas.hue.name, "ته‌رنگ"], [Keys.category.components.inputColor.schemas.hue.description, "کنترل انتخاب ته‌رنگ"],
        [Keys.category.components.inputColor.schemas.opacity.name, "شفافیت"], [Keys.category.components.inputColor.schemas.opacity.description, "کنترل انتخاب شفافیت"],
        [Keys.category.components.inputColor.schemas.infoHex.name, "مقدار Hex"], [Keys.category.components.inputColor.schemas.infoHex.description, "مقدار hex همراه با امکان کپی"],
        [Keys.category.components.inputColor.schemas.infoOpacity.name, "مقدار شفافیت"], [Keys.category.components.inputColor.schemas.infoOpacity.description, "درصد شفافیت فعلی"],
        [Keys.category.components.inputColor.schemas.infoFormats.name, "قالب‌های رنگ"], [Keys.category.components.inputColor.schemas.infoFormats.description, "نمایش رنگ انتخاب‌شده در قالب‌های متداول"],
        [Keys.category.components.inputColor.schemas.recent, "رنگ‌های اخیر"],
        [Keys.category.components.inputColor.schemas.themeColors, "رنگ‌های تم"],
        [Keys.category.components.inputColor.schemas.confirm, "تأیید"],
        [Keys.category.components.inputColor.schemas.cancel, "لغو"],
        [Keys.category.components.inputColor.schemas.validate.name, "اعتبارسنجی"], [Keys.category.components.inputColor.schemas.validate.description, "پیام‌های اعتبارسنجی رنگ انتخاب‌شده"],
        [Keys.category.components.inputColor.methods.change.description, "هنگام تغییر رنگ انتخاب‌شده فراخوانی می‌شود"],
        [Keys.category.components.inputColor.examples.default.name, "پیش‌فرض"], [Keys.category.components.inputColor.examples.default.description, "انتخاب‌گر رنگ با label و callback تغییر"],
        [Keys.category.components.inputColor.examples.color.name, "??? ???"], [Keys.category.components.inputColor.examples.color.description, "????? ??? ???? ??????? ????????? ???? ????? ????? ???"],
        [Keys.category.components.inputColor.examples.colorText.name, "??? ????? ?????"], [Keys.category.components.inputColor.examples.colorText.description, "????? ??? ? ????? ?????????? ?? ???? ??"],
        /// Components -> SelectCustomSimple
        [Keys.category.components.inputPhone.name, "ورودی تلفن"], [Keys.category.components.inputPhone.description, "ورودی شماره تلفن با انتخاب‌گرهای اختیاری کشور و شهر"],
        [Keys.category.components.inputPhone.props.countryHas.name, "نمایش انتخاب‌گر کشور"], [Keys.category.components.inputPhone.props.countryHas.description, "انتخاب‌گر کشور را نمایش می‌دهد"],
        [Keys.category.components.inputPhone.props.countryWidth.name, "عرض انتخاب‌گر کشور"], [Keys.category.components.inputPhone.props.countryWidth.description, "عرض انتخاب‌گر کشور بر حسب پیکسل"],
        [Keys.category.components.inputPhone.props.countryValue.name, "کشور انتخاب‌شده"], [Keys.category.components.inputPhone.props.countryValue.description, "شناسه کشور انتخاب‌شده"],
        [Keys.category.components.inputPhone.props.countryOptions.name, "کشورها"], [Keys.category.components.inputPhone.props.countryOptions.description, "گزینه‌های کشور شامل شناسه، نام و کد تماس"],
        [Keys.category.components.inputPhone.props.cityHas.name, "نمایش انتخاب‌گر شهر"], [Keys.category.components.inputPhone.props.cityHas.description, "انتخاب‌گر شهر را نمایش می‌دهد"],
        [Keys.category.components.inputPhone.props.cityWidth.name, "عرض انتخاب‌گر شهر"], [Keys.category.components.inputPhone.props.cityWidth.description, "عرض انتخاب‌گر شهر بر حسب پیکسل"],
        [Keys.category.components.inputPhone.props.cityValue.name, "شهر انتخاب‌شده"], [Keys.category.components.inputPhone.props.cityValue.description, "شناسه شهر انتخاب‌شده"],
        [Keys.category.components.inputPhone.props.cityOptions.name, "شهرها"], [Keys.category.components.inputPhone.props.cityOptions.description, "گزینه‌های شهر شامل شناسه، نام، کد منطقه و شناسه کشور"],
        [Keys.category.components.inputPhone.props.selectWidth.name, "عرض منوی انتخاب‌گر"], [Keys.category.components.inputPhone.props.selectWidth.description, "عرض منوی گزینه‌های کشور و شهر"],
        [Keys.category.components.inputPhone.schemas.countrySelect.name, "انتخاب‌گر کشور"], [Keys.category.components.inputPhone.schemas.countrySelect.description, "کنترل انتخاب کشور"],
        [Keys.category.components.inputPhone.schemas.citySelect.name, "انتخاب‌گر شهر"], [Keys.category.components.inputPhone.schemas.citySelect.description, "کنترل انتخاب شهر بر اساس کشور"],
        [Keys.category.components.inputPhone.methods.selectCountryChange.description, "پس از تغییر کشور انتخاب‌شده فراخوانی می‌شود"],
        [Keys.category.components.inputPhone.methods.selectCityChange.description, "پس از تغییر شهر انتخاب‌شده فراخوانی می‌شود"],
        [Keys.category.components.inputPhone.examples.withoutLocationSelectors.name, "بدون انتخاب‌گر مکان"], [Keys.category.components.inputPhone.examples.withoutLocationSelectors.description, "ورودی تلفن بدون انتخاب‌گر کشور یا شهر"],
        [Keys.category.components.selectCustomSimple.name, "انتخاب‌گر سفارشی"],
        [Keys.category.components.selectCustomSimple.description, "انتخاب گزینه با جست‌وجوی نام و پیشوند"],
        [Keys.category.components.selectCustomSimple.props.selectName.name, "نام فیلد"],
        [Keys.category.components.selectCustomSimple.props.selectName.description, "نام فیلد فرم برای مقدار انتخاب‌شده"],
        [Keys.category.components.selectCustomSimple.props.selectDisable.name, "غیرفعال"],
        [Keys.category.components.selectCustomSimple.props.selectDisable.description, "تعامل با انتخاب‌گر را غیرفعال می‌کند"],
        [Keys.category.components.selectCustomSimple.props.selectValue.name, "شناسه انتخاب‌شده"],
        [Keys.category.components.selectCustomSimple.props.selectValue.description, "شناسه گزینه انتخاب‌شده"],
        [Keys.category.components.selectCustomSimple.props.selectClass.name, "کلاس‌های انتخاب‌گر"],
        [Keys.category.components.selectCustomSimple.props.selectClass.description, "کلاس‌های CSS اضافی قاب انتخاب‌گر"],
        [Keys.category.components.selectCustomSimple.props.selectStyles.name, "استایل‌های انتخاب‌گر"],
        [Keys.category.components.selectCustomSimple.props.selectStyles.description, "استایل‌های CSS اضافی قاب انتخاب‌گر"],
        [Keys.category.components.selectCustomSimple.props.selectHeaderStylesEnabled.name, "استایل‌های پیش‌فرض سربرگ"],
        [Keys.category.components.selectCustomSimple.props.selectHeaderStylesEnabled.description, "اعمال استایل‌های چیدمان پیش‌فرض روی سربرگ انتخاب‌گر"],
        [Keys.category.components.selectCustomSimple.props.selectPlaceholder.name, "متن جایگزین"],
        [Keys.category.components.selectCustomSimple.props.selectPlaceholder.description, "متنی که در نبود گزینه انتخاب‌شده نمایش داده می‌شود"],
        [Keys.category.components.selectCustomSimple.props.selectOptions.name, "گزینه‌ها"],
        [Keys.category.components.selectCustomSimple.props.selectOptions.description, "فهرست گزینه‌های دارای شناسه، نام و پیشوند"],
        [Keys.category.components.selectCustomSimple.props.prefixItemsWidth.name, "عرض پیشوند گزینه"],
        [Keys.category.components.selectCustomSimple.props.prefixItemsWidth.description, "عرض CSS اختصاص‌یافته به پیشوند هر گزینه"],
        [Keys.category.components.selectCustomSimple.props.selectTypeShow.name, "نمایش گزینه انتخاب‌شده"],
        [Keys.category.components.selectCustomSimple.props.selectTypeShow.description, "نمایش نام، پیشوند یا هر دو"],
        [Keys.category.components.selectCustomSimple.props.selectBorderTopLeftRadiusHas.name, "گوشه بالا-چپ"],
        [Keys.category.components.selectCustomSimple.props.selectBorderTopLeftRadiusHas.description, "نمایش شعاع گوشه بالا-چپ قاب"],
        [Keys.category.components.selectCustomSimple.props.selectBorderTopRightRadiusHas.name, "گوشه بالا-راست"],
        [Keys.category.components.selectCustomSimple.props.selectBorderTopRightRadiusHas.description, "نمایش شعاع گوشه بالا-راست قاب"],
        [Keys.category.components.selectCustomSimple.props.selectBorderBottomLeftRadiusHas.name, "گوشه پایین-چپ"],
        [Keys.category.components.selectCustomSimple.props.selectBorderBottomLeftRadiusHas.description, "نمایش شعاع گوشه پایین-چپ قاب"],
        [Keys.category.components.selectCustomSimple.props.selectBorderBottomRightRadiusHas.name, "گوشه پایین-راست"],
        [Keys.category.components.selectCustomSimple.props.selectBorderBottomRightRadiusHas.description, "نمایش شعاع گوشه پایین-راست قاب"],
        [Keys.category.components.selectCustomSimple.props.selectBorderTopHas.name, "لبه بالا"],
        [Keys.category.components.selectCustomSimple.props.selectBorderTopHas.description, "نمایش لبه بالایی قاب"],
        [Keys.category.components.selectCustomSimple.props.selectBorderRightHas.name, "لبه راست"],
        [Keys.category.components.selectCustomSimple.props.selectBorderRightHas.description, "نمایش لبه سمت راست قاب"],
        [Keys.category.components.selectCustomSimple.props.selectBorderBottomHas.name, "لبه پایین"],
        [Keys.category.components.selectCustomSimple.props.selectBorderBottomHas.description, "نمایش لبه پایینی قاب"],
        [Keys.category.components.selectCustomSimple.props.selectBorderLeftHas.name, "لبه چپ"],
        [Keys.category.components.selectCustomSimple.props.selectBorderLeftHas.description, "نمایش لبه سمت چپ قاب"],
        [Keys.category.components.selectCustomSimple.schemas.form.name, "فرم انتخاب‌گر"],
        [Keys.category.components.selectCustomSimple.schemas.form.description, "محتوای اصلی انتخاب‌گر"],
        [Keys.category.components.selectCustomSimple.schemas.formValue.name, "مقدار فرم"],
        [Keys.category.components.selectCustomSimple.schemas.formValue.description, "ورودی مخفی مقدار انتخاب‌شده"],
        [Keys.category.components.selectCustomSimple.schemas.select.name, "انتخاب‌گر"],
        [Keys.category.components.selectCustomSimple.schemas.select.description, "کنترل اصلی انتخاب گزینه"],
        [Keys.category.components.selectCustomSimple.schemas.selectHeader.name, "سرآیند انتخاب‌گر"],
        [Keys.category.components.selectCustomSimple.schemas.selectHeader.description, "قاب شامل مقدار و آیکون منو"],
        [Keys.category.components.selectCustomSimple.schemas.selectHeaderText.name, "متن انتخاب‌شده"],
        [Keys.category.components.selectCustomSimple.schemas.selectHeaderText.description, "نام یا پیشوند گزینه انتخاب‌شده"],
        [Keys.category.components.selectCustomSimple.schemas.selectHeaderIcon.name, "آیکون منو"],
        [Keys.category.components.selectCustomSimple.schemas.selectHeaderIcon.description, "جهت باز یا بسته بودن منو"],
        [Keys.category.components.selectCustomSimple.schemas.selectBody.name, "بدنه منو"],
        [Keys.category.components.selectCustomSimple.schemas.selectBody.description, "ورودی جست‌وجو و فهرست گزینه‌ها"],
        [Keys.category.components.selectCustomSimple.schemas.selectSearch.name, "جست‌وجو"],
        [Keys.category.components.selectCustomSimple.schemas.selectSearch.description, "فیلتر گزینه‌ها بر اساس نام و پیشوند"],
        [Keys.category.components.selectCustomSimple.schemas.selectOptions.name, "فهرست گزینه‌ها"],
        [Keys.category.components.selectCustomSimple.schemas.selectOptions.description, "فهرست گزینه‌های قابل انتخاب"],
        [Keys.category.components.selectCustomSimple.schemas.selectOption.name, "گزینه"],
        [Keys.category.components.selectCustomSimple.schemas.selectOption.description, "نمایش و انتخاب یک گزینه"],
        [Keys.category.components.selectCustomSimple.methods.selectChange.description, "گزینه انتخاب‌شده تغییر کرد"],
        [Keys.category.components.selectCustomSimple.methods.selectSearch.description, "متن جست‌وجو تغییر کرد"],
        [Keys.category.components.selectCustomSimple.methods.selectOpen.description, "فهرست گزینه‌ها باز شد"],
        [Keys.category.components.selectCustomSimple.methods.selectClose.description, "فهرست گزینه‌ها بسته شد"],
        [Keys.category.components.selectCustomSimple.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.selectCustomSimple.examples.default.description, "انتخاب‌گر با جست‌وجو و گزینه‌های نمونه"],

        /// Components -> InputAgreementCheckBox
        [
            Keys.category.components.inputAgreementCheckBox.name,
            "چک‌باکس توافق"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.description,
            "کامپوننت چک‌باکس توافق با قابلیت انتخاب همه و مرتب‌سازی"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.value.name,
            "مقدار"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.value.description,
            "آرایه‌ای از شناسه‌های انتخاب‌شده"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.isDisable.name,
            "غیرفعال"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.isDisable.description,
            "آیا تمام چک‌باکس‌ها غیرفعال هستند"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.name.name,
            "نام"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.name.description,
            "نام داخلی کامپوننت"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.labelShow.name,
            "نمایش برچسب"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.labelShow.description,
            "آیا برچسب کامپوننت نمایش داده شود"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.labelTitle.name,
            "عنوان برچسب"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.labelTitle.description,
            "عنوان برچسب کامپوننت"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.labelTooltipDescription.name,
            "توضیحات تول‌تیپ برچسب"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.labelTooltipDescription.description,
            "توضیحات تول‌تیپ برچسب کامپوننت"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxAllTitle.name,
            "عنوان انتخاب همه"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxAllTitle.description,
            "عنوان چک‌باکس «انتخاب همه»"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxList.name,
            "لیست چک‌باکس‌ها"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxList.description,
            "آرایه‌ای از آیتم‌های چک‌باکس با شناسه و عنوان"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxOrderStatus.name,
            "وضعیت مرتب‌سازی"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxOrderStatus.description,
            "آیا مرتب‌سازی چک‌باکس‌ها فعال است"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxOrder.name,
            "ترتیب چک‌باکس‌ها"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.checkBoxOrder.description,
            "آرایه‌ای از شناسه‌ها برای تعیین ترتیب نمایش"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.maxHeightItems.name,
            "حداکثر ارتفاع لیست"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.props.maxHeightItems.description,
            "حداکثر ارتفاع بخش لیست چک‌باکس‌ها"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.main.name,
            "بخش اصلی"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.main.description,
            "کانتینر اصلی کامپوننت"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainInputOrder.name,
            "ورودی مرتب‌سازی"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainInputOrder.description,
            "ورودی مخفی برای ارسال ترتیب به فرم"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainCheckBoxAll.name,
            "چک‌باکس انتخاب همه"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainCheckBoxAll.description,
            "چک‌باکس برای انتخاب همه آیتم‌ها"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainCheckBoxList.name,
            "لیست چک‌باکس‌ها"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainCheckBoxList.description,
            "بخش نمایش لیست چک‌باکس‌های فردی"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainCheckBoxListCheckBoxItem.name,
            "آیتم چک‌باکس"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.schemas.mainCheckBoxListCheckBoxItem.description,
            "یک آیتم چک‌باکس در لیست"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.methods.clickAll.description,
            "کالبک هنگام کلیک روی چک‌باکس انتخاب همه"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.methods.clickItem.description,
            "کالبک هنگام کلیک روی یک چک‌باکس فردی"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.examples.default.name,
            "پیش‌فرض"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.examples.default.description,
            "نمایش یک چک‌باکس توافق با چند آیتم"
        ],
        [
            Keys.category.components.inputAgreementCheckBox.texts.checkBoxAllTitle,
            "انتخاب همه"
        ],

        [
            Keys.category.components.inputAgreementCheckBox.texts.checkBoxAllLabel,
            "انتخاب همه (برچسب)"
        ],

        [ Keys.category.components.draggableOrdersY.name, "مرتب‌سازی درگ عمودی" ],
        [ Keys.category.components.draggableOrdersY.description, "لیست عمودی با پشتیبانی سنجاق و مرتب‌سازی با درگ" ],

        [ Keys.category.components.draggableOrdersY.props.draggableOrderStatus.name, "وضعیت مرتب‌سازی" ],
        [ Keys.category.components.draggableOrdersY.props.draggableOrderStatus.description, "فعال‌سازی تغییر ترتیب با درگ" ],
        [ Keys.category.components.draggableOrdersY.props.draggablePinStatus.name, "وضعیت سنجاق" ],
        [ Keys.category.components.draggableOrdersY.props.draggablePinStatus.description, "نمایش آیکون سنجاق و پشتیبانی از سنجاق" ],
        [ Keys.category.components.draggableOrdersY.props.draggableItems.name, "آیتم‌ها" ],
        [ Keys.category.components.draggableOrdersY.props.draggableItems.description, "فهرست آیتم‌ها با شناسه/بدنه/سنجاق" ],
        [ Keys.category.components.draggableOrdersY.props.draggableOrders.name, "ترتیب" ],
        [ Keys.category.components.draggableOrdersY.props.draggableOrders.description, "ترتیب صریح شناسه آیتم‌ها (ناپین‌ها در انتها افزوده می‌شوند)" ],

        [ Keys.category.components.draggableOrdersY.schemas.main.name, "بخش اصلی" ],
        [ Keys.category.components.draggableOrdersY.schemas.main.description, "کانتینر اصلی" ],
        [ Keys.category.components.draggableOrdersY.schemas.mainListItem.name, "آیتم" ],
        [ Keys.category.components.draggableOrdersY.schemas.mainListItem.description, "یک آیتم لیست" ],

        [ Keys.category.components.draggableOrdersY.methods.update.description, "فراخوانی پس از تغییر ترتیب" ],

        [ Keys.category.components.draggableOrdersY.examples.default.name, "پیش‌فرض" ],
        [ Keys.category.components.draggableOrdersY.examples.default.description, "لیست عمودی ساده با یک آیتم سنجاق‌شده" ],

        // متن‌های کمکی DraggableOrdersY
        [ Keys.category.components.draggableOrdersY.texts.placeholderInsertHere, "اینجا رها کنید" ],

        /// Components -> InputListSelector
        [ Keys.category.components.inputListSelector.name, "انتخاب‌گر لیست" ],
        [ Keys.category.components.inputListSelector.description, "انتخاب ستون‌ها از طریق منوی شناور با چک‌باکس" ],

        [ Keys.category.components.inputListSelector.props.inputBackgroundColor.name, "رنگ پس‌زمینه ورودی" ],
        [ Keys.category.components.inputListSelector.props.inputBackgroundColor.description, "رنگ پس‌زمینه بخش اصلی انتخاب‌گر" ],
        [ Keys.category.components.inputListSelector.props.menuBackgroundColor.name, "رنگ پس‌زمینه منو" ],
        [ Keys.category.components.inputListSelector.props.menuBackgroundColor.description, "رنگ پس‌زمینه منوی شناور" ],
        [ Keys.category.components.inputListSelector.props.menuBorderColor.name, "رنگ حاشیه منو" ],
        [ Keys.category.components.inputListSelector.props.menuBorderColor.description, "رنگ حاشیه منوی شناور" ],
        [ Keys.category.components.inputListSelector.props.columns.name, "ستون‌ها" ],
        [ Keys.category.components.inputListSelector.props.columns.description, "لیست ستون‌های قابل انتخاب" ],
        [ Keys.category.components.inputListSelector.props.icon.name, "آیکون" ],
        [ Keys.category.components.inputListSelector.props.icon.description, "آیکون نمایش‌داده‌شده برای باز کردن منو" ],
        [ Keys.category.components.inputListSelector.props.showListSelected.name, "نمایش لیست انتخاب‌شده" ],
        [ Keys.category.components.inputListSelector.props.showListSelected.description, "آیا لیست آیتم‌های انتخاب‌شده نمایش داده شود" ],
        [ Keys.category.components.inputListSelector.props.labelShow.name, "نمایش برچسب" ],
        [ Keys.category.components.inputListSelector.props.labelShow.description, "آیا برچسب نمایش داده شود" ],
        [ Keys.category.components.inputListSelector.props.widthBody.name, "عرض بدنه" ],
        [ Keys.category.components.inputListSelector.props.widthBody.description, "عرض منوی شناور" ],
        [ Keys.category.components.inputListSelector.props.heightBody.name, "ارتفاع بدنه" ],
        [ Keys.category.components.inputListSelector.props.heightBody.description, "ارتفاع منوی شناور" ],
        [ Keys.category.components.inputListSelector.props.heightItems.name, "ارتفاع آیتم‌ها" ],
        [ Keys.category.components.inputListSelector.props.heightItems.description, "ارتفاع هر آیتم چک‌باکس" ],
        [ Keys.category.components.inputListSelector.props.titleAll.name, "عنوان انتخاب همه" ],
        [ Keys.category.components.inputListSelector.props.titleAll.description, "متن دکمه انتخاب همه" ],
        [ Keys.category.components.inputListSelector.props.draggable.name, "قابل کشیدن" ],
        [ Keys.category.components.inputListSelector.props.draggable.description, "آیا ترتیب آیتم‌ها قابل تغییر با کشیدن باشد" ],
        [ Keys.category.components.inputListSelector.props.backgroundColorIcon.name, "رنگ پس‌زمینه آیکون" ],
        [ Keys.category.components.inputListSelector.props.backgroundColorIcon.description, "رنگ پس‌زمینه آیکون انتخاب‌گر" ],
        [ Keys.category.components.inputListSelector.props.colorIcon.name, "رنگ آیکون" ],
        [ Keys.category.components.inputListSelector.props.colorIcon.description, "رنگ آیکون انتخاب‌گر" ],

        [ Keys.category.components.inputListSelector.schemas.main.name, "بخش اصلی" ],
        [ Keys.category.components.inputListSelector.schemas.main.description, "بخش اصلی انتخاب‌گر لیست" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormFloatMenu.name, "منوی شناور" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormFloatMenu.description, "منوی شناور انتخاب ستون‌ها" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormFloatMenuIconList.name, "آیکون منو" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormFloatMenuIconList.description, "آیکون باز کردن منوی شناور" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormFloatMenuCheckBoxes.name, "چک‌باکس‌ها" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormFloatMenuCheckBoxes.description, "لیست چک‌باکس‌های انتخاب ستون" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormListSelected.name, "لیست انتخاب‌شده" ],
        [ Keys.category.components.inputListSelector.schemas.mainFormListSelected.description, "اسکرولر آیتم‌های انتخاب‌شده" ],

        [ Keys.category.components.inputListSelector.methods.clickIcon.description, "کلیک روی آیکون انتخاب‌گر" ],
        [ Keys.category.components.inputListSelector.methods.clickAccept.description, "تأیید انتخاب ستون‌ها" ],
        [ Keys.category.components.inputListSelector.methods.clickReject.description, "رد انتخاب ستون‌ها" ],
        [ Keys.category.components.inputListSelector.methods.callbackColSelector.description, "کال‌بک پس از نهایی‌سازی ترتیب ستون‌ها" ],
        [ Keys.category.components.inputListSelector.methods.deleteSelectedItem.description, "حذف آیتم از لیست انتخاب‌شده" ],

        [ Keys.category.components.inputListSelector.examples.default.name, "پیش‌فرض" ],
        [ Keys.category.components.inputListSelector.examples.default.description, "نمونه پیش‌فرض انتخاب‌گر لیست" ],

        /// Components -> ListSelectedScroller
        [ Keys.category.components.listSelectedScroller.name, "اسکرولر لیست انتخاب‌شده" ],
        [ Keys.category.components.listSelectedScroller.description, "نمایش لیست آیتم‌های انتخاب‌شده با قابلیت اسکرول و حذف" ],

        [ Keys.category.components.listSelectedScroller.props.value.name, "مقادیر انتخاب‌شده" ],
        [ Keys.category.components.listSelectedScroller.props.value.description, "آرایه‌ای از شناسه‌های آیتم‌های انتخاب‌شده" ],
        [ Keys.category.components.listSelectedScroller.props.name.name, "نام" ],
        [ Keys.category.components.listSelectedScroller.props.name.description, "نام فیلد ورودی" ],
        [ Keys.category.components.listSelectedScroller.props.borderBackgroundColor.name, "رنگ پس‌زمینه قاب" ],
        [ Keys.category.components.listSelectedScroller.props.borderBackgroundColor.description, "رنگ پس‌زمینه قاب بیرونی" ],
        [ Keys.category.components.listSelectedScroller.props.borderColor.name, "رنگ قاب" ],
        [ Keys.category.components.listSelectedScroller.props.borderColor.description, "رنگ حاشیه قاب بیرونی" ],
        [ Keys.category.components.listSelectedScroller.props.borderClass.name, "کلاس قاب" ],
        [ Keys.category.components.listSelectedScroller.props.borderClass.description, "کلاس‌های CSS قاب بیرونی" ],
        [ Keys.category.components.listSelectedScroller.props.borderStyles.name, "استایل قاب" ],
        [ Keys.category.components.listSelectedScroller.props.borderStyles.description, "استایل‌های inline قاب بیرونی" ],
        [ Keys.category.components.listSelectedScroller.props.borderWidth.name, "ضخامت قاب" ],
        [ Keys.category.components.listSelectedScroller.props.borderWidth.description, "ضخامت حاشیه قاب بیرونی" ],
        [ Keys.category.components.listSelectedScroller.props.borderRadius.name, "شعاع قاب" ],
        [ Keys.category.components.listSelectedScroller.props.borderRadius.description, "شعاع گوشه‌های قاب بیرونی" ],
        [ Keys.category.components.listSelectedScroller.props.list.name, "لیست" ],
        [ Keys.category.components.listSelectedScroller.props.list.description, "فهرست کامل آیتم‌ها" ],
        [ Keys.category.components.listSelectedScroller.props.listMaxShow.name, "حداکثر نمایش" ],
        [ Keys.category.components.listSelectedScroller.props.listMaxShow.description, "حداکثر تعداد آیتم‌های نمایش‌داده‌شده" ],
        [ Keys.category.components.listSelectedScroller.props.listType.name, "نوع لیست" ],
        [ Keys.category.components.listSelectedScroller.props.listType.description, "نوع نمایش لیست (فعال یا ثابت)" ],
        [ Keys.category.components.listSelectedScroller.props.listFreezeSeparator.name, "جداکننده ثابت" ],
        [ Keys.category.components.listSelectedScroller.props.listFreezeSeparator.description, "جداکننده متن در حالت ثابت" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderBackgroundColor.name, "رنگ پس‌زمینه قاب آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderBackgroundColor.description, "رنگ پس‌زمینه قاب هر آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderColor.name, "رنگ حاشیه آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderColor.description, "رنگ حاشیه قاب هر آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderClass.name, "کلاس قاب آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderClass.description, "کلاس‌های CSS قاب هر آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderStyles.name, "استایل قاب آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderStyles.description, "استایل‌های inline قاب هر آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderWidth.name, "ضخامت قاب آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderWidth.description, "ضخامت حاشیه قاب هر آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderRadius.name, "شعاع قاب آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listBorderRadius.description, "شعاع گوشه‌های قاب هر آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listTitleColor.name, "رنگ عنوان آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listTitleColor.description, "رنگ متن عنوان هر آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listTitleClass.name, "کلاس عنوان آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listTitleClass.description, "کلاس‌های CSS عنوان هر آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listTitleStyles.name, "استایل عنوان آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listTitleStyles.description, "استایل‌های inline عنوان هر آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listIconCloseClass.name, "کلاس آیکون بستن" ],
        [ Keys.category.components.listSelectedScroller.props.listIconCloseClass.description, "کلاس‌های CSS آیکون بستن آیتم" ],
        [ Keys.category.components.listSelectedScroller.props.listIconCloseStyles.name, "استایل آیکون بستن" ],
        [ Keys.category.components.listSelectedScroller.props.listIconCloseStyles.description, "استایل‌های inline آیکون بستن آیتم" ],

        [ Keys.category.components.listSelectedScroller.schemas.border.name, "قاب اصلی" ],
        [ Keys.category.components.listSelectedScroller.schemas.border.description, "قاب بیرونی اسکرولر" ],
        [ Keys.category.components.listSelectedScroller.schemas.borderList.name, "لیست" ],
        [ Keys.category.components.listSelectedScroller.schemas.borderList.description, "محتوای لیست اسکرول‌شونده" ],
        [ Keys.category.components.listSelectedScroller.schemas.listItem.name, "آیتم" ],
        [ Keys.category.components.listSelectedScroller.schemas.listItem.description, "یک آیتم لیست" ],
        [ Keys.category.components.listSelectedScroller.schemas.itemTitle.name, "عنوان آیتم" ],
        [ Keys.category.components.listSelectedScroller.schemas.itemTitle.description, "عنوان هر آیتم لیست" ],
        [ Keys.category.components.listSelectedScroller.schemas.itemIconClose.name, "آیکون بستن" ],
        [ Keys.category.components.listSelectedScroller.schemas.itemIconClose.description, "آیکون بستن هر آیتم" ],

        [ Keys.category.components.listSelectedScroller.methods.deleteItem.description, "حذف آیتم از لیست" ],

        [ Keys.category.components.listSelectedScroller.examples.default.name, "پیش‌فرض" ],
        [ Keys.category.components.listSelectedScroller.examples.default.description, "نمایش لیست اسکرول‌شونده با چند آیتم" ],

        /// Components -> Positions
        [
            Keys.category.components.positions.name,
            "کامپوننت‌های موقعیتی"
        ],
        [
            Keys.category.components.positions.description,
            "لیستی از کامپوننت‌های مدیریت موقعیت و چینش"
        ],

        [Keys.category.components.menus.name, "منوها"],
        [Keys.category.components.menus.description, "کامپوننت‌های منو و ناوبری"],
        [Keys.category.components.menuMore.name, "منوی بیشتر"],
        [Keys.category.components.menuMore.description, "منوی درختی با گزینه‌های اصلی افقی یا عمودی و زیرمنوهای شناور."],
        [Keys.category.components.menuMore.props.orientation.name, "جهت چیدمان منو"],
        [Keys.category.components.menuMore.props.orientation.description, "گزینه‌های سطح اول را افقی یا عمودی می‌چیند."],
        [Keys.category.components.menuMore.props.isFullWidth.name, "عرض کامل"],
        [Keys.category.components.menuMore.props.isFullWidth.description, "در حالت فعال، منوی عمودی تمام عرض فضای موجود را می‌گیرد."],
        [Keys.category.components.menuMore.props.direction.name, "جهت شروع منو"],
        [Keys.category.components.menuMore.props.direction.description, "لبهٔ شروع و لبهٔ پایان مخالف آن را برای چیدمان منو تعیین می‌کند."],
        [Keys.category.components.menuMore.props.items.name, "گزینه‌های منو"],
        [Keys.category.components.menuMore.props.items.description, "درخت منوی بازگشتی با گروه، عملیات، آیکون، زیرمنوهای تو‌در‌تو و پنل‌های سفارشی با اندازهٔ ثابت."],
        [Keys.category.components.menuMore.props.backgroundColor.name, "رنگ پس‌زمینهٔ منو"],
        [Keys.category.components.menuMore.props.backgroundColor.description, "رنگ پس‌زمینهٔ منوی اصلی و زیرمنوهای شناور."],
        [Keys.category.components.menuMore.props.itemBackgroundColorHover.name, "رنگ پس‌زمینهٔ گزینه هنگام hover"],
        [Keys.category.components.menuMore.props.itemBackgroundColorHover.description, "رنگ پس‌زمینهٔ گزینهٔ فعال هنگام قرارگرفتن نشانگر روی آن."],
        [Keys.category.components.menuMore.props.iconColor.name, "رنگ آیکون‌های منو"],
        [Keys.category.components.menuMore.props.iconColor.description, "رنگ اصلی آیکون‌ها؛ رنگ پس‌زمینهٔ منو به‌عنوان رنگ ثانویهٔ آیکون‌ها استفاده می‌شود."],
        [Keys.category.components.menuMore.props.iconSecondaryColor.name, "رنگ ثانویهٔ آیکون‌های منو"],
        [Keys.category.components.menuMore.props.iconSecondaryColor.description, "رنگ ثانویهٔ اختیاری آیکون؛ مقدار null از پس‌زمینهٔ منو استفاده می‌کند."],
        [Keys.category.components.menuMore.props.borderRadius.name, "گردی گوشه‌های منو"],
        [Keys.category.components.menuMore.props.borderRadius.description, "شعاع گوشه‌های منو؛ مقدار null گوشه‌ها را بدون گردی می‌کند."],
        [Keys.category.components.menuMore.props.borderWidth.name, "عرض کادر منو"],
        [Keys.category.components.menuMore.props.borderWidth.description, "عرض کادر منو؛ مقدار null از اندازهٔ تنظیم‌شدهٔ سیستم استفاده می‌کند."],
        [Keys.category.components.menuMore.props.border.name, "نمایش کادر منو"],
        [Keys.category.components.menuMore.props.border.description, "نمایش یا پنهان‌کردن کادر منو را کنترل می‌کند."],
        [Keys.category.components.menuMore.schemas.root.name, "منو"],
        [Keys.category.components.menuMore.schemas.root.description, "بردر ریشه شامل گزینه‌های سطح اول و زیرمنوهای شناور."],
        [Keys.category.components.menuMore.methods.selectItem.name, "انتخاب گزینه"],
        [Keys.category.components.menuMore.methods.selectItem.description, "هنگام انتخاب یک گزینهٔ فعال فراخوانی می‌شود."],
        [Keys.category.components.menuMore.examples.default.name, "منوی عملیات"],
        [Keys.category.components.menuMore.examples.default.description, "منوی افقی با عملیات و زیرمنوهای تو‌در‌توی کپی و خروجی."],
        [Keys.category.components.menuMore.examples.vertical.name, "منوی عمودی عملیات"],
        [Keys.category.components.menuMore.examples.vertical.description, "منوی عمودی با زیرمنوی شناور در کنار گزینه."],

        [Keys.category.components.menuMore.props.directionRtl.name, "چیدمان راست‌به‌چپ"],
        [Keys.category.components.menuMore.props.directionRtl.description, "جهت سیستم را برای چینش گزینه‌ها و جای زیرمنو بازنویسی می‌کند؛ مقدار null از جهت فعلی سیستم پیروی می‌کند."],
        [Keys.category.components.menuMore.examples.oppositeDirection.name, "جهت مخالف سیستم"],
        [Keys.category.components.menuMore.examples.oppositeDirection.description, "منوی عمودی و تودرتو با چیدمانی در خلاف جهت فعلی سیستم."],
        [Keys.category.components.menuMore.examples.customProfile.name, "پنل پروفایل سفارشی"],
        [Keys.category.components.menuMore.examples.customProfile.description, "زیرمنویی با اندازهٔ ثابت که محتوای واکنشی سفارشی را رندر می‌کند."],
        [Keys.category.components.menuMore.examples.customSearch.name, "پنل جستجوی سفارشی"],
        [Keys.category.components.menuMore.examples.customSearch.description, "زیرمنویی سفارشی با ورودی و عملیاتی که پنل را می‌بندد."],
        [Keys.category.components.menuMore.examples.customScrollable.name, "پنل سفارشی اسکرول‌پذیر"],
        [Keys.category.components.menuMore.examples.customScrollable.description, "زیرمنویی با ارتفاع ثابت که هنگام بلندشدن محتوا اسکرول می‌شود."],

        /// Components -> FloatMenu
        [
            Keys.category.components.floatMenu.name,
            "منوی شناور"
        ],
        [
            Keys.category.components.floatMenu.description,
            "کامپوننت منوی شناور با selector و float panel"
        ],
        [
            Keys.category.components.floatMenu.props.selectorContent.name,
            "محتوای selector"
        ],
        [
            Keys.category.components.floatMenu.props.selectorContent.description,
            "محتوای بخش trigger (selector) منوی شناور"
        ],
        [
            Keys.category.components.floatMenu.props.selectorClass.name,
            "classهای selector"
        ],
        [
            Keys.category.components.floatMenu.props.selectorClass.description,
            "classهای CSS بخش selector"
        ],
        [
            Keys.category.components.floatMenu.props.selectorStyles.name,
            "styleهای selector"
        ],
        [
            Keys.category.components.floatMenu.props.selectorStyles.description,
            "styleهای inline بخش selector"
        ],
        [
            Keys.category.components.floatMenu.props.selectorShowType.name,
            "نوع نمایش selector"
        ],
        [
            Keys.category.components.floatMenu.props.selectorShowType.description,
            "نوع trigger نمایش: hover یا click"
        ],
        [
            Keys.category.components.floatMenu.props.floatClass.name,
            "classهای float"
        ],
        [
            Keys.category.components.floatMenu.props.floatClass.description,
            "classهای CSS بخش float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatStyles.name,
            "styleهای float"
        ],
        [
            Keys.category.components.floatMenu.props.floatStyles.description,
            "styleهای inline بخش float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatUsePortal.name,
            "رندر بیرون از کانتینر"
        ],
        [
            Keys.category.components.floatMenu.props.floatUsePortal.description,
            "پنل شناور را خارج از والد رندر می‌کند تا کانتینر اسکرول آن را نبرد یا اسکرول اضافه نگیرد"
        ],
        [
            Keys.category.components.floatMenu.props.floatContent.name,
            "محتوای float"
        ],
        [
            Keys.category.components.floatMenu.props.floatContent.description,
            "محتوای داخل float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderPadding.name,
            "فاصله داخلی بردر شناور"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderPadding.description,
            "تعیین می‌کند که بردر پنل شناور فاصله داخلی داشته باشد"
        ],
        [
            Keys.category.components.floatMenu.props.floatDirectionType.name,
            "جهت float"
        ],
        [
            Keys.category.components.floatMenu.props.floatDirectionType.description,
            "جهت نمایش float panel: top, right, bottom, left"
        ],
        [
            Keys.category.components.floatMenu.props.floatArrowWidth.name,
            "عرض فلش"
        ],
        [
            Keys.category.components.floatMenu.props.floatArrowWidth.description,
            "عرض فلش float panel به پیکسل"
        ],
        [
            Keys.category.components.floatMenu.props.floatDistance.name,
            "فاصله float"
        ],
        [
            Keys.category.components.floatMenu.props.floatDistance.description,
            "فاصله float panel از selector به پیکسل"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderWidth.name,
            "عرض حاشیه float"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderWidth.description,
            "عرض حاشیه float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderColor.name,
            "رنگ حاشیه float"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderColor.description,
            "رنگ حاشیه float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderRadius.name,
            "شعاع گوشه float"
        ],
        [
            Keys.category.components.floatMenu.props.floatBorderRadius.description,
            "شعاع گوشه‌های float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatWidth.name,
            "عرض float"
        ],
        [
            Keys.category.components.floatMenu.props.floatWidth.description,
            "عرض float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatMinWidth.name,
            "حداقل عرض float"
        ],
        [
            Keys.category.components.floatMenu.props.floatMinWidth.description,
            "حداقل عرض float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatPosition.name,
            "موقعیت float"
        ],
        [
            Keys.category.components.floatMenu.props.floatPosition.description,
            "موقعیت offset float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatArrowPosition.name,
            "موقعیت فلش"
        ],
        [
            Keys.category.components.floatMenu.props.floatArrowPosition.description,
            "موقعیت فلش روی float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatBackground.name,
            "پس‌زمینه float"
        ],
        [
            Keys.category.components.floatMenu.props.floatBackground.description,
            "رنگ پس‌زمینه float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatColor.name,
            "رنگ متن float"
        ],
        [
            Keys.category.components.floatMenu.props.floatColor.description,
            "رنگ متن داخل float panel"
        ],
        [
            Keys.category.components.floatMenu.props.floatShowControlWithSelf.name,
            "کنترل نمایش از خود"
        ],
        [
            Keys.category.components.floatMenu.props.floatShowControlWithSelf.description,
            "اگر true، نمایش از prop_floatIsShow کنترل می‌شود"
        ],
        [
            Keys.category.components.floatMenu.props.floatIsShow.name,
            "نمایش float"
        ],
        [
            Keys.category.components.floatMenu.props.floatIsShow.description,
            "وضعیت نمایش float panel"
        ],
        [
            Keys.category.components.floatMenu.schemas.selector.name,
            "بخش selector"
        ],
        [
            Keys.category.components.floatMenu.schemas.selector.description,
            "رندر بخش selector (trigger) منوی شناور"
        ],
        [
            Keys.category.components.floatMenu.schemas.selectorPosition.name,
            "بخش موقعیت"
        ],
        [
            Keys.category.components.floatMenu.schemas.selectorPosition.description,
            "رندر بخش positioning با direction-based offsets"
        ],
        [
            Keys.category.components.floatMenu.schemas.selectorPositionBorder.name,
            "بخش حاشیه"
        ],
        [
            Keys.category.components.floatMenu.schemas.selectorPositionBorder.description,
            "رندر بخش border با arrow (Composition با ComponentBorder)"
        ],
        [
            Keys.category.components.floatMenu.examples.default.name,
            "منوی شناور پیش‌فرض"
        ],
        [
            Keys.category.components.floatMenu.examples.default.description,
            "نمایش منوی شناور با تنظیمات پیش‌فرض"
        ],

        /// Components -> PositionMenu
        [
            Keys.category.components.positionMenu.name,
            "منوی موقعیتی"
        ],
        [
            Keys.category.components.positionMenu.description,
            "کامپوننت منوی موقعیتی با selector، body و دکمه‌های Accept/Reject"
        ],
        [
            Keys.category.components.positionMenu.props.menuBackgroundColor.name,
            "رنگ پس‌زمینه منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBackgroundColor.description,
            "رنگ پس‌زمینه panel اصلی منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBackgroundColor_body.name,
            "رنگ پس‌زمینهٔ محتوای بدنهٔ منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBackgroundColor_body.description,
            "رنگ پس‌زمینهٔ محتوای داخل بدنهٔ منو را تعیین می‌کند"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderColor.name,
            "رنگ حاشیه منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderColor.description,
            "رنگ حاشیه panel اصلی منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderColor_body.name,
            "رنگ حاشیهٔ بدنهٔ منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderColor_body.description,
            "رنگ حاشیهٔ قاب محتوای بدنهٔ منو را تعیین می‌کند"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderWidth_body.name,
            "ضخامت حاشیهٔ بدنهٔ منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderWidth_body.description,
            "ضخامت حاشیهٔ قاب محتوای بدنه را تعیین می‌کند؛ null یا صفر حاشیه را حذف می‌کند"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusTopLeft_body.name,
            "گردی گوشهٔ بالا چپ بدنهٔ منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusTopLeft_body.description,
            "گردی گوشهٔ بالا چپ را تعیین می‌کند؛ null از اندازهٔ پیکربندی‌شده استفاده می‌کند"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusBottomLeft_body.name,
            "گردی گوشهٔ پایین چپ بدنهٔ منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusBottomLeft_body.description,
            "گردی گوشهٔ پایین چپ را تعیین می‌کند؛ null از اندازهٔ پیکربندی‌شده استفاده می‌کند"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusTopRight_body.name,
            "گردی گوشهٔ بالا راست بدنهٔ منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusTopRight_body.description,
            "گردی گوشهٔ بالا راست را تعیین می‌کند؛ null از اندازهٔ پیکربندی‌شده استفاده می‌کند"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusBottomRight_body.name,
            "گردی گوشهٔ پایین راست بدنهٔ منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderRadiusBottomRight_body.description,
            "گردی گوشهٔ پایین راست را تعیین می‌کند؛ null از اندازهٔ پیکربندی‌شده استفاده می‌کند"
        ],
        [
            Keys.category.components.positionMenu.props.menuSelector.name,
            "محتوای selector"
        ],
        [
            Keys.category.components.positionMenu.props.menuSelector.description,
            "محتوای بخش trigger (selector) منوی موقعیتی"
        ],
        [
            Keys.category.components.positionMenu.props.menuBody.name,
            "محتوای body"
        ],
        [
            Keys.category.components.positionMenu.props.menuBody.description,
            "محتوای داخل body منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBodyWidth.name,
            "عرض body"
        ],
        [
            Keys.category.components.positionMenu.props.menuBodyWidth.description,
            "عرض body منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBodyHeight.name,
            "ارتفاع body"
        ],
        [
            Keys.category.components.positionMenu.props.menuBodyHeight.description,
            "ارتفاع body منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderWidth.name,
            "عرض حاشیه منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBorderWidth.description,
            "عرض حاشیه panel اصلی منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnRejectHas.name,
            "نمایش دکمه Reject"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnRejectHas.description,
            "آیا دکمه Reject نمایش داده شود"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnRejectIcon.name,
            "آیکن دکمه Reject"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnRejectIcon.description,
            "آیکن دکمه Reject"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnRejectTitle.name,
            "عنوان دکمه Reject"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnRejectTitle.description,
            "عنوان دکمه Reject"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnAcceptHas.name,
            "نمایش دکمه Accept"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnAcceptHas.description,
            "آیا دکمه Accept نمایش داده شود"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnAcceptIcon.name,
            "آیکن دکمه Accept"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnAcceptIcon.description,
            "آیکن دکمه Accept"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnAcceptTitle.name,
            "عنوان دکمه Accept"
        ],
        [
            Keys.category.components.positionMenu.props.menuBtnAcceptTitle.description,
            "عنوان دکمه Accept"
        ],
        [
            Keys.category.components.positionMenu.props.menuIsOpen.name,
            "وضعیت باز منو"
        ],
        [
            Keys.category.components.positionMenu.props.menuIsOpen.description,
            "وضعیت باز یا بسته بودن منو"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenu.name,
            "بخش منوی شناور"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenu.description,
            "رندر بخش اصلی منوی شناور (Composition با ComponentFloatMenu)"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuSelector.name,
            "بخش selector"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuSelector.description,
            "رندر بخش selector (trigger) منوی موقعیتی"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBody.name,
            "بخش body"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBody.description,
            "رندر بخش body container منو"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyContent.name,
            "بخش محتوای body"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyContent.description,
            "رندر محتوای body با scroll"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyButtons.name,
            "بخش دکمه‌ها"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyButtons.description,
            "رندر نوار دکمه‌های Accept/Reject"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyButtonsAccept.name,
            "بخش دکمه Accept"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyButtonsAccept.description,
            "رندر دکمه Accept (Composition با ComponentButton)"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyButtonsReject.name,
            "بخش دکمه Reject"
        ],
        [
            Keys.category.components.positionMenu.schemas.formFloatMenuBodyButtonsReject.description,
            "رندر دکمه Reject (Composition با ComponentButton)"
        ],
        [
            Keys.category.components.positionMenu.examples.default.name,
            "منوی موقعیتی پیش‌فرض"
        ],
        [
            Keys.category.components.positionMenu.examples.default.description,
            "نمایش منوی موقعیتی با تنظیمات پیش‌فرض"
        ],
        [
            Keys.category.components.positionMenu.texts.btnAcceptTitle,
            "تایید"
        ],
        [
            Keys.category.components.positionMenu.texts.btnRejectTitle,
            "انصراف"
        ],

        /// Components -> Simples
        [
            Keys.category.components.simples.name,
            "کامپوننت‌های ساده"
        ],
        [
            Keys.category.components.simples.description,
            "لیستی از کامپوننت‌های ساده و پایه"
        ],


        /// Components -> Button
        [
            Keys.category.components.button.name,
            "کامپوننت دکمه"
        ],
        [
            Keys.category.components.button.description,
            "دکمه قابل کلیک با variantها، انواع معنایی، آیکون و افکت‌های hover"
        ],

        /// Components -> Button -> Props
        [
            Keys.category.components.button.props.btnTitle.name,
            "عنوان دکمه"
        ],
        [
            Keys.category.components.button.props.btnTitle.description,
            "متنی که داخل دکمه نمایش داده می‌شود"
        ],
        [
            Keys.category.components.button.props.btnType.name,
            "نوع عملیات"
        ],
        [
            Keys.category.components.button.props.btnType.description,
            "رفتار HTML دکمه: submit یا button"
        ],
        [
            Keys.category.components.button.props.btnClass.name,
            "کلاس‌های دکمه"
        ],
        [
            Keys.category.components.button.props.btnClass.description,
            "لیست کلاس‌های CSS اعمال شده روی عنصر دکمه"
        ],
        [
            Keys.category.components.button.props.btnStyles.name,
            "استایل‌های دکمه"
        ],
        [
            Keys.category.components.button.props.btnStyles.description,
            "استایل‌های CSS اعمال شده روی عنصر دکمه"
        ],
        [
            Keys.category.components.button.props.btnDisabled.name,
            "غیرفعال"
        ],
        [
            Keys.category.components.button.props.btnDisabled.description,
            "در صورت فعال بودن، دکمه غیرفعال می‌شود"
        ],
        [
            Keys.category.components.button.props.btnVariant.name,
            "نوع نمایش"
        ],
        [
            Keys.category.components.button.props.btnVariant.description,
            "نوع نمایش دکمه: primary، secondary، ghost یا icon"
        ],
        [
            Keys.category.components.button.props.btnSemantic.name,
            "نوع معنایی"
        ],
        [
            Keys.category.components.button.props.btnSemantic.description,
            "نوع معنایی تعیین‌کننده رنگ‌های پیش‌فرض: submit، back، cancel یا custom"
        ],
        [
            Keys.category.components.button.props.btnWidth.name,
            "عرض دکمه"
        ],
        [
            Keys.category.components.button.props.btnWidth.description,
            "مقدار CSS عرض دکمه (مثل 120px)"
        ],
        [
            Keys.category.components.button.props.btnHeight.name,
            "ارتفاع دکمه"
        ],
        [
            Keys.category.components.button.props.btnHeight.description,
            "مقدار CSS ارتفاع دکمه (مثل 40px)"
        ],
        [
            Keys.category.components.button.props.btnBorderColor.name,
            "رنگ border"
        ],
        [
            Keys.category.components.button.props.btnBorderColor.description,
            "رنگ حاشیه دکمه (custom)"
        ],
        [
            Keys.category.components.button.props.btnBorderWidth.name,
            "ضخامت border"
        ],
        [
            Keys.category.components.button.props.btnBorderWidth.description,
            "ضخامت حاشیه دکمه (مثل 1px)"
        ],
        [
            Keys.category.components.button.props.btnBackgroundColor.name,
            "رنگ پس‌زمینه"
        ],
        [
            Keys.category.components.button.props.btnBackgroundColor.description,
            "رنگ پس‌زمینه دکمه (custom)"
        ],
        [
            Keys.category.components.button.props.btnBackgroundColorHover.name,
            "رنگ پس‌زمینه (hover)"
        ],
        [
            Keys.category.components.button.props.btnBackgroundColorHover.description,
            "رنگ پس‌زمینه دکمه هنگام hover (custom)"
        ],
        [
            Keys.category.components.button.props.btnTitleStyles.name,
            "استایل‌های عنوان"
        ],
        [
            Keys.category.components.button.props.btnTitleStyles.description,
            "استایل‌های CSS اعمال شده روی عنوان دکمه"
        ],
        [
            Keys.category.components.button.props.btnTitleClass.name,
            "کلاس‌های عنوان"
        ],
        [
            Keys.category.components.button.props.btnTitleClass.description,
            "لیست کلاس‌های CSS اعمال شده روی عنوان دکمه"
        ],
        [
            Keys.category.components.button.props.btnTitleColor.name,
            "رنگ عنوان"
        ],
        [
            Keys.category.components.button.props.btnTitleColor.description,
            "رنگ متن عنوان دکمه (custom)"
        ],
        [
            Keys.category.components.button.props.btnTitleColorHover.name,
            "رنگ عنوان (hover)"
        ],
        [
            Keys.category.components.button.props.btnTitleColorHover.description,
            "رنگ متن عنوان دکمه هنگام hover (custom)"
        ],
        [
            Keys.category.components.button.props.btnIcon.name,
            "آیکون دکمه"
        ],
        [
            Keys.category.components.button.props.btnIcon.description,
            "تعریف آیکونی که داخل دکمه رندر می‌شود"
        ],
        [
            Keys.category.components.button.props.btnIconStyles.name,
            "استایل‌های آیکون"
        ],
        [
            Keys.category.components.button.props.btnIconStyles.description,
            "استایل‌های CSS اعمال شده روی آیکون دکمه"
        ],
        [
            Keys.category.components.button.props.btnIconClass.name,
            "کلاس‌های آیکون"
        ],
        [
            Keys.category.components.button.props.btnIconClass.description,
            "لیست کلاس‌های CSS اعمال شده روی آیکون دکمه"
        ],
        [
            Keys.category.components.button.props.btnBorderRadius.name,
            "گردی گوشه‌ها"
        ],
        [
            Keys.category.components.button.props.btnBorderRadius.description,
            "نام سایز گردی کلی گوشه‌ها (پیش‌فرض از سایز سراسری پیروی می‌کند)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusStartTop.name,
            "گردی گوشه (Start Top)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusStartTop.description,
            "گردی گوشه منطقی start-top (متناسب با RTL)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusStartBottom.name,
            "گردی گوشه (Start Bottom)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusStartBottom.description,
            "گردی گوشه منطقی start-bottom (متناسب با RTL)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusEndTop.name,
            "گردی گوشه (End Top)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusEndTop.description,
            "گردی گوشه منطقی end-top (متناسب با RTL)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusEndBottom.name,
            "گردی گوشه (End Bottom)"
        ],
        [
            Keys.category.components.button.props.btnBorderRadiusEndBottom.description,
            "گردی گوشه منطقی end-bottom (متناسب با RTL)"
        ],

        /// Components -> Button -> Schemas
        [
            Keys.category.components.button.schemas.button.name,
            "بخش دکمه"
        ],
        [
            Keys.category.components.button.schemas.button.description,
            "رندر عنصر اصلی دکمه با تمام رفتارها"
        ],
        [
            Keys.category.components.button.schemas.buttonTitle.name,
            "بخش عنوان دکمه"
        ],
        [
            Keys.category.components.button.schemas.buttonTitle.description,
            "رندر عنصر عنوان دکمه با رنگ‌های معنایی و hover"
        ],
        [
            Keys.category.components.button.schemas.buttonIcon.name,
            "بخش آیکون دکمه"
        ],
        [
            Keys.category.components.button.schemas.buttonIcon.description,
            "رندر ناحیه آیکون دکمه در صورت ارائه آیکون"
        ],
        [
            Keys.category.components.button.schemas.wrapper.name,
            "بخش پوسته دکمه"
        ],
        [
            Keys.category.components.button.schemas.wrapper.description,
            "بخش پوسته کنترل‌کننده سایز و استایل‌های مرتبط با line-height"
        ],

        /// Components -> Button -> Examples
        [
            Keys.category.components.button.examples.default.name,
            "پیش‌فرض"
        ],
        [
            Keys.category.components.button.examples.default.description,
            "دکمه ساده primary"
        ],
        [
            Keys.category.components.button.examples.clickable.name,
            "قابل کلیک"
        ],
        [
            Keys.category.components.button.examples.clickable.description,
            "دکمه با callback واقعی کلیک"
        ],
        [
            Keys.category.components.button.examples.variants.name,
            "انواع معنایی و نمایشی"
        ],
        [
            Keys.category.components.button.examples.variants.description,
            "نمایش انواع معنایی، variantها، گردی گوشه‌ها و آیکون"
        ],

        /// Components -> Messages
        [
            Keys.category.components.messages.name,
            "کامپوننت پیام‌ها"
        ],
        [
            Keys.category.components.messages.description,
            "نمایش لیست پیام‌های سیستمی (success/warning/error)"
        ],
        [
            Keys.category.components.messages.props.type.name,
            "نوع پیام"
        ],
        [
            Keys.category.components.messages.props.type.description,
            "نوع پیام‌ها: success، warning، error یا custom"
        ],
        [
            Keys.category.components.messages.props.messages.name,
            "لیست پیام‌ها"
        ],
        [
            Keys.category.components.messages.props.messages.description,
            "آرایه‌ای از متن پیام‌ها"
        ],
        [
            Keys.category.components.messages.props.borderWidth.name,
            "ضخامت border"
        ],
        [
            Keys.category.components.messages.props.borderWidth.description,
            "ضخامت حاشیه پیام‌ها"
        ],
        [
            Keys.category.components.messages.props.iconColor.name,
            "رنگ آیکون"
        ],
        [
            Keys.category.components.messages.props.iconColor.description,
            "رنگ آیکون بستن (custom)"
        ],
        [
            Keys.category.components.messages.props.borderColor.name,
            "رنگ border"
        ],
        [
            Keys.category.components.messages.props.borderColor.description,
            "رنگ حاشیه (custom)"
        ],
        [
            Keys.category.components.messages.props.backgroundColor.name,
            "رنگ پس‌زمینه"
        ],
        [
            Keys.category.components.messages.props.backgroundColor.description,
            "رنگ پس‌زمینه پیام‌ها (custom)"
        ],
        [
            Keys.category.components.messages.props.textColor.name,
            "رنگ متن"
        ],
        [
            Keys.category.components.messages.props.textColor.description,
            "رنگ متن پیام‌ها (custom)"
        ],
        [
            Keys.category.components.messages.schemas.message.name,
            "بخش پیام"
        ],
        [
            Keys.category.components.messages.schemas.message.description,
            "رندر لیست پیام‌ها"
        ],
        [
            Keys.category.components.messages.schemas.icon.name,
            "بخش آیکون"
        ],
        [
            Keys.category.components.messages.schemas.icon.description,
            "رندر آیکون بستن هر پیام"
        ],
        [
            Keys.category.components.messages.examples.success.name,
            "پیام‌های موفق"
        ],
        [
            Keys.category.components.messages.examples.success.description,
            "نمایش لیست پیام‌های success"
        ],
        [
            Keys.category.components.messages.examples.warning.name,
            "پیام‌های هشدار"
        ],
        [
            Keys.category.components.messages.examples.warning.description,
            "نمایش لیست پیام‌های warning"
        ],
        [
            Keys.category.components.messages.examples.error.name,
            "پیام‌های خطا"
        ],
        [
            Keys.category.components.messages.examples.error.description,
            "نمایش لیست پیام‌های error"
        ],


        /// Components -> Border
        [
            Keys.category.components.border.name,
            "کامپوننت حاشیه"
        ],
        [
            Keys.category.components.border.description,
            "نمایش حاشیه با قابلیت فلش، رنگ‌های hover و گوشه‌های قابل‌کنترل"
        ],
        [
            Keys.category.components.border.props.content.name,
            "محتوای داخلی"
        ],
        [
            Keys.category.components.border.props.content.description,
            "محتوای داخل حاشیه (متن یا المان‌های reactive)"
        ],
        [
            Keys.category.components.border.props.contentSize.name,
            "اندازه محتوا"
        ],
        [
            Keys.category.components.border.props.contentSize.description,
            "اندازه استاندارد محتوا"
        ],
        [
            Keys.category.components.border.props.contentColor.name,
            "رنگ محتوا"
        ],
        [
            Keys.category.components.border.props.contentColor.description,
            "رنگ متن محتوا"
        ],
        [
            Keys.category.components.border.props.contentColor_hover.name,
            "رنگ محتوا (hover)"
        ],
        [
            Keys.category.components.border.props.contentColor_hover.description,
            "رنگ متن محتوا در حالت hover"
        ],
        [
            Keys.category.components.border.props.contentBackgroundColor.name,
            "رنگ پس‌زمینه محتوا"
        ],
        [
            Keys.category.components.border.props.contentBackgroundColor.description,
            "رنگ پس‌زمینه محتوای داخل حاشیه"
        ],
        [
            Keys.category.components.border.props.contentBackgroundColor_hover.name,
            "رنگ پس‌زمینه محتوا (hover)"
        ],
        [
            Keys.category.components.border.props.contentBackgroundColor_hover.description,
            "رنگ پس‌زمینه محتوا در حالت hover"
        ],
        [
            Keys.category.components.border.props.borderColor.name,
            "رنگ حاشیه"
        ],
        [
            Keys.category.components.border.props.borderColor.description,
            "رنگ حاشیه اصلی"
        ],
        [
            Keys.category.components.border.props.borderColor_hover.name,
            "رنگ حاشیه (hover)"
        ],
        [
            Keys.category.components.border.props.borderColor_hover.description,
            "رنگ حاشیه در حالت hover"
        ],
        [
            Keys.category.components.border.props.borderClass.name,
            "کلاس حاشیه"
        ],
        [
            Keys.category.components.border.props.borderClass.description,
            "کلاس‌های CSS اضافی حاشیه"
        ],
        [
            Keys.category.components.border.props.borderStyles.name,
            "استایل حاشیه"
        ],
        [
            Keys.category.components.border.props.borderStyles.description,
            "استایل‌های CSS اضافی حاشیه"
        ],
        [
            Keys.category.components.border.props.borderType.name,
            "نوع حاشیه"
        ],
        [
            Keys.category.components.border.props.borderType.description,
            "نوع خط حاشیه: solid یا dashed"
        ],
        [
            Keys.category.components.border.props.borderOpacity.name,
            "شفافیت حاشیه"
        ],
        [
            Keys.category.components.border.props.borderOpacity.description,
            "درصد شفافیت حاشیه (0-100)"
        ],
        [
            Keys.category.components.border.props.borderArrowType.name,
            "نوع فلش"
        ],
        [
            Keys.category.components.border.props.borderArrowType.description,
            "جهت فلش حاشیه: top، right، bottom یا left"
        ],
        [
            Keys.category.components.border.props.borderArrowWidth.name,
            "عرض فلش"
        ],
        [
            Keys.category.components.border.props.borderArrowWidth.description,
            "عرض فلش حاشیه به پیکسل"
        ],
        [
            Keys.category.components.border.props.borderArrowPosition.name,
            "موقعیت فلش"
        ],
        [
            Keys.category.components.border.props.borderArrowPosition.description,
            "موقعیت فلش روی حاشیه"
        ],
        [
            Keys.category.components.border.props.minWidth.name,
            "حداقل عرض"
        ],
        [
            Keys.category.components.border.props.minWidth.description,
            "حداقل عرض حاشیه"
        ],
        [
            Keys.category.components.border.props.width.name,
            "عرض"
        ],
        [
            Keys.category.components.border.props.width.description,
            "عرض حاشیه"
        ],
        [
            Keys.category.components.border.props.borderTopLeftRadiusHas.name,
            "گوشه بالا-چپ"
        ],
        [
            Keys.category.components.border.props.borderTopLeftRadiusHas.description,
            "فعال بودن radius گوشه بالا-چپ"
        ],
        [
            Keys.category.components.border.props.borderTopRightRadiusHas.name,
            "گوشه بالا-راست"
        ],
        [
            Keys.category.components.border.props.borderTopRightRadiusHas.description,
            "فعال بودن radius گوشه بالا-راست"
        ],
        [
            Keys.category.components.border.props.borderBottomLeftRadiusHas.name,
            "گوشه پایین-چپ"
        ],
        [
            Keys.category.components.border.props.borderBottomLeftRadiusHas.description,
            "فعال بودن radius گوشه پایین-چپ"
        ],
        [
            Keys.category.components.border.props.borderBottomRightRadiusHas.name,
            "گوشه پایین-راست"
        ],
        [
            Keys.category.components.border.props.borderBottomRightRadiusHas.description,
            "فعال بودن radius گوشه پایین-راست"
        ],
        [
            Keys.category.components.border.props.borderTopHas.name,
            "حاشیه بالا"
        ],
        [
            Keys.category.components.border.props.borderTopHas.description,
            "فعال بودن حاشیه بالا"
        ],
        [
            Keys.category.components.border.props.borderRightHas.name,
            "حاشیه راست"
        ],
        [
            Keys.category.components.border.props.borderRightHas.description,
            "فعال بودن حاشیه راست"
        ],
        [
            Keys.category.components.border.props.borderBottomHas.name,
            "حاشیه پایین"
        ],
        [
            Keys.category.components.border.props.borderBottomHas.description,
            "فعال بودن حاشیه پایین"
        ],
        [
            Keys.category.components.border.props.borderLeftHas.name,
            "حاشیه چپ"
        ],
        [
            Keys.category.components.border.props.borderLeftHas.description,
            "فعال بودن حاشیه چپ"
        ],
        [
            Keys.category.components.border.schemas.border.name,
            "بخش حاشیه"
        ],
        [
            Keys.category.components.border.schemas.border.description,
            "رندر اصلی حاشیه"
        ],
        [
            Keys.category.components.border.examples.default.name,
            "حاشیه پیش‌فرض"
        ],
        [
            Keys.category.components.border.examples.default.description,
            "نمایش حاشیه با تنظیمات پیش‌فرض"
        ],
        [
            Keys.category.components.border.examples.arrow.name,
            "حاشیه با فلش"
        ],
        [
            Keys.category.components.border.examples.arrow.description,
            "نمایش حاشیه با فلش رو به بالا"
        ],


        /// Components -> RecyclerView
        [
            Keys.category.components.recyclerView.name,
            "کامپوننت لیست بازچیدنی"
        ],
        [
            Keys.category.components.recyclerView.description,
            "نمایش لیست آیتم‌ها با جهت‌دهی افقی یا عمودی"
        ],
        [
            Keys.category.components.recyclerView.props.formClass.name,
            "کلاس فرم"
        ],
        [
            Keys.category.components.recyclerView.props.formClass.description,
            "کلاس‌های CSS اعمال شده روی ظرف اصلی"
        ],
        [
            Keys.category.components.recyclerView.props.formStyles.name,
            "استایل فرم"
        ],
        [
            Keys.category.components.recyclerView.props.formStyles.description,
            "استایل‌های CSS اعمال شده روی ظرف اصلی"
        ],
        [
            Keys.category.components.recyclerView.props.formDirection.name,
            "جهت"
        ],
        [
            Keys.category.components.recyclerView.props.formDirection.description,
            "جهت چیدمان آیتم‌ها: عمودی، عمودی معکوس، افقی، افقی معکوس"
        ],
        [
            Keys.category.components.recyclerView.props.formComponents.name,
            "آیتم‌ها"
        ],
        [
            Keys.category.components.recyclerView.props.formComponents.description,
            "لیست المان‌های فرزند برای نمایش"
        ],
        [
            Keys.category.components.recyclerView.schemas.components.name,
            "بخش آیتم‌ها"
        ],
        [
            Keys.category.components.recyclerView.schemas.components.description,
            "رندر ظرف اصلی با جهت‌دهی و آیتم‌ها"
        ],
        [
            Keys.category.components.recyclerView.examples.horizontal.name,
            "لیست افقی"
        ],
        [
            Keys.category.components.recyclerView.examples.horizontal.description,
            "نمایش RecyclerView با جهت افقی (flex-row)"
        ],
        [
            Keys.category.components.recyclerView.examples.vertical.name,
            "لیست عمودی"
        ],
        [
            Keys.category.components.recyclerView.examples.vertical.description,
            "نمایش RecyclerView با جهت عمودی (flex-column)"
        ],


        /// Components -> Tabs
        [
            Keys.category.components.tabs.name,
            "کامپوننت تب‌ها"
        ],
        [
            Keys.category.components.tabs.description,
            "نمایش تب‌ها با عنوان، آیکون و بدنه با قابلیت انتخاب"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundSelected.name,
            "پس‌زمینه تب انتخاب‌شده"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundSelected.description,
            "رنگ پس‌زمینه تب فعال"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundUnselected.name,
            "پس‌زمینه تب غیرفعال"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundUnselected.description,
            "رنگ پس‌زمینه تب‌های غیرانتخاب‌شده"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundBefore.name,
            "پس‌زمینه قبل"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundBefore.description,
            "رنگ پس‌زمینه شکل قبل تب"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundAfter.name,
            "پس‌زمینه بعد"
        ],
        [
            Keys.category.components.tabs.props.borderBackgroundAfter.description,
            "رنگ پس‌زمینه شکل بعد تب"
        ],
        [
            Keys.category.components.tabs.props.borderClass.name,
            "کلاس حاشیه"
        ],
        [
            Keys.category.components.tabs.props.borderClass.description,
            "کلاس‌های CSS اعمال شده روی حاشیه تب"
        ],
        [
            Keys.category.components.tabs.props.borderStyles.name,
            "استایل حاشیه"
        ],
        [
            Keys.category.components.tabs.props.borderStyles.description,
            "استایل‌های CSS اعمال شده روی حاشیه تب"
        ],
        [
            Keys.category.components.tabs.props.borderColor.name,
            "رنگ حاشیه"
        ],
        [
            Keys.category.components.tabs.props.borderColor.description,
            "رنگ حاشیه تب"
        ],
        [
            Keys.category.components.tabs.props.borderWidth.name,
            "ضخامت حاشیه"
        ],
        [
            Keys.category.components.tabs.props.borderWidth.description,
            "ضخامت حاشیه تب"
        ],
        [
            Keys.category.components.tabs.props.borderRadius.name,
            "شعاع حاشیه"
        ],
        [
            Keys.category.components.tabs.props.borderRadius.description,
            "شعاع گوشه‌های حاشیه تب"
        ],
        [
            Keys.category.components.tabs.props.borderMinWidth.name,
            "حداقل عرض حاشیه"
        ],
        [
            Keys.category.components.tabs.props.borderMinWidth.description,
            "حداقل عرض حاشیه تب"
        ],
        [
            Keys.category.components.tabs.props.iconClass.name,
            "کلاس آیکون"
        ],
        [
            Keys.category.components.tabs.props.iconClass.description,
            "کلاس‌های CSS اعمال شده روی آیکون تب"
        ],
        [
            Keys.category.components.tabs.props.iconStyles.name,
            "استایل آیکون"
        ],
        [
            Keys.category.components.tabs.props.iconStyles.description,
            "استایل‌های CSS اعمال شده روی آیکون تب"
        ],
        [
            Keys.category.components.tabs.props.titleStyles.name,
            "استایل عنوان"
        ],
        [
            Keys.category.components.tabs.props.titleStyles.description,
            "استایل‌های CSS اعمال شده روی عنوان تب"
        ],
        [
            Keys.category.components.tabs.props.titleClass.name,
            "کلاس عنوان"
        ],
        [
            Keys.category.components.tabs.props.titleClass.description,
            "کلاس‌های CSS اعمال شده روی عنوان تب"
        ],
        [
            Keys.category.components.tabs.props.titleColorSelected.name,
            "رنگ عنوان انتخاب‌شده"
        ],
        [
            Keys.category.components.tabs.props.titleColorSelected.description,
            "رنگ متن عنوان تب فعال"
        ],
        [
            Keys.category.components.tabs.props.titleColorUnselected.name,
            "رنگ عنوان غیرفعال"
        ],
        [
            Keys.category.components.tabs.props.titleColorUnselected.description,
            "رنگ متن عنوان تب غیرفعال"
        ],
        [
            Keys.category.components.tabs.props.bodyStyles.name,
            "استایل بدنه"
        ],
        [
            Keys.category.components.tabs.props.bodyStyles.description,
            "استایل‌های CSS اعمال شده روی بدنه تب"
        ],
        [
            Keys.category.components.tabs.props.bodyClass.name,
            "کلاس بدنه"
        ],
        [
            Keys.category.components.tabs.props.bodyClass.description,
            "کلاس‌های CSS اعمال شده روی بدنه تب"
        ],
        [
            Keys.category.components.tabs.props.bodyBackgroundColor.name,
            "پس‌زمینه بدنه"
        ],
        [
            Keys.category.components.tabs.props.bodyBackgroundColor.description,
            "رنگ پس‌زمینه بدنه تب"
        ],
        [
            Keys.category.components.tabs.props.bodyBorderColor.name,
            "رنگ حاشیه بدنه"
        ],
        [
            Keys.category.components.tabs.props.bodyBorderColor.description,
            "رنگ حاشیه بدنه تب"
        ],
        [
            Keys.category.components.tabs.props.bodyBorderWidth.name,
            "ضخامت حاشیه بدنه"
        ],
        [
            Keys.category.components.tabs.props.bodyBorderWidth.description,
            "ضخامت حاشیه بدنه تب"
        ],
        [
            Keys.category.components.tabs.props.bodyBorderRadius.name,
            "شعاع حاشیه بدنه"
        ],
        [
            Keys.category.components.tabs.props.bodyBorderRadius.description,
            "شعاع گوشه‌های حاشیه بدنه تب"
        ],
        [
            Keys.category.components.tabs.props.tabs.name,
            "لیست تب‌ها"
        ],
        [
            Keys.category.components.tabs.props.tabs.description,
            "آرایه تب‌ها با id، title، icon و body"
        ],
        [
            Keys.category.components.tabs.props.tabsView.name,
            "نوع نمایش"
        ],
        [
            Keys.category.components.tabs.props.tabsView.description,
            "نوع نمایش تب‌ها: تمام‌عرض یا شناور"
        ],
        [
            Keys.category.components.tabs.props.tabSelected.name,
            "تب انتخاب‌شده"
        ],
        [
            Keys.category.components.tabs.props.tabSelected.description,
            "id تب فعلی انتخاب‌شده"
        ],
        [
            Keys.category.components.tabs.schemas.form.name,
            "فرم اصلی"
        ],
        [
            Keys.category.components.tabs.schemas.form.description,
            "ظرف اصلی شامل تب‌ها و بدنه‌ها"
        ],
        [
            Keys.category.components.tabs.schemas.formTabs.name,
            "بخش تب‌ها"
        ],
        [
            Keys.category.components.tabs.schemas.formTabs.description,
            "رندر لیست تب‌ها"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorder.name,
            "حاشیه تب"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorder.description,
            "رندر ComponentBorder برای هر تب"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorderContent.name,
            "محتوای حاشیه تب"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorderContent.description,
            "رندر محتوای داخل حاشیه تب (عنوان + آیکون)"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorderContentIcon.name,
            "آیکون تب"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorderContentIcon.description,
            "رندر ComponentIcon برای آیکون تب"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorderContentTitle.name,
            "عنوان تب"
        ],
        [
            Keys.category.components.tabs.schemas.formTabsBorderContentTitle.description,
            "رندر عنوان تب با رنگ reactive"
        ],
        [
            Keys.category.components.tabs.schemas.formBodys.name,
            "بخش بدنه‌ها"
        ],
        [
            Keys.category.components.tabs.schemas.formBodys.description,
            "رندر لیست بدنه‌ها"
        ],
        [
            Keys.category.components.tabs.schemas.formBodysBorder.name,
            "حاشیه بدنه"
        ],
        [
            Keys.category.components.tabs.schemas.formBodysBorder.description,
            "رندر ComponentBorder برای بدنه با show/hide"
        ],
        [
            Keys.category.components.tabs.methods.clickTab.description,
            "رویداد کلیک روی تب"
        ],
        [
            Keys.category.components.tabs.methods.clickBody.description,
            "رویداد کلیک روی بدنه"
        ],
        [
            Keys.category.components.tabs.examples.fullWidth.name,
            "تب‌های تمام‌عرض"
        ],
        [
            Keys.category.components.tabs.examples.fullWidth.description,
            "نمایش تب‌ها با حالت تمام‌عرض (full_width)"
        ],
        [
            Keys.category.components.tabs.examples.float.name,
            "تب‌های شناور"
        ],
        [
            Keys.category.components.tabs.examples.float.description,
            "نمایش تب‌ها با حالت شناور (float)"
        ],


        /// Components -> Tooltip
        [
            Keys.category.components.tooltip.name,
            "کامپوننت تولتیپ"
        ],
        [
            Keys.category.components.tooltip.description,
            "نمایش توضیحات به‌صورت tooltip با آیکون trigger و popup"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIcon.name,
            "آیکون"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIcon.description,
            "آیکون trigger برای نمایش tooltip"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconClass.name,
            "کلاس آیکون"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconClass.description,
            "کلاس‌های CSS اعمال شده روی آیکون trigger"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconStyles.name,
            "استایل آیکون"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconStyles.description,
            "استایل‌های CSS اعمال شده روی آیکون trigger"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconTitle.name,
            "عنوان آیکون"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconTitle.description,
            "متن title آیکون (attribute)"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconPosition.name,
            "موقعیت آیکون"
        ],
        [
            Keys.category.components.tooltip.props.tooltipIconPosition.description,
            "موقعیت افقی آیکون trigger (درصد از راست/چپ)"
        ],
        [
            Keys.category.components.tooltip.props.tooltipDescription.name,
            "توضیحات"
        ],
        [
            Keys.category.components.tooltip.props.tooltipDescription.description,
            "متن tooltip نمایش داده شده در popup"
        ],
        [
            Keys.category.components.tooltip.props.tooltipDirection.name,
            "جهت"
        ],
        [
            Keys.category.components.tooltip.props.tooltipDirection.description,
            "جهت نمایش popup نسبت به آیکون (بالا/پایین)"
        ],
        [
            Keys.category.components.tooltip.props.tooltipBackground.name,
            "پس‌زمینه"
        ],
        [
            Keys.category.components.tooltip.props.tooltipBackground.description,
            "رنگ پس‌زمینه popup tooltip"
        ],
        [
            Keys.category.components.tooltip.props.tooltipColor.name,
            "رنگ حاشیه"
        ],
        [
            Keys.category.components.tooltip.props.tooltipColor.description,
            "رنگ حاشیه popup tooltip"
        ],
        [
            Keys.category.components.tooltip.schemas.floatMenu.name,
            "بخش Float Menu"
        ],
        [
            Keys.category.components.tooltip.schemas.floatMenu.description,
            "رندر FloatMenu با آیکون trigger و popup"
        ],
        [
            Keys.category.components.tooltip.schemas.icon.name,
            "بخش آیکون"
        ],
        [
            Keys.category.components.tooltip.schemas.icon.description,
            "رندر آیکون trigger با position absolute"
        ],
        [
            Keys.category.components.tooltip.examples.default.name,
            "تولتیپ پیش‌فرض"
        ],
        [
            Keys.category.components.tooltip.examples.default.description,
            "نمایش tooltip با description و direction bottom"
        ],


        /// Components -> Collapse
        [
            Keys.category.components.collapse.name,
            "کامپوننت آکاردئون"
        ],
        [
            Keys.category.components.collapse.description,
            "پنل قابل باز و بسته شدن با آیکون، عنوان، عملیات MenuMore و فلش"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderBackground.name,
            "پس‌زمینه حاشیه"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderBackground.description,
            "رنگ پس‌زمینه حاشیه عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderClass.name,
            "کلاس حاشیه"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderClass.description,
            "کلاس‌های CSS اعمال شده روی حاشیه عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderStyles.name,
            "استایل حاشیه"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderStyles.description,
            "استایل‌های CSS اعمال شده روی حاشیه عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderColor.name,
            "رنگ حاشیه"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderColor.description,
            "رنگ border حاشیه عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderWidth.name,
            "ضخامت حاشیه"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderWidth.description,
            "ضخامت border حاشیه عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderRadius.name,
            "شعاع حاشیه"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderRadius.description,
            "شعاع گوشه‌های حاشیه عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderMinWidth.name,
            "حداقل عرض حاشیه"
        ],
        [
            Keys.category.components.collapse.props.collapseBorderMinWidth.description,
            "حداقل عرض حاشیه عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseIcon.name,
            "آیکون"
        ],
        [
            Keys.category.components.collapse.props.collapseIcon.description,
            "آیکون نمایش‌داده‌شده در عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseIconClass.name,
            "کلاس آیکون"
        ],
        [
            Keys.category.components.collapse.props.collapseIconClass.description,
            "کلاس‌های CSS اعمال شده روی آیکون"
        ],
        [
            Keys.category.components.collapse.props.collapseIconStyles.name,
            "استایل آیکون"
        ],
        [
            Keys.category.components.collapse.props.collapseIconStyles.description,
            "استایل‌های CSS اعمال شده روی آیکون"
        ],
        [
            Keys.category.components.collapse.props.collapseMenuItems.name,
            "گزینه‌های منوی سربرگ"
        ],
        [
            Keys.category.components.collapse.props.collapseMenuItems.description,
            "عملیات MenuMore که بعد از عنوان و پیش از فلش باز و بسته شدن نمایش داده می‌شوند"
        ],
        [
            Keys.category.components.collapse.props.collapseTitle.name,
            "عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseTitle.description,
            "متن عنوان آکاردئون"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleWidth.name,
            "پهنای عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleWidth.description,
            "عرض اختصاصی عنوان در سربرگ"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleStyles.name,
            "استایل عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleStyles.description,
            "استایل‌های CSS اعمال شده روی عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleClass.name,
            "کلاس عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleClass.description,
            "کلاس‌های CSS اعمال شده روی عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleColor.name,
            "رنگ عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseTitleColor.description,
            "رنگ متن عنوان"
        ],
        [
            Keys.category.components.collapse.props.collapseArrowStyles.name,
            "استایل فلش"
        ],
        [
            Keys.category.components.collapse.props.collapseArrowStyles.description,
            "استایل‌های CSS اعمال شده روی فلش"
        ],
        [
            Keys.category.components.collapse.props.collapseArrowClass.name,
            "کلاس فلش"
        ],
        [
            Keys.category.components.collapse.props.collapseArrowClass.description,
            "کلاس‌های CSS اعمال شده روی فلش"
        ],
        [
            Keys.category.components.collapse.props.collapseBody.name,
            "محتوای بدنه"
        ],
        [
            Keys.category.components.collapse.props.collapseBody.description,
            "محتوای نمایش‌داده‌شده در بدنه آکاردئون"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyStyles.name,
            "استایل بدنه"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyStyles.description,
            "استایل‌های CSS اعمال شده روی بدنه"
        ],
        [
            Keys.category.components.collapse.props.bodyBackgroundColor.name,
            "\u0631\u0646\u06af \u0632\u0645\u06cc\u0646\u0647 \u0628\u062f\u0646\u0647"
        ],
        [
            Keys.category.components.collapse.props.bodyBackgroundColor.description,
            "\u0631\u0646\u06af \u0632\u0645\u06cc\u0646\u0647 \u0627\u0639\u0645\u0627\u0644 \u0634\u062f\u0647 \u0631\u0648\u06cc \u0628\u062f\u0646\u0647 \u0622\u06a9\u0648\u0631\u062f\u0626\u0648\u0646"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyClass.name,
            "کلاس بدنه"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyClass.description,
            "کلاس‌های CSS اعمال شده روی بدنه"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyIsOpen.name,
            "باز بودن بدنه"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyIsOpen.description,
            "وضعیت باز/بسته بودن بدنه آکاردئون"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyBorderColor.name,
            "رنگ حاشیه بدنه"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyBorderColor.description,
            "رنگ border بدنه آکاردئون"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyBorderWidth.name,
            "ضخامت حاشیه بدنه"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyBorderWidth.description,
            "ضخامت border بدنه آکاردئون"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyBorderRadius.name,
            "شعاع حاشیه بدنه"
        ],
        [
            Keys.category.components.collapse.props.collapseBodyBorderRadius.description,
            "شعاع گوشه‌های بدنه آکاردئون"
        ],
        [
            Keys.category.components.collapse.schemas.form.name,
            "بخش فرم"
        ],
        [
            Keys.category.components.collapse.schemas.form.description,
            "ظرف اصلی آکاردئون شامل حاشیه و بدنه"
        ],
        [
            Keys.category.components.collapse.schemas.formBorder.name,
            "بخش حاشیه"
        ],
        [
            Keys.category.components.collapse.schemas.formBorder.description,
            "حاشیه عنوان قابل‌کلیک"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContent.name,
            "محتوای حاشیه"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContent.description,
            "ظرف آیکون، عنوان و فلش"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentIcon.name,
            "بخش آیکون"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentIcon.description,
            "آیکون نمایش‌داده‌شده در عنوان"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentTitle.name,
            "بخش عنوان"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentTitle.description,
            "متن عنوان آکاردئون"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentMenuMore.name,
            "منوی بیشتر سربرگ"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentMenuMore.description,
            "عملیات MenuMore که پس از عنوان در محتوای سربرگ قرار می‌گیرند"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentArrow.name,
            "بخش فلش"
        ],
        [
            Keys.category.components.collapse.schemas.formBorderContentArrow.description,
            "فلش نمایش جهت باز/بسته بودن"
        ],
        [
            Keys.category.components.collapse.schemas.formBody.name,
            "بخش بدنه"
        ],
        [
            Keys.category.components.collapse.schemas.formBody.description,
            "محتوای بدنه آکاردئون"
        ],
        [
            Keys.category.components.collapse.methods.click.name,
            "کلیک"
        ],
        [
            Keys.category.components.collapse.methods.click.description,
            "کالبکک هنگام کلیک روی عنوان آکاردئون"
        ],
        [
            Keys.category.components.collapse.methods.selectMenuItem.name,
            "انتخاب گزینه منوی سربرگ"
        ],
        [
            Keys.category.components.collapse.methods.selectMenuItem.description,
            "هنگام انتخاب یکی از عملیات MenuMore سربرگ فراخوانی می‌شود"
        ],
        [
            Keys.category.components.collapse.examples.default.name,
            "آکاردئون پیش‌فرض"
        ],
        [
            Keys.category.components.collapse.examples.default.description,
            "نمایش آکاردئون با عنوان و بدنه"
        ],
        [
            Keys.category.components.collapse.examples.clickable.name,
            "آکاردئون قابل‌کلیک"
        ],
        [
            Keys.category.components.collapse.examples.clickable.description,
            "نمایش آکاردئون با کالبکک کلیک و آیکون"
        ],

        [
            Keys.category.components.collapse.examples.initiallyOpen.name,
            "آکاردئون باز از ابتدا"
        ],
        [
            Keys.category.components.collapse.examples.initiallyOpen.description,
            "نمایش بدنه آکاردئون در هنگام نمایش اولیه باز است"
        ],
        [
            Keys.category.components.collapse.examples.titleOnly.name,
            "آکاردئون بدون آیکون و منو"
        ],
        [
            Keys.category.components.collapse.examples.titleOnly.description,
            "نمایش سربرگ با عنوان و فلش بازشو"
        ],
        [
            Keys.category.components.collapse.examples.styled.name,
            "آکاردئون با استایل سفارشی"
        ],
        [
            Keys.category.components.collapse.examples.styled.description,
            "نمایش آکاردئون با رنگ و استایل سفارشی سربرگ و بدنه"
        ],

        [Keys.category.components.collapseLine.name, "جداکنندهٔ بازشو"],
        [Keys.category.components.collapseLine.description, "جداکنندهٔ خطی با عنوان و بدنهٔ اختیاری و قابلیت باز و بسته‌شدن"],
        [Keys.category.components.collapseLine.props.canCollapse.name, "قابلیت باز و بسته‌شدن"], [Keys.category.components.collapseLine.props.canCollapse.description, "فعال‌کردن کنترل باز و بسته‌شدن بدنه"],
        [Keys.category.components.collapseLine.props.bodyIsOpen.name, "وضعیت بدنه"], [Keys.category.components.collapseLine.props.bodyIsOpen.description, "تعیین می‌کند بدنه در حالت بازشو نمایش داده شود"],
        [Keys.category.components.collapseLine.props.title.name, "عنوان جداکننده"], [Keys.category.components.collapseLine.props.title.description, "عنوان اختیاری میان دو خط"],
        [Keys.category.components.collapseLine.props.body.name, "بدنه"], [Keys.category.components.collapseLine.props.body.description, "محتوای زیر جداکننده"],
        [Keys.category.components.collapseLine.props.lineBackground.name, "رنگ خط و فلش"], [Keys.category.components.collapseLine.props.lineBackground.description, "رنگ مشترک خط‌های جداکننده و فلش باز و بسته‌شدن"],
        [Keys.category.components.collapseLine.props.isCenter.name, "وسط‌چین بودن محتوا"], [Keys.category.components.collapseLine.props.isCenter.description, "در حالت فعال، عنوان و فلش را وسط‌چین می‌کند؛ در غیر این صورت آن‌ها را مطابق جهت متن سیستم قرار می‌دهد"],
        [Keys.category.components.collapseLine.props.thickness.name, "ضخامت خط"], [Keys.category.components.collapseLine.props.thickness.description, "ضخامت strokeهای جداکننده"],
        [Keys.category.components.collapseLine.props.class.name, "کلاس‌های جداکننده"], [Keys.category.components.collapseLine.props.class.description, "کلاس‌های ظرف جداکننده"],
        [Keys.category.components.collapseLine.props.styles.name, "استایل‌های جداکننده"], [Keys.category.components.collapseLine.props.styles.description, "استایل‌های ظرف جداکننده"],
        [Keys.category.components.collapseLine.props.titleClass.name, "کلاس‌های عنوان"], [Keys.category.components.collapseLine.props.titleClass.description, "کلاس‌های عنوان یا کنترل بازشو"],
        [Keys.category.components.collapseLine.props.titleStyles.name, "استایل‌های عنوان"], [Keys.category.components.collapseLine.props.titleStyles.description, "استایل‌های عنوان یا کنترل بازشو"],
        [Keys.category.components.collapseLine.props.bodyClass.name, "کلاس‌های بدنه"], [Keys.category.components.collapseLine.props.bodyClass.description, "کلاس‌های ظرف بدنه"],
        [Keys.category.components.collapseLine.props.bodyStyles.name, "استایل‌های بدنه"], [Keys.category.components.collapseLine.props.bodyStyles.description, "استایل‌های ظرف بدنه"],
        [Keys.category.components.collapseLine.props.arrowClass.name, "کلاس‌های فلش"], [Keys.category.components.collapseLine.props.arrowClass.description, "کلاس‌های فلش وضعیت باز و بسته"],
        [Keys.category.components.collapseLine.props.arrowStyles.name, "استایل‌های فلش"], [Keys.category.components.collapseLine.props.arrowStyles.description, "استایل‌های فلش وضعیت باز و بسته"],
        [Keys.category.components.collapseLine.schemas.root.name, "ریشه"], [Keys.category.components.collapseLine.schemas.root.description, "ظرف جداکننده و بدنه"],
        [Keys.category.components.collapseLine.schemas.divider.name, "جداکننده"], [Keys.category.components.collapseLine.schemas.divider.description, "خط و عنوان اختیاری"],
        [Keys.category.components.collapseLine.schemas.lineStart.name, "خط آغازین"], [Keys.category.components.collapseLine.schemas.lineStart.description, "بخش اول خط جداکننده"],
        [Keys.category.components.collapseLine.schemas.title.name, "عنوان"], [Keys.category.components.collapseLine.schemas.title.description, "عنوان ثابت در حالت غیرتعاملی"],
        [Keys.category.components.collapseLine.schemas.toggle.name, "کنترل بازشو"], [Keys.category.components.collapseLine.schemas.toggle.description, "دکمهٔ باز و بسته‌کردن بدنه"],
        [Keys.category.components.collapseLine.schemas.arrow.name, "فلش"], [Keys.category.components.collapseLine.schemas.arrow.description, "فلش وضعیت بدنه"],
        [Keys.category.components.collapseLine.schemas.lineEnd.name, "خط پایانی"], [Keys.category.components.collapseLine.schemas.lineEnd.description, "بخش دوم خط جداکننده"],
        [Keys.category.components.collapseLine.schemas.body.name, "بدنه"], [Keys.category.components.collapseLine.schemas.body.description, "محتوای اختیاری زیر خط"],
        [Keys.category.components.collapseLine.methods.click.name, "کلیک"], [Keys.category.components.collapseLine.methods.click.description, "فراخوانی هنگام تغییر وضعیت بدنه"],
        [Keys.category.components.collapseLine.texts.toggle, "باز و بسته‌کردن محتوا"],
        [Keys.category.components.collapseLine.examples.default.name, "جداکنندهٔ ساده"], [Keys.category.components.collapseLine.examples.default.description, "خط تمام‌عرض بدون عنوان و تعامل"],
        [Keys.category.components.collapseLine.examples.labeled.name, "جداکنندهٔ عنوان‌دار"], [Keys.category.components.collapseLine.examples.labeled.description, "عنوان میان دو بخش خط"],
        [Keys.category.components.collapseLine.examples.bodyAlwaysVisible.name, "بدنهٔ همیشه‌نمایان"], [Keys.category.components.collapseLine.examples.bodyAlwaysVisible.description, "نمایش بدنه بدون قابلیت باز و بسته‌شدن"],
        [Keys.category.components.collapseLine.examples.collapsible.name, "جداکنندهٔ بازشو"], [Keys.category.components.collapseLine.examples.collapsible.description, "عنوان و بدنهٔ قابل‌باز و بسته‌شدن"],
        [Keys.category.components.collapseLine.examples.directionAligned.name, "محتوای هم‌جهت با متن"], [Keys.category.components.collapseLine.examples.directionAligned.description, "با غیرفعال‌کردن وسط‌چین، عنوان و فلش در گوشهٔ آغازین و مطابق جهت متن سیستم قرار می‌گیرند"],


        /// Components -> Label
        [
            Keys.category.components.label.name,
            "کامپوننت برچسب"
        ],
        [
            Keys.category.components.label.description,
            "برچسب قابل‌کلیک با اتصال به input (for) و پشتیبانی tooltip"
        ],
        [Keys.category.components.label.groups.content.name, "محتوا و نمایش"],
        [Keys.category.components.label.groups.content.description, "متن و وضعیت نمایشی برچسب"],
        [Keys.category.components.label.groups.appearance.name, "ظاهر"],
        [Keys.category.components.label.groups.appearance.description, "رنگ و اندازهٔ برچسب"],
        [Keys.category.components.label.groups.tooltip.name, "راهنما"],
        [Keys.category.components.label.groups.tooltip.description, "متن و تنظیمات راهنمای برچسب"],
        [
            Keys.category.components.label.props.labelShow.name,
            "نمایش برچسب"
        ],
        [
            Keys.category.components.label.props.labelShow.description,
            "نمایش یا مخفی‌کردن کل برچسب"
        ],
        [
            Keys.category.components.label.props.labelBackground.name,
            "رنگ پس‌زمینه"
        ],
        [
            Keys.category.components.label.props.labelBackground.description,
            "رنگ پس‌زمینه حاشیه برچسب"
        ],
        [
            Keys.category.components.label.props.labelRadius.name,
            "اندازه گردی گوشه‌ها"
        ],
        [
            Keys.category.components.label.props.labelRadius.description,
            "اندازهٔ استاندارد گردی گوشه‌های برچسب؛ مقدار null گردی را حذف می‌کند"
        ],
        [Keys.category.components.label.props.labelBorderTopLeftRadiusHas.name, "گردی گوشهٔ بالا-چپ"],
        [Keys.category.components.label.props.labelBorderTopLeftRadiusHas.description, "گردی گوشهٔ بالا-چپ برچسب را فعال می‌کند"],
        [Keys.category.components.label.props.labelBorderTopRightRadiusHas.name, "گردی گوشهٔ بالا-راست"],
        [Keys.category.components.label.props.labelBorderTopRightRadiusHas.description, "گردی گوشهٔ بالا-راست برچسب را فعال می‌کند"],
        [Keys.category.components.label.props.labelBorderBottomLeftRadiusHas.name, "گردی گوشهٔ پایین-چپ"],
        [Keys.category.components.label.props.labelBorderBottomLeftRadiusHas.description, "گردی گوشهٔ پایین-چپ برچسب را فعال می‌کند"],
        [Keys.category.components.label.props.labelBorderBottomRightRadiusHas.name, "گردی گوشهٔ پایین-راست"],
        [Keys.category.components.label.props.labelBorderBottomRightRadiusHas.description, "گردی گوشهٔ پایین-راست برچسب را فعال می‌کند"],
        [
            Keys.category.components.label.props.labelMinWidth.name,
            "حداقل عرض"
        ],
        [
            Keys.category.components.label.props.labelMinWidth.description,
            "حداقل عرض برچسب"
        ],
        [
            Keys.category.components.label.props.labelTitle.name,
            "عنوان"
        ],
        [
            Keys.category.components.label.props.labelTitle.description,
            "متن عنوان برچسب"
        ],
        [
            Keys.category.components.label.props.labelFor.name,
            "For (شناسه input)"
        ],
        [
            Keys.category.components.label.props.labelFor.description,
            "شناسه المان input مرتبط (برای دسترس‌پذیری)"
        ],
        [
            Keys.category.components.label.props.labelGroups.name,
            "گروه‌های منوی سربرگ"
        ],
        [
            Keys.category.components.label.props.labelGroups.description,
            "گروه‌های قابل انتخابی که در منوی سربرگ برچسب نمایش داده می‌شوند"
        ],
        [
            Keys.category.components.label.props.labelGroupSelected.name,
            "گروه انتخاب‌شدهٔ سربرگ"
        ],
        [
            Keys.category.components.label.props.labelGroupSelected.description,
            "شناسهٔ گروه انتخاب‌شده؛ اگر خالی باشد اولین گروه به‌صورت پیش‌فرض انتخاب می‌شود"
        ],
        [
            Keys.category.components.label.props.labelStyle.name,
            "استایل‌های عنوان"
        ],
        [
            Keys.category.components.label.props.labelStyle.description,
            "استایل‌های CSS اضافی برای عنوان"
        ],
        [
            Keys.category.components.label.props.labelClass.name,
            "کلاس عنوان"
        ],
        [
            Keys.category.components.label.props.labelClass.description,
            "کلاس‌های CSS اضافی برای عنوان"
        ],
        [
            Keys.category.components.label.props.labelColor.name,
            "رنگ عنوان"
        ],
        [
            Keys.category.components.label.props.labelColor.description,
            "رنگ متن عنوان"
        ],
        [
            Keys.category.components.label.props.labelTooltipIcon.name,
            "آیکون توضیحات"
        ],
        [
            Keys.category.components.label.props.labelTooltipIcon.description,
            "تعریف آیکون نمایش‌داده‌شده کنار عنوان"
        ],
        [
            Keys.category.components.label.props.labelTooltipDescription.name,
            "متن توضیحات"
        ],
        [
            Keys.category.components.label.props.labelTooltipDescription.description,
            "محتوای tooltip؛ مقدار null آن را مخفی می‌کند"
        ],
        [
            Keys.category.components.label.props.labelTooltipBackground.name,
            "پس‌زمینه توضیحات"
        ],
        [
            Keys.category.components.label.props.labelTooltipBackground.description,
            "رنگ پس‌زمینه popup توضیحات"
        ],
        [
            Keys.category.components.label.props.labelTooltipColor.name,
            "رنگ توضیحات"
        ],
        [
            Keys.category.components.label.props.labelTooltipColor.description,
            "رنگ متن popup توضیحات"
        ],
        [
            Keys.category.components.label.props.labelTooltipPosition.name,
            "موقعیت توضیحات"
        ],
        [
            Keys.category.components.label.props.labelTooltipPosition.description,
            "آفست عمودی آیکون tooltip"
        ],
        [
            Keys.category.components.label.props.labelTooltipDirection.name,
            "جهت توضیحات"
        ],
        [
            Keys.category.components.label.props.labelTooltipDirection.description,
            "جهت نمایش popup توضیحات: بالا یا پایین"
        ],
        [
            Keys.category.components.label.schemas.border.name,
            "بخش حاشیه"
        ],
        [
            Keys.category.components.label.schemas.border.description,
            "رندر اصلی حاشیه برچسب"
        ],
        [
            Keys.category.components.label.schemas.borderContent.name,
            "بخش محتوای حاشیه"
        ],
        [
            Keys.category.components.label.schemas.borderContent.description,
            "ظرف عنوان، منوی اختیاری و tooltip"
        ],
        [
            Keys.category.components.label.schemas.borderContentTitle.name,
            "بخش عنوان"
        ],
        [
            Keys.category.components.label.schemas.borderContentTitle.description,
            "عنوان با اتصال به input (for) و استایل‌ها"
        ],
        [
            Keys.category.components.label.schemas.borderContentMenuMore.name,
            "بخش منوی سربرگ"
        ],
        [
            Keys.category.components.label.schemas.borderContentMenuMore.description,
            "منوی اختیاری MenuMore بین عنوان و tooltip"
        ],
        [
            Keys.category.components.label.schemas.borderContentTooltip.name,
            "بخش tooltip"
        ],
        [
            Keys.category.components.label.schemas.borderContentTooltip.description,
            "آیکون و popup توضیحات شرطی"
        ],
        [
            Keys.category.components.label.methods.click.name,
            "کلیک روی برچسب"
        ],
        [
            Keys.category.components.label.methods.click.description,
            "با کلیک روی برچسب فعال می‌شود؛ FOR (componentArgs) و IS_DISABLE (dataArgs) دریافت می‌کند"
        ],
        [
            Keys.category.components.label.methods.changeGroup.name,
            "تغییر گروه برچسب"
        ],
        [
            Keys.category.components.label.methods.changeGroup.description,
            "هنگام انتخاب گروه دیگری از سربرگ اجرا می‌شود و شناسه و گروه را ارسال می‌کند"
        ],
        [
            Keys.category.components.label.methods.selectMenuItem.name,
            "انتخاب فرزند منو"
        ],
        [
            Keys.category.components.label.methods.selectMenuItem.description,
            "هنگام انتخاب فرزند، مقدار انتخاب‌شده و گزینهٔ والد را ارسال می‌کند"
        ],
        [
            Keys.category.components.label.examples.default.name,
            "برچسب پیش‌فرض"
        ],
        [
            Keys.category.components.label.examples.default.description,
            "برچسب با عنوان، اتصال به input و tooltip"
        ],
        [
            Keys.category.components.label.examples.clickable.name,
            "برچسب قابل‌کلیک"
        ],
        [
            Keys.category.components.label.examples.clickable.description,
            "برچسب با callback واقعی کلیک"
        ],
        [
            Keys.category.components.label.examples.withMenuMore.name,
            "برچسب با منوی سربرگ"
        ],
        [
            Keys.category.components.label.examples.withMenuMore.description,
            "گزینهٔ والد با چند فرزند که انتخاب هر فرزند عنوان والد و مقدار انتخاب‌شده را به‌روزرسانی می‌کند"
        ],


        /// Components -> Validate
        [
            Keys.category.components.validate.name,
            "کامپوننت اعتبارسنجی"
        ],
        [
            Keys.category.components.validate.description,
            "اعتبارسنجی ورودی با قوانین قابل‌تنظیم و نمایش پیام‌ها"
        ],
        [
            Keys.category.components.validate.props.listRules.name,
            "لیست قوانین"
        ],
        [
            Keys.category.components.validate.props.listRules.description,
            "آرایه‌ای از قوانین اعتبارسنجی (AbstractValidatorRule یا شیء legacy)"
        ],
        [
            Keys.category.components.validate.props.msgRules.name,
            "پیام‌های سفارشی"
        ],
        [
            Keys.category.components.validate.props.msgRules.description,
            "دیکشنری پیام‌های جایگزین برای قوانین"
        ],
        [
            Keys.category.components.validate.props.reference.name,
            "شناسه مرجع"
        ],
        [
            Keys.category.components.validate.props.reference.description,
            "ID المان input که اعتبارسنجی روی آن انجام می‌شود"
        ],
        [
            Keys.category.components.validate.props.referenceComponent.name,
            "کامپوننت مرجع"
        ],
        [
            Keys.category.components.validate.props.referenceComponent.description,
            "نمونه کامپوننت ورودی برای خواندن مقدار"
        ],
        [
            Keys.category.components.validate.props.isAbsolute.name,
            "موقعیت مطلق"
        ],
        [
            Keys.category.components.validate.props.isAbsolute.description,
            "آیا فرم قوانین به‌صورت absolute در صفحه قرار گیرد"
        ],
        [
            Keys.category.components.validate.props.title.name,
            "عنوان"
        ],
        [
            Keys.category.components.validate.props.title.description,
            "عنوان نمایش داده شده در داده‌های اعتبارسنجی"
        ],
        [
            Keys.category.components.validate.props.iconSuccess.name,
            "آیکون موفقیت"
        ],
        [
            Keys.category.components.validate.props.iconSuccess.description,
            "آیکون نمایش داده شده هنگان عبور موفق اعتبارسنجی"
        ],
        [
            Keys.category.components.validate.props.iconError.name,
            "آیکون خطا"
        ],
        [
            Keys.category.components.validate.props.iconError.description,
            "آیکون نمایش داده شده هنگان شکست اعتبارسنجی"
        ],
        [
            Keys.category.components.validate.props.size.name,
            "اندازه"
        ],
        [
            Keys.category.components.validate.props.size.description,
            "اندازه آیکون و فونت قوانین (xs, s, m, l, xl)"
        ],
        [
            Keys.category.components.validate.props.value.name,
            "مقدار"
        ],
        [
            Keys.category.components.validate.props.value.description,
            "مقدار ورودی برای اعتبارسنجی (string یا Observable)"
        ],
        [
            Keys.category.components.validate.schemas.form.name,
            "بخش فرم"
        ],
        [
            Keys.category.components.validate.schemas.form.description,
            "ظرف اصلی شامل قوانین و داده‌های اعتبارسنجی"
        ],
        [
            Keys.category.components.validate.schemas.rulesHtml.name,
            "بخش HTML قوانین"
        ],
        [
            Keys.category.components.validate.schemas.rulesHtml.description,
            "رندر HTML قوانین اعتبارسنجی با آیکون‌های وضعیت"
        ],
        [
            Keys.category.components.validate.schemas.validatesData.name,
            "بخش داده‌های اعتبارسنجی"
        ],
        [
            Keys.category.components.validate.schemas.validatesData.description,
            "رندر داده‌های اعتبارسنجی به‌صورت JSON script tag"
        ],
        [
            Keys.category.components.validate.schemas.statusIcon.name,
            "بخش آیکون وضعیت"
        ],
        [
            Keys.category.components.validate.schemas.statusIcon.description,
            "آیکون موفقیت/خطا بر اساس وضعیت اعتبارسنجی"
        ],
        [
            Keys.category.components.validate.methods.change.description,
            "با تغییر مقدار ورودی فعال می‌شود؛ IS_VALID, MESSAGES, VALUE دریافت می‌کند"
        ],
        [
            Keys.category.components.validate.examples.default.name,
            "اعتبارسنجی پیش‌فرض"
        ],
        [
            Keys.category.components.validate.examples.default.description,
            "اعتبارسنجی با input و قوانین not_empty و text_length"
        ],

        /// Components -> ErrorIsEmpty
        [
            Keys.category.components.errorIsEmpty.name,
            "خطای خالی"
        ],
        [
            Keys.category.components.errorIsEmpty.description,
            "کامپوننت نمایش پیام خطای خالی با آیکون، عنوان و دکمه retry"
        ],
        [
            Keys.category.components.errorIsEmpty.props.borderClass.name,
            "کلاس بردر"
        ],
        [
            Keys.category.components.errorIsEmpty.props.borderClass.description,
            "کلاس‌های CSS اعمال شده روی بردر"
        ],
        [
            Keys.category.components.errorIsEmpty.props.borderStyles.name,
            "استایل بردر"
        ],
        [
            Keys.category.components.errorIsEmpty.props.borderStyles.description,
            "استایل‌های CSS اعمال شده روی بردر"
        ],
        [
            Keys.category.components.errorIsEmpty.props.borderColor.name,
            "رنگ بردر"
        ],
        [
            Keys.category.components.errorIsEmpty.props.borderColor.description,
            "رنگ حاشیه بردر"
        ],
        [
            Keys.category.components.errorIsEmpty.props.icon.name,
            "آیکون"
        ],
        [
            Keys.category.components.errorIsEmpty.props.icon.description,
            "آیکون نمایش داده شده در مرکز کامپوننت"
        ],
        [
            Keys.category.components.errorIsEmpty.props.iconClass.name,
            "کلاس آیکون"
        ],
        [
            Keys.category.components.errorIsEmpty.props.iconClass.description,
            "کلاس‌های CSS اعمال شده روی آیکون"
        ],
        [
            Keys.category.components.errorIsEmpty.props.iconStyles.name,
            "استایل آیکون"
        ],
        [
            Keys.category.components.errorIsEmpty.props.iconStyles.description,
            "استایل‌های CSS اعمال شده روی آیکون"
        ],
        [
            Keys.category.components.errorIsEmpty.props.title.name,
            "عنوان"
        ],
        [
            Keys.category.components.errorIsEmpty.props.title.description,
            "متن عنوان نمایش داده شده در کامپوننت"
        ],
        [
            Keys.category.components.errorIsEmpty.props.titleColor.name,
            "رنگ عنوان"
        ],
        [
            Keys.category.components.errorIsEmpty.props.titleColor.description,
            "رنگ متن عنوان"
        ],
        [
            Keys.category.components.errorIsEmpty.props.titleClass.name,
            "کلاس عنوان"
        ],
        [
            Keys.category.components.errorIsEmpty.props.titleClass.description,
            "کلاس‌های CSS اعمال شده روی عنوان"
        ],
        [
            Keys.category.components.errorIsEmpty.props.titleStyles.name,
            "استایل عنوان"
        ],
        [
            Keys.category.components.errorIsEmpty.props.titleStyles.description,
            "استایل‌های CSS اعمال شده روی عنوان"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnHas.name,
            "نمایش دکمه"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnHas.description,
            "آیا دکمه retry نمایش داده شود یا خیر"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnClass.name,
            "کلاس دکمه"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnClass.description,
            "کلاس‌های CSS اعمال شده روی دکمه"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnStyles.name,
            "استایل دکمه"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnStyles.description,
            "استایل‌های CSS اعمال شده روی دکمه"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnTitle.name,
            "عنوان دکمه"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnTitle.description,
            "متن دکمه retry"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnIcon.name,
            "آیکون دکمه"
        ],
        [
            Keys.category.components.errorIsEmpty.props.btnIcon.description,
            "آیکون نمایش داده شده روی دکمه"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.form.name,
            "فرم"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.form.description,
            "بخش اصلی فرم کامپوننت"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.border.name,
            "بردر"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.border.description,
            "حاشیه اطراف محتوا"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContent.name,
            "محتوای بردر"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContent.description,
            "بخش محتوای داخل بردر"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContentIcon.name,
            "آیکون محتوا"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContentIcon.description,
            "بخش آیکون داخل محتوا"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContentTitle.name,
            "عنوان محتوا"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContentTitle.description,
            "بخش عنوان داخل محتوا"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContentBtn.name,
            "دکمه محتوا"
        ],
        [
            Keys.category.components.errorIsEmpty.schemas.borderContentBtn.description,
            "بخش دکمه داخل محتوا"
        ],
        [
            Keys.category.components.errorIsEmpty.methods.btnClick.name,
            "کلیک دکمه"
        ],
        [
            Keys.category.components.errorIsEmpty.methods.btnClick.description,
            "با کلیک روی دکمه retry فعال می‌شود"
        ],
        [
            Keys.category.components.errorIsEmpty.examples.default.name,
            "خطای خالی پیش‌فرض"
        ],
        [
            Keys.category.components.errorIsEmpty.examples.default.description,
            "نمایش پیام خطای خالی با آیکون warning و دکمه retry"
        ],
        [
            Keys.category.components.errorIsEmpty.texts.btnTitle,
            "تلاش مجدد"
        ],

        /// Components -> WebCode
        [
            Keys.category.components.webCode.name,
            "کد وب"
        ],
        [
            Keys.category.components.webCode.description,
            "کامپوننت نمایش کد خطای وب با آیکون و دکمه تلاش مجدد"
        ],
        [
            Keys.category.components.webCode.props.icon.name,
            "آیکون"
        ],
        [
            Keys.category.components.webCode.props.icon.description,
            "آیکون نمایش داده شده در مرکز کامپوننت"
        ],
        [
            Keys.category.components.webCode.props.iconClass.name,
            "کلاس آیکون"
        ],
        [
            Keys.category.components.webCode.props.iconClass.description,
            "کلاس‌های CSS اعمال شده روی آیکون"
        ],
        [
            Keys.category.components.webCode.props.iconStyles.name,
            "استایل آیکون"
        ],
        [
            Keys.category.components.webCode.props.iconStyles.description,
            "استایل‌های CSS اعمال شده روی آیکون"
        ],
        [
            Keys.category.components.webCode.props.background.name,
            "پس‌زمینه"
        ],
        [
            Keys.category.components.webCode.props.background.description,
            "رنگ پس‌زمینه لایه بلور"
        ],
        [
            Keys.category.components.webCode.props.btnRetryHas.name,
            "نمایش دکمه تلاش مجدد"
        ],
        [
            Keys.category.components.webCode.props.btnRetryHas.description,
            "آیا دکمه تلاش مجدد نمایش داده شود یا خیر"
        ],
        [
            Keys.category.components.webCode.props.btnRetryTitle.name,
            "عنوان دکمه تلاش مجدد"
        ],
        [
            Keys.category.components.webCode.props.btnRetryTitle.description,
            "متن دکمه تلاش مجدد"
        ],
        [
            Keys.category.components.webCode.props.btnRetryClass.name,
            "کلاس دکمه تلاش مجدد"
        ],
        [
            Keys.category.components.webCode.props.btnRetryClass.description,
            "کلاس‌های CSS اعمال شده روی دکمه تلاش مجدد"
        ],
        [
            Keys.category.components.webCode.props.btnRetryIcon.name,
            "آیکون دکمه تلاش مجدد"
        ],
        [
            Keys.category.components.webCode.props.btnRetryIcon.description,
            "آیکون نمایش داده شده روی دکمه تلاش مجدد"
        ],
        [
            Keys.category.components.webCode.props.hasBtnClose.name,
            "نمایش دکمه بستن"
        ],
        [
            Keys.category.components.webCode.props.hasBtnClose.description,
            "مشخص می‌کند دکمه بستن لایه خطا نمایش داده شود یا خیر"
        ],
        [
            Keys.category.components.webCode.schemas.content.name,
            "محتوا"
        ],
        [
            Keys.category.components.webCode.schemas.content.description,
            "بخش اصلی محتوای کامپوننت"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlur.name,
            "بلور محتوا"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlur.description,
            "لایه بلور پس‌زمینه محتوا"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlurPosition.name,
            "موقعیت بلور محتوا"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlurPosition.description,
            "بخش موقعیت‌دهی داخل بلور"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlurPositionIcon.name,
            "آیکون موقعیت بلور"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlurPositionIcon.description,
            "بخش آیکون داخل موقعیت بلور"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlurPositionRetry.name,
            "دکمه تلاش مجدد موقعیت بلور"
        ],
        [
            Keys.category.components.webCode.schemas.contentBlurPositionRetry.description,
            "بخش دکمه تلاش مجدد داخل موقعیت بلور"
        ],
        [
            Keys.category.components.webCode.methods.retryClick.name,
            "کلیک تلاش مجدد"
        ],
        [
            Keys.category.components.webCode.methods.retryClick.description,
            "با کلیک روی دکمه تلاش مجدد فعال می‌شود"
        ],
        [
            Keys.category.components.webCode.examples.default.name,
            "کد وب پیش‌فرض"
        ],
        [
            Keys.category.components.webCode.examples.default.description,
            "نمایش کد خطای وب 404 با آیکون و دکمه تلاش مجدد"
        ],

        /// Components -> CodeMirror
        [Keys.category.components.codeMirror.name, "CodeMirror"],
        [Keys.category.components.codeMirror.props.title.name, "عنوان"],
        [Keys.category.components.codeMirror.props.title.description, "عنوان اختیاری کنار آیکون زبان نمایش داده می‌شود؛ اگر خالی باشد نام زبان انتخاب‌شده نمایش داده می‌شود."],
        [Keys.category.components.codeMirror.props.canRun.name, "فعال‌سازی اجرا"],
        [Keys.category.components.codeMirror.props.canRun.description, "گزینهٔ Run و پنل خروجی کنار ویرایشگر را نمایش می‌دهد."],
        [Keys.category.components.codeMirror.props.run.name, "Run handler"],
        [Keys.category.components.codeMirror.props.run.description, "Executes the edited source in the run panel."],
        [Keys.category.components.codeMirror.props.value.name, "کد"],
        [Keys.category.components.codeMirror.props.value.description, "متن منبعی که در ویرایشگر نمایش داده می‌شود."],
        [Keys.category.components.codeMirror.props.language.name, "زبان"],
        [Keys.category.components.codeMirror.props.language.description, "زبان برجسته‌سازی نحو: HTML یا JavaScript."],
        [Keys.category.components.codeMirror.props.isReadOnly.name, "فقط‌خواندنی"],
        [Keys.category.components.codeMirror.props.isReadOnly.description, "ویرایش را غیرفعال می‌کند اما انتخاب متن ممکن است."],
        [Keys.category.components.codeMirror.props.placeholder.name, "متن راهنما"],
        [Keys.category.components.codeMirror.props.placeholder.description, "راهنمایی که هنگام خالی بودن ویرایشگر نمایش داده می‌شود."],
        [Keys.category.components.codeMirror.props.lineWrapping.name, "شکستن سطر"],
        [Keys.category.components.codeMirror.props.lineWrapping.description, "سطرهای بلند را می‌شکند تا پیمایش افقی لازم نباشد."],
        [Keys.category.components.codeMirror.props.editorHeight.name, "ارتفاع ویرایشگر"],
        [Keys.category.components.codeMirror.props.editorHeight.description, "ارتفاع CSS ویرایشگر؛ اگر تعیین نشود، بر اساس اندازهٔ سیستم محاسبه می‌شود."],
        [Keys.category.components.codeMirror.props.numbersBackgroundColor.name, "رنگ پس‌زمینه شماره سطرها"],
        [Keys.category.components.codeMirror.props.numbersBackgroundColor.description, "رنگ پس‌زمینه نوار شماره سطرها."],
        [Keys.category.components.codeMirror.props.numbersColor.name, "رنگ شماره سطرها"],
        [Keys.category.components.codeMirror.props.numbersColor.description, "رنگ متن شماره‌های سطر."],
        [Keys.category.components.codeMirror.props.numberActiveBackgroundColor.name, "پس‌زمینه شماره سطر فعال"],
        [Keys.category.components.codeMirror.props.numberActiveBackgroundColor.description, "رنگ پس‌زمینه شماره سطر فعال."],
        [Keys.category.components.codeMirror.props.lineActiveBackgroundColor.name, "پس‌زمینه سطر فعال"],
        [Keys.category.components.codeMirror.props.lineActiveBackgroundColor.description, "رنگ پس‌زمینه سطر فعال در ویرایشگر."],
        [Keys.category.components.codeMirror.props.themeLightBackgroundColor.name, "پس‌زمینه تم روشن"],
        [Keys.category.components.codeMirror.props.themeLightBackgroundColor.description, "رنگ پس‌زمینه ویرایشگر در تم روشن."],
        [Keys.category.components.codeMirror.props.themeDarkBackgroundColor.name, "پس‌زمینه تم تیره"],
        [Keys.category.components.codeMirror.props.themeDarkBackgroundColor.description, "رنگ پس‌زمینه ویرایشگر در تم تیره."],
        [Keys.category.components.codeMirror.schemas.root.name, "قاب ویرایشگر"],
        [Keys.category.components.codeMirror.schemas.root.description, "قاب دارای Border برای ویرایشگر کد."],
        [Keys.category.components.codeMirror.schemas.editor.name, "ویرایشگر"],
        [Keys.category.components.codeMirror.schemas.editor.description, "میزبان CodeMirror و تنظیمات واکنشی ویرایشگر."],
        [Keys.category.components.codeMirror.methods.change.name, "تغییر کد"],
        [Keys.category.components.codeMirror.methods.change.description, "هنگام تغییر متن منبع فراخوانی می‌شود."],
        [Keys.category.components.codeMirror.texts.preview, "پیش‌نمایش"],
        [Keys.category.components.codeMirror.examples.default.name, "ویرایشگر HTML"],
        [Keys.category.components.codeMirror.examples.default.description, "ویرایش HTML همراه با callback تغییر کد."],
        [Keys.category.components.codeMirror.examples.javascript.name, "ویرایشگر JavaScript"],
        [Keys.category.components.codeMirror.examples.javascript.description, "برجسته‌سازی JavaScript همراه با متن راهنما و شکستن سطر."],
        [Keys.category.components.codeMirror.examples.readOnly.name, "ویرایشگر فقط‌خواندنی"],
        [Keys.category.components.codeMirror.examples.readOnly.description, "نمایش کد قابل انتخاب بدون امکان ویرایش."],

        /// Components -> Console
        [Keys.category.components.console.name, "کنسول"],
        [Keys.category.components.console.description, "خروجی شبیه کنسول مرورگر با سطح پیام و مقادیر بازشونده."],
        [Keys.category.components.console.props.entries.name, "پیام‌ها"],
        [Keys.category.components.console.props.entries.description, "رکوردهای کنسولی که نمایش داده می‌شوند."],
        [Keys.category.components.console.props.maxEntries.name, "حداکثر پیام‌ها"],
        [Keys.category.components.console.props.maxEntries.description, "بیشترین تعداد رکوردهایی که نگه داشته و نمایش داده می‌شوند."],
        [Keys.category.components.console.props.autoScroll.name, "پیمایش خودکار"],
        [Keys.category.components.console.props.autoScroll.description, "اگر خروجی در انتها باشد، با پیام جدید به پایین پیمایش می‌کند."],
        [Keys.category.components.console.props.showLevelFilter.name, "نمایش فیلتر سطح"],
        [Keys.category.components.console.props.showLevelFilter.description, "دکمه‌های فیلتر پیام‌ها بر اساس سطح را نمایش می‌دهد."],
        [Keys.category.components.console.props.showClearButton.name, "نمایش دکمه پاک‌کردن"],
        [Keys.category.components.console.props.showClearButton.description, "عمل پاک‌کردن را در نوار ابزار کنسول نمایش می‌دهد."],
        [Keys.category.components.console.props.placeholder.name, "پیام خالی"],
        [Keys.category.components.console.props.placeholder.description, "متنی که وقتی پیام مناسبی وجود ندارد نمایش داده می‌شود."],
        [Keys.category.components.console.schemas.root.name, "کنسول"],
        [Keys.category.components.console.schemas.root.description, "قاب کنسول دارای ComponentBorder."],
        [Keys.category.components.console.schemas.toolbar.name, "نوار ابزار"],
        [Keys.category.components.console.schemas.toolbar.description, "دکمه پاک‌کردن و فیلتر سطح پیام‌ها."],
        [Keys.category.components.console.schemas.output.name, "خروجی"],
        [Keys.category.components.console.schemas.output.description, "رکوردهای قابل پیمایش و مقادیر بازشونده کنسول."],
        [Keys.category.components.console.methods.clear.name, "پاک‌کردن"],
        [Keys.category.components.console.methods.clear.description, "پس از پاک‌شدن خروجی کنسول فراخوانی می‌شود."],
        [Keys.category.components.console.methods.entry.name, "پیام جدید"],
        [Keys.category.components.console.methods.entry.description, "هنگام افزوده‌شدن رکورد جدید فراخوانی می‌شود."],
        [Keys.category.components.console.methods.filterChange.name, "تغییر فیلتر"],
        [Keys.category.components.console.methods.filterChange.description, "هنگام تغییر فیلتر سطح پیام فراخوانی می‌شود."],
        [Keys.category.components.console.texts.clear, "پاک‌کردن"],
        [Keys.category.components.console.texts.search, "جست‌وجو در کنسول..."],
        [Keys.category.components.console.texts.all, "همه"],
        [Keys.category.components.console.texts.empty, "کنسول خالی است"],
        [Keys.category.components.console.examples.default.name, "خروجی کنسول"],
        [Keys.category.components.console.examples.default.description, "کنسول با چند پیام نمونه log و info."],
        [Keys.category.components.console.examples.levels.name, "سطح پیام‌ها"],
        [Keys.category.components.console.examples.levels.description, "فیلتر پیام‌های log، info، هشدار، خطا و debug."],
        [Keys.category.components.console.examples.objects.name, "مقادیر قابل بررسی"],
        [Keys.category.components.console.examples.objects.description, "اشیای بازشونده و پشته خطای نمونه."],

        /// Components -> Tools -> Data Types -> JSON Tree
        [Keys.category.components.jsonTree.name, "درخت JSON"],
        [Keys.category.components.jsonTree.description, "نمایش حرفه‌ای و بازشوندهٔ داده‌های JSON به‌شکل درختی."],
        [Keys.category.components.jsonTree.props.data.name, "دادهٔ JSON"],
        [Keys.category.components.jsonTree.props.data.description, "مقدار JSON که به‌شکل درخت تعاملی نمایش داده می‌شود."],
        [Keys.category.components.jsonTree.props.initialExpandDepth.name, "عمق بازشدن اولیه"],
        [Keys.category.components.jsonTree.props.initialExpandDepth.description, "تعداد سطح‌هایی که هنگام نمایش اولیه باز هستند."],
        [Keys.category.components.jsonTree.props.maxDepth.name, "حداکثر عمق"],
        [Keys.category.components.jsonTree.props.maxDepth.description, "بیشترین عمق نمایش برای حفظ کارایی درخت‌های بزرگ."],
        [Keys.category.components.jsonTree.props.maxNodes.name, "حداکثر گره‌ها"],
        [Keys.category.components.jsonTree.props.maxNodes.description, "بیشترین تعداد گره‌هایی که هم‌زمان render می‌شوند."],
        [Keys.category.components.jsonTree.props.showSearch.name, "نمایش جست‌وجو"],
        [Keys.category.components.jsonTree.props.showSearch.description, "نمایش جست‌وجوی کلیدها و مقدارهای سادهٔ JSON."],
        [Keys.category.components.jsonTree.props.showExpandControls.name, "نمایش کنترل باز و بسته‌کردن"],
        [Keys.category.components.jsonTree.props.showExpandControls.description, "نمایش کنترل‌های بازکردن یا بستن شاخه‌های درخت."],
        [Keys.category.components.jsonTree.props.showCopyButton.name, "نمایش دکمهٔ کپی"],
        [Keys.category.components.jsonTree.props.showCopyButton.description, "نمایش دکمهٔ کپی کل مقدار JSON."],
        [Keys.category.components.jsonTree.props.searchPlaceholder.name, "متن راهنمای جست‌وجو"],
        [Keys.category.components.jsonTree.props.searchPlaceholder.description, "متنی که در فیلد جست‌وجوی درخت نمایش داده می‌شود."],
        [Keys.category.components.jsonTree.props.emptyText.name, "متن حالت خالی"],
        [Keys.category.components.jsonTree.props.emptyText.description, "پیامی که وقتی دادهٔ JSON ارائه نشده نمایش داده می‌شود."],
        [Keys.category.components.jsonTree.props.headerBackgroundColor.name, "رنگ پس‌زمینهٔ نوار ابزار"],
        [Keys.category.components.jsonTree.props.headerBackgroundColor.description, "رنگ پس‌زمینهٔ نوار ابزار درخت JSON."],
        [Keys.category.components.jsonTree.schemas.root.name, "درخت JSON"],
        [Keys.category.components.jsonTree.schemas.root.description, "قاب درخت JSON با ComponentBorder."],
        [Keys.category.components.jsonTree.schemas.toolbar.name, "نوار ابزار"],
        [Keys.category.components.jsonTree.schemas.toolbar.description, "کنترل‌های جست‌وجو، بازکردن، بستن و کپی."],
        [Keys.category.components.jsonTree.schemas.tree.name, "درخت"],
        [Keys.category.components.jsonTree.schemas.tree.description, "کلیدها، مقدارها و شاخه‌های بازشوندهٔ JSON."],
        [Keys.category.components.jsonTree.methods.nodeToggle.name, "تغییر وضعیت گره"],
        [Keys.category.components.jsonTree.methods.nodeToggle.description, "هنگام باز یا بسته‌شدن گرهٔ آبجکت یا آرایه اجرا می‌شود."],
        [Keys.category.components.jsonTree.methods.searchChange.name, "تغییر جست‌وجو"],
        [Keys.category.components.jsonTree.methods.searchChange.description, "هنگام تغییر عبارت جست‌وجو اجرا می‌شود."],
        [Keys.category.components.jsonTree.methods.expandAll.name, "بازکردن همه"],
        [Keys.category.components.jsonTree.methods.expandAll.description, "پس از بازشدن شاخه‌های درخت اجرا می‌شود."],
        [Keys.category.components.jsonTree.methods.collapseAll.name, "بستن همه"],
        [Keys.category.components.jsonTree.methods.collapseAll.description, "پس از بسته‌شدن شاخه‌های درخت اجرا می‌شود."],
        [Keys.category.components.jsonTree.methods.copy.name, "کپی JSON"],
        [Keys.category.components.jsonTree.methods.copy.description, "پس از کپی موفق دادهٔ JSON اجرا می‌شود."],
        [Keys.category.components.jsonTree.texts.search, "جست‌وجوی کلید و مقدار..."],
        [Keys.category.components.jsonTree.texts.expand, "بازکردن"],
        [Keys.category.components.jsonTree.texts.collapse, "بستن"],
        [Keys.category.components.jsonTree.texts.expandAll, "بازکردن همه"],
        [Keys.category.components.jsonTree.texts.collapseAll, "بستن همه"],
        [Keys.category.components.jsonTree.texts.copy, "کپی JSON"],
        [Keys.category.components.jsonTree.texts.empty, "دادهٔ JSON ارائه نشده است"],
        [Keys.category.components.jsonTree.texts.noResults, "کلید یا مقدار منطبق پیدا نشد"],
        [Keys.category.components.jsonTree.texts.truncated, "برای حفظ کارایی، گره‌های بیشتری نمایش داده نشدند."],
        [Keys.category.components.jsonTree.texts.keys, "کلید"],
        [Keys.category.components.jsonTree.texts.items, "مورد"],
        [Keys.category.components.jsonTree.texts.copySuccess, "JSON کپی شد"],
        [Keys.category.components.jsonTree.texts.copyFailure, "کپی JSON ناموفق بود"],
        [Keys.category.components.jsonTree.examples.default.name, "JSON ساخت‌یافته"],
        [Keys.category.components.jsonTree.examples.default.description, "درختی فشرده با نمونه‌ای از نوع‌های JSON."],
        [Keys.category.components.jsonTree.examples.nested.name, "دادهٔ تو‌در‌تو"],
        [Keys.category.components.jsonTree.examples.nested.description, "درختی عمیق برای نمایش تورفتگی و عمق بازشدن اولیه."],
        [Keys.category.components.jsonTree.examples.searchAndControls.name, "جست‌وجو و کنترل‌ها"],
        [Keys.category.components.jsonTree.examples.searchAndControls.description, "جست‌وجو، بازکردن، بستن و کپی یک آبجکت JSON بزرگ‌تر."],

        /// Window
        [
            Keys.category.components.window.name,
            "پنجره"
        ],
        [
            Keys.category.components.window.description,
            "کامپوننت پنجره برای نمایش محتوا در یک پاپ‌آپ"
        ],
        [
            Keys.category.components.window.props.blurBackgroundColor.name,
            "رنگ پس‌زمینه بلور"
        ],
        [
            Keys.category.components.window.props.blurBackgroundColor.description,
            "رنگ پس‌زمینه لایه بلور پشت پنجره"
        ],
        [
            Keys.category.components.window.props.windowBackgroundColor.name,
            "رنگ پس‌زمینه پنجره"
        ],
        [
            Keys.category.components.window.props.windowBackgroundColor.description,
            "رنگ پس‌زمینه بدنه پنجره"
        ],
        [
            Keys.category.components.window.props.windowWidth.name,
            "عرض پنجره"
        ],
        [
            Keys.category.components.window.props.windowWidth.description,
            "عرض پنجره به پیکسل"
        ],
        [
            Keys.category.components.window.props.windowHeight.name,
            "ارتفاع پنجره"
        ],
        [
            Keys.category.components.window.props.windowHeight.description,
            "ارتفاع پنجره به پیکسل"
        ],
        [
            Keys.category.components.window.props.windowRound.name,
            "گردی گوشه پنجره"
        ],
        [
            Keys.category.components.window.props.windowRound.description,
            "شعاع گردی گوشه‌های پنجره"
        ],
        [
            Keys.category.components.window.props.headerBackgroundColor.name,
            "رنگ پس‌زمینه هدر"
        ],
        [
            Keys.category.components.window.props.headerBackgroundColor.description,
            "رنگ پس‌زمینه نوار عنوان پنجره"
        ],
        [
            Keys.category.components.window.props.headerTitleColor.name,
            "رنگ عنوان هدر"
        ],
        [
            Keys.category.components.window.props.headerTitleColor.description,
            "رنگ متن عنوان در نوار عنوان پنجره"
        ],
        [
            Keys.category.components.window.props.header.name,
            "هدر"
        ],
        [
            Keys.category.components.window.props.header.description,
            "محتوای سفارشی هدر پنجره"
        ],
        [
            Keys.category.components.window.props.body.name,
            "بدنه"
        ],
        [
            Keys.category.components.window.props.body.description,
            "محتوای سفارشی بدنه پنجره"
        ],
        [
            Keys.category.components.window.props.footer.name,
            "فوتر"
        ],
        [
            Keys.category.components.window.props.footer.description,
            "محتوای سفارشی فوتر پنجره"
        ],
        [
            Keys.category.components.window.props.showBtnResize.name,
            "نمایش دکمه تغییر اندازه"
        ],
        [
            Keys.category.components.window.props.showBtnResize.description,
            "نمایش یا عدم نمایش دکمه بزرگ‌نمایی پنجره"
        ],
        [
            Keys.category.components.window.props.showBtnClose.name,
            "نمایش دکمه بستن"
        ],
        [
            Keys.category.components.window.props.showBtnClose.description,
            "نمایش یا عدم نمایش دکمه بستن پنجره"
        ],
        [
            Keys.category.components.window.props.isVisible.name,
            "قابلیت مشاهده"
        ],
        [
            Keys.category.components.window.props.isVisible.description,
            "آیا پنجره قابل مشاهده است"
        ],
        [
            Keys.category.components.window.props.isFullSize.name,
            "تمام صفحه"
        ],
        [
            Keys.category.components.window.props.isFullSize.description,
            "آیا پنجره به‌صورت تمام صفحه باز شود"
        ],
        [
            Keys.category.components.window.props.title.name,
            "عنوان"
        ],
        [
            Keys.category.components.window.props.title.description,
            "عنوان پنجره"
        ],
        [
            Keys.category.components.window.props.content.name,
            "محتوا"
        ],
        [
            Keys.category.components.window.props.content.description,
            "محتوای متنی پنجره"
        ],
        [
            Keys.category.components.window.props.acceptText.name,
            "متن تایید"
        ],
        [
            Keys.category.components.window.props.acceptText.description,
            "متن دکمه تایید در فوتر"
        ],
        [
            Keys.category.components.window.props.cancelText.name,
            "متن لغو"
        ],
        [
            Keys.category.components.window.props.cancelText.description,
            "متن دکمه لغو در فوتر"
        ],
        [
            Keys.category.components.window.props.showCancel.name,
            "نمایش لغو"
        ],
        [
            Keys.category.components.window.props.showCancel.description,
            "نمایش یا عدم نمایش دکمه لغو"
        ],
        [
            Keys.category.components.window.props.showAccept.name,
            "نمایش تایید"
        ],
        [
            Keys.category.components.window.props.showAccept.description,
            "نمایش یا عدم نمایش دکمه تایید"
        ],
        [
            Keys.category.components.window.props.closeOnOverlay.name,
            "بستن با کلیک روی پس‌زمینه"
        ],
        [
            Keys.category.components.window.props.closeOnOverlay.description,
            "بستن پنجره با کلیک روی لایه بلور"
        ],
        [
            Keys.category.components.window.schemas.structure.name,
            "ساختار"
        ],
        [
            Keys.category.components.window.schemas.structure.description,
            "ساختار اصلی پنجره"
        ],
        [
            Keys.category.components.window.schemas.blur.name,
            "بلور"
        ],
        [
            Keys.category.components.window.schemas.blur.description,
            "لایه بلور پشت پنجره"
        ],
        [
            Keys.category.components.window.schemas.window.name,
            "پنجره"
        ],
        [
            Keys.category.components.window.schemas.window.description,
            "بدنه پنجره"
        ],
        [
            Keys.category.components.window.schemas.windowHeader.name,
            "هدر پنجره"
        ],
        [
            Keys.category.components.window.schemas.windowHeader.description,
            "نوار عنوان پنجره"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderTitle.name,
            "عنوان هدر"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderTitle.description,
            "متن عنوان در نوار عنوان"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderIcons.name,
            "آیکون‌های هدر"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderIcons.description,
            "آیکون‌های بستن و تغییر اندازه"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderIconsClose.name,
            "آیکون بستن"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderIconsClose.description,
            "آیکون بستن پنجره"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderIconsResize.name,
            "آیکون تغییر اندازه"
        ],
        [
            Keys.category.components.window.schemas.windowHeaderIconsResize.description,
            "آیکون بزرگ‌نمایی پنجره"
        ],
        [
            Keys.category.components.window.schemas.windowBody.name,
            "بدنه پنجره"
        ],
        [
            Keys.category.components.window.schemas.windowBody.description,
            "محتوای بدنه پنجره"
        ],
        [
            Keys.category.components.window.schemas.windowFooter.name,
            "فوتر پنجره"
        ],
        [
            Keys.category.components.window.schemas.windowFooter.description,
            "فوتر پنجره با دکمه‌های تایید و لغو"
        ],
        [
            Keys.category.components.window.methods.close.name,
            "بستن"
        ],
        [
            Keys.category.components.window.methods.close.description,
            "کالبک بستن پنجره"
        ],
        [
            Keys.category.components.window.methods.open.name,
            "باز کردن"
        ],
        [
            Keys.category.components.window.methods.open.description,
            "کالبک باز کردن پنجره"
        ],
        [
            Keys.category.components.window.methods.resize.name,
            "تغییر اندازه"
        ],
        [
            Keys.category.components.window.methods.resize.description,
            "کالبک تغییر اندازه پنجره"
        ],
        [
            Keys.category.components.window.methods.minimize.name,
            "کوچک کردن"
        ],
        [
            Keys.category.components.window.methods.minimize.description,
            "کالبک کوچک کردن پنجره"
        ],
        [
            Keys.category.components.window.methods.clickWindow.name,
            "کلیک روی پنجره"
        ],
        [
            Keys.category.components.window.methods.clickWindow.description,
            "کالبک کلیک روی بدنه پنجره"
        ],
        [
            Keys.category.components.window.methods.clickOverlay.name,
            "کلیک روی پس‌زمینه"
        ],
        [
            Keys.category.components.window.methods.clickOverlay.description,
            "کالبک کلیک روی لایه بلور"
        ],
        [
            Keys.category.components.window.methods.accept.name,
            "تایید"
        ],
        [
            Keys.category.components.window.methods.accept.description,
            "کالبک تایید پنجره"
        ],
        [
            Keys.category.components.window.methods.cancel.name,
            "لغو"
        ],
        [
            Keys.category.components.window.methods.cancel.description,
            "کالبک لغو پنجره"
        ],
        [
            Keys.category.components.window.examples.default.name,
            "پیش‌فرض"
        ],
        [
            Keys.category.components.window.examples.default.description,
            "نمایش یک پنجره ساده"
        ],
        [
            Keys.category.components.window.examples.confirm.name,
            "تایید"
        ],
        [
            Keys.category.components.window.examples.confirm.description,
            "نمایش پنجره تایید"
        ],

        // ── WindowConfirm ──
        [
            Keys.category.components.windowConfirm.name,
            "کامپوننت پنجره تایید"
        ],
        [
            Keys.category.components.windowConfirm.description,
            "پنجره تایید برای گرفتن تایید یا لغو از کاربر"
        ],
        [
            Keys.category.components.windowConfirm.props.icon.name,
            "آیکون"
        ],
        [
            Keys.category.components.windowConfirm.props.icon.description,
            "آیکون نمایش‌داده‌شده در پنجره تایید"
        ],
        [
            Keys.category.components.windowConfirm.props.message.name,
            "پیام"
        ],
        [
            Keys.category.components.windowConfirm.props.message.description,
            "پیام نمایش‌داده‌شده در پنجره تایید"
        ],
        [
            Keys.category.components.windowConfirm.props.title.name,
            "عنوان"
        ],
        [
            Keys.category.components.windowConfirm.props.title.description,
            "عنوان پنجره تایید"
        ],
        [
            Keys.category.components.windowConfirm.props.acceptText.name,
            "متن تایید"
        ],
        [
            Keys.category.components.windowConfirm.props.acceptText.description,
            "متن دکمه تایید"
        ],
        [
            Keys.category.components.windowConfirm.props.cancelText.name,
            "متن لغو"
        ],
        [
            Keys.category.components.windowConfirm.props.cancelText.description,
            "متن دکمه لغو"
        ],
        [
            Keys.category.components.windowConfirm.props.showCancel.name,
            "نمایش لغو"
        ],
        [
            Keys.category.components.windowConfirm.props.showCancel.description,
            "نمایش یا عدم نمایش دکمه لغو"
        ],
        [
            Keys.category.components.windowConfirm.props.showAccept.name,
            "نمایش تایید"
        ],
        [
            Keys.category.components.windowConfirm.props.showAccept.description,
            "نمایش یا عدم نمایش دکمه تایید"
        ],
        [
            Keys.category.components.windowConfirm.props.closeOnOverlay.name,
            "بستن با کلیک روی پس‌زمینه"
        ],
        [
            Keys.category.components.windowConfirm.props.closeOnOverlay.description,
            "بستن پنجره با کلیک روی لایه پس‌زمینه"
        ],
        [
            Keys.category.components.windowConfirm.props.windowWidth.name,
            "عرض پنجره"
        ],
        [
            Keys.category.components.windowConfirm.props.windowWidth.description,
            "عرض پنجره به پیکسل"
        ],
        [
            Keys.category.components.windowConfirm.props.windowHeight.name,
            "ارتفاع پنجره"
        ],
        [
            Keys.category.components.windowConfirm.props.windowHeight.description,
            "ارتفاع پنجره به پیکسل"
        ],
        [
            Keys.category.components.windowConfirm.schemas.structure.name,
            "ساختار"
        ],
        [
            Keys.category.components.windowConfirm.schemas.structure.description,
            "ساختار اصلی پنجره تایید"
        ],
        [
            Keys.category.components.windowConfirm.methods.confirm.description,
            "کالبکک هنگام تایید"
        ],
        [
            Keys.category.components.windowConfirm.methods.cancel.description,
            "کالبکک هنگام لغو"
        ],
        [
            Keys.category.components.windowConfirm.examples.default.name,
            "پیش‌فرض"
        ],
        [
            Keys.category.components.windowConfirm.examples.default.description,
            "نمایش یک پنجره تایید ساده"
        ],

        // ── Table ──
        [
            Keys.category.components.table.name,
            "کامپوننت جدول"
        ],
        [
            Keys.category.components.table.description,
            "جدول برای نمایش داده‌ها با قابلیت انتخاب سطر و ستون"
        ],
        [
            Keys.category.components.table.props.size.name,
            "اندازه"
        ],
        [
            Keys.category.components.table.props.size.description,
            "اندازه جدول"
        ],
        [
            Keys.category.components.table.props.hasColNumber.name,
            "ستون شماره"
        ],
        [
            Keys.category.components.table.props.hasColNumber.description,
            "نمایش شماره ردیف در ستون اول"
        ],
        [
            Keys.category.components.table.props.tableClass.name,
            "کلاس جدول"
        ],
        [
            Keys.category.components.table.props.tableClass.description,
            "کلاس‌های CSS اعمال‌شده روی جدول"
        ],
        [
            Keys.category.components.table.props.tableStyles.name,
            "استایل جدول"
        ],
        [
            Keys.category.components.table.props.tableStyles.description,
            "استایل‌های CSS اعمال‌شده روی جدول"
        ],
        [
            Keys.category.components.table.props.tableBordered.name,
            "حاشیه جدول"
        ],
        [
            Keys.category.components.table.props.tableBordered.description,
            "نمایش حاشیه‌های جدول"
        ],
        [
            Keys.category.components.table.props.tableStriped.name,
            "رنگ‌آمیزی ردیف‌ها"
        ],
        [
            Keys.category.components.table.props.tableStriped.description,
            "رنگ‌آمیزی متناوب ردیف‌های جدول"
        ],
        [
            Keys.category.components.table.props.tableHover.name,
            "هاور ردیف‌ها"
        ],
        [
            Keys.category.components.table.props.tableHover.description,
            "تغییر رنگ ردیف‌ها هنگام هاور"
        ],
        [
            Keys.category.components.table.props.tableBorderless.name,
            "بدون حاشیه"
        ],
        [
            Keys.category.components.table.props.tableBorderless.description,
            "حذف حاشیه‌های جدول"
        ],
        [
            Keys.category.components.table.props.tableHeadClass.name,
            "کلاس هدر"
        ],
        [
            Keys.category.components.table.props.tableHeadClass.description,
            "کلاس‌های CSS اعمال‌شده روی هدر جدول"
        ],
        [
            Keys.category.components.table.props.tableHeadStyles.name,
            "استایل هدر"
        ],
        [
            Keys.category.components.table.props.tableHeadStyles.description,
            "استایل‌های CSS اعمال‌شده روی هدر جدول"
        ],
        [
            Keys.category.components.table.props.tableItemHeadClass.name,
            "کلاس آیتم هدر"
        ],
        [
            Keys.category.components.table.props.tableItemHeadClass.description,
            "کلاس‌های CSS اعمال‌شده روی هر آیتم هدر"
        ],
        [
            Keys.category.components.table.props.tableItemHeadStyles.name,
            "استایل آیتم هدر"
        ],
        [
            Keys.category.components.table.props.tableItemHeadStyles.description,
            "استایل‌های CSS اعمال‌شده روی هر آیتم هدر"
        ],
        [
            Keys.category.components.table.props.order.name,
            "ترتیب ستون‌ها"
        ],
        [
            Keys.category.components.table.props.order.description,
            "ترتیب نمایش ستون‌ها بر اساس id"
        ],
        [
            Keys.category.components.table.props.header.name,
            "هدر جدول"
        ],
        [
            Keys.category.components.table.props.header.description,
            "آیتم‌های هدر جدول"
        ],
        [
            Keys.category.components.table.props.headerIconSize.name,
            "اندازه آیکون هدر"
        ],
        [
            Keys.category.components.table.props.headerIconSize.description,
            "اندازه آیکون‌های هدر جدول"
        ],
        [
            Keys.category.components.table.props.headerIconColor.name,
            "رنگ آیکون هدر"
        ],
        [
            Keys.category.components.table.props.headerIconColor.description,
            "رنگ آیکون‌های هدر جدول"
        ],
        [
            Keys.category.components.table.props.tableBodyClass.name,
            "کلاس بدنه"
        ],
        [
            Keys.category.components.table.props.tableBodyClass.description,
            "کلاس‌های CSS اعمال‌شده روی بدنه جدول"
        ],
        [
            Keys.category.components.table.props.tableBodyStyles.name,
            "استایل بدنه"
        ],
        [
            Keys.category.components.table.props.tableBodyStyles.description,
            "استایل‌های CSS اعمال‌شده روی بدنه جدول"
        ],
        [
            Keys.category.components.table.props.tableItemBodyClass.name,
            "کلاس آیتم بدنه"
        ],
        [
            Keys.category.components.table.props.tableItemBodyClass.description,
            "کلاس‌های CSS اعمال‌شده روی هر آیتم بدنه"
        ],
        [
            Keys.category.components.table.props.tableItemBodyStyles.name,
            "استایل آیتم بدنه"
        ],
        [
            Keys.category.components.table.props.tableItemBodyStyles.description,
            "استایل‌های CSS اعمال‌شده روی هر آیتم بدنه"
        ],
        [
            Keys.category.components.table.props.data.name,
            "داده‌ها"
        ],
        [
            Keys.category.components.table.props.data.description,
            "داده‌های جدول به‌صورت آرایه‌ای از آبجکت‌ها"
        ],
        [
            Keys.category.components.table.props.pageSize.name,
            "تعداد ردیف در صفحه"
        ],
        [
            Keys.category.components.table.props.pageSize.description,
            "حداکثر ردیف هر صفحه؛ مقدار null یا اندازهٔ نامعتبر صفحه‌بندی را غیرفعال می‌کند"
        ],
        [
            Keys.category.components.table.props.pageSelected.name,
            "صفحهٔ انتخاب‌شده"
        ],
        [
            Keys.category.components.table.props.pageSelected.description,
            "شمارهٔ صفحه از یک؛ نمایش به محدودهٔ داده محدود می‌شود و شمارهٔ ردیف‌ها سراسری می‌ماند"
        ],
        [
            Keys.category.components.table.props.valueType.name,
            "نوع انتخاب"
        ],
        [
            Keys.category.components.table.props.valueType.description,
            "نوع انتخاب (هیچ، ردیف، ستون، هر دو)"
        ],
        [
            Keys.category.components.table.props.valueRow.name,
            "ردیف انتخاب‌شده"
        ],
        [
            Keys.category.components.table.props.valueRow.description,
            "اندیس ردیف انتخاب‌شده"
        ],
        [
            Keys.category.components.table.props.valueCol.name,
            "ستون انتخاب‌شده"
        ],
        [
            Keys.category.components.table.props.valueCol.description,
            "اندیس ستون انتخاب‌شده"
        ],
        [
            Keys.category.components.table.props.valueRowBackgroundColor.name,
            "رنگ پس‌زمینه ردیف انتخاب‌شده"
        ],
        [
            Keys.category.components.table.props.valueRowBackgroundColor.description,
            "رنگ پس‌زمینه ردیف انتخاب‌شده"
        ],
        [
            Keys.category.components.table.props.valueColBackgroundColor.name,
            "رنگ پس‌زمینه ستون انتخاب‌شده"
        ],
        [
            Keys.category.components.table.props.valueColBackgroundColor.description,
            "رنگ پس‌زمینه ستون انتخاب‌شده"
        ],
        [
            Keys.category.components.table.props.valueColTextColor.name,
            "رنگ متن ستون انتخاب‌شده"
        ],
        [
            Keys.category.components.table.props.valueColTextColor.description,
            "رنگ متن ستون انتخاب‌شده"
        ],
        [
            Keys.category.components.table.props.rowOptions.name,
            "گزینه‌های ردیف"
        ],
        [
            Keys.category.components.table.props.rowOptions.description,
            "گزینه‌های قابل کلیک برای هر ردیف"
        ],
        [
            Keys.category.components.table.props.marginAfterHoverRow.name,
            "حاشیه پس از هاور ردیف"
        ],
        [
            Keys.category.components.table.props.marginAfterHoverRow.description,
            "هنگام هاور، برای گزینه‌های ردیف بعد از آخرین سلول فضا رزرو می‌کند"
        ],
        [
            Keys.category.components.table.props.rowOptionsColor.name,
            "رنگ گزینه‌های ردیف"
        ],
        [
            Keys.category.components.table.props.rowOptionsColor.description,
            "رنگ کلی گزینه‌های ردیف"
        ],
        [
            Keys.category.components.table.props.rowOptionsItemColor.name,
            "رنگ آیتم گزینه‌های ردیف"
        ],
        [
            Keys.category.components.table.props.rowOptionsItemColor.description,
            "رنگ هر آیتم گزینه‌های ردیف"
        ],
        [
            Keys.category.components.table.props.hasColSelector.name,
            "انتخابگر ستون"
        ],
        [
            Keys.category.components.table.props.hasColSelector.description,
            "نمایش انتخابگر ستون‌های جدول"
        ],
        [
            Keys.category.components.table.props.doColSelector.name,
            "اعمال انتخاب ستون"
        ],
        [
            Keys.category.components.table.props.doColSelector.description,
            "اعمال تغییرات انتخاب ستون روی ترتیب نمایش"
        ],
        [
            Keys.category.components.table.schemas.table.name,
            "جدول"
        ],
        [
            Keys.category.components.table.schemas.table.description,
            "ساختار اصلی جدول"
        ],
        [
            Keys.category.components.table.schemas.header.name,
            "هدر"
        ],
        [
            Keys.category.components.table.schemas.header.description,
            "هدر جدول"
        ],
        [
            Keys.category.components.table.schemas.body.name,
            "بدنه"
        ],
        [
            Keys.category.components.table.schemas.body.description,
            "بدنه جدول"
        ],
        [
            Keys.category.components.table.methods.selectCol.description,
            "کالبک هنگام انتخاب ستون"
        ],
        [
            Keys.category.components.table.methods.clickOptionCard.description,
            "کالبک هنگام کلیک روی گزینه ردیف"
        ],
        [
            Keys.category.components.table.methods.callbackColSelector.description,
            "کالبک پس از نهایی‌سازی انتخاب و ترتیب ستون‌ها"
        ],
        [Keys.category.components.table.props.columnSelectorBackgroundColor.name, "پس‌زمینه آیکون انتخاب ستون"],
        [Keys.category.components.table.props.columnSelectorBackgroundColor.description, "رنگ پس‌زمینه آیکون بازکردن انتخاب ستون‌ها"],
        [Keys.category.components.table.props.columnSelectorColor.name, "رنگ آیکون انتخاب ستون"],
        [Keys.category.components.table.props.columnSelectorColor.description, "رنگ آیکون بازکردن انتخاب ستون‌ها"],
        [Keys.category.components.table.props.tableItemBodyHoverStyles.name, "استایل هاور سلول"],
        [Keys.category.components.table.props.tableItemBodyHoverStyles.description, "استایل‌های سلول‌های ردیف هنگام هاور روی ردیف"],
        [
            Keys.category.components.table.examples.default.name,
            "پیش‌فرض"
        ],
        [
            Keys.category.components.table.examples.default.description,
            "نمایش یک جدول ساده با داده‌های نمونه"
        ],

        /// Components -> TableResponsible
        [Keys.category.components.tableResponsible.name, "جدول واکنش‌گرا"],
        [Keys.category.components.tableResponsible.description, "نمایش جدول در صفحه‌های بزرگ و کارت‌های ComponentCardRowInfo در موبایل"],
        [Keys.category.components.tableResponsible.props.viewMode.name, "حالت نمایش"],
        [Keys.category.components.tableResponsible.props.viewMode.description, "انتخاب حالت خودکار، جدول یا کارت"],
        [Keys.category.components.tableResponsible.props.mobileBreakpoint.name, "نقطه شکست موبایل"],
        [Keys.category.components.tableResponsible.props.mobileBreakpoint.description, "حداقل عرض نمایش جدول؛ مقدار خالی از breakpoint استاندارد Medium استفاده می‌کند"],
        [Keys.category.components.tableResponsible.props.formClass.name, "کلاس ظرف محتوا"],
        [Keys.category.components.tableResponsible.props.formClass.description, "کلاس‌های بخش داخلی جدول یا کارت‌ها"],
        [Keys.category.components.tableResponsible.props.formStyles.name, "استایل ظرف محتوا"],
        [Keys.category.components.tableResponsible.props.formStyles.description, "استایل‌های بخش داخلی جدول یا کارت‌ها"],
        [Keys.category.components.tableResponsible.props.size.name, "اندازه"],
        [Keys.category.components.tableResponsible.props.size.description, "اندازه اجزای جدول و کارت‌ها"],
        [Keys.category.components.tableResponsible.props.order.name, "ترتیب ستون‌ها"],
        [Keys.category.components.tableResponsible.props.order.description, "شناسه ستون‌ها به ترتیب نمایش"],
        [Keys.category.components.tableResponsible.props.header.name, "سربرگ ستون‌ها"],
        [Keys.category.components.tableResponsible.props.header.description, "تعریف عنوان، آیکون و نمایش هر ستون در کارت موبایل"],
        [Keys.category.components.tableResponsible.props.data.name, "داده‌ها"],
        [Keys.category.components.tableResponsible.props.data.description, "رکوردهایی که در جدول یا کارت‌ها نمایش داده می‌شوند"],
        [Keys.category.components.tableResponsible.props.rowKey.name, "کلید یکتای ردیف"],
        [Keys.category.components.tableResponsible.props.rowKey.description, "نام فیلد یکتای هر رکورد برای ثبت پایدار workflow کارت‌ها"],
        [Keys.category.components.tableResponsible.props.rowOptions.name, "گزینه‌های ردیف"],
        [Keys.category.components.tableResponsible.props.rowOptions.description, "عملیات هر رکورد و فیلدی که مقدارش به callback می‌رسد"],
        [Keys.category.components.tableResponsible.props.marginAfterHoverRow.name, "حاشیه پس از هاور ردیف"],
        [Keys.category.components.tableResponsible.props.marginAfterHoverRow.description, "هنگام هاور، برای گزینه‌های ردیف بعد از آخرین سلول فضا رزرو می‌کند"],
        [Keys.category.components.tableResponsible.props.doColSelector.name, "اعمال انتخاب ستون‌ها"],
        [Keys.category.components.tableResponsible.props.doColSelector.description, "ذخیره ترتیب ستون‌های انتخاب‌شده در prop_order"],
        [Keys.category.components.tableResponsible.props.headerBackgroundColor.name, "پس‌زمینه سربرگ"],
        [Keys.category.components.tableResponsible.props.headerBackgroundColor.description, "رنگ پس‌زمینه سلول‌های سربرگ جدول"],
        [Keys.category.components.tableResponsible.props.headerColor.name, "رنگ سربرگ"],
        [Keys.category.components.tableResponsible.props.headerColor.description, "رنگ متن سلول‌های سربرگ جدول"],
        [Keys.category.components.tableResponsible.props.bodyBackgroundColor.name, "پس‌زمینه بدنه"],
        [Keys.category.components.tableResponsible.props.bodyBackgroundColor.description, "رنگ پس‌زمینه سلول‌های داده"],
        [Keys.category.components.tableResponsible.props.bodyColor.name, "رنگ بدنه"],
        [Keys.category.components.tableResponsible.props.bodyColor.description, "رنگ متن سلول‌های داده"],
        [Keys.category.components.tableResponsible.props.bodyHoverBackgroundColor.name, "پس‌زمینه هنگام هاور"],
        [Keys.category.components.tableResponsible.props.bodyHoverBackgroundColor.description, "رنگ سلول‌های رکورد هنگام هاور"],
        [Keys.category.components.tableResponsible.props.bodyHoverColor.name, "رنگ متن هنگام هاور"],
        [Keys.category.components.tableResponsible.props.bodyHoverColor.description, "رنگ متن سلول‌های رکورد هنگام هاور"],
        [Keys.category.components.tableResponsible.props.columnSelectorBackgroundColor.name, "پس‌زمینه آیکون انتخاب ستون"],
        [Keys.category.components.tableResponsible.props.columnSelectorBackgroundColor.description, "پس‌زمینه کنترل انتخاب ستون‌ها"],
        [Keys.category.components.tableResponsible.props.columnSelectorColor.name, "رنگ آیکون انتخاب ستون"],
        [Keys.category.components.tableResponsible.props.columnSelectorColor.description, "رنگ آیکون کنترل انتخاب ستون‌ها"],
        [Keys.category.components.tableResponsible.props.cardIconColor.name, "رنگ آیکون کارت"],
        [Keys.category.components.tableResponsible.props.cardIconColor.description, "رنگ آیکون ردیف‌های کارت موبایل"],
        [Keys.category.components.tableResponsible.props.headerIconSize.name, "اندازه آیکون سربرگ"],
        [Keys.category.components.tableResponsible.props.headerIconSize.description, "اندازه آیکون‌های سربرگ و ردیف کارت"],
        [Keys.category.components.tableResponsible.schemas.content.name, "محتوا"],
        [Keys.category.components.tableResponsible.schemas.content.description, "نمای جدول دسکتاپ یا فهرست کارت‌های موبایل"],
        [Keys.category.components.tableResponsible.methods.clickRowOption.name, "انتخاب عملیات ردیف"],
        [Keys.category.components.tableResponsible.methods.clickRowOption.description, "پس از کلیک عملیات، داده رکورد و مقدار فیلد مربوط را ارسال می‌کند"],
        [Keys.category.components.tableResponsible.methods.callbackColSelector.name, "تغییر ترتیب ستون‌ها"],
        [Keys.category.components.tableResponsible.methods.callbackColSelector.description, "پس از تأیید انتخاب ستون‌ها اجرا می‌شود"],
        [Keys.category.components.tableResponsible.methods.changeViewMode.name, "تغییر حالت نمایش"],
        [Keys.category.components.tableResponsible.methods.changeViewMode.description, "هنگام تغییر واقعی بین جدول و کارت اجرا می‌شود"],
        [Keys.category.components.tableResponsible.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.tableResponsible.examples.default.description, "جدول واکنش‌گرا با کارت‌های ComponentCardRowInfo در موبایل"],
        [Keys.category.components.tableResponsible.examples.responsive.name, "واکنش‌گرا"],
        [Keys.category.components.tableResponsible.examples.responsive.description, "تغییر خودکار بین جدول و کارت بر اساس عرض صفحه"],
        [Keys.category.components.tableResponsible.examples.tableOnly.name, "فقط جدول"],
        [Keys.category.components.tableResponsible.examples.tableOnly.description, "اجبار نمایش جدول مستقل از عرض صفحه"],
        [Keys.category.components.tableResponsible.examples.cardsOnly.name, "فقط کارت‌ها"],
        [Keys.category.components.tableResponsible.examples.cardsOnly.description, "نمایش هر رکورد در یک ComponentCardRowInfo"],
        [Keys.category.components.tableResponsible.examples.rowOptions.name, "عملیات ردیف‌ها"],
        [Keys.category.components.tableResponsible.examples.rowOptions.description, "ارسال عملیات و مقدار مربوط به همان رکورد"],


        /// Components -> Loading
        [
            Keys.category.components.loading.name,
            "لودینگ"
        ],
        [
            Keys.category.components.loading.description,
            "کامپوننت نمایش لودینگ و انتظار با انیمیشن دایره‌ای و دکمه لغو"
        ],
        [
            Keys.category.components.loading.props.type.name,
            "نوع لودینگ"
        ],
        [
            Keys.category.components.loading.props.type.description,
            "نوع انیمیشن لودینگ (دایره‌ای)"
        ],
        [
            Keys.category.components.loading.props.icon.name,
            "آیکون لودینگ"
        ],
        [
            Keys.category.components.loading.props.icon.description,
            "آیکون سفارشی نمایش داده شده به جای انیمیشن پیش‌فرض"
        ],
        [
            Keys.category.components.loading.props.backgroundLoading.name,
            "رنگ پس‌زمینه لودینگ"
        ],
        [
            Keys.category.components.loading.props.backgroundLoading.description,
            "رنگ انیمیشن یا آیکون لودینگ"
        ],
        [
            Keys.category.components.loading.props.backgroundShadow.name,
            "رنگ سایه پس‌زمینه"
        ],
        [
            Keys.category.components.loading.props.backgroundShadow.description,
            "رنگ پس‌زمینه لایه overlay لودینگ"
        ],
        [
            Keys.category.components.loading.props.loadingWidth.name,
            "عرض لودینگ"
        ],
        [
            Keys.category.components.loading.props.loadingWidth.description,
            "عرض انیمیشن یا آیکون لودینگ به پیکسل"
        ],
        [
            Keys.category.components.loading.props.loadingHeight.name,
            "ارتفاع لودینگ"
        ],
        [
            Keys.category.components.loading.props.loadingHeight.description,
            "ارتفاع انیمیشن یا آیکون لودینگ به پیکسل"
        ],
        [
            Keys.category.components.loading.props.showCancel.name,
            "نمایش دکمه لغو"
        ],
        [
            Keys.category.components.loading.props.showCancel.description,
            "آیا دکمه لغو نمایش داده شود یا خیر"
        ],
        [
            Keys.category.components.loading.props.cancelDelay.name,
            "تاخیر دکمه لغو"
        ],
        [
            Keys.category.components.loading.props.cancelDelay.description,
            "مدت تاخیر قبل از نمایش دکمه لغو به میلی‌ثانیه"
        ],
        [
            Keys.category.components.loading.schemas.loading.name,
            "لودینگ"
        ],
        [
            Keys.category.components.loading.schemas.loading.description,
            "بخش اصلی انیمیشن لودینگ"
        ],
        [
            Keys.category.components.loading.schemas.cancelBtn.name,
            "دکمه لغو"
        ],
        [
            Keys.category.components.loading.schemas.cancelBtn.description,
            "بخش دکمه لغو لودینگ"
        ],
        [
            Keys.category.components.loading.methods.cancel.name,
            "لغو لودینگ"
        ],
        [
            Keys.category.components.loading.methods.cancel.description,
            "با کلیک روی دکمه لغو فعال می‌شود"
        ],
        [
            Keys.category.components.loading.examples.default.name,
            "پیش‌فرض"
        ],
        [
            Keys.category.components.loading.examples.default.description,
            "نمایش لودینگ دایره‌ای با دکمه لغو"
        ],


        /// Components -> Sidebar
        [
            Keys.category.components.sidebar.name,
            "سایدبار"
        ],
        [
            Keys.category.components.sidebar.description,
            "کامپوننت سایدبار کشویی با جهت‌های مختلف و دکمه باز/بسته"
        ],
        [
            Keys.category.components.sidebar.props.blurBackground.name,
            "رنگ پس‌زمینه blur"
        ],
        [
            Keys.category.components.sidebar.props.blurBackground.description,
            "رنگ پس‌زمینه لایه blur سایدبار"
        ],
        [
            Keys.category.components.sidebar.props.blurHas.name,
            "نمایش blur"
        ],
        [
            Keys.category.components.sidebar.props.blurHas.description,
            "آیا لایه blur نمایش داده شود یا خیر"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBackground.name,
            "رنگ پس‌زمینه سایدبار"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBackground.description,
            "رنگ پس‌زمینه بدنه سایدبار"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBorderRadius.name,
            "شعاع گوشه سایدبار"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBorderRadius.description,
            "شعاع گوشه‌های سایدبار"
        ],
        [
            Keys.category.components.sidebar.props.sidebarWidth.name,
            "عرض سایدبار"
        ],
        [
            Keys.category.components.sidebar.props.sidebarWidth.description,
            "عرض سایدبار به پیکسل"
        ],
        [
            Keys.category.components.sidebar.props.sidebarDirection.name,
            "جهت سایدبار"
        ],
        [
            Keys.category.components.sidebar.props.sidebarDirection.description,
            "جهت باز شدن سایدبار (راست به چپ، چپ به راست، بالا به پایین، پایین به بالا)"
        ],
        [
            Keys.category.components.sidebar.props.sidebarIsOpen.name,
            "باز بودن سایدبار"
        ],
        [
            Keys.category.components.sidebar.props.sidebarIsOpen.description,
            "آیا سایدبار باز است یا بسته"
        ],
        [
            Keys.category.components.sidebar.props.sidebarDuration.name,
            "مدت انیمیشن"
        ],
        [
            Keys.category.components.sidebar.props.sidebarDuration.description,
            "مدت انیمیشن باز/بسته شدن سایدبار به میلی‌ثانیه"
        ],
        [
            Keys.category.components.sidebar.props.delayOpen.name,
            "تأخیر بازشدن"
        ],
        [
            Keys.category.components.sidebar.props.delayOpen.description,
            "مدت انتظار پیش از بازشدن سایدبار به میلی‌ثانیه"
        ],
        [
            Keys.category.components.sidebar.props.delayClose.name,
            "تأخیر بستن"
        ],
        [
            Keys.category.components.sidebar.props.delayClose.description,
            "مدت انتظار پیش از بستن سایدبار به میلی‌ثانیه"
        ],
        [
            Keys.category.components.sidebar.props.sidebarContent.name,
            "محتوای سایدبار"
        ],
        [
            Keys.category.components.sidebar.props.sidebarContent.description,
            "محتوای داخل سایدبار"
        ],
        [
            Keys.category.components.sidebar.props.sidebarPositionStart.name,
            "موقعیت شروع"
        ],
        [
            Keys.category.components.sidebar.props.sidebarPositionStart.description,
            "موقعیت شروع سایدبار نسبت به لبه شروع"
        ],
        [
            Keys.category.components.sidebar.props.sidebarPositionEnd.name,
            "موقعیت پایان"
        ],
        [
            Keys.category.components.sidebar.props.sidebarPositionEnd.description,
            "موقعیت پایان سایدبار نسبت به لبه پایان"
        ],
        [
            Keys.category.components.sidebar.props.sidebarMargin.name,
            "حاشیه سایدبار"
        ],
        [
            Keys.category.components.sidebar.props.sidebarMargin.description,
            "حاشیه سایدبار از لبه صفحه"
        ],
        [
            Keys.category.components.sidebar.props.sidebarOpacity.name,
            "شفافیت سایدبار"
        ],
        [
            Keys.category.components.sidebar.props.sidebarOpacity.description,
            "میزان شفافیت سایدبار به درصد"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnOpenHas.name,
            "نمایش دکمه باز/بسته"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnOpenHas.description,
            "آیا دکمه باز/بسته کردن سایدبار نمایش داده شود یا خیر"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnOpenAtStart.name,
            "موقعیت دکمه در لبه داخلی سایدبار"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnOpenAtStart.description,
            "در حالت باز بودن سایدبار، دکمه باز/بسته را در لبه شروع منطقی قرار می‌دهد"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnOpenSize.name,
            "سایز دکمه باز/بسته"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnOpenSize.description,
            "سایز دکمه باز/بسته کردن سایدبار به پیکسل"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnColor.name,
            "رنگ دکمه باز/بسته"
        ],
        [
            Keys.category.components.sidebar.props.sidebarBtnColor.description,
            "رنگ دکمه باز/بسته کردن سایدبار"
        ],
        [
            Keys.category.components.sidebar.schemas.content.name,
            "محتوا"
        ],
        [
            Keys.category.components.sidebar.schemas.content.description,
            "بخش اصلی محتوای سایدبار"
        ],
        [
            Keys.category.components.sidebar.schemas.contentBlur.name,
            "لایه blur"
        ],
        [
            Keys.category.components.sidebar.schemas.contentBlur.description,
            "بخش پس‌زمینه blur سایدبار"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebar.name,
            "بدنه سایدبار"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebar.description,
            "بخش بدنه اصلی سایدبار"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContent.name,
            "محتوای داخلی سایدبار"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContent.description,
            "بخش محتوای داخلی سایدبار"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContentPosition.name,
            "موقعیت دکمه"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContentPosition.description,
            "بخش موقعیت دکمه باز/بسته"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContentPositionButton.name,
            "دکمه باز/بسته"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContentPositionButton.description,
            "بخش دکمه باز/بسته کردن سایدبار"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContentPositionButtonIcon.name,
            "آیکون دکمه"
        ],
        [
            Keys.category.components.sidebar.schemas.contentSidebarContentPositionButtonIcon.description,
            "بخش آیکون دکمه باز/بسته"
        ],
        [
            Keys.category.components.sidebar.methods.toggle.name,
            "تغییر وضعیت"
        ],
        [
            Keys.category.components.sidebar.methods.toggle.description,
            "با کلیک روی دکمه باز/بسته فعال می‌شود"
        ],
        [
            Keys.category.components.sidebar.examples.default.name,
            "پیش‌فرض"
        ],
        [
            Keys.category.components.sidebar.examples.default.description,
            "نمایش سایدبار با جهت چپ به راست و محتوای نمونه"
        ],


        /// Components -> CardViewInfo
        [Keys.category.components.cardViewInfo.name, "اطلاعات کارت"],
        [Keys.category.components.cardViewInfo.description, "کارت اطلاع‌رسانی ساده با عنوان اختیاری و محتوای متنی"],
        [Keys.category.components.cardViewInfo.props.title.name, "عنوان"],
        [Keys.category.components.cardViewInfo.props.title.description, "عنوان اختیاری کارت"],
        [Keys.category.components.cardViewInfo.props.content.name, "محتوا"],
        [Keys.category.components.cardViewInfo.props.content.description, "متنی که داخل کارت نمایش داده می‌شود"],
        [Keys.category.components.cardViewInfo.schemas.card.name, "کارت"],
        [Keys.category.components.cardViewInfo.schemas.card.description, "عنوان و محتوای کارت"],
        [Keys.category.components.cardViewInfo.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.cardViewInfo.examples.default.description, "کارت اطلاع‌رسانی پایه با عنوان و محتوا"],

        /// Components -> CardRowInfo
        [Keys.category.components.cardRowInfo.name, "اطلاعات ردیف کارت"],
        [Keys.category.components.cardRowInfo.description, "کارت اطلاعاتی با منوی عملیاتی ComponentMenuMore"],
        [Keys.category.components.cardRowInfo.props.borderClass.name, "کلاس‌های حاشیه"],
        [Keys.category.components.cardRowInfo.props.borderClass.description, "کلاس‌های اعمال‌شده به حاشیهٔ کارت"],
        [Keys.category.components.cardRowInfo.props.borderStyles.name, "استایل‌های حاشیه"],
        [Keys.category.components.cardRowInfo.props.borderStyles.description, "استایل‌های اعمال‌شده به حاشیهٔ کارت"],
        [Keys.category.components.cardRowInfo.props.titleWidth.name, "??? ?????"],
        [Keys.category.components.cardRowInfo.props.titleWidth.description, "??? ???? ?????"],
        [Keys.category.components.cardRowInfo.props.rows.name, "ردیف‌ها"],
        [Keys.category.components.cardRowInfo.props.rows.description, "ردیف‌های عمودی شامل آیکون و متن"],
        [Keys.category.components.cardRowInfo.props.options.name, "گزینه‌ها"],
        [Keys.category.components.cardRowInfo.props.options.description, "آیتم‌های منوی ComponentMenuMore در سربرگ کارت"],
        [Keys.category.components.cardRowInfo.props.optionsOpacity.name, "شفافیت منو"],
        [Keys.category.components.cardRowInfo.props.optionsOpacity.description, "شفافیت اولیهٔ منو از صفر تا صد درصد"],
        [Keys.category.components.cardRowInfo.props.menuBackgroundColor.name, "پس‌زمینهٔ منو"],
        [Keys.category.components.cardRowInfo.props.menuBackgroundColor.description, "رنگ پس‌زمینهٔ منوی گزینه‌ها"],
        [Keys.category.components.cardRowInfo.props.itemBackgroundColorHover.name, "پس‌زمینهٔ گزینه هنگام هاور"],
        [Keys.category.components.cardRowInfo.props.itemBackgroundColorHover.description, "رنگ پس‌زمینهٔ آیتم منو هنگام هاور"],
        [Keys.category.components.cardRowInfo.schemas.card.name, "کارت"],
        [Keys.category.components.cardRowInfo.schemas.card.description, "ردیف‌های عمودی کارت و منوی عملیاتی اختیاری ComponentMenuMore"],
        [Keys.category.components.cardRowInfo.methods.selectOption.name, "انتخاب گزینه"],
        [Keys.category.components.cardRowInfo.methods.selectOption.description, "پس از انتخاب آیتم منوی عملیاتی فراخوانی می‌شود"],
        [Keys.category.components.cardRowInfo.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.cardRowInfo.examples.default.description, "کارت ساده بدون منوی گزینه‌ها"],
        [Keys.category.components.cardRowInfo.examples.withOptions.name, "همراه گزینه‌ها"],
        [Keys.category.components.cardRowInfo.examples.withOptions.description, "کارت دارای منوی افقی ComponentMenuMore"],
        [Keys.category.components.cardRowInfo.examples.customContent.name, "ردیف‌های آیکون‌دار"],
        [Keys.category.components.cardRowInfo.examples.customContent.description, "کارت با ردیف‌های عمودی آیکون و متن"],

        /// Components -> PageCardInfo
        [Keys.category.components.pageCardInfo.name, "اطلاعات کارت صفحه"],
        [Keys.category.components.pageCardInfo.description, "کارت معرفی صفحه با آیکون، توضیح و دکمهٔ عملیاتی اختیاری"],
        [Keys.category.components.pageCardInfo.props.formClass.name, "کلاس‌های کارت"],
        [Keys.category.components.pageCardInfo.props.formClass.description, "کلاس‌های اضافی برای ساختار کارت"],
        [Keys.category.components.pageCardInfo.props.formStyles.name, "استایل‌های کارت"],
        [Keys.category.components.pageCardInfo.props.formStyles.description, "استایل‌های سفارشی برای ساختار کارت"],
        [Keys.category.components.pageCardInfo.props.description.name, "توضیحات"],
        [Keys.category.components.pageCardInfo.props.description.description, "متنی که در کارت معرفی صفحه نمایش داده می‌شود"],
        [Keys.category.components.pageCardInfo.props.icon.name, "آیکون"],
        [Keys.category.components.pageCardInfo.props.icon.description, "آیکون اختیاری صفحه"],
        [Keys.category.components.pageCardInfo.props.iconColor.name, "رنگ آیکون"],
        [Keys.category.components.pageCardInfo.props.iconColor.description, "رنگ آیکون صفحه"],
        [Keys.category.components.pageCardInfo.props.iconSize.name, "اندازهٔ آیکون"],
        [Keys.category.components.pageCardInfo.props.iconSize.description, "اندازهٔ آیکون صفحه برحسب پیکسل"],
        [Keys.category.components.pageCardInfo.props.hasBtn.name, "نمایش دکمهٔ عملیاتی"],
        [Keys.category.components.pageCardInfo.props.hasBtn.description, "تعیین می‌کند دکمهٔ عملیاتی نمایش داده شود یا نه"],
        [Keys.category.components.pageCardInfo.props.titleBtn.name, "عنوان دکمه"],
        [Keys.category.components.pageCardInfo.props.titleBtn.description, "متن نمایش‌داده‌شده روی دکمهٔ عملیاتی"],
        [Keys.category.components.pageCardInfo.props.iconBtn.name, "آیکون دکمه"],
        [Keys.category.components.pageCardInfo.props.iconBtn.description, "آیکون اختیاری دکمهٔ عملیاتی"],
        [Keys.category.components.pageCardInfo.props.colorIconBtn.name, "رنگ آیکون دکمه"],
        [Keys.category.components.pageCardInfo.props.colorIconBtn.description, "رنگ آیکون دکمهٔ عملیاتی"],
        [Keys.category.components.pageCardInfo.schemas.root.name, "کارت صفحه"],
        [Keys.category.components.pageCardInfo.schemas.root.description, "کارت معرفی صفحه با کادر"],
        [Keys.category.components.pageCardInfo.schemas.layout.name, "چیدمان کارت"],
        [Keys.category.components.pageCardInfo.schemas.layout.description, "چیدمان واکنش‌گرا برای آیکون و محتوا"],
        [Keys.category.components.pageCardInfo.schemas.icon.name, "آیکون صفحه"],
        [Keys.category.components.pageCardInfo.schemas.icon.description, "بخش اختیاری آیکون صفحه"],
        [Keys.category.components.pageCardInfo.schemas.description.name, "توضیحات"],
        [Keys.category.components.pageCardInfo.schemas.description.description, "متن توضیح صفحه"],
        [Keys.category.components.pageCardInfo.schemas.button.name, "دکمهٔ عملیاتی"],
        [Keys.category.components.pageCardInfo.schemas.button.description, "دکمهٔ عملیاتی اختیاری صفحه"],
        [Keys.category.components.pageCardInfo.methods.click.name, "کلیک دکمه"],
        [Keys.category.components.pageCardInfo.methods.click.description, "هنگام کلیک روی دکمهٔ عملیاتی اجرا می‌شود"],
        [Keys.category.components.pageCardInfo.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.pageCardInfo.examples.default.description, "کارت معرفی صفحه همراه آیکون و دکمهٔ عملیاتی"],
        [Keys.category.components.pageCardInfo.examples.withoutButton.name, "بدون دکمه"],
        [Keys.category.components.pageCardInfo.examples.withoutButton.description, "کارت معرفی صفحه بدون دکمهٔ عملیاتی"],
        [Keys.category.components.pageCardInfo.texts.newOrder, "سفارش جدید"],

        /// Components -> Pages -> Page
        [Keys.category.components.page.props.setting.name, "ناحیهٔ تنظیمات"],
        [Keys.category.components.page.props.setting.description, "محتوای اختیاری کنار صفحهٔ جاری که برای تنظیمات صفحه در نظر گرفته شده است."],
        [Keys.category.components.page.schemas.setting.name, "ناحیهٔ تنظیمات"],
        [Keys.category.components.page.schemas.setting.description, "فضای تنظیمات صفحه؛ عرض آن از فضای محتوای جاری کم می‌شود."],
        [Keys.category.components.page.schemas.current.name, "صفحهٔ جاری"],
        [Keys.category.components.page.schemas.current.description, "محتوای جاری صفحه شامل سربرگ، ناوبری، بدنه و پایین‌صفحه."],
        [Keys.category.components.page.name, "صفحه"],
        [Keys.category.components.page.description, "چیدمان صفحه با ناحیهٔ تنظیمات در کنار صفحهٔ جاری و بخش‌های اختیاری سربرگ، ناوبری، محتوای اصلی، بخش کناری و پایین‌صفحه."],
        [Keys.category.components.page.props.header.name, "سربرگ"],
        [Keys.category.components.page.props.header.description, "محتوای اختیاری سربرگ؛ متن یا خروجی reactive یک Component."],
        [Keys.category.components.page.props.navigation.name, "ناوبری"],
        [Keys.category.components.page.props.navigation.description, "محتوای اختیاری ناوبری صفحه."],
        [Keys.category.components.page.props.content.name, "محتوای اصلی"],
        [Keys.category.components.page.props.content.description, "محتوای اصلی صفحه که فضای باقی‌ماندهٔ بدنه را می‌گیرد."],
        [Keys.category.components.page.props.contentBackgroundColor.name, "رنگ پس‌زمینهٔ صفحه"],
        [Keys.category.components.page.props.contentBackgroundColor.description, "رنگ پس‌زمینهٔ ساختار اصلی کامپوننت صفحه."],
        [Keys.category.components.page.props.isFullHeight.name, "ارتفاع کامل صفحه"],
        [Keys.category.components.page.props.isFullHeight.description, "اگر فعال باشد، حداقل ارتفاع صفحه برابر ۱۰۰vh قرار می‌گیرد."],
        [Keys.category.components.page.props.aside.name, "بخش کناری"],
        [Keys.category.components.page.props.aside.description, "محتوای اختیاری کنار محتوای اصلی؛ در صفحهٔ باریک زیر آن قرار می‌گیرد."],
        [Keys.category.components.page.props.asideWidth.name, "عرض بخش کناری"],
        [Keys.category.components.page.props.asideWidth.description, "عرض بخش کناری در چیدمان عریض؛ پنل سایدبار نیز همین عرض را می‌گیرد. از مقدار ساخته‌شده با ابزار اندازه استفاده کنید. مقدار پیش‌فرض ۲۵ درصد است."],
        [Keys.category.components.page.props.footer.name, "پایین‌صفحه"],
        [Keys.category.components.page.props.footer.description, "محتوای اختیاری پایین صفحه."],
        [Keys.category.components.page.schemas.root.name, "صفحه"],
        [Keys.category.components.page.schemas.root.description, "چیدمان افقی ناحیهٔ تنظیمات و صفحهٔ جاری."],
        [Keys.category.components.page.schemas.header.name, "سربرگ صفحه"],
        [Keys.category.components.page.schemas.header.description, "ناحیهٔ اختیاری سربرگ."],
        [Keys.category.components.page.schemas.navigation.name, "ناوبری صفحه"],
        [Keys.category.components.page.schemas.navigation.description, "ناحیهٔ اختیاری ناوبری."],
        [Keys.category.components.page.schemas.body.name, "بدنهٔ صفحه"],
        [Keys.category.components.page.schemas.body.description, "چیدمان محتوای اصلی و بخش کناری."],
        [Keys.category.components.page.schemas.content.name, "محتوای اصلی"],
        [Keys.category.components.page.schemas.content.description, "ناحیهٔ محتوای اصلی صفحه."],
        [Keys.category.components.page.schemas.aside.name, "بخش کناری"],
        [Keys.category.components.page.schemas.aside.description, "ناحیهٔ کناری اختیاری."],
        [Keys.category.components.page.schemas.footer.name, "پایین‌صفحه"],
        [Keys.category.components.page.schemas.footer.description, "ناحیهٔ اختیاری پایین صفحه."],
        [Keys.category.components.page.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.page.examples.default.description, "صفحه با همهٔ ناحیه‌ها و بخش کناری."],
        [Keys.category.components.page.examples.withNavigationAndAside.name, "ناوبری و بخش کناری"],
        [Keys.category.components.page.examples.withNavigationAndAside.description, "ترکیب سربرگ و ناوبری با محتوای responsive و بخش کناری."],
        [Keys.category.components.page.examples.contentOnly.name, "فقط محتوا"],
        [Keys.category.components.page.examples.contentOnly.description, "صفحه‌ای که فقط محتوای اصلی آن ارائه شده است."],
        [Keys.category.components.page.examples.coreEventSetting.name, "تنظیمات با CoreEvent"],
        [Keys.category.components.page.examples.coreEventSetting.description, "درخواست workflow محتوای تنظیمات را به صفحه می‌رساند و نوار کناری را باز می‌کند."],
        [Keys.category.components.page.examples.workflowComposition.name, "ترکیب workflow کامپوننت‌ها"],
        [Keys.category.components.page.examples.workflowComposition.description, "یک ورودی تو در تو نزدیک‌ترین گره Layout را با نام دیکشنری پیدا می‌کند و برای آن CoreEvent می‌فرستد."],

        /// Components -> Effects -> Effective
        [Keys.category.components.tools.name, "کامپوننت‌های ابزار"],
        [Keys.category.components.tools.description, "کامپوننت‌های کمکی برای ویرایش و کار با کد منبع."],
        [Keys.category.components.tools.code.name, "کد"],
        [Keys.category.components.tools.code.description, "کامپوننت‌های نمایش و ویرایش کد منبع."],
        [Keys.category.components.tools.dataType.name, "نوع داده"],
        [Keys.category.components.tools.dataType.description, "کامپوننت‌هایی برای نمایش و بررسی داده‌های ساخت‌یافته."],
        [Keys.category.components.tools.draggable.name, "کشیدن و جابه‌جایی"],
        [Keys.category.components.tools.draggable.description, "کامپوننت‌هایی برای جابه‌جایی و مرتب‌سازی با کشیدن."],
        [Keys.category.components.tools.effects.name, "افکت‌ها"],
        [Keys.category.components.tools.effects.description, "کامپوننت‌هایی برای افزودن تغییرهای نمایشی به عناصر رابط کاربری."],
        [Keys.category.components.effects.name, "افکت‌ها"],
        [Keys.category.components.effects.description, "کامپوننت‌هایی برای افزودن تغییرهای نمایشی به عناصر رابط کاربری."],
        [Keys.category.components.effective.name, "افکت Border"],
        [Keys.category.components.effective.description, "نمایش و ناپدیدشدن componentBorder را کنترل می‌کند و تنظیمات آن را می‌پذیرد."],
        [Keys.category.components.effective.props.isVisible.name, "نمایان"],
        [Keys.category.components.effective.props.isVisible.description, "تعیین می‌کند محتوای دارای Border نمایش داده شود یا نه."],
        [Keys.category.components.effective.props.showMode.name, "حالت نمایش"],
        [Keys.category.components.effective.props.showMode.description, "افکت ظاهرشدن: بدون افکت، محوشدن، حرکت یا بزرگ‌شدن."],
        [Keys.category.components.effective.props.hideMode.name, "حالت ناپدیدشدن"],
        [Keys.category.components.effective.props.hideMode.description, "افکت ناپدیدشدن: بدون افکت، محوشدن، حرکت یا کوچک‌شدن."],
        [Keys.category.components.effective.props.showDuration.name, "مدت نمایش"],
        [Keys.category.components.effective.props.showDuration.description, "مدت افکت ظاهرشدن برحسب میلی‌ثانیه."],
        [Keys.category.components.effective.props.hideDuration.name, "مدت ناپدیدشدن"],
        [Keys.category.components.effective.props.hideDuration.description, "مدت افکت ناپدیدشدن برحسب میلی‌ثانیه."],
        [Keys.category.components.effective.props.easing.name, "تابع زمان‌بندی"],
        [Keys.category.components.effective.props.easing.description, "تابع CSS برای زمان‌بندی افکت‌های نمایش و ناپدیدشدن."],
        [Keys.category.components.effective.props.collapseSpaceWhenHidden.name, "جمع‌کردن فضای پنهان‌شده"],
        [Keys.category.components.effective.props.collapseSpaceWhenHidden.description, "اگر فعال باشد، پس از ناپدیدشدن کامپوننت فضایی در چیدمان باقی نمی‌ماند؛ در غیر این صورت فضای آن حفظ می‌شود."],
        [Keys.category.components.effective.schemas.root.name, "پوشش افکت"],
        [Keys.category.components.effective.schemas.root.description, "وضعیت نمایش و افکت پیرامون Border."],
        [Keys.category.components.effective.schemas.border.name, "محتوای Border"],
        [Keys.category.components.effective.schemas.border.description, "نمونهٔ componentBorder که Propهای عبوری را دریافت می‌کند."],
        [Keys.category.components.effective.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.effective.examples.default.description, "componentBorder با افکت محوشدن هنگام نمایش و ناپدیدشدن."],
        [Keys.category.components.effective.examples.separateShowHideModes.name, "حالت جداگانهٔ نمایش و ناپدیدشدن"],
        [Keys.category.components.effective.examples.separateShowHideModes.description, "کنترل visibility از والد همراه با افکت‌های متفاوت scale و slide."],

        /// Components -> Effects -> Effect Change
        [Keys.category.components.effectChange.name, "افکت تغییر محتوا"],
        [Keys.category.components.effectChange.description, "هنگام تغییر محتوا در صفحه، اسلایدر و بخش‌های دیگر transition نمایش می‌دهد."],
        [Keys.category.components.effectChange.props.content.name, "محتوا"],
        [Keys.category.components.effectChange.props.content.description, "محتوای فعلی؛ تغییر این مقدار transition را آغاز می‌کند."],
        [Keys.category.components.effectChange.props.mode.name, "حالت transition"],
        [Keys.category.components.effectChange.props.mode.description, "حالت تغییر محتوا: بدون افکت، محوشدن، حرکت، بزرگ‌نمایی یا نمایش لودینگ."],
        [Keys.category.components.effectChange.props.changeDirection.name, "جهت تغییر"],
        [Keys.category.components.effectChange.props.changeDirection.description, "جهت منطقی حرکت در حالت slide که با چیدمان RTL سازگار می‌شود."],
        [Keys.category.components.effectChange.props.duration.name, "مدت"],
        [Keys.category.components.effectChange.props.duration.description, "مدت transition برحسب میلی‌ثانیه."],
        [Keys.category.components.effectChange.props.easing.name, "تابع زمان‌بندی"],
        [Keys.category.components.effectChange.props.easing.description, "تابع CSS برای زمان‌بندی transition."],
        [Keys.category.components.effectChange.props.respectReducedMotion.name, "رعایت کاهش حرکت"],
        [Keys.category.components.effectChange.props.respectReducedMotion.description, "در صورت درخواست سیستم‌عامل برای کاهش حرکت، انیمیشن غیرفعال می‌شود."],
        [Keys.category.components.effectChange.schemas.root.name, "تغییر محتوا"],
        [Keys.category.components.effectChange.schemas.root.description, "ناحیهٔ پایدار برای نمایش محتوای در حال تغییر."],
        [Keys.category.components.effectChange.schemas.content.name, "جایگاه محتوا"],
        [Keys.category.components.effectChange.schemas.content.description, "محتوای فعلی و محتوای قبلی هنگام اجرای transition."],
        [Keys.category.components.effectChange.methods.transitionStart.name, "شروع transition"],
        [Keys.category.components.effectChange.methods.transitionStart.description, "هنگام آغاز transition محتوای متحرک اجرا می‌شود."],
        [Keys.category.components.effectChange.methods.transitionEnd.name, "پایان transition"],
        [Keys.category.components.effectChange.methods.transitionEnd.description, "پس از پایان transition آخرین محتوا اجرا می‌شود."],
        [Keys.category.components.effectChange.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.effectChange.examples.default.description, "تغییر دو مقدار متنی با افکت محوشدن."],
        [Keys.category.components.effectChange.examples.pageChange.name, "تغییر صفحه"],
        [Keys.category.components.effectChange.examples.pageChange.description, "جابه‌جایی بین پنل‌ها با حرکت سازگار با جهت صفحه."],
        [Keys.category.components.effectChange.examples.slider.name, "اسلایدر"],
        [Keys.category.components.effectChange.examples.slider.description, "تغییر پیاپی اسلایدها با حفظ کنترل آخرین transition."],
        [Keys.category.components.effectChange.examples.loading.name, "لودینگ"],
        [Keys.category.components.effectChange.examples.loading.description, "لودینگ تا زمان توقف دستی باقی می‌ماند؛ در این مثال prop_duration تعیین نشده است."],
        [Keys.category.components.effectChange.examples.loading.start, "شروع بارگذاری"],
        [Keys.category.components.effectChange.examples.loading.finish, "پایان بارگذاری"],

        /// Components -> CardViewClicable
        [Keys.category.components.cardViewClicable.name, "کارت کلیک‌پذیر"],
        [Keys.category.components.cardViewClicable.description, "کارتی که به رویداد کلیک پاسخ می‌دهد"],
        [Keys.category.components.cardViewClicable.props.title.name, "عنوان"],
        [Keys.category.components.cardViewClicable.props.title.description, "عنوان اختیاری کارت"],
        [Keys.category.components.cardViewClicable.props.content.name, "محتوا"],
        [Keys.category.components.cardViewClicable.props.content.description, "متنی که داخل کارت نمایش داده می‌شود"],
        [Keys.category.components.cardViewClicable.props.imageSrc.name, "نشانی تصویر"],
        [Keys.category.components.cardViewClicable.props.imageSrc.description, "تصویر اختیاری بالای کارت"],
        [Keys.category.components.cardViewClicable.schemas.card.name, "کارت"],
        [Keys.category.components.cardViewClicable.schemas.card.description, "عنوان و محتوای کارت کلیک‌پذیر"],
        [Keys.category.components.cardViewClicable.schemas.cardTitle.name, "عنوان کارت"],
        [Keys.category.components.cardViewClicable.schemas.cardTitle.description, "عنوان اختیاری کارت با قلم ضخیم"],
        [Keys.category.components.cardViewClicable.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.cardViewClicable.examples.default.description, "کارت کلیک‌پذیر همراه با تابع رویداد کلیک"],


        /// Components -> MouseScroller
        [
            Keys.category.components.mouseScroller.name,
            "اسکرولر ماوس"
        ],
        [
            Keys.category.components.mouseScroller.description,
            "کامپوننت اسکرولر با قابلیت zoom، drag-to-pan و wheel-to-zoom"
        ],
        [
            Keys.category.components.mouseScroller.props.borderBackgroundColor_light.name,
            "رنگ پس‌زمینه حالت روشن"
        ],
        [
            Keys.category.components.mouseScroller.props.borderBackgroundColor_light.description,
            "رنگ پس‌زمینه border در حالت روشن"
        ],
        [
            Keys.category.components.mouseScroller.props.borderBackgroundColor_dark.name,
            "رنگ پس‌زمینه حالت تاریک"
        ],
        [
            Keys.category.components.mouseScroller.props.borderBackgroundColor_dark.description,
            "رنگ پس‌زمینه border در حالت تاریک"
        ],
        [
            Keys.category.components.mouseScroller.props.borderWidth.name,
            "ضخامت border"
        ],
        [
            Keys.category.components.mouseScroller.props.borderWidth.description,
            "ضخامت border کامپوننت"
        ],
        [
            Keys.category.components.mouseScroller.props.borderRadius.name,
            "شعاع گوشه border"
        ],
        [
            Keys.category.components.mouseScroller.props.borderRadius.description,
            "شعاع گوشه‌های border کامپوننت"
        ],
        [
            Keys.category.components.mouseScroller.props.borderColor.name,
            "رنگ border"
        ],
        [
            Keys.category.components.mouseScroller.props.borderColor.description,
            "رنگ border کامپوننت"
        ],
        [
            Keys.category.components.mouseScroller.props.toolsZoomHas.name,
            "نمایش ابزار zoom"
        ],
        [
            Keys.category.components.mouseScroller.props.toolsZoomHas.description,
            "آیا ابزارهای zoom in/out/refresh نمایش داده شود"
        ],
        [
            Keys.category.components.mouseScroller.props.toolsColorModeHas.name,
            "نمایش ابزار حالت رنگ"
        ],
        [
            Keys.category.components.mouseScroller.props.toolsColorModeHas.description,
            "آیا ابزار تغییر حالت روشن/تاریک نمایش داده شود"
        ],
        [
            Keys.category.components.mouseScroller.props.toolsOpacity.name,
            "شفافیت ابزارها"
        ],
        [
            Keys.category.components.mouseScroller.props.toolsOpacity.description,
            "میزان شفافیت ابزارها به درصد"
        ],
        [
            Keys.category.components.mouseScroller.props.colorMode.name,
            "حالت رنگ"
        ],
        [
            Keys.category.components.mouseScroller.props.colorMode.description,
            "حالت رنگ کامپوننت (روشن یا تاریک)"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarsMargin.name,
            "حاشیه sidebarها"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarsMargin.description,
            "حاشیه sidebarها از لبه کامپوننت"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarHas.name,
            "نمایش sidebar"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarHas.description,
            "آیا sidebar کناری نمایش داده شود یا خیر"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarWidth.name,
            "عرض sidebar"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarWidth.description,
            "عرض sidebar کناری به پیکسل"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBtnOpenHas.name,
            "نمایش دکمه باز/بسته sidebar"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBtnOpenHas.description,
            "آیا دکمه باز/بسته کردن sidebar نمایش داده شود"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarContent.name,
            "محتوای sidebar"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarContent.description,
            "محتوای داخل sidebar کناری"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarTopHas.name,
            "نمایش sidebar بالا"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarTopHas.description,
            "آیا sidebar بالایی نمایش داده شود یا خیر"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarTopWidth.name,
            "عرض sidebar بالا"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarTopWidth.description,
            "ارتفاع sidebar بالایی به پیکسل"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarTopContent.name,
            "محتوای sidebar بالا"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarTopContent.description,
            "محتوای داخل sidebar بالایی"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBottomHas.name,
            "نمایش sidebar پایین"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBottomHas.description,
            "آیا sidebar پایینی نمایش داده شود یا خیر"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBottomWidth.name,
            "عرض sidebar پایین"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBottomWidth.description,
            "ارتفاع sidebar پایینی به پیکسل"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBottomContent.name,
            "محتوای sidebar پایین"
        ],
        [
            Keys.category.components.mouseScroller.props.sideBarBottomContent.description,
            "محتوای داخل sidebar پایینی"
        ],
        [
            Keys.category.components.mouseScroller.props.zoom.name,
            "مقیاس zoom"
        ],
        [
            Keys.category.components.mouseScroller.props.zoom.description,
            "مقدار zoom فعلی (1 = 100%)"
        ],
        [
            Keys.category.components.mouseScroller.props.zoomMin.name,
            "حداقل zoom"
        ],
        [
            Keys.category.components.mouseScroller.props.zoomMin.description,
            "حداقل مقدار zoom مجاز"
        ],
        [
            Keys.category.components.mouseScroller.props.zoomMax.name,
            "حداکثر zoom"
        ],
        [
            Keys.category.components.mouseScroller.props.zoomMax.description,
            "حداکثر مقدار zoom مجاز"
        ],
        [
            Keys.category.components.mouseScroller.props.zoomStep.name,
            "گام zoom"
        ],
        [
            Keys.category.components.mouseScroller.props.zoomStep.description,
            "گام تغییر zoom در هر بار اسکرول"
        ],
        [
            Keys.category.components.mouseScroller.props.scrollLeft.name,
            "اسکرول افقی"
        ],
        [
            Keys.category.components.mouseScroller.props.scrollLeft.description,
            "مقدار اسکرول افقی محتوا"
        ],
        [
            Keys.category.components.mouseScroller.props.scrollTop.name,
            "اسکرول عمودی"
        ],
        [
            Keys.category.components.mouseScroller.props.scrollTop.description,
            "مقدار اسکرول عمودی محتوا"
        ],
        [
            Keys.category.components.mouseScroller.props.content.name,
            "محتوای اسکرولر"
        ],
        [
            Keys.category.components.mouseScroller.props.content.description,
            "محتوای قابل zoom و scroll"
        ],
        [
            Keys.category.components.mouseScroller.schemas.border.name,
            "Border"
        ],
        [
            Keys.category.components.mouseScroller.schemas.border.description,
            "بخش اصلی border کامپوننت"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContent.name,
            "محتوای border"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContent.description,
            "محتوای داخل border"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentView.name,
            "ناحیه view"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentView.description,
            "ناحیه قابل zoom و scroll"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentSidebar.name,
            "sidebar کناری"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentSidebar.description,
            "بخش sidebar کناری"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentSidebarTop.name,
            "sidebar بالا"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentSidebarTop.description,
            "بخش sidebar بالایی"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentSidebarBottom.name,
            "sidebar پایین"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentSidebarBottom.description,
            "بخش sidebar پایینی"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentPositionZoom.name,
            "موقعیت zoom"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentPositionZoom.description,
            "نشانگر درصد zoom"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentPositionZoomBorder.name,
            "border درصد zoom"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentPositionZoomBorder.description,
            "border نمایش درصد zoom"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentTools.name,
            "ابزارها"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentTools.description,
            "بخش ابزارهای zoom و color mode"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContent.name,
            "محتوای ابزارها"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContent.description,
            "محتوای داخل بخش ابزارها"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZooming.name,
            "بخش zooming"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZooming.description,
            "بخش ابزارهای zoom"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZoomingIn.name,
            "zoom in"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZoomingIn.description,
            "دکمه بزرگنمایی"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZoomingRefresh.name,
            "بازنشانی zoom"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZoomingRefresh.description,
            "دکمه بازنشانی zoom به حالت اولیه"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZoomingOut.name,
            "zoom out"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentZoomingOut.description,
            "دکمه کوچک‌نمایی"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentColoring.name,
            "بخش coloring"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentColoring.description,
            "بخش ابزارهای تغییر حالت رنگ"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentColoringLight.name,
            "حالت روشن"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentColoringLight.description,
            "دکمه تغییر به حالت روشن"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentColoringDark.name,
            "حالت تاریک"
        ],
        [
            Keys.category.components.mouseScroller.schemas.borderContentToolsContentColoringDark.description,
            "دکمه تغییر به حالت تاریک"
        ],
        [
            Keys.category.components.mouseScroller.methods.zoomIn.name,
            "بزرگنمایی"
        ],
        [
            Keys.category.components.mouseScroller.methods.zoomIn.description,
            "کالبک هنگام کلیک روی دکمه zoom in"
        ],
        [
            Keys.category.components.mouseScroller.methods.zoomOut.name,
            "کوچک‌نمایی"
        ],
        [
            Keys.category.components.mouseScroller.methods.zoomOut.description,
            "کالبک هنگام کلیک روی دکمه zoom out"
        ],
        [
            Keys.category.components.mouseScroller.methods.zoomRefresh.name,
            "بازنشانی zoom"
        ],
        [
            Keys.category.components.mouseScroller.methods.zoomRefresh.description,
            "کالبک هنگام کلیک روی دکمه بازنشانی zoom"
        ],
        [
            Keys.category.components.mouseScroller.methods.colorModeLight.name,
            "حالت روشن"
        ],
        [
            Keys.category.components.mouseScroller.methods.colorModeLight.description,
            "کالبک هنگام کلیک روی دکمه حالت روشن"
        ],
        [
            Keys.category.components.mouseScroller.methods.colorModeDark.name,
            "حالت تاریک"
        ],
        [
            Keys.category.components.mouseScroller.methods.colorModeDark.description,
            "کالبک هنگام کلیک روی دکمه حالت تاریک"
        ],
        [
            Keys.category.components.mouseScroller.examples.default.name,
            "پیش‌فرض"
        ],
        [
            Keys.category.components.mouseScroller.examples.default.description,
            "نمایش اسکرولر با محتوای نمونه و ابزارهای zoom"
        ],


        [Keys.category.components.qrCode.name, "کد QR"],
        [Keys.category.components.qrCode.description, "تولید کد QR، اسکن با دوربین و خواندن تصویر"],
        [Keys.category.components.qrCode.props.value.name, "مقدار"],
        [Keys.category.components.qrCode.props.value.description, "متن کدشده در QR یا مقدار خوانده‌شده"],
        [Keys.category.components.qrCode.props.size.name, "اندازهٔ خانه"],
        [Keys.category.components.qrCode.props.size.description, "مقیاس پیکسلی هر خانهٔ کد QR"],
        [Keys.category.components.qrCode.props.version.name, "نسخهٔ QR"],
        [Keys.category.components.qrCode.props.version.description, "نسخهٔ کد QR از ۱ تا ۴۰"],
        [Keys.category.components.qrCode.props.formClass.name, "کلاس‌های قاب"],
        [Keys.category.components.qrCode.props.formClass.description, "کلاس‌های CSS قاب کد QR"],
        [Keys.category.components.qrCode.props.formStyles.name, "استایل قاب"],
        [Keys.category.components.qrCode.props.formStyles.description, "استایل‌های درون‌خطی قاب کد QR"],
        [Keys.category.components.qrCode.props.fps.name, "فریم در ثانیه"],
        [Keys.category.components.qrCode.props.fps.description, "سرعت اسکن دوربین"],
        [Keys.category.components.qrCode.props.qrbox.name, "اندازهٔ محدودهٔ اسکن"],
        [Keys.category.components.qrCode.props.qrbox.description, "اندازهٔ مربعی ناحیهٔ اسکن به پیکسل"],
        [Keys.category.components.qrCode.props.formMinHeight.name, "حداقل ارتفاع پنل"],
        [Keys.category.components.qrCode.props.formMinHeight.description, "حداقل ارتفاع بخش اسکنر"],
        [Keys.category.components.qrCode.props.showInput.name, "نمایش فیلد نتیجه"],
        [Keys.category.components.qrCode.props.showInput.description, "نمایش فیلد فقط‌خواندنی مقدار خوانده‌شده"],
        [Keys.category.components.qrCode.props.name.name, "نام فیلد"],
        [Keys.category.components.qrCode.props.name.description, "نام فیلد نتیجهٔ خوانده‌شده"],
        [Keys.category.components.qrCode.props.placeholder.name, "متن راهنما"],
        [Keys.category.components.qrCode.props.placeholder.description, "متن راهنمای فیلد مقدار خوانده‌شده"],
        [Keys.category.components.qrCode.props.titleTabCamera.name, "عنوان زبانهٔ دوربین"],
        [Keys.category.components.qrCode.props.titleTabCamera.description, "عنوان دلخواه زبانهٔ دوربین"],
        [Keys.category.components.qrCode.props.titleTabFile.name, "عنوان زبانهٔ فایل"],
        [Keys.category.components.qrCode.props.titleTabFile.description, "عنوان دلخواه زبانهٔ بارگذاری تصویر"],
        [Keys.category.components.qrCode.props.titleTabInput.name, "عنوان زبانهٔ ورود دستی"],
        [Keys.category.components.qrCode.props.titleTabInput.description, "عنوان دلخواه زبانهٔ ورود دستی"],
        [Keys.category.components.qrCode.props.titleErrorNoCamera.name, "پیام نبود دوربین"],
        [Keys.category.components.qrCode.props.titleErrorNoCamera.description, "پیام دلخواه وقتی دوربینی در دسترس نیست"],
        [Keys.category.components.qrCode.props.titleErrorCameraPermission.name, "پیام مجوز دوربین"],
        [Keys.category.components.qrCode.props.titleErrorCameraPermission.description, "پیام دلخواه هنگام رد دسترسی دوربین"],
        [Keys.category.components.qrCode.props.titleErrorScan.name, "پیام خطای اسکن"],
        [Keys.category.components.qrCode.props.titleErrorScan.description, "پیام دلخواه هنگام شکست خواندن تصویر"],
        [Keys.category.components.qrCode.props.titleBtnRetry.name, "عنوان دکمهٔ تلاش دوباره"],
        [Keys.category.components.qrCode.props.titleBtnRetry.description, "عنوان دلخواه تلاش دوباره برای دسترسی به دوربین"],
        [Keys.category.components.qrCode.props.titleUpload.name, "عنوان بارگذاری"],
        [Keys.category.components.qrCode.props.titleUpload.description, "عنوان دلخواه کنار انتخاب تصویر"],
        [Keys.category.components.qrCode.schemas.code.name, "کد QR"],
        [Keys.category.components.qrCode.schemas.code.description, "تصویر تولیدشدهٔ کد QR"],
        [Keys.category.components.qrCode.schemas.camera.name, "اسکنر دوربین"],
        [Keys.category.components.qrCode.schemas.camera.description, "پیش‌نمایش دوربین و وضعیت اسکن"],
        [Keys.category.components.qrCode.schemas.upload.name, "بارگذاری تصویر"],
        [Keys.category.components.qrCode.schemas.upload.description, "انتخاب تصویر و وضعیت خواندن QR"],
        [Keys.category.components.qrCode.schemas.reader.name, "خوانشگر"],
        [Keys.category.components.qrCode.schemas.reader.description, "خوانشگر دوربین، تصویر و ورود دستی"],
        [Keys.category.components.qrCode.schemas.tabs.name, "روش‌های ورودی"],
        [Keys.category.components.qrCode.schemas.tabs.description, "زبانه‌های انتخاب روش دریافت QR"],
        [Keys.category.components.qrCode.schemas.result.name, "نتیجهٔ اسکن"],
        [Keys.category.components.qrCode.schemas.result.description, "فیلد متن خوانده‌شده"],
        [Keys.category.components.qrCode.methods.scanSuccess.name, "خواندن QR موفق"],
        [Keys.category.components.qrCode.methods.scanSuccess.description, "هنگام خواندن موفق کد QR فراخوانی می‌شود"],
        [Keys.category.components.qrCode.methods.scanError.name, "خطای خواندن QR"],
        [Keys.category.components.qrCode.methods.scanError.description, "هنگام خطای اسکن دوربین یا تصویر فراخوانی می‌شود"],
        [Keys.category.components.qrCode.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.qrCode.examples.default.description, "نمونهٔ سادهٔ کد QR"],
        [Keys.category.components.qrCode.texts.noCamera, "دوربینی در این دستگاه پیدا نشد."],
        [Keys.category.components.qrCode.texts.cameraPermission, "دسترسی دوربین رد شد؛ مجوزهای مرورگر را بررسی کنید."],
        [Keys.category.components.qrCode.texts.scanFailed, "خواندن کد QR از این تصویر ممکن نشد."],
        [Keys.category.components.qrCode.texts.scanCamera, "اسکن با دوربین"],
        [Keys.category.components.qrCode.texts.uploadImage, "انتخاب تصویر برای اسکن"],
        [Keys.category.components.qrCode.texts.emptyCode, "برای ساخت کد QR متنی وارد کنید."],
        [Keys.category.components.qrCode.texts.generatedCode, "کد QR تولیدشده"],
        [Keys.category.components.qrCode.texts.scanResult, "نتیجهٔ کد QR"],
        [Keys.category.components.qrCode.texts.manualInput, "ورود دستی"],
        [Keys.category.components.timerDown.name, "شمارش معکوس"],
        [Keys.category.components.timerDown.description, "تایمر شمارش معکوس با راهنما و درخواست مجدد"],
        [Keys.category.components.timerDown.props.backgroundColor_body.name, "پس‌زمینهٔ بدنه"],
        [Keys.category.components.timerDown.props.backgroundColor_body.description, "تنظیم پس‌زمینهٔ بدنه"],
        [Keys.category.components.timerDown.props.backgroundColor_timer.name, "پس‌زمینهٔ تایمر"],
        [Keys.category.components.timerDown.props.backgroundColor_timer.description, "تنظیم پس‌زمینهٔ تایمر"],
        [Keys.category.components.timerDown.props.backgroundColor_timerEffect.name, "رنگ افکت تایمر"],
        [Keys.category.components.timerDown.props.backgroundColor_timerEffect.description, "تنظیم رنگ افکت تایمر"],
        [Keys.category.components.timerDown.props.color_timer.name, "رنگ ارقام تایمر"],
        [Keys.category.components.timerDown.props.color_timer.description, "تنظیم رنگ ارقام تایمر"],
        [Keys.category.components.timerDown.props.color_description.name, "رنگ توضیحات"],
        [Keys.category.components.timerDown.props.color_description.description, "تنظیم رنگ توضیحات"],
        [Keys.category.components.timerDown.props.description.name, "توضیح راهنما"],
        [Keys.category.components.timerDown.props.description.description, "تنظیم توضیح راهنما"],
        [Keys.category.components.timerDown.props.show_options.name, "نمایش گزینه‌ها"],
        [Keys.category.components.timerDown.props.show_options.description, "تنظیم نمایش گزینه‌ها"],
        [Keys.category.components.timerDown.props.tooltipIcon.name, "آیکون راهنما"],
        [Keys.category.components.timerDown.props.tooltipIcon.description, "تنظیم آیکون راهنما"],
        [Keys.category.components.timerDown.texts.onProgressDuration, "تا ارسال دوبارهٔ کد"],
        [Keys.category.components.timerDown.texts.onEndDuration, "مهلت کد به پایان رسید"],
        [Keys.category.components.timerDown.texts.btnResend, "ارسال دوباره"],
        [Keys.category.components.timerDown.props.lang_on_progress_duration.name, "متن وضعیت شمارش معکوس"],
        [Keys.category.components.timerDown.props.lang_on_progress_duration.description, "متن ترجمه‌شدهٔ سیستم هنگام شمارش معکوس"],
        [Keys.category.components.timerDown.props.lang_on_end_duration.name, "متن وضعیت پایان"],
        [Keys.category.components.timerDown.props.lang_on_end_duration.description, "متن ترجمه‌شدهٔ سیستم پس از پایان شمارش معکوس"],
        [Keys.category.components.timerDown.props.lang_btn_resend.name, "متن دکمهٔ تلاش دوباره"],
        [Keys.category.components.timerDown.props.lang_btn_resend.description, "متن ترجمه‌شدهٔ سیستم روی دکمهٔ تلاش دوباره"],
        [Keys.category.components.timerDown.schemas.form.name, "فرم"],
        [Keys.category.components.timerDown.schemas.form.description, "بخش فرم"],
        [Keys.category.components.timerDown.schemas.tooltip.name, "راهنما"],
        [Keys.category.components.timerDown.schemas.tooltip.description, "بخش راهنما"],
        [Keys.category.components.timerDown.schemas.timer.name, "تایمر"],
        [Keys.category.components.timerDown.schemas.timer.description, "بخش تایمر"],
        [Keys.category.components.timerDown.schemas.text.name, "متن وضعیت"],
        [Keys.category.components.timerDown.schemas.text.description, "بخش متن وضعیت"],
        [Keys.category.components.timerDown.schemas.textButton.name, "دکمهٔ درخواست مجدد"],
        [Keys.category.components.timerDown.schemas.textButton.description, "بخش دکمهٔ درخواست مجدد"],
        [Keys.category.components.timerDown.methods.clickRetry.name, "کلیک درخواست مجدد"],
        [Keys.category.components.timerDown.methods.clickRetry.description, "رویداد کلیک درخواست مجدد"],
        [Keys.category.components.timerDown.methods.finishTimer.name, "پایان تایمر"],
        [Keys.category.components.timerDown.methods.finishTimer.description, "رویداد پایان تایمر"],
        [Keys.category.components.timerDown.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.timerDown.examples.default.description, "نمونهٔ تایمر با درخواست مجدد"],
        [Keys.category.components.elementPosition.name, "موقعیت عنصر"],
        [Keys.category.components.elementPosition.description, "پوستهٔ موقعیت‌دهی و اندازهٔ محتوا"],
        [Keys.category.components.elementPosition.props.content.name, "محتوا"],
        [Keys.category.components.elementPosition.props.content.description, "محتوای داخل عنصر موقعیت‌یافته"],
        [Keys.category.components.elementPosition.props.positionClass.name, "کلاس‌های موقعیت"],
        [Keys.category.components.elementPosition.props.positionClass.description, "کلاس‌های CSS عنصر"],
        [Keys.category.components.elementPosition.props.positionStyles.name, "استایل‌های سفارشی"],
        [Keys.category.components.elementPosition.props.positionStyles.description, "استایل‌های خطی اضافه"],
        [Keys.category.components.elementPosition.props.positionWidth.name, "عرض"],
        [Keys.category.components.elementPosition.props.positionWidth.description, "عرض CSS عنصر"],
        [Keys.category.components.elementPosition.props.positionHeight.name, "ارتفاع"],
        [Keys.category.components.elementPosition.props.positionHeight.description, "ارتفاع CSS عنصر"],
        [Keys.category.components.elementPosition.props.positionBackgroundColor.name, "رنگ پس‌زمینه"],
        [Keys.category.components.elementPosition.props.positionBackgroundColor.description, "رنگ پس‌زمینه با قالب CSS"],
        [Keys.category.components.elementPosition.props.positionType.name, "نوع موقعیت"],
        [Keys.category.components.elementPosition.props.positionType.description, "حالت موقعیت CSS؛ مقدار fix به fixed تبدیل می‌شود"],
        [Keys.category.components.elementPosition.props.positionTop.name, "فاصله از بالا"],
        [Keys.category.components.elementPosition.props.positionTop.description, "مختصات فیزیکی بالا"],
        [Keys.category.components.elementPosition.props.positionBottom.name, "فاصله از پایین"],
        [Keys.category.components.elementPosition.props.positionBottom.description, "مختصات فیزیکی پایین"],
        [Keys.category.components.elementPosition.props.positionLeft.name, "فاصله از چپ"],
        [Keys.category.components.elementPosition.props.positionLeft.description, "مختصات چپ؛ بر مختصات منطقی اولویت دارد"],
        [Keys.category.components.elementPosition.props.positionRight.name, "فاصله از راست"],
        [Keys.category.components.elementPosition.props.positionRight.description, "مختصات راست؛ بر مختصات منطقی اولویت دارد"],
        [Keys.category.components.elementPosition.props.positionStart.name, "ابتدا"],
        [Keys.category.components.elementPosition.props.positionStart.description, "مختصات منطقی ابتدا بر اساس جهت متن"],
        [Keys.category.components.elementPosition.props.positionEnd.name, "انتها"],
        [Keys.category.components.elementPosition.props.positionEnd.description, "مختصات منطقی انتها بر اساس جهت متن"],
        [Keys.category.components.elementPosition.props.positionTranslate.name, "تبدیل"],
        [Keys.category.components.elementPosition.props.positionTranslate.description, "مقدار CSS برای transform"],
        [Keys.category.components.elementPosition.props.positionZIndex.name, "ترتیب لایه"],
        [Keys.category.components.elementPosition.props.positionZIndex.description, "ترتیب نمایش روی محور z"],
        [Keys.category.components.elementPosition.schemas.position.name, "موقعیت"],
        [Keys.category.components.elementPosition.schemas.position.description, "محتوا و استایل‌های عنصر موقعیت‌یافته"],
        [Keys.category.components.elementPosition.methods.click.description, "هنگام کلیک روی عنصر موقعیت‌یافته اجرا می‌شود"],
        [Keys.category.components.elementPosition.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.elementPosition.examples.default.description, "موقعیت‌دهی مطلق در والد نسبی"],
        [Keys.category.components.elementPosition.examples.logical.name, "موقعیت منطقی"],
        [Keys.category.components.elementPosition.examples.logical.description, "مختصات ابتدا و انتها از جهت متن پیروی می‌کنند"],
        [Keys.category.components.elementPosition.examples.fixedOverlay.name, "لایهٔ ثابت"],
        [Keys.category.components.elementPosition.examples.fixedOverlay.description, "موقعیت ثابت همراه با z-index"],
        [Keys.category.components.charts.name, "کامپوننت‌های نمودار"],
        [Keys.category.components.charts.description, "کامپوننت‌های نمایش داده و پیشرفت"],
        [Keys.category.components.charts.progress.name, "پیشرفت"],
        [Keys.category.components.charts.progress.description, "کامپوننت‌های نمایش پیشرفت عملیات"],
        [Keys.category.components.charts.monitor.name, "مانیتور"],
        [Keys.category.components.charts.monitor.description, "کامپوننت‌های نمایش مقادیر اندازه‌گیری‌شده"],
        [Keys.category.components.charts.chartsCategory.name, "نمودارها"],
        [Keys.category.components.charts.chartsCategory.description, "کامپوننت‌های نمودار داده"],
        ...Object.entries({name: "نمودار خطی", description: "نمایش چند سری داده روی محورهای دسته‌ای", axis: "محور اصلی", xTitle: "عنوان محور X", yTitle: "عنوان محور Y", direction: "جهت نمودار", animation: "انیمیشن نمایش", value: "سری‌های داده", root: "نمودار خطی", empty: "داده‌ای برای نمایش وجود ندارد", emptyAxis: "محور اصلی را برای نمایش دسته‌ها تنظیم کنید", derivedAxisTitle: "نتیجه‌ی به‌دست‌آمده", allSeries: "همه‌ی خطوط", tabsShow: "نمایش تب‌های فیلتر خطوط", example: "نمونه‌های نمودار خطی", horizontal: "چیدمان افقی", animationDraw: "رسم تدریجی", filter: "فیلتر خطوط", defaultExample: "پیش‌فرض", horizontalExample: "افقی", animationExample: "دارای انیمیشن", filterExample: "قابل فیلتر"}).map(([key, text]) => [Keys.category.components.charts.chartLiner[key as keyof typeof Keys.category.components.charts.chartLiner], text] as [TranslationKey, string]),
        ...Object.entries({name: "نمایش وضعیت", description: "نمایش وضعیت انتخاب‌شده از میان وضعیت‌های تعریف‌شده", status: "وضعیت‌ها", value: "شناسه وضعیت انتخاب‌شده", root: "وضعیت‌ها", empty: "وضعیتی برای نمایش وجود ندارد", example: "نمونه‌های نمایش وضعیت", goodExample: "خوب", veryGoodExample: "خیلی خوب", excellentExample: "عالی", emptyExample: "خالی", reactiveExample: "واکنش‌گرا"}).map(([key, text]) => [Keys.category.components.charts.monitor.chartStatus[key as keyof typeof Keys.category.components.charts.monitor.chartStatus], text] as [TranslationKey, string]),
        ...Object.entries({name: "نمودار سنجش", description: "نمایش مقدار اندازه‌گیری‌شده در محدوده‌های تنظیم‌شده", value: "مقدار", title: "عنوان", unit: "واحد", min: "حداقل", max: "حداکثر", bands: "محدوده‌ها", valueText: "مقدار قالب‌بندی‌شده", unavailableText: "پیام ناموجود", chartClass: "کلاس نمودار", chartStyles: "استایل نمودار", unavailable: "ناموجود", unclassified: "بدون معیار ارزیابی", invalid: "تنظیمات نمودار نامعتبر", outside: "خارج از مقیاس", legendStatus: "وضعیت", legendRange: "بازه", root: "نمودار سنجش", chart: "نمودار", example: "نمونه‌های نمودار سنجش"}).map(([key, text]) => [Keys.category.components.charts.monitor.gauge[key as keyof typeof Keys.category.components.charts.monitor.gauge], text] as [TranslationKey, string]),
        ...Object.entries({name: "پیشرفت خطی", description: "نمایش خطی وضعیت پیشرفت", value: "مقدار", min: "حداقل", max: "حداکثر", title: "عنوان", accessibleLabel: "عنوان دسترس‌پذیر", statusText: "پیام وضعیت", status: "وضعیت", showValue: "نمایش درصد", trackColor: "رنگ زمینه", fillColor: "رنگ پیشرفت", progressClass: "کلاس‌های پیشرفت", progressStyles: "استایل پیشرفت", root: "پیشرفت", header: "عنوان", track: "مسیر", fill: "نوار", determinate: "مقدار مشخص", indeterminate: "مقدار نامشخص", error: "خطا", reactive: "واکنش‌پذیر", rtl: "راست به چپ"}).map(([key, text]) => [Keys.category.components.charts.progressLinear[key as keyof typeof Keys.category.components.charts.progressLinear], text] as [TranslationKey, string]),
        [Keys.category.components.fetch.name, "کامپوننت‌های دریافت داده"],
        [Keys.category.components.fetch.description, "کامپوننت‌های ارسال فرم و مدیریت درخواست"],
        [Keys.category.components.fetch.loading.name, "بارگذاری"],
        [Keys.category.components.fetch.loading.description, "کامپوننت‌های نمایش وضعیت بارگذاری و کد"],
        [Keys.category.components.fetch.inputs.name, "ورودی‌ها"],
        [Keys.category.components.fetch.inputs.description, "کنترل‌های ورودی برای فرم و ثبت داده"],
        [Keys.category.components.fetch.inputs.v1.name, "V1"],
        [Keys.category.components.fetch.inputs.v1.description, "کامپوننت‌های ورودی نسخهٔ اول"],
        [Keys.category.components.fetch.inputs.simple.name, "ساده"],
        [Keys.category.components.fetch.inputs.simple.description, "کامپوننت‌های پایهٔ ورودی، توضیحات و انتخاب"],
        [Keys.category.components.fetch.steppers.name, "گام‌ها"],
        [Keys.category.components.fetch.steppers.description, "کامپوننت‌های نمایش پیشرفت مرحله‌به‌مرحله برای فرایندهای چندمرحله‌ای"],
        [Keys.category.components.fetch.form.name, "فرم"],
        [Keys.category.components.fetch.form.description, "فرم درون بردر با اعتبارسنجی و مدیریت پاسخ"],
        [Keys.category.components.fetch.form.props.forms.name, "محتوای فرم"],
        [Keys.category.components.fetch.form.props.forms.description, "فرزندان واکنشی یا عناصر DOM در فرم بومی"],
        [Keys.category.components.fetch.form.props.formClass.name, "کلاس‌های والد فرم"],
        [Keys.category.components.fetch.form.props.formClass.description, "کلاس‌های اعمال‌شده به والد فرم"],
        [Keys.category.components.fetch.form.props.formStyles.name, "استایل‌های والد فرم"],
        [Keys.category.components.fetch.form.props.formStyles.description, "استایل‌های خطی والد فرم"],
        [Keys.category.components.fetch.form.props.formsMinHeight.name, "حداقل ارتفاع فرم"],
        [Keys.category.components.fetch.form.props.formsMinHeight.description, "حداقل ارتفاع فرم بومی"],
        [Keys.category.components.fetch.form.props.btnformClass.name, "کلاس‌های والد دکمه ارسال"],
        [Keys.category.components.fetch.form.props.btnformClass.description, "کلاس‌های والد دکمه ارسال"],
        [Keys.category.components.fetch.form.props.btnformStyles.name, "استایل‌های والد دکمه ارسال"],
        [Keys.category.components.fetch.form.props.btnformStyles.description, "استایل‌های خطی والد دکمه ارسال"],
        [Keys.category.components.fetch.form.props.btnSubmit.name, "دکمه ارسال"],
        [Keys.category.components.fetch.form.props.btnSubmit.description, "عنوان، کلاس‌ها و استایل‌های دکمه ارسال"],
        [Keys.category.components.fetch.form.props.btnSubmitBackground.name, "رنگ پس‌زمینه ارسال"],
        [Keys.category.components.fetch.form.props.btnSubmitBackground.description, "رنگ پس‌زمینه دکمه ارسال"],
        [Keys.category.components.fetch.form.props.btnSubmitBackgroundHover.name, "پس‌زمینه هنگام هاور"],
        [Keys.category.components.fetch.form.props.btnSubmitBackgroundHover.description, "رنگ پس‌زمینه دکمه هنگام هاور"],
        [Keys.category.components.fetch.form.props.btnSubmitColor.name, "رنگ متن ارسال"],
        [Keys.category.components.fetch.form.props.btnSubmitColor.description, "رنگ عنوان دکمه ارسال"],
        [Keys.category.components.fetch.form.props.url.name, "آدرس درخواست"],
        [Keys.category.components.fetch.form.props.url.description, "آدرس POST خودکار یا متد ارسال دستی"],
        [Keys.category.components.fetch.form.props.fetchHeaders.name, "سربرگ‌های درخواست"],
        [Keys.category.components.fetch.form.props.fetchHeaders.description, "سربرگ‌های HTTP اختیاری برای درخواست POST خودکار"],
        [Keys.category.components.fetch.form.props.data.name, "داده‌های اضافی درخواست"],
        [Keys.category.components.fetch.form.props.data.description, "فیلدهای نام و مقدار که به FormData افزوده می‌شوند"],
        [Keys.category.components.fetch.form.props.showErrorStepper.name, "توقف روی اولین خطای اعتبارسنجی"],
        [Keys.category.components.fetch.form.props.showErrorStepper.description, "در صورت فعال بودن فقط خطای اولین اعتبارسنج نامعتبر نمایش داده می‌شود"],
        [Keys.category.components.fetch.form.props.runFetch.name, "ارسال خودکار درخواست"],
        [Keys.category.components.fetch.form.props.runFetch.description, "ارسال POST با fetch یا اجرای متد ارسال دستی"],
        [Keys.category.components.fetch.form.schemas.form.name, "ریشه فرم"],
        [Keys.category.components.fetch.form.schemas.form.description, "بخش اصلی شامل ComponentBorder"],
        [Keys.category.components.fetch.form.schemas.border.name, "ComponentBorder"],
        [Keys.category.components.fetch.form.schemas.border.description, "والد بردر و تنظیمات بردر"],
        [Keys.category.components.fetch.form.schemas.body.name, "بدنه فرم"],
        [Keys.category.components.fetch.form.schemas.body.description, "محتوای فرم، پیام‌ها، دکمه ارسال، لودینگ و خطاهای درخواست"],
        [Keys.category.components.fetch.form.methods.submit.description, "هنگامی اجرا می‌شود که fetch خودکار خاموش باشد؛ فرم و داده‌های اضافی را دریافت می‌کند"],
        [Keys.category.components.fetch.form.methods.getResponse.description, "پس از شروع درخواست اجرا می‌شود و Promise درخواست را دریافت می‌کند"],
        [Keys.category.components.fetch.form.methods.response.description, "پس از پردازش موفق پاسخ اجرا می‌شود"],
        [Keys.category.components.fetch.form.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.fetch.form.examples.default.description, "فرم واکنشی داخل ComponentBorder"],
        [Keys.category.components.fetch.form.examples.validation.name, "اعتبارسنجی"],
        [Keys.category.components.fetch.form.examples.validation.description, "تا زمانی که اعتبارسنج فرزند خطا داشته باشد ارسال انجام نمی‌شود"],
        [Keys.category.components.fetch.form.examples.manualSubmit.name, "ارسال دستی"],
        [Keys.category.components.fetch.form.examples.manualSubmit.description, "دریافت فرم و داده‌های اضافی بدون ارسال درخواست شبکه"],
        [Keys.category.components.fetch.form.customForm.name, "فرم سفارشی"],
        [Keys.category.components.fetch.form.customForm.description, "ساخت و نمایش فرم گروه‌بندی‌شده با حالت ویرایش و اجرا"],
        [Keys.category.components.fetch.form.customForm.props.mode.name, "حالت فرم"],
        [Keys.category.components.fetch.form.customForm.stepper.name, "ورودی مرحله‌ای"],
        [Keys.category.components.fetch.form.customForm.stepper.description, "مراحل مخصوص اجرا با دادهٔ موقت مستقل و مقدار نهایی فرم"],
        [Keys.category.components.fetch.form.customForm.stepper.next, "بعدی"],
        [Keys.category.components.fetch.form.customForm.stepper.previous, "قبلی"],
        [Keys.category.components.fetch.form.customForm.stepper.finish, "تأیید نهایی"],
        [Keys.category.components.fetch.form.customForm.stepper.reset, "شروع دوباره"],
        [Keys.category.components.fetch.form.customForm.stepper.incomplete, "پیش از ارسال فرم، همهٔ مراحل را تکمیل کنید."],
        [Keys.category.components.fetch.form.customForm.stepper.exampleName, "فرم مرحله‌ای"],
        [Keys.category.components.fetch.form.customForm.stepper.exampleDescription, "ورود ایمیل، تأیید اطلاعات و ارسال تنها نتیجهٔ نهایی"],
        [Keys.category.components.fetch.form.customForm.props.mode.description, "تعیین می‌کند فرم در حالت ویرایش یا اجرا نمایش داده شود"],
        [Keys.category.components.fetch.form.customForm.props.groups.name, "گروه‌ها و فیلدها"],
        [Keys.category.components.fetch.form.customForm.props.groups.description, "تعریف گروه‌های تاشو و فیلدهای هر گروه"],
        [Keys.category.components.fetch.form.customForm.props.values.name, "مقادیر فرم"],
        [Keys.category.components.fetch.form.customForm.props.values.description, "مقادیر اولیه یا کنترل‌شده بر اساس نام فیلد"],
        [Keys.category.components.fetch.form.customForm.props.formOptions.name, "تنظیمات ارسال فرم"],
        [Keys.category.components.fetch.form.customForm.props.formOptions.description, "تنظیمات مجاز ComponentForm برای حالت اجرا؛ ارسال شبکه به‌طور پیش‌فرض خاموش است"],
        [Keys.category.components.fetch.form.customForm.props.layoutClass.name, "کلاس‌های چیدمان"],
        [Keys.category.components.fetch.form.customForm.props.layoutClass.description, "کلاس‌های wrapper ساخته‌شده با ComponentLayout"],
        [Keys.category.components.fetch.form.customForm.props.layoutStyles.name, "استایل‌های چیدمان"],
        [Keys.category.components.fetch.form.customForm.props.layoutStyles.description, "استایل‌های wrapper ساخته‌شده با ComponentLayout"],
        [Keys.category.components.fetch.form.customForm.schemas.root.name, "ریشه فرم سفارشی"],
        [Keys.category.components.fetch.form.customForm.schemas.root.description, "wrapper اصلی فرم سفارشی و نمای فعال آن"],
        [Keys.category.components.fetch.form.customForm.methods.templateChange.name, "تغییر قالب"],
        [Keys.category.components.fetch.form.customForm.methods.templateChange.description, "پس از ویرایش گروه یا فیلد، تعریف تازه فرم را ارائه می‌کند"],
        [Keys.category.components.fetch.form.customForm.methods.valueChange.name, "تغییر مقدار"],
        [Keys.category.components.fetch.form.customForm.methods.valueChange.description, "پس از تغییر مقدار یک فیلد در حالت اجرا فراخوانی می‌شود"],
        [Keys.category.components.fetch.form.customForm.methods.submit.name, "ارسال فرم"],
        [Keys.category.components.fetch.form.customForm.methods.submit.description, "در حالت اجرا هنگام ارسال دستی فرم فراخوانی می‌شود"],
        [Keys.category.components.fetch.form.customForm.methods.getResponse.name, "دریافت پاسخ"],
        [Keys.category.components.fetch.form.customForm.methods.getResponse.description, "در حالت اجرا با شروع درخواست و دریافت Promise فراخوانی می‌شود"],
        [Keys.category.components.fetch.form.customForm.methods.response.name, "پاسخ"],
        [Keys.category.components.fetch.form.customForm.methods.response.description, "پس از دریافت پاسخ درخواست در حالت اجرا فراخوانی می‌شود"],
        [Keys.category.components.fetch.form.customForm.examples.editMode.name, "ویرایش فرم"],
        [Keys.category.components.fetch.form.customForm.examples.editMode.description, "ویرایش گروه‌ها، فیلدها و گزینه‌های فرم"],
        [Keys.category.components.fetch.form.customForm.examples.runMode.name, "اجرای فرم"],
        [Keys.category.components.fetch.form.customForm.examples.runMode.description, "نمایش فرم گروه‌بندی‌شده برای ورود و ارسال داده"],
        [Keys.category.components.fetch.form.customForm.examples.validation.name, "اعتبارسنجی در حالت اجرا"],
        [Keys.category.components.fetch.form.customForm.examples.validation.description, "اعتبارسنجی نام کاربری، ایمیل، بازهٔ سن و پذیرش قوانین با پیام‌های سفارشی و نمایش داده پس از ارسال موفق"],
        [Keys.category.components.fetch.form.customForm.validation.title, "اعتبارسنجی فیلدها"],
        [Keys.category.components.fetch.form.customForm.validation.enabled, "فعال‌سازی قوانین اعتبارسنجی"],
        [Keys.category.components.fetch.form.customForm.validation.addRule, "افزودن قانون"],
        [Keys.category.components.fetch.form.customForm.validation.removeRule, "حذف قانون"],
        [Keys.category.components.fetch.form.customForm.validation.ruleType, "نوع قانون"],
        [Keys.category.components.fetch.form.customForm.validation.message, "پیام خطای سفارشی"],
        [Keys.category.components.fetch.form.customForm.validation.requiredMessage, "پیام اجباری بودن فیلد"],
        [Keys.category.components.fetch.form.customForm.validation.min, "حداقل"],
        [Keys.category.components.fetch.form.customForm.validation.max, "حداکثر"],
        [Keys.category.components.fetch.form.customForm.validation.accept, "پسوندها یا نوع‌های MIME مجاز"],
        [Keys.category.components.fetch.form.customForm.validation.rules.email, "ایمیل"],
        [Keys.category.components.fetch.form.customForm.validation.rules.lowercaseIdentifier, "شناسه با حروف کوچک انگلیسی"],
        [Keys.category.components.fetch.form.customForm.validation.rules.minLength, "حداقل طول متن"],
        [Keys.category.components.fetch.form.customForm.validation.rules.maxLength, "حداکثر طول متن"],
        [Keys.category.components.fetch.form.customForm.validation.rules.min, "حداقل مقدار عددی"],
        [Keys.category.components.fetch.form.customForm.validation.rules.max, "حداکثر مقدار عددی"],
        [Keys.category.components.fetch.form.customForm.validation.rules.accepted, "الزام به تأیید"],
        [Keys.category.components.fetch.form.customForm.validation.rules.minItems, "حداقل تعداد موارد"],
        [Keys.category.components.fetch.form.customForm.validation.rules.maxItems, "حداکثر تعداد موارد"],
        [Keys.category.components.fetch.form.customForm.validation.rules.minDate, "زودترین تاریخ (ثانیه یونیکس)"],
        [Keys.category.components.fetch.form.customForm.validation.rules.maxDate, "دیرترین تاریخ (ثانیه یونیکس)"],
        [Keys.category.components.fetch.form.customForm.validation.rules.maxFileSize, "حداکثر حجم هر فایل (بایت)"],
        [Keys.category.components.fetch.form.customForm.validation.rules.fileAccept, "نوع‌های مجاز فایل"],
        ...Object.entries(CustomFormValidationMessages.fa).map(([type, message]) =>
            [Keys.category.components.fetch.form.customForm.validation.messages[type], message] as [TranslationKey, string]),
        [Keys.category.components.fetch.form.customForm.editor.downloadSchema, "دانلود schema فرم (JSON)"],
        [Keys.category.components.fetch.form.customForm.editor.uploadSchema, "آپلود schema فرم (JSON)"],
        [Keys.category.components.fetch.form.customForm.editor.invalidSchema, "schema فرم نامعتبر است. فایل JSON معتبر با حداکثر حجم ۲ مگابایت انتخاب کنید."],
        [Keys.category.components.fetch.form.customForm.editor.addGroup, "افزودن گروه"],
        [Keys.category.components.fetch.form.customForm.editor.removeGroup, "حذف گروه"],
        [Keys.category.components.fetch.form.customForm.editor.deleteGroupTitle, "حذف گروه"],
        [Keys.category.components.fetch.form.customForm.editor.deleteGroupMessage, "آیا مطمئن هستید که می‌خواهید این گروه را حذف کنید؟"],
        [Keys.category.components.fetch.form.customForm.editor.groupSettings, "تنظیمات گروه"],
        [Keys.category.components.fetch.form.customForm.editor.addField, "افزودن فیلد"],
        [Keys.category.components.fetch.form.customForm.editor.removeField, "حذف فیلد"],
        [Keys.category.components.fetch.form.customForm.editor.groupTitle, "عنوان گروه"],
        [Keys.category.components.fetch.form.customForm.editor.canDisable, "امکان غیرفعال کردن گروه"],
        [Keys.category.components.fetch.form.customForm.editor.disableGroup, "غیرفعال کردن گروه"],
        [Keys.category.components.fetch.form.customForm.editor.enableGroup, "فعال کردن گروه"],
        [Keys.category.components.fetch.form.customForm.editor.columns, "تعداد ستون‌ها"],
        [Keys.category.components.fetch.form.customForm.editor.save, "ذخیره"],
        [Keys.category.components.fetch.form.customForm.editor.cancel, "انصراف"],
        [Keys.category.components.fetch.form.customForm.editor.fieldName, "نام فیلد"],
        [Keys.category.components.fetch.form.customForm.editor.fieldLabel, "برچسب"],
        [Keys.category.components.fetch.form.customForm.editor.fieldType, "نوع فیلد"],
        [Keys.category.components.fetch.form.customForm.editor.fieldPlaceholder, "متن راهنما"],
        [Keys.category.components.fetch.form.customForm.editor.required, "اجباری"],
        [Keys.category.components.fetch.form.customForm.editor.options, "گزینه‌ها (با ویرگول جدا شوند)"],
        [Keys.category.components.fetch.form.customForm.editor.input, "ورودی"],
        [Keys.category.components.fetch.form.customForm.editor.textarea, "متن چندخطی"],
        [Keys.category.components.fetch.form.customForm.editor.checkbox, "چک‌باکس"],
        [Keys.category.components.fetch.form.customForm.editor.radio, "انتخاب تکی"],
        [Keys.category.components.fetch.form.customForm.editor.select, "انتخاب از فهرست"],
        [Keys.category.components.fetch.widget.name, "ویجت"],
        [Keys.category.components.fetch.widget.description, "بخش محتوای دارای بردر با امکان درخواست، لودینگ، پیام و تلاش مجدد"],
        [Keys.category.components.fetch.widget.props.layoutContent.name, "محتوای ویجت"],
        [Keys.category.components.fetch.widget.props.layoutContent.description, "فرزندان واکنشی، عنصر DOM یا کامپوننت داخل ویجت"],
        [Keys.category.components.fetch.widget.props.widgetClass.name, "کلاس‌های ساختار ویجت"],
        [Keys.category.components.fetch.widget.props.widgetClass.description, "کلاس‌های ساختاری قدیمی که به ساختار ComponentBorder منتقل می‌شوند"],
        [Keys.category.components.fetch.widget.props.widgetStyles.name, "استایل‌های ساختار ویجت"],
        [Keys.category.components.fetch.widget.props.widgetStyles.description, "استایل‌های ساختاری قدیمی که به ساختار ComponentBorder منتقل می‌شوند"],
        [Keys.category.components.fetch.widget.props.widgetMinHeight.name, "حداقل ارتفاع ویجت"],
        [Keys.category.components.fetch.widget.props.widgetMinHeight.description, "حداقل ارتفاع ساختار داخلی ComponentBorder را بازنویسی می‌کند"],
        [Keys.category.components.fetch.widget.props.widgetWidth.name, "عرض ویجت"],
        [Keys.category.components.fetch.widget.props.widgetWidth.description, "عرض ویجت و بردر داخلی را تنظیم می‌کند؛ مقدار باید یک مقدار معتبر CSS برای width باشد"],
        [Keys.category.components.fetch.widget.props.widgetHeight.name, "ارتفاع ویجت"],
        [Keys.category.components.fetch.widget.props.widgetHeight.description, "ارتفاع ویجت و بردر داخلی را تنظیم می‌کند؛ مقدار باید یک مقدار معتبر CSS برای height باشد"],
        [Keys.category.components.fetch.widget.props.start.name, "شروع خودکار"],
        [Keys.category.components.fetch.widget.props.start.description, "پس از ساخت، controller یا درخواست HTTP تنظیم‌شده را شروع می‌کند؛ برای شروع دستی false بگذارید و fn_start() را فراخوانی کنید"],
        [Keys.category.components.fetch.widget.props.fetch.name, "تنظیمات درخواست"],
        [Keys.category.components.fetch.widget.props.fetch.description, "آدرس و داده‌های اختیاری درخواست؛ آدرس خالی، درخواست خودکار را غیرفعال می‌کند"],
        [Keys.category.components.fetch.widget.props.successMessages.name, "نمایش پیام‌های موفقیت"],
        [Keys.category.components.fetch.widget.props.successMessages.description, "در صورت فعال‌بودن، پیام‌های پاسخ موفق را نمایش می‌دهد؛ به‌صورت پیش‌فرض خاموش است تا از نمایش خطاها جدا بماند"],
        [Keys.category.components.fetch.widget.props.btnMoreIcon.name, "آیکون بیشتر"],
        [Keys.category.components.fetch.widget.props.btnMoreIcon.description, "آیکونی که برای اقدام لینک اختیاری نمایش داده می‌شود"],
        [Keys.category.components.fetch.widget.props.btnMoreShow.name, "نمایش آیکون بیشتر"],
        [Keys.category.components.fetch.widget.props.btnMoreShow.description, "نمایش آیکون اختیاری را کنترل می‌کند"],
        [Keys.category.components.fetch.widget.props.btnMoreLink.name, "لینک بیشتر"],
        [Keys.category.components.fetch.widget.props.btnMoreLink.description, "آدرس اختیاری که با کلیک روی آیکون باز می‌شود"],
        [Keys.category.components.fetch.widget.schemas.widget.name, "ریشه ویجت"],
        [Keys.category.components.fetch.widget.schemas.widget.description, "والد ریشه که بردر داخلی را دربر می‌گیرد"],
        [Keys.category.components.fetch.widget.schemas.border.name, "ComponentBorder"],
        [Keys.category.components.fetch.widget.schemas.border.description, "والد بردر و تنظیمات منتقل‌شده به آن"],
        [Keys.category.components.fetch.widget.schemas.body.name, "بدنه ویجت"],
        [Keys.category.components.fetch.widget.schemas.body.description, "محتوا، پیام‌ها، لایه لودینگ، خطای یافت‌نشدن و آیکون اختیاری"],
        [Keys.category.components.fetch.widget.methods.beforeFetch.description, "بلافاصله پیش از آغاز درخواست اجرا می‌شود"],
        [Keys.category.components.fetch.widget.methods.getResponse.description, "با آغاز درخواست اجرا می‌شود و Promise آن را دریافت می‌کند"],
        [Keys.category.components.fetch.widget.methods.response.description, "پس از پردازش موفق پاسخ اجرا می‌شود"],
        [Keys.category.components.fetch.widget.methods.renderResponse.description, "محتوای قابل نمایش در ویجت را از پاسخ موفق می‌سازد و برمی‌گرداند"],
        [Keys.category.components.fetch.widget.methods.retryClick.description, "هنگام انتخاب تلاش مجدد در صفحه یافت‌نشدن اجرا می‌شود"],
        [Keys.category.components.fetch.widget.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.fetch.widget.examples.default.description, "محتوای ثابت داخل ComponentBorder"],
        [Keys.category.components.fetch.widget.examples.testConnect.name, "آزمایش اتصال"],
        [Keys.category.components.fetch.widget.examples.testConnect.description, "ارسال درخواست POST به مسیر محلی Node و نمایش پاسخ زنده"],
        [Keys.category.components.fetch.iframe.name, "آی‌فریم"],
        [Keys.category.components.fetch.iframe.description, "آی‌فریم درون ComponentBorder با تنظیمات قابل کنترل"],
        [Keys.category.components.fetch.iframe.props.url.name, "آدرس منبع"],
        [Keys.category.components.fetch.iframe.props.url.description, "آدرسی که در آی‌فریم بارگذاری می‌شود"],
        [Keys.category.components.fetch.iframe.props.width.name, "عرض آی‌فریم"],
        [Keys.category.components.fetch.iframe.props.width.description, "ویژگی عرض عنصر آی‌فریم"],
        [Keys.category.components.fetch.iframe.props.height.name, "ارتفاع آی‌فریم"],
        [Keys.category.components.fetch.iframe.props.height.description, "ارتفاع ثابت در حالت غیرفعال‌بودن ارتفاع خودکار"],
        [Keys.category.components.fetch.iframe.props.heightAuto.name, "ارتفاع خودکار"],
        [Keys.category.components.fetch.iframe.props.heightAuto.description, "ارتفاع را با فضای باقی‌مانده‌ی viewport هماهنگ و هنگام تغییر اندازه به‌روزرسانی می‌کند"],
        [Keys.category.components.fetch.iframe.props.iframeClass.name, "کلاس‌های قاب آی‌فریم"],
        [Keys.category.components.fetch.iframe.props.iframeClass.description, "کلاس‌های CSS روی قاب نگهدارنده‌ی آی‌فریم"],
        [Keys.category.components.fetch.iframe.props.iframeStyles.name, "استایل‌های قاب آی‌فریم"],
        [Keys.category.components.fetch.iframe.props.iframeStyles.description, "استایل‌های درون‌خطی قاب نگهدارنده‌ی آی‌فریم"],
        [Keys.category.components.fetch.iframe.props.widgetWidth.name, "عرض کامپوننت"],
        [Keys.category.components.fetch.iframe.props.widgetWidth.description, "عرض کامپوننت بیرونی و ComponentBorder آن"],
        [Keys.category.components.fetch.iframe.props.widgetHeight.name, "ارتفاع کامپوننت"],
        [Keys.category.components.fetch.iframe.props.widgetHeight.description, "ارتفاع کامپوننت بیرونی و ComponentBorder؛ با تعیین آن، ارتفاع خودکار آی‌فریم اولویت پایین‌تری دارد"],
        [Keys.category.components.fetch.iframe.schemas.root.name, "ریشه آی‌فریم"],
        [Keys.category.components.fetch.iframe.schemas.root.description, "بخش ریشه که بردر را دربر می‌گیرد"],
        [Keys.category.components.fetch.iframe.schemas.border.name, "ComponentBorder"],
        [Keys.category.components.fetch.iframe.schemas.border.description, "بردر قابل تنظیم با پراپ‌های هم‌الگوی ComponentWidget"],
        [Keys.category.components.fetch.iframe.schemas.body.name, "بدنه آی‌فریم"],
        [Keys.category.components.fetch.iframe.schemas.body.description, "محتوایی که داخل ComponentBorder قرار می‌گیرد"],
        [Keys.category.components.fetch.iframe.schemas.frame.name, "قاب آی‌فریم"],
        [Keys.category.components.fetch.iframe.schemas.frame.description, "قاب نگهدارنده و عنصر iframe"],
        [Keys.category.components.fetch.iframe.examples.default.name, "ارتفاع خودکار"],
        [Keys.category.components.fetch.iframe.examples.default.description, "آی‌فریم داخل ComponentBorder با ارتفاع وابسته به viewport"],
        [Keys.category.components.fetch.iframe.examples.fixedHeight.name, "ارتفاع ثابت"],
        [Keys.category.components.fetch.iframe.examples.fixedHeight.description, "آی‌فریم با ارتفاع ثابت پیکربندی‌شده"],
        [Keys.category.components.layout.name, "چیدمان"],
        [Keys.category.components.layout.description, "چیدمان ردیفی Bootstrap برای محتوای ثابت یا واکنشی با عرض ستون قابل تنظیم"],
        [Keys.category.components.layout.groups.layout.name, "چیدمان"],
        [Keys.category.components.layout.groups.layout.description, "تنظیم عرض ستون و ساختار چیدمان"],
        [Keys.category.components.layout.props.col.name, "عرض ستون"],
        [Keys.category.components.layout.props.col.description, "اعمال عرض Bootstrap از col-1 تا col-12 به همه محتواها یا انتخاب CUSTOM برای تعیین عرض هر مورد"],
        [Keys.category.components.layout.props.layoutClass.name, "کلاس‌های چیدمان"],
        [Keys.category.components.layout.props.layoutClass.description, "کلاس‌هایی که به بخش محتوای چیدمان اعمال می‌شوند"],
        [Keys.category.components.layout.props.layoutStyles.name, "استایل‌های چیدمان"],
        [Keys.category.components.layout.props.layoutStyles.description, "استایل‌هایی که به بخش محتوای چیدمان اعمال می‌شوند"],
        [Keys.category.components.layout.props.layoutContent.name, "محتوای چیدمان"],
        [Keys.category.components.layout.props.layoutContent.description, "فهرست موارد شامل content و col و class و styles؛ اگر null باشد، محتوای فرزند نمایش داده می‌شود"],
        [Keys.category.components.layout.schemas.layout.name, "بخش چیدمان"],
        [Keys.category.components.layout.schemas.layout.description, "بخش wrapper که محتوا را نمایش می‌دهد"],
        [Keys.category.components.layout.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.layout.examples.default.description, "نمایش متن با کلاس و استایل سفارشی"],
        [Keys.category.components.layout.examples.slottedContent.name, "محتوای فرزند"],
        [Keys.category.components.layout.examples.slottedContent.description, "نمایش callback محتوای فرزند هنگام null بودن prop_layoutContent"],
        [Keys.category.components.layout.examples.reactiveContent.name, "محتوای واکنشی"],
        [Keys.category.components.layout.examples.reactiveContent.description, "به‌روزرسانی محتوای چیدمان از طریق Observable بدون ساخت مجدد کامپوننت"],
        [Keys.category.components.jsonTree.props.treeHorizontalScroll.name, "اسکرول افقی درخت"],
        [Keys.category.components.jsonTree.props.treeHorizontalScroll.description, "وقتی محتوای درخت از نمای موجود عریض‌تر باشد، اسکرول افقی فعال می‌شود."],
        [Keys.category.components.jsonTree.props.treeFillHeight.name, "پر کردن ارتفاع موجود"],
        [Keys.category.components.jsonTree.props.treeFillHeight.description, "درخت تمام ارتفاعی را که ظرف آن فراهم می‌کند پر می‌کند."],
        [Keys.category.components.buttonRound.name, "دکمهٔ گرد"],
        [Keys.category.components.buttonRound.description, "دکمهٔ عمودی با آیکون دایره‌ای و عنوان در زیر آن"],
        [Keys.category.components.buttonRound.props.btnTitle.name, "عنوان دکمه"],
        [Keys.category.components.buttonRound.props.btnTitle.description, "عنوانی که زیر آیکون دایره‌ای نمایش داده می‌شود"],
        [Keys.category.components.buttonRound.props.btnAriaLabel.name, "برچسب دسترس‌پذیری"],
        [Keys.category.components.buttonRound.props.btnAriaLabel.description, "نام دسترس‌پذیر جایگزین در صورت خالی بودن عنوان قابل‌مشاهده"],
        [Keys.category.components.buttonRound.props.btnIcon.name, "آیکون"],
        [Keys.category.components.buttonRound.props.btnIcon.description, "تعریف آیکونی که داخل بردر دایره‌ای نمایش داده می‌شود"],
        [Keys.category.components.buttonRound.props.btnDisabled.name, "غیرفعال"],
        [Keys.category.components.buttonRound.props.btnDisabled.description, "فعال‌سازی دکمه با ماوس و صفحه‌کلید را غیرفعال می‌کند"],
        [Keys.category.components.buttonRound.props.buttonPadding.name, "فاصلهٔ داخلی ظرف آیکون"],
        [Keys.category.components.buttonRound.props.buttonPadding.description, "مقدار فاصلهٔ داخلی پیرامون آیکون درون بردر دایره‌ای"],
        [Keys.category.components.buttonRound.props.btnIconBackgroundColor.name, "رنگ پس‌زمینهٔ آیکون"],
        [Keys.category.components.buttonRound.props.btnIconBackgroundColor.description, "رنگ پس‌زمینهٔ بخش دایره‌ای آیکون"],
        [Keys.category.components.buttonRound.props.btnIconBackgroundColorHover.name, "رنگ پس‌زمینهٔ آیکون هنگام هاور"],
        [Keys.category.components.buttonRound.props.btnIconBackgroundColorHover.description, "رنگ بخش دایره‌ای آیکون هنگام هاور"],
        [Keys.category.components.buttonRound.props.btnIconBorderColor.name, "رنگ حاشیهٔ آیکون"],
        [Keys.category.components.buttonRound.props.btnIconBorderColor.description, "رنگ حاشیهٔ ظرف دایره‌ای آیکون"],
        [Keys.category.components.buttonRound.props.btnIconBorderColorHover.name, "رنگ حاشیهٔ آیکون هنگام هاور"],
        [Keys.category.components.buttonRound.props.btnIconBorderColorHover.description, "رنگ حاشیهٔ دایره هنگام هاور؛ مقدار null رنگ عادی را حفظ می‌کند"],
        [Keys.category.components.buttonRound.props.btnIconColor.name, "رنگ آیکون"],
        [Keys.category.components.buttonRound.props.btnIconColor.description, "رنگ اصلی آیکون"],
        [Keys.category.components.buttonRound.props.btnTitleColor.name, "رنگ عنوان"],
        [Keys.category.components.buttonRound.props.btnTitleColor.description, "رنگ عنوان قابل‌مشاهده"],
        [Keys.category.components.buttonRound.props.btnTitleColorHover.name, "رنگ عنوان هنگام هاور"],
        [Keys.category.components.buttonRound.props.btnTitleColorHover.description, "رنگ عنوان هنگام هاور روی دکمه؛ مقدار null رنگ عادی را حفظ می‌کند"],
        [Keys.category.components.buttonRound.props.btnClass.name, "کلاس‌های دکمه"],
        [Keys.category.components.buttonRound.props.btnClass.description, "کلاس‌های CSS روی ریشهٔ دکمه"],
        [Keys.category.components.buttonRound.props.btnStyles.name, "استایل‌های دکمه"],
        [Keys.category.components.buttonRound.props.btnStyles.description, "استایل‌های درون‌خطی روی ریشهٔ دکمه"],
        [Keys.category.components.buttonRound.props.btnIconContainerClass.name, "کلاس‌های ظرف آیکون"],
        [Keys.category.components.buttonRound.props.btnIconContainerClass.description, "کلاس‌های CSS روی ComponentBorder دایره‌ای"],
        [Keys.category.components.buttonRound.props.btnIconContainerStyles.name, "استایل‌های ظرف آیکون"],
        [Keys.category.components.buttonRound.props.btnIconContainerStyles.description, "استایل‌های سفارشی ComponentBorder دایره‌ای"],
        [Keys.category.components.buttonRound.props.btnIconClass.name, "کلاس‌های آیکون"],
        [Keys.category.components.buttonRound.props.btnIconClass.description, "کلاس‌های CSS روی ComponentIcon"],
        [Keys.category.components.buttonRound.props.btnIconStyles.name, "استایل‌های آیکون"],
        [Keys.category.components.buttonRound.props.btnIconStyles.description, "استایل‌های سفارشی آیکون"],
        [Keys.category.components.buttonRound.props.btnTitleClass.name, "کلاس‌های عنوان"],
        [Keys.category.components.buttonRound.props.btnTitleClass.description, "کلاس‌های CSS روی عنوان"],
        [Keys.category.components.buttonRound.props.btnTitleStyles.name, "استایل‌های عنوان"],
        [Keys.category.components.buttonRound.props.btnTitleStyles.description, "استایل‌های سفارشی عنوان"],
        [Keys.category.components.buttonRound.schemas.button.name, "ریشهٔ دکمه"],
        [Keys.category.components.buttonRound.schemas.button.description, "دکمهٔ تعاملی و دسترس‌پذیر شامل آیکون و عنوان"],
        [Keys.category.components.buttonRound.schemas.icon.name, "آیکون دایره‌ای"],
        [Keys.category.components.buttonRound.schemas.icon.description, "ComponentBorder با شعاع ۱۰۰٪ که ComponentIcon را دربر می‌گیرد"],
        [Keys.category.components.buttonRound.schemas.title.name, "عنوان دکمه"],
        [Keys.category.components.buttonRound.schemas.title.description, "عنوان ضخیم در زیر آیکون دایره‌ای"],
        [Keys.category.components.buttonRound.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.buttonRound.examples.default.description, "دکمهٔ گرد با عنوان Set up و callback کلیک"],
        [Keys.category.components.buttonRound.examples.disabled.name, "غیرفعال"],
        [Keys.category.components.buttonRound.examples.disabled.description, "دکمهٔ گرد در حالت غیرفعال"],
        [Keys.category.components.buttonRound.examples.customColors.name, "رنگ‌های سفارشی"],
        [Keys.category.components.buttonRound.examples.customColors.description, "تغییر رنگ دایرهٔ آیکون و عنوان با رنگ‌های theme"],
        [Keys.category.components.buttonRound.examples.recyclerView.name, "چیدمان دکمه‌ها با RecyclerView"],
        [Keys.category.components.buttonRound.examples.recyclerView.description, "چیدن چند دکمهٔ گرد در فهرست افقیِ چندردیفی"],
                [Keys.category.components.pageNumber.name, "شماره صفحه"],
        [Keys.category.components.pageNumber.description, "نوار صفحه‌بندی با فلش‌های قبلی و بعدی و بازه‌ای از شماره‌های صفحه"],
        [Keys.category.components.pageNumber.props.size.name, "اندازه"],
        [Keys.category.components.pageNumber.props.size.description, "ارتفاع و اندازه‌ی فونت نوار صفحه‌بندی را کنترل می‌کند"],
        [Keys.category.components.pageNumber.props.pageSelected.name, "صفحه‌ی انتخاب‌شده"],
        [Keys.category.components.pageNumber.props.pageSelected.description, "شماره‌ی صفحه‌ی فعال (از ۱)"],
        [Keys.category.components.pageNumber.props.pageTotal.name, "تعداد کل صفحات"],
        [Keys.category.components.pageNumber.props.pageTotal.description, "تعداد کل صفحات موجود"],
        [Keys.category.components.pageNumber.props.pageGap.name, "فاصله‌ی صفحه‌ها"],
        [Keys.category.components.pageNumber.props.pageGap.description, "تعداد صفحه‌های نمایش‌داده‌شده قبل و بعد از صفحه‌ی انتخاب‌شده"],
        [Keys.category.components.pageNumber.props.backgroundColorForm.name, "پس‌زمینه‌ی فرم"],
        [Keys.category.components.pageNumber.props.backgroundColorForm.description, "رنگ پس‌زمینه‌ی محفظه‌ی صفحه‌بندی"],
        [Keys.category.components.pageNumber.props.backgroundColorUnSelected.name, "پس‌زمینه‌ی انتخاب‌نشده (بالا)"],
        [Keys.category.components.pageNumber.props.backgroundColorUnSelected.description, "رنگ بالای گرادیان صفحه‌ی انتخاب‌نشده"],
        [Keys.category.components.pageNumber.props.backgroundColorUnSelected2.name, "پس‌زمینه‌ی انتخاب‌نشده (پایین)"],
        [Keys.category.components.pageNumber.props.backgroundColorUnSelected2.description, "رنگ پایین گرادیان صفحه‌ی انتخاب‌نشده"],
        [Keys.category.components.pageNumber.props.backgroundColorSelected.name, "پس‌زمینه‌ی انتخاب‌شده (بالا)"],
        [Keys.category.components.pageNumber.props.backgroundColorSelected.description, "رنگ بالای گرادیان صفحه‌ی انتخاب‌شده"],
        [Keys.category.components.pageNumber.props.backgroundColorSelected2.name, "پس‌زمینه‌ی انتخاب‌شده (پایین)"],
        [Keys.category.components.pageNumber.props.backgroundColorSelected2.description, "رنگ پایین گرادیان صفحه‌ی انتخاب‌شده"],
        [Keys.category.components.pageNumber.props.colorUnSelected.name, "رنگ متن انتخاب‌نشده"],
        [Keys.category.components.pageNumber.props.colorUnSelected.description, "رنگ متن شماره‌های انتخاب‌نشده"],
        [Keys.category.components.pageNumber.props.colorSelected.name, "رنگ متن انتخاب‌شده"],
        [Keys.category.components.pageNumber.props.colorSelected.description, "رنگ متن شماره‌ی انتخاب‌شده"],
        [Keys.category.components.pageNumber.props.colorIcon.name, "رنگ آیکون"],
        [Keys.category.components.pageNumber.props.colorIcon.description, "رنگ خط فلش‌های قبلی و بعدی"],
        [Keys.category.components.pageNumber.props.backgroundColorIcon.name, "پس‌زمینه‌ی فلش (بالا)"],
        [Keys.category.components.pageNumber.props.backgroundColorIcon.description, "رنگ بالای گرادیان دکمه‌ی فلش"],
        [Keys.category.components.pageNumber.props.backgroundColorIcon2.name, "پس‌زمینه‌ی فلش (پایین)"],
        [Keys.category.components.pageNumber.props.backgroundColorIcon2.description, "رنگ پایین گرادیان دکمه‌ی فلش"],
        [Keys.category.components.pageNumber.schemas.root.name, "ریشه"],
        [Keys.category.components.pageNumber.schemas.root.description, "محفظه‌ی بیرونی کامپوننت"],
        [Keys.category.components.pageNumber.schemas.form.name, "فرم"],
        [Keys.category.components.pageNumber.schemas.form.description, "محفظه‌ی نوار صفحه‌بندی"],
        [Keys.category.components.pageNumber.schemas.prev.name, "قبلی"],
        [Keys.category.components.pageNumber.schemas.prev.description, "فلش صفحه‌ی قبلی"],
        [Keys.category.components.pageNumber.schemas.numbers.name, "شماره‌ها"],
        [Keys.category.components.pageNumber.schemas.numbers.description, "دکمه‌های شماره‌ی صفحه‌ی قابل مشاهده"],
        [Keys.category.components.pageNumber.schemas.next.name, "بعدی"],
        [Keys.category.components.pageNumber.schemas.next.description, "فلش صفحه‌ی بعدی"],
        [Keys.category.components.pageNumber.methods.changePage.name, "تغییر صفحه"],
        [Keys.category.components.pageNumber.methods.changePage.description, "پس از انتخاب صفحه، با شماره‌ی صفحه‌ی جدید فراخوانی می‌شود"],
        [Keys.category.components.pageNumber.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.pageNumber.examples.default.description, "نوار صفحه‌بندی با صفحه‌ی انتخاب‌شده و بازه‌ی کامل"],
        [Keys.category.components.pageNumber.examples.fewPages.name, "صفحات کم"],
        [Keys.category.components.pageNumber.examples.fewPages.description, "نوار صفحه‌بندی با تنها سه صفحه"],
        [Keys.category.components.pageNumber.examples.customColors.name, "رنگ‌های سفارشی"],
        [Keys.category.components.pageNumber.examples.customColors.description, "نوار صفحه‌بندی با رنگ‌های سفارشی صفحه‌ی انتخاب‌شده"],
        [Keys.category.components.pageNumber.examples.rtl.name, "راست‌به‌چپ"],
        [Keys.category.components.pageNumber.examples.rtl.description, "نوار صفحه‌بندی راست‌به‌چپ"],
        [Keys.category.components.pageNumber.examples.reactive.name, "واکنش‌گرا"],
        [Keys.category.components.pageNumber.examples.reactive.description, "نوار صفحه‌بندی مبتنی بر مقدار صفحه‌ی قابل مشاهده"],
        [Keys.category.components.pageData.name, "داده‌ی صفحه"],
        [Keys.category.components.pageData.description, "خلاصه‌ی متنی بازه‌ی قابل مشاهده و تعداد کل رکوردها"],
        [Keys.category.components.pageData.props.size.name, "اندازه"],
        [Keys.category.components.pageData.props.size.description, "ارتفاع و اندازه‌ی فونت خلاصه را کنترل می‌کند"],
        [Keys.category.components.pageData.props.fromData.name, "از"],
        [Keys.category.components.pageData.props.fromData.description, "شماره‌ی اولین رکورد نمایش‌داده‌شده در صفحه‌ی جاری"],
        [Keys.category.components.pageData.props.toData.name, "تا"],
        [Keys.category.components.pageData.props.toData.description, "شماره‌ی آخرین رکورد نمایش‌داده‌شده در صفحه‌ی جاری"],
        [Keys.category.components.pageData.props.totalData.name, "کل"],
        [Keys.category.components.pageData.props.totalData.description, "تعداد کل رکوردها"],
        [Keys.category.components.pageData.props.colorDescription.name, "رنگ توضیحات"],
        [Keys.category.components.pageData.props.colorDescription.description, "رنگ کلمات رابط و جداکننده‌ها"],
        [Keys.category.components.pageData.props.colorData.name, "رنگ داده"],
        [Keys.category.components.pageData.props.colorData.description, "رنگ مقادیر عددی"],
        [Keys.category.components.pageData.props.langSelected.name, "زبان"],
        [Keys.category.components.pageData.props.langSelected.description, "زبان برچسب‌های خلاصه؛ به‌صورت پیش‌فرض از جهت صفحه گرفته می‌شود"],
        [Keys.category.components.pageData.props.langs.name, "برچسب‌های زبان"],
        [Keys.category.components.pageData.props.langs.description, "مجموعه‌ی برچسب‌ها به ازای هر زبان شامل fromPage، toPage و totalPage"],
        [Keys.category.components.pageData.schemas.root.name, "ریشه"],
        [Keys.category.components.pageData.schemas.root.description, "محفظه‌ی بیرونی کامپوننت"],
        [Keys.category.components.pageData.schemas.range.name, "بازه"],
        [Keys.category.components.pageData.schemas.range.description, "بخش از-تا در خلاصه"],
        [Keys.category.components.pageData.schemas.total.name, "کل"],
        [Keys.category.components.pageData.schemas.total.description, "بخش تعداد کل رکوردها"],
        [Keys.category.components.pageData.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.pageData.examples.default.description, "خلاصه‌ی انگلیسی بازه‌ی قابل مشاهده و کل"],
        [Keys.category.components.pageData.examples.persian.name, "فارسی"],
        [Keys.category.components.pageData.examples.persian.description, "خلاصه‌ی فارسی با مجموعه‌ی برچسب fa"],
        [Keys.category.components.pageData.examples.customColors.name, "رنگ‌های سفارشی"],
        [Keys.category.components.pageData.examples.customColors.description, "خلاصه با رنگ‌های سفارشی توضیحات و داده"],
        [Keys.category.components.pageData.examples.reactive.name, "واکنش‌گرا"],
        [Keys.category.components.pageData.examples.reactive.description, "خلاصه‌ی مبتنی بر مقدار کل قابل مشاهده"],
        [Keys.category.components.stepper.name, "گام‌شمار"],
        [Keys.category.components.stepper.description, "نمایشگر عمودی مراحل با وضعیت‌های جاری، تکمیل‌شده، در انتظار و خطا"],
        [Keys.category.components.stepper.props.steps.name, "مراحل"],
        [Keys.category.components.stepper.props.steps.description, "فهرست مرتب مراحل شامل نام، عنوان، توضیح اختیاری، بدنه، پیام، خطا، وضعیت و شرط"],
        [Keys.category.components.stepper.props.current.name, "مرحلهٔ جاری"],
        [Keys.category.components.stepper.props.current.description, "شمارهٔ یک‌مبنای مرحلهٔ فعال"],
        [Keys.category.components.stepper.props.params.name, "پارامترهای مراحل"],
        [Keys.category.components.stepper.props.params.description, "مقادیری که به توابع شرط هر مرحله داده می‌شود"],
        [Keys.category.components.stepper.props.size.name, "اندازه"],
        [Keys.category.components.stepper.props.size.description, "اندازهٔ دایرهٔ مرحله، فاصله‌ها و اندازهٔ قلم را کنترل می‌کند"],
        [Keys.category.components.stepper.props.clickable.name, "قابل کلیک"],
        [Keys.category.components.stepper.props.clickable.description, "در حالت completed بازگشت به مراحل طی‌شده با کلیک روی عنوان یا دایره فعال است؛ true همهٔ مراحل و false هیچ مرحله‌ای را قابل کلیک می‌کند"],
        [Keys.category.components.stepper.props.showBody.name, "نمایش بدنه"],
        [Keys.category.components.stepper.props.showBody.description, "بدنهٔ مراحل جاری و تکمیل‌شده را نمایش می‌دهد"],
        [Keys.category.components.stepper.props.selectedBackground.name, "پس‌زمینهٔ انتخاب‌شده"],
        [Keys.category.components.stepper.props.selectedBackground.description, "رنگ پس‌زمینهٔ دایره و خط مراحل جاری و تکمیل‌شده"],
        [Keys.category.components.stepper.props.unselectedBackground.name, "پس‌زمینهٔ انتخاب‌نشده"],
        [Keys.category.components.stepper.props.unselectedBackground.description, "رنگ پس‌زمینهٔ دایره و خط مراحل در انتظار"],
        [Keys.category.components.stepper.props.selectedColor.name, "رنگ متن انتخاب‌شده"],
        [Keys.category.components.stepper.props.selectedColor.description, "رنگ عدد و علامت تیک داخل دایرهٔ مراحل جاری و تکمیل‌شده"],
        [Keys.category.components.stepper.props.unselectedColor.name, "رنگ متن انتخاب‌نشده"],
        [Keys.category.components.stepper.props.unselectedColor.description, "رنگ شماره و توضیح مراحل در انتظار"],
        [Keys.category.components.stepper.props.errorBackground.name, "رنگ خطا"],
        [Keys.category.components.stepper.props.errorBackground.description, "رنگ دایره، عنوان و پیام مرحلهٔ دارای خطا"],
        [Keys.category.components.stepper.props.class.name, "کلاس‌های ریشه"],
        [Keys.category.components.stepper.props.class.description, "کلاس‌های اضافی روی ریشهٔ گام‌شمار"],
        [Keys.category.components.stepper.props.styles.name, "استایل‌های ریشه"],
        [Keys.category.components.stepper.props.styles.description, "استایل‌های درون‌خطی روی ریشهٔ گام‌شمار"],
        [Keys.category.components.stepper.schemas.root.name, "ریشه"],
        [Keys.category.components.stepper.schemas.root.description, "پوشش بیرونی گام‌شمار"],
        [Keys.category.components.stepper.schemas.list.name, "فهرست"],
        [Keys.category.components.stepper.schemas.list.description, "ظرف نگه‌دارندهٔ همهٔ مراحل"],
        [Keys.category.components.stepper.schemas.item.name, "آیتم"],
        [Keys.category.components.stepper.schemas.item.description, "یک ردیف مرحله"],
        [Keys.category.components.stepper.schemas.rail.name, "ریل"],
        [Keys.category.components.stepper.schemas.rail.description, "ستون دایرهٔ شماره و خط اتصال"],
        [Keys.category.components.stepper.schemas.number.name, "شماره"],
        [Keys.category.components.stepper.schemas.number.description, "شمارهٔ مرحله یا علامت تکمیل"],
        [Keys.category.components.stepper.schemas.connector.name, "اتصال"],
        [Keys.category.components.stepper.schemas.connector.description, "خط بین دو مرحله"],
        [Keys.category.components.stepper.schemas.content.name, "محتوا"],
        [Keys.category.components.stepper.schemas.content.description, "عنوان، بدنه و پیام مرحله"],
        [Keys.category.components.stepper.schemas.header.name, "سربرگ"],
        [Keys.category.components.stepper.schemas.header.description, "ناحیهٔ عنوان قابل کلیک مرحله"],
        [Keys.category.components.stepper.schemas.title.name, "عنوان"],
        [Keys.category.components.stepper.schemas.title.description, "عنوان مرحله"],
        [Keys.category.components.stepper.schemas.description.name, "توضیح"],
        [Keys.category.components.stepper.schemas.description.description, "توضیح اختیاری مرحله"],
        [Keys.category.components.stepper.schemas.body.name, "بدنه"],
        [Keys.category.components.stepper.schemas.body.description, "محتوای نمایش‌داده‌شده برای مراحل جاری و تکمیل‌شده"],
        [Keys.category.components.stepper.schemas.message.name, "پیام"],
        [Keys.category.components.stepper.schemas.message.description, "متن هشدار یا خطای متصل به مرحله"],
        [Keys.category.components.stepper.methods.change.name, "تغییر مرحله"],
        [Keys.category.components.stepper.methods.change.description, "هنگام تغییر مرحلهٔ جاری با متدهای کمکی یا کلیک فراخوانی می‌شود"],
        [Keys.category.components.stepper.methods.click.name, "کلیک مرحله"],
        [Keys.category.components.stepper.methods.click.description, "هنگام کلیک روی سربرگ مرحلهٔ قابل کلیک فراخوانی می‌شود"],
        [Keys.category.components.stepper.texts.completed, "تکمیل‌شده"],
        [Keys.category.components.stepper.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.stepper.examples.default.description, "سه مرحله با مرحلهٔ دوم فعال"],
        [Keys.category.components.stepper.examples.clickable.name, "قابل کلیک"],
        [Keys.category.components.stepper.examples.clickable.description, "کلیک روی سربرگ هر مرحله آن را جاری می‌کند"],
        [Keys.category.components.stepper.examples.withBody.name, "همراه با بدنه"],
        [Keys.category.components.stepper.examples.withBody.description, "مراحل جاری و تکمیل‌شده محتوای سفارشی نشان می‌دهند"],
        [Keys.category.components.stepper.examples.withError.name, "همراه با خطا"],
        [Keys.category.components.stepper.examples.withError.description, "مرحلهٔ بعدی در انتظار، خطای اعتبارسنجی نشان می‌دهد"],
        [Keys.category.components.stepper.examples.reactive.name, "واکنش‌گرا"],
        [Keys.category.components.stepper.examples.reactive.description, "مرحلهٔ جاری با یک مقدار قابل مشاهده کنترل می‌شود"],
        [Keys.category.components.stepper.examples.customColors.name, "رنگ‌های سفارشی"],
        [Keys.category.components.stepper.examples.customColors.description, "گام‌شمار با رنگ‌های سفارشی انتخاب‌شده، انتخاب‌نشده و خطا"],
        [Keys.category.components.progressStepper.name, "گام‌شمار پیشرفت درخواست"],
        [Keys.category.components.progressStepper.description, "اجرای ترتیبی درخواست‌های چندمرحله‌ای و نمایش وضعیت هر درخواست"],
        [Keys.category.components.progressStepper.props.steps.name, "مراحل درخواست"],
        [Keys.category.components.progressStepper.props.steps.description, "مراحل دارای نشانی درخواست، شرط پاسخ، تعداد تلاش و توضیح اختیاری"],
        [Keys.category.components.progressStepper.props.params.name, "پارامترهای درخواست"],
        [Keys.category.components.progressStepper.props.params.description, "داده‌های فرم ارسالی به هر مرحله؛ پاسخ موفق مقادیر کلیدهای موجود را به‌روزرسانی می‌کند"],
        [Keys.category.components.progressStepper.props.size.name, "اندازه"],
        [Keys.category.components.progressStepper.props.size.description, "اندازهٔ نشانگرها و قلم مراحل"],
        [Keys.category.components.progressStepper.props.direction.name, "جهت چیدمان"],
        [Keys.category.components.progressStepper.props.direction.description, "چیدمان مراحل را افقی یا عمودی می‌کند"],
        [Keys.category.components.progressStepper.props.autoStart.name, "شروع خودکار"],
        [Keys.category.components.progressStepper.props.autoStart.description, "اجرای مراحل را بلافاصله پس از ساخت کامپوننت آغاز می‌کند"],
        [Keys.category.components.progressStepper.props.colorInit.name, "رنگ مراحل در انتظار"],
        [Keys.category.components.progressStepper.props.colorInit.description, "رنگ مرحله‌ای که هنوز درخواستش اجرا نشده است"],
        [Keys.category.components.progressStepper.props.colorProgress.name, "رنگ مرحلهٔ در حال اجرا"],
        [Keys.category.components.progressStepper.props.colorProgress.description, "رنگ نشانگر مرحله‌ای که درخواستش در حال اجرا است"],
        [Keys.category.components.progressStepper.props.colorFailed.name, "رنگ مرحلهٔ ناموفق"],
        [Keys.category.components.progressStepper.props.colorFailed.description, "رنگ نشانگر و عنوان مرحله‌ای که شرط پاسخ آن برقرار نشده است"],
        [Keys.category.components.progressStepper.props.colorSuccess.name, "رنگ مرحلهٔ موفق"],
        [Keys.category.components.progressStepper.props.colorSuccess.description, "رنگ نشانگر و اتصال مراحل موفق"],
        [Keys.category.components.progressStepper.props.class.name, "کلاس‌های ریشه"],
        [Keys.category.components.progressStepper.props.class.description, "کلاس‌های اضافی روی ریشهٔ گام‌شمار"],
        [Keys.category.components.progressStepper.props.styles.name, "استایل‌های ریشه"],
        [Keys.category.components.progressStepper.props.styles.description, "استایل‌های درون‌خطی روی ریشهٔ گام‌شمار"],
        [Keys.category.components.progressStepper.schemas.root.name, "ریشه"],
        [Keys.category.components.progressStepper.schemas.root.description, "پوشش بیرونی نشانگر پیشرفت مراحل"],
        [Keys.category.components.progressStepper.schemas.list.name, "فهرست مراحل"],
        [Keys.category.components.progressStepper.schemas.list.description, "ظرف افقی مراحل درخواست"],
        [Keys.category.components.progressStepper.schemas.item.name, "مرحله"],
        [Keys.category.components.progressStepper.schemas.item.description, "یک مرحله از زنجیرهٔ درخواست"],
        [Keys.category.components.progressStepper.schemas.indicator.name, "نشانگر وضعیت"],
        [Keys.category.components.progressStepper.schemas.indicator.description, "شماره، چرخان، ضربدر یا تیک وضعیت مرحله"],
        [Keys.category.components.progressStepper.schemas.title.name, "عنوان"],
        [Keys.category.components.progressStepper.schemas.title.description, "عنوان نمایشی مرحله"],
        [Keys.category.components.progressStepper.schemas.connector.name, "خط اتصال"],
        [Keys.category.components.progressStepper.schemas.connector.description, "خط اتصال نشانگرهای دو مرحلهٔ متوالی"],
        [Keys.category.components.progressStepper.schemas.description.name, "توضیح"],
        [Keys.category.components.progressStepper.schemas.description.description, "توضیح اختیاری مرحله"],
        [Keys.category.components.progressStepper.methods.start.name, "شروع زنجیره"],
        [Keys.category.components.progressStepper.methods.start.description, "هنگام آغاز اجرای زنجیرهٔ درخواست‌ها فراخوانی می‌شود"],
        [Keys.category.components.progressStepper.methods.stepStart.name, "شروع مرحله"],
        [Keys.category.components.progressStepper.methods.stepStart.description, "پیش از هر تلاش برای ارسال درخواست یک مرحله فراخوانی می‌شود"],
        [Keys.category.components.progressStepper.methods.stepSuccess.name, "موفقیت مرحله"],
        [Keys.category.components.progressStepper.methods.stepSuccess.description, "وقتی شرط پاسخ مرحله برقرار شود فراخوانی می‌شود"],
        [Keys.category.components.progressStepper.methods.stepFailure.name, "ناموفق بودن مرحله"],
        [Keys.category.components.progressStepper.methods.stepFailure.description, "پس از پایان تلاش‌ها و ناموفق ماندن شرط پاسخ فراخوانی می‌شود"],
        [Keys.category.components.progressStepper.methods.complete.name, "پایان زنجیره"],
        [Keys.category.components.progressStepper.methods.complete.description, "پس از موفقیت همهٔ مراحل یا شکست زنجیره فراخوانی می‌شود"],
        [Keys.category.components.progressStepper.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.progressStepper.examples.default.description, "نمایش مرحلهٔ موفق، در حال اجرا و در انتظار بدون ارسال درخواست"],
        [Keys.category.components.progressStepper.examples.statuses.name, "وضعیت‌ها"],
        [Keys.category.components.progressStepper.examples.statuses.description, "نمایش هم‌زمان وضعیت‌های در انتظار، در حال اجرا، ناموفق و موفق"],
        [Keys.category.components.progressStepper.examples.vertical.name, "چیدمان عمودی"],
        [Keys.category.components.progressStepper.examples.vertical.description, "نمایش مراحل در یک ستون با نشانگرهای وسط‌چین و خط اتصال عمودی"],
[Keys.category.components.titleMagnific.name, "عنوان تزئینی"],
        [Keys.category.components.titleMagnific.description, "بنر عنوان تزئینی با آیکون، جزئیات SVG و پشتیبانی از جهت نوشتار"],
        [Keys.category.components.titleMagnific.props.title.name, "عنوان"],
        [Keys.category.components.titleMagnific.props.title.description, "متنی که در بخش روشن عنوان نمایش داده می‌شود"],
        [Keys.category.components.titleMagnific.props.icon.name, "آیکون لوگو"],
        [Keys.category.components.titleMagnific.props.icon.description, "آیکون اختیاری در بخش رنگی لوگو"],
        [Keys.category.components.titleMagnific.props.direction.name, "جهت"],
        [Keys.category.components.titleMagnific.props.direction.description, "پیروی از جهت صفحه یا تعیین صریح LTR و RTL"],
        [Keys.category.components.titleMagnific.props.paddingHeight.name, "فاصلهٔ عمودی"],
        [Keys.category.components.titleMagnific.props.paddingHeight.description, "فاصلهٔ بالا و پایین محتوای بنر؛ ارتفاع بنر بر اساس بزرگ‌ترِ متن و آیکون به‌علاوهٔ این فاصله محاسبه می‌شود"],
        [Keys.category.components.titleMagnific.props.svgAngle.name, "زاویهٔ شکست SVG"],
        [Keys.category.components.titleMagnific.props.svgAngle.description, "زاویهٔ برش‌های مورب SVG را بر حسب درجه کنترل می‌کند؛ مقدار کمتر، برش‌ها را کم‌شیب‌تر می‌کند"],
        [Keys.category.components.titleMagnific.props.description.name, "توضیحات"],
        [Keys.category.components.titleMagnific.props.description.description, "متن اختیاری که در پنلی مورب زیر بنر عنوان نمایش داده می‌شود"],
        [Keys.category.components.titleMagnific.props.descriptionWidth.name, "عرض توضیحات"],
        [Keys.category.components.titleMagnific.props.descriptionWidth.description, "عرض پنل توضیحات؛ مقدار پیش‌فرض نصف عرض کامپوننت است"],
        [Keys.category.components.titleMagnific.props.descriptionBackgroundColor.name, "پس‌زمینهٔ توضیحات"],
        [Keys.category.components.titleMagnific.props.descriptionBackgroundColor.description, "رنگ پس‌زمینهٔ پنل توضیحات"],
        [Keys.category.components.titleMagnific.props.descriptionColor.name, "رنگ متن توضیحات"],
        [Keys.category.components.titleMagnific.props.descriptionColor.description, "رنگ متن داخل پنل توضیحات"],
        [Keys.category.components.titleMagnific.props.logoBackgroundColor.name, "پس‌زمینهٔ لوگو"],
        [Keys.category.components.titleMagnific.props.logoBackgroundColor.description, "رنگ پس‌زمینهٔ بخش لوگو و جزئیات SVG"],
        [Keys.category.components.titleMagnific.props.titleBackgroundColor.name, "پس‌زمینهٔ عنوان"],
        [Keys.category.components.titleMagnific.props.titleBackgroundColor.description, "رنگ پس‌زمینهٔ بخش عنوان"],
        [Keys.category.components.titleMagnific.props.titleColor.name, "رنگ عنوان"],
        [Keys.category.components.titleMagnific.props.titleColor.description, "رنگ متن عنوان"],
        [Keys.category.components.titleMagnific.props.iconColor.name, "رنگ آیکون"],
        [Keys.category.components.titleMagnific.props.iconColor.description, "رنگ پیش‌زمینهٔ آیکون لوگو"],
        [Keys.category.components.titleMagnific.props.iconClass.name, "کلاس‌های آیکون"],
        [Keys.category.components.titleMagnific.props.iconClass.description, "کلاس‌های CSS آیکون لوگو"],
        [Keys.category.components.titleMagnific.props.iconStyles.name, "استایل‌های آیکون"],
        [Keys.category.components.titleMagnific.props.iconStyles.description, "استایل‌های درون‌خطی آیکون لوگو"],
        [Keys.category.components.titleMagnific.props.titleClass.name, "کلاس‌های عنوان"],
        [Keys.category.components.titleMagnific.props.titleClass.description, "کلاس‌های CSS متن عنوان"],
        [Keys.category.components.titleMagnific.props.titleStyles.name, "استایل‌های عنوان"],
        [Keys.category.components.titleMagnific.props.titleStyles.description, "استایل‌های درون‌خطی متن عنوان"],
        [Keys.category.components.titleMagnific.schemas.banner.name, "بنر"],
        [Keys.category.components.titleMagnific.schemas.banner.description, "ریشهٔ واکنش‌گرای بنر با محتوای هماهنگ با جهت"],
        [Keys.category.components.titleMagnific.schemas.svg.name, "SVG تزئینی"],
        [Keys.category.components.titleMagnific.schemas.svg.description, "صفحه‌ها و جزئیات SVG آینه‌شده در پس‌زمینهٔ بنر"],
        [Keys.category.components.titleMagnific.schemas.description.name, "پنل توضیحات"],
        [Keys.category.components.titleMagnific.schemas.description.description, "پنل توضیحات اختیاری که لبه‌های مورب آن از زاویهٔ تنظیم‌شدهٔ SVG پیروی می‌کنند"],
        [Keys.category.components.titleMagnific.schemas.logo.name, "بخش لوگو"],
        [Keys.category.components.titleMagnific.schemas.logo.description, "بخش رنگی شامل ComponentIcon اختیاری"],
        [Keys.category.components.titleMagnific.schemas.title.name, "بخش عنوان"],
        [Keys.category.components.titleMagnific.schemas.title.description, "متن خوانای عنوان که با عنصر ضخیم نمایش داده می‌شود"],
        [Keys.category.components.titleMagnific.examples.default.name, "پیش‌فرض"],
        [Keys.category.components.titleMagnific.examples.default.description, "پیروی از جهت تنظیم‌شده و استفاده از آیکون سایت"],
        [Keys.category.components.titleMagnific.examples.explicitRtl.name, "RTL صریح"],
        [Keys.category.components.titleMagnific.examples.explicitRtl.description, "تنظیم اجباری جهت RTL مستقل از جهت فعلی صفحه"],
        [Keys.category.components.titleMagnific.examples.customColors.name, "رنگ‌های سفارشی"],
        [Keys.category.components.titleMagnific.examples.customColors.description, "استفاده از درجه‌های جایگزین رنگ برای بخش لوگو و عنوان"],
        [Keys.category.components.titleMagnific.examples.customAngle.name, "زاویهٔ سفارشی SVG"],
        [Keys.category.components.titleMagnific.examples.customAngle.description, "استفاده از زاویهٔ ۱۰ درجه برای برش‌های کم‌شیب‌تر SVG"],
        [Keys.category.components.titleMagnific.examples.description.name, "پنل توضیحات"],
        [Keys.category.components.titleMagnific.examples.description.description, "نمایش متن توضیحات در پنلی رنگی با لبه‌های مورب هماهنگ"],
        [Keys.category.icons.moduleIconGroups.name, "گروه‌ها"],
        [Keys.category.icons.moduleIconGroups.description, "آیکون‌های گروه‌های ماژول پروژهٔ Diagram Relations"],
        [Keys.category.icons.moduleIconModules.name, "ماژول‌ها"],
        [Keys.category.icons.moduleIconModules.description, "آیکون‌های ماژول‌های پروژهٔ Diagram Relations"],
]);
