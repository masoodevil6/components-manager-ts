# رویدادها و Workflow در برنامهٔ مصرف‌کننده

این راهنما نشان می‌دهد چطور رویدادهای کامپوننت‌ها، کنترلرها و صفحه‌ها را در یک برنامهٔ مصرف‌کننده به هم وصل کنید. هر برنامه‌ای که با `Consumer.create` ساخته می‌شود، runtime رویداد مستقل خودش را از `app.events` می‌گیرد؛ بنابراین نام‌های یکسان در دو برنامه با هم تداخل نمی‌کنند و `app.dispose()` هم Stepها و handlerهای همان برنامه را پاک می‌کند.

## شروع سریع

```ts
import {Consumer} from "component-manager/consumer";

const app = Consumer.create({id: "acme.store"});

const workflow = app.events.step({
  children: {
    input: {children: {changed: {}}},
    page: {children: {refresh: {}}}
  }
});

app.events.registerHandler(workflow.page.refresh, request => ({
  value: request.payload.value
}));

const matches = app.events.findNodes(
  workflow.input.changed,
  "refresh",
  workflow
);
const refreshNode = matches[0]?.node;

if (refreshNode) {
  const responses = app.events.request(
    app.events.requestMap([[refreshNode, {value: "updated"}]]),
    workflow.input.changed
  );
  console.log(responses.get(refreshNode)?.value); // {value: "updated"}
}

// در پایان عمر برنامه:
app.dispose();
```

`children` نام‌های پایدار گره‌ها را تعریف می‌کند. `findNodes` همهٔ گره‌های هم‌نام را در همان درخت برمی‌گرداند و نزدیک‌ترین گره به مبدأ را اول قرار می‌دهد؛ انتخاب مقصد نهایی با کد مصرف‌کننده است.

## API برنامه

| API | کاربرد |
| --- | --- |
| `app.events.step(definition)` | ساخت درخت Step در runtime برنامه |
| `app.events.attach(parent, name, child)` | افزودن یک Step موجود به‌عنوان فرزند نام‌دار |
| `app.events.getChild(parent, name)` | خواندن یک فرزند مستقیم |
| `app.events.findNodes(source, targetName, root?)` | یافتن گره‌های هم‌نام، از نزدیک‌ترین تا دورترین |
| `app.events.registerHandler(step, handler)` | ثبت handler روی Step |
| `app.events.request(map, source?)` | فرستادن یک یا چند درخواست در همان runtime |
| `app.events.requestMap(entries)` | ساخت request map تایپ‌شده |
| `app.events.run(callback)` | اجرای کد هم‌زمان در context رویداد برنامه |
| `app.events.disposeStep(step)` | پاک‌کردن یک زیر‌درخت و handlerهایش |

## درخواست و پاسخ بین دو گره

مبدأ و مقصد باید عضو همان برنامه باشند. اگر مقصدها در دو runtime مختلف باشند، درخواست رد می‌شود.

```ts
const source = workflow.input.changed;
const target = workflow.page.refresh;

app.events.registerHandler(target, request => ({
  accepted: true,
  nextValue: request.payload.value
}));

const responses = app.events.request(
  app.events.requestMap([[target, {value: "new value"}]]),
  source
);

const response = responses.get(target);
if (response?.status === "success") {
  console.log(response.value.nextValue);
}
```

Handler به‌صورت هم‌زمان اجرا می‌شود و مقدار بازگشتی آن در `response.value` قرار می‌گیرد. اگر handler خطا بدهد، پاسخ همان مقصد `status: "error"` خواهد داشت.

## استفاده در کنترلر

`factory` کنترلرهای ثبت‌شده از طریق `app.controllers`، علاوه بر `params`، دو مقدار دریافت می‌کند:

- `events`: runtime برنامه.
- `workflowNodeNames`: نام‌های پایدار ساخته‌شده از کلیدهای `workflowNodes` در تعریف کنترلر.

از کلیدهای `workflowNodes` برای نام فرزند کامپوننت استفاده کنید تا درخت رویداد و درخت کامپوننت قابل‌پیش‌بینی بمانند.

```ts
app.controllers.register({
  id: "profile-editor",
  titleKey: keys.profileEditor,
  category,
  workflowNodes: {
    profileInput: keys.profileInput,
    saveButton: keys.saveButton
  },
  factory: ({events, workflowNodeNames}) => {
    const input = Input({
      prop_name: "email",
      prop_workflowChildName: workflowNodeNames.profileInput
    });
    const save = Button({
      prop_title: "Save",
      prop_workflowChildName: workflowNodeNames.saveButton
    });
    events.registerHandler(save.getComponentWorkflow(), request => ({
      savedValue: request.payload.value
    }));

    return new RequestManager({
      state: HttpStatusCode.OK,
      status: true,
      messages: [],
      data: {content: Layout({prop_layoutContent: [
        {content: input},
        {content: save}
      ]})},
      source: null,
      sourceAddress: null,
      reference: {source: "profile-editor", method: RequestMethod.INTERNAL}
    }).get();
  }
});
```

نمونه فرض می‌کند `Input`, `Button`, `Layout`, `HttpStatusCode`, `RequestMethod` و `RequestManager` از ورودی‌های lazy یا ابزارهای موجود برنامه بارگذاری شده‌اند. نام‌هایی که در `workflowNodes` تعریف می‌کنید به‌صورت خودکار به `workflowNodeNames` داده می‌شوند؛ رشتهٔ نام گره را دوباره در چند جای برنامه هاردکد نکنید. `getComponentWorkflow()` روی instance کامپوننت، Step ریشهٔ همان کامپوننت را می‌دهد و می‌تواند مقصد handler باشد.

ساخت کنترلر در runtime رویداد برنامه انجام می‌شود. اگر factory شما `await` دارد و بعد از آن Step یا کامپوننت می‌سازد، بخش ساخت را دوباره با `events.run` اجرا کنید:

```ts
factory: async ({events, workflowNodeNames}) => {
  const {Input} = await loadInputs();
  return events.run(() => {
    const input = Input({prop_workflowChildName: workflowNodeNames.profileInput});
    return createControllerResponse(input);
  });
}
```

## استفاده در صفحه

صفحه‌های ساخته‌شده با `app.pages.createRoutes()` هنگام ساخت controllerهای slot و layout در runtime همان برنامه اجرا می‌شوند. هر slot نام فرزند خود را برای کامپوننت محتوا تعیین می‌کند؛ کامپوننت‌های تو در تو نیز با `prop_workflowChildName` به والد متصل می‌شوند.

```ts
app.pages.register({
  id: "profile",
  path: "/profile",
  titleKey: keys.profileTitle,
  slots: {content: "profile-editor"}
});

app.mount({
  root: "#app",
  controllerRenderer: (route) => Widget({
    ...(route.widgetProps ?? {}),
    prop_controller: route.controller
  }).getElement()
});
```

callbackهای متد کامپوننت در runtime همان workflow اجرا می‌شوند؛ بنابراین اگر داخل callback یک فرزند تازه بسازید، Step آن به برنامهٔ درست متصل می‌شود. اگر کد مصرف‌کننده خارج از callbackهای کامپوننت و بعداً (به‌ویژه بعد از `await`) Step یا کامپوننت می‌سازد، ساخت را در `app.events.run(() => ...)` بپیچید تا Stepها در runtime برنامه ثبت شوند.

## اتصال پویای فرزند

وقتی ساختار فرزندان هنگام اجرا مشخص می‌شود، Stepها را بسازید و با نام پایدار متصل کنید:

```ts
const list = app.events.step({});
const row = app.events.step({children: {selected: {}}});

app.events.attach(list, "row-42", row);
const selected = app.events.getChild(row, "selected");
```

برای رابط‌های تکرارشونده، نام فرزند باید پایدار و درون والد یکتا باشد؛ مثلاً `item-${record.id}`. از عنوان نمایشی یا شمارهٔ تصادفی استفاده نکنید.

## محدودهٔ runtime و پایان عمر

- Stepها، handlerها، درخواست‌ها و پاسخ‌ها متعلق به یک `ConsumerApplication` هستند.
- دو برنامه می‌توانند نام فرزند و `unique` مشابه داشته باشند؛ identity و dispatcher آن‌ها جدا می‌ماند.
- انتقال Step یا درخواست بین دو برنامه مجاز نیست.
- `app.dispose()` runtime رویداد، handlerها و زیر‌درخت‌های آن را آزاد می‌کند.
- `events.run` یک context هم‌زمان است؛ آن را برای بخش بعد از `await` دوباره فراخوانی کنید.
- اگر برنامه مستقیماً از ورودی eager فریم‌ورک استفاده می‌کند، API سراسری `Framework.Core.Event` همچنان برای runtime پیش‌فرض در دسترس است. برای کد مصرف‌کننده از `app.events` استفاده کنید تا جداسازی برنامه حفظ شود.

## راهنماهای مرتبط

- [راهنمای کنترلرها](../controllers/README.md)
- [راهنمای صفحه‌ها](../pages/README.md)
- [شروع مصرف‌کننده](../README.md)
