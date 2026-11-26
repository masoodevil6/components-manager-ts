# MCP برای مصرف‌کنندگان

بستهٔ `component-manager` یک فرمان MCP محلی و فقط‌خواندنی ارائه می‌کند. این MCP به AI host اجازه می‌دهد راهنماهای مصرف‌کننده، metadata کامپوننت‌ها و آیکون‌ها را جست‌وجو کند. این ابزار API اجرای برنامه یا factoryهای UI را اجرا نمی‌کند.

## پیش‌نیاز

- نسخه‌ای از `component-manager` که فرمان `component-manager-mcp` را شامل شود.
- Node.js نسخهٔ 20 یا بالاتر.
- یک MCP host با پشتیبانی از transport نوع stdio.
- اگر بسته از registry خصوصی Gitea نصب می‌شود، دسترسی npm همان محیط به registry.

مستندات و manifestهای لازم در خود بسته قرار می‌گیرند؛ برای خواندن آن‌ها MCP host به checkout مخزن فریم‌ورک نیاز ندارد.

## نصب در برنامه

نسخهٔ دارای MCP را در پروژه نصب کنید. آدرس registry و نسخه را مطابق تنظیمات پروژهٔ خود جایگزین کنید:

```powershell
npm install --save-dev component-manager@0.0.8 --registry=http://localhost:3000/api/packages/masoodevil6/npm/
```

برای یک registry خصوصی، احراز هویت npm را در تنظیمات کاربر یا CI انجام دهید؛ token را داخل فایل config پروژه یا کد منبع ثبت نکنید.

## اتصال MCP host

فرمان نصب‌شده را با stdio به MCP host معرفی کنید. قالب تنظیمات بین hostها تفاوت دارد؛ در نمونهٔ عمومی زیر مسیر فایل اجرایی را با مسیر پروژهٔ خود جایگزین کنید:

```json
{
  "mcpServers": {
    "component-manager": {
      "command": "node",
      "args": ["<project>/node_modules/component-manager/dist/package/mcp/cli.mjs"]
    }
  }
}
```

در Windows، `node` باید در PATH محیطی باشد که MCP host از آن اجرا می‌شود. مسیر داخل `args` باید به فایل نصب‌شده در همان پروژه اشاره کند.

## ابزارها

| ابزار | ورودی اصلی | کاربرد |
| --- | --- | --- |
| `search_consumer_docs` | `query`, اختیاری `kind`, `limit` | جست‌وجو در راهنماهای مصرف‌کننده |
| `read_consumer_doc` | شناسهٔ سند `id` | خواندن متن کامل یک راهنما |
| `search_components` | `query`, اختیاری `categoryPath`, `limit` | جست‌وجوی کامپوننت‌ها در manifest منتشرشده |
| `get_component` | نام، id یا slug در `component` | دریافت prop schema و metadata مصرف‌کنندهٔ یک کامپوننت |
| `search_icons` | `query`, اختیاری `limit` | جست‌وجوی آیکون‌ها و مسیرهای API عمومی |

MCP همچنین resourceهای راهنماها را با URIهای ثابت `component-manager://consumer-docs/...` و manifestها را با URIهای `component-manager://discovery/...` منتشر می‌کند.

## نمونهٔ پرس‌وجو

برای پیدا کردن مستندات `componentInputGroup`، host می‌تواند `search_consumer_docs` را با `query: "componentInputGroup"` فراخوانی کند و سپس id برگشتی را به `read_consumer_doc` بدهد. برای بررسی API آن کامپوننت، `search_components` و بعد `get_component` را اجرا کند.

## حریم دسترسی

این سرور فقط داده‌های مستندات و manifestهای همراه بسته را می‌خواند. ابزارهایی برای تغییر فایل‌های پروژه، انتشار بسته، اجرای کد کاربر یا دسترسی شبکه ارائه نمی‌کند. ارتباط stdio محلی است؛ برای دسترسی چندکاربره از راه دور باید transport و میزبانی HTTP جداگانه طراحی و پیکربندی شوند.
