import * as UICategories from "@/ui_categories"
import {Keys}            from "../../../languages"
import {Definition as Cards}           from "./groups/cards/Definition"
import {Definition as SelectionCards} from "./groups/selectionCards/Definition"
import {Definition as CollapseGroup}   from "./groups/collapse/Definition"
import {Definition as Windows}         from "./groups/windows/Definition"
import {Definition as Tables}          from "./groups/table/Definition"
import {Definition as Messages}        from "./groups/messages/Definition"
import {Definition as Breadcrumb}      from "./groups/breadcrumb/Definition"
import {Definition as Titles}          from "./groups/titles/Definition"
import {Definition as PageInit}        from "./groups/pageInit/Definition"
import {Definition as QrCode}          from "./groups/qrCode/Definition"
import {Border}          from "./border"
import {ErrorIsEmpty}    from "./errorIsEmpty"
import {RecyclerView}    from "./recyclerView"
import {Tabs}            from "./tabs"
import {ListSelectedScroller} from "./listSelectedScroller"
import {Sidebar}           from "./sidebar"
import {MouseScroller}     from "./mouseScroller"
import {Workflow}          from "./workflow"
import {TimerDown}         from "./timerDown"

export const Definition : UICategories.TCategoryComponentDefinition = {
    id:          "contents",
    name:        Keys.category.components.contents.name,
    description: Keys.category.components.contents.description,

    children: [Cards, SelectionCards, CollapseGroup, Windows, Tables, Messages, Breadcrumb, Titles, PageInit, QrCode],

    components:  [
        Border,
        ErrorIsEmpty,
        RecyclerView,
        Tabs,
        ListSelectedScroller,
        Sidebar,
        MouseScroller,
        Workflow,
        TimerDown,
    ],
}
