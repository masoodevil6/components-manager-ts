# Floating message (`componentMessagePosition`)

`Framework.UI.Category.UI.Contents.MessagePosition` displays a temporary message. It appears in the Messages category beside `Messages`.

```ts
import {Consts} from "component-manager/util";
import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const message = await Framework.UI.Category.UI.Contents.MessagePosition.load({
    prop_message: "Changes saved",
    prop_type: "success",
    prop_position: "bottom",
    prop_distance: "50px",
    prop_duration: 1500,
    prop_width: "300px",
    prop_iconWidth: "60px",
    prop_padding: Consts.Sizes.M,
});
document.body.appendChild(message.getElement());
```

The timer starts after mounting and the 200 ms entrance animation. After the visible duration, the message slides out for 200 ms and removes itself, disposing its internal components and subscriptions. Call `dispose()` for immediate cleanup or `call_close()` to leave with animation.

`prop_position` supports `bottom` (default), `top`, `left`, and `right`. The message is centered along the other axis. `prop_distance` defaults to `50px`; `prop_duration` defaults to `1500` milliseconds.

`prop_type` supports `success` (default), `warning`, `error`, and `custom`. Semantic types use the same palette as `Messages`. For `custom`, set `prop_backgroundColor`, `prop_textColor`, `prop_borderColor`, and optionally `prop_iconColor`.

`prop_icon` accepts `success`, `warning`, `error`, or an icon instance. When omitted, the semantic message type determines the icon; `custom` has no automatic icon.

`prop_width` controls the complete message width and defaults to `300px`. `prop_iconWidth` defaults to `60px` and controls both the fixed icon area and the rendered icon's width and height. `prop_padding` accepts a standard project size through `Consts.Sizes` (`XS`, `S`, `M`, `L`, `XL`, or `XXL`) and defaults to `Consts.Sizes.M` (the serialized value `"Medium"`).

The component composes `ComponentElementPosition → ComponentBorder (positionBorder) → content → b + icon wrapper`. The content uses a border-box flex layout: the message text fills the remaining space and wraps, while the icon wrapper keeps its configured width.

## لینک‌های مرتبط

- [فهرست کامپوننت‌ها](../README.md)
- [Messages](./messages/messages.md)
- [راهنمای component discovery برای MCP](../../../mcp/component-discovery.md)

منابع MCP:

- سند این کامپوننت: `component-manager://consumer-docs/consumer.components.contents.message-position`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentMessagePosition/props` |
| `methods` | `component-manager://source/components/componentMessagePosition/methods` |
| `schemas` | `component-manager://source/components/componentMessagePosition/schemas` |
| `main` | `component-manager://source/components/componentMessagePosition/main` |
| `definition` | `component-manager://source/components/componentMessagePosition/definition` |
