# Selection card (`componentSelectionCard`)

`componentSelectionCard` displays an illustrated action card with a striped backdrop, a main icon, seeded decorative icons, title, description and action label. The entire card is a native button with keyboard support and a disabled state. Each activation emits `SELECT` to the consumer. The card has no persistent selection state and does not add anything to a list.

```ts
import {SelectionCard} from "component-manager/lazy";
import {Definition as HomeIcon} from "component-manager/icons/panelHome";

const card = await SelectionCard({
    prop_title: "مدیریت خانه",
    prop_description: "کنترل و مدیریت بخش‌های خانه",
    prop_buttonTitle: "انتخاب ماژول",
    prop_icon: HomeIcon,
    prop_decorationIcons: [HomeIcon],
    prop_color: "#5b35b5",
    prop_iconColor: "#e000ef",
    prop_backgroundColor: "#ffffff",
    prop_decorationSeed: 12,
    prop_disabled: false,
}, {
    SELECT: () => console.log("Home module requested"),
});

document.body.append(card.getElement());
```

Icons accept `IconDefinition` objects, not instantiated SVG elements. Pass the consumer's icon list through `prop_decorationIcons`; the card repeats it across seven decorative slots. Positions, rotation and size are randomized within bounded areas. Each card gets a random layout that remains stable when activated or when content changes. Set the optional `prop_decorationSeed` to a number for a reproducible layout, or leave it null for automatic randomness. An empty decoration array hides them.

All props accept observables. `SELECT` runs on each click or native keyboard activation; the consumer decides what happens next. External prop updates do not trigger it. Call `card.dispose()` when removing it.

## لینک‌های مرتبط

- [فهرست کامپوننت‌ها](../README.md)
- [آیکون](../basic/icon.md)
- [راهنمای component discovery برای MCP](../../../mcp/component-discovery.md)

منابع MCP:

- سند این کامپوننت: `component-manager://consumer-docs/consumer.components.contents.selection-card`
- manifest کامپوننت‌ها: `component-manager://discovery/components`
- manifest سورس نسخه: `component-manager://discovery/source`

| فایل | URI سورس |
|---|---|
| `props` | `component-manager://source/components/componentSelectionCard/props` |
| `methods` | `component-manager://source/components/componentSelectionCard/methods` |
| `schemas` | `component-manager://source/components/componentSelectionCard/schemas` |
| `main` | `component-manager://source/components/componentSelectionCard/main` |
| `definition` | `component-manager://source/components/componentSelectionCard/definition` |
