import {CreateTranslationKey} from "@/util_brands";

const field = () => ({name: CreateTranslationKey(), description: CreateTranslationKey()});
export const Keys = {
    name: CreateTranslationKey(), description: CreateTranslationKey(),
    columns: field(), data: field(), editors: field(), readOnly: field(), allowAdd: field(), allowDelete: field(), hasBtnAdd: field(), hasOptionDelete: field(),
    cellChange: CreateTranslationKey(), dataChange: CreateTranslationKey(), rowAdd: CreateTranslationKey(), rowDelete: CreateTranslationKey(), rowOption: CreateTranslationKey(),
    add: CreateTranslationKey(), remove: CreateTranslationKey(), required: CreateTranslationKey(), min: CreateTranslationKey(), max: CreateTranslationKey(),
    removeConfirm: CreateTranslationKey(), cancel: CreateTranslationKey(),
};
export const En = [
    [Keys.name, "Editable table"], [Keys.description, "Collect typed data with inline cell editors"],
    [Keys.columns.name, "Columns"], [Keys.columns.description, "Serializable editable column definitions"],
    [Keys.data.name, "Data"], [Keys.data.description, "Rows with unique, stable string IDs"],
    [Keys.editors.name, "Editors"], [Keys.editors.description, "Custom editor factories keyed by column type"],
    [Keys.readOnly.name, "Read only"], [Keys.readOnly.description, "Disable editing and row operations"],
    [Keys.allowAdd.name, "Allow add"], [Keys.allowAdd.description, "Show the add row action"],
    [Keys.allowDelete.name, "Allow delete"], [Keys.allowDelete.description, "Show row delete actions"],
    [Keys.hasBtnAdd.name, "Show add button"], [Keys.hasBtnAdd.description, "Whether to render the add row button"],
    [Keys.hasOptionDelete.name, "Show delete option"], [Keys.hasOptionDelete.description, "Whether to render the row delete option"],
    [Keys.cellChange, "A cell value changed"], [Keys.dataChange, "The table data changed"],
    [Keys.rowAdd, "A row was added"], [Keys.rowDelete, "A row was deleted"],
    [Keys.rowOption, "A row option was selected"],
    [Keys.add, "Add row"], [Keys.remove, "Delete row"], [Keys.required, "Required"], [Keys.min, "Minimum"], [Keys.max, "Maximum"],
    [Keys.removeConfirm, "Are you sure you want to delete this row?"], [Keys.cancel, "Cancel"],
] as const;
export const Fa = [
    [Keys.name, "جدول ورود داده"], [Keys.description, "دریافت داده با ورودی‌های قابل ویرایش در سلول‌ها"],
    [Keys.columns.name, "ستون‌ها"], [Keys.columns.description, "تعریف JSON‌پذیر ستون‌های قابل ویرایش"],
    [Keys.data.name, "داده‌ها"], [Keys.data.description, "ردیف‌ها با شناسهٔ متنی یکتا و پایدار"],
    [Keys.editors.name, "ویرایشگرها"], [Keys.editors.description, "سازنده‌های ورودی سفارشی بر اساس نوع ستون"],
    [Keys.readOnly.name, "فقط‌خواندنی"], [Keys.readOnly.description, "غیرفعال‌کردن ویرایش و عملیات ردیف‌ها"],
    [Keys.allowAdd.name, "اجازهٔ افزودن"], [Keys.allowAdd.description, "نمایش دکمهٔ افزودن ردیف"],
    [Keys.allowDelete.name, "اجازهٔ حذف"], [Keys.allowDelete.description, "نمایش دکمهٔ حذف ردیف"],
    [Keys.hasBtnAdd.name, "نمایش دکمهٔ افزودن"], [Keys.hasBtnAdd.description, "تعیین می‌کند دکمهٔ افزودن ردیف رندر شود یا نه"],
    [Keys.hasOptionDelete.name, "نمایش گزینهٔ حذف"], [Keys.hasOptionDelete.description, "تعیین می‌کند گزینهٔ حذف ردیف رندر شود یا نه"],
    [Keys.cellChange, "مقدار سلول تغییر کرد"], [Keys.dataChange, "داده‌های جدول تغییر کرد"],
    [Keys.rowAdd, "ردیفی افزوده شد"], [Keys.rowDelete, "ردیفی حذف شد"],
    [Keys.rowOption, "گزینهٔ ردیف انتخاب شد"],
    [Keys.add, "افزودن ردیف"], [Keys.remove, "حذف ردیف"], [Keys.required, "الزامی است"], [Keys.min, "حداقل"], [Keys.max, "حداکثر"],
    [Keys.removeConfirm, "آیا از حذف این ردیف مطمئن هستید؟"], [Keys.cancel, "انصراف"],
] as const;
