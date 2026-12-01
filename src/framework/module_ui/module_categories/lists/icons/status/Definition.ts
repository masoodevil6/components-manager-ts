import * as CoreLanguage                   from "@/core_languages"
import * as UiIcons                        from "@/ui_icons"
// ------------------------------
import {Definition as BooleanDefinition}   from "./boolean";
import {Definition as StatusIconDefinition} from "./statusIcon";
import {Definition as VisitDefinition}     from "./visit";
import {Definition as LightDefinition}     from "./light";
import {Definition as PinDefinition}       from "./pin";
import {Definition as ResizeDefinition}    from "./resize";
import {Definition as LockedDefinition}    from "./locked";
import {TCategoryIconDefinition}           from "../../../basic/types/TCategoryIconDefinition";
import {TCategoryIconTotality}             from "../../../basic/types/TCategoryIconTotality";
import {CreateCategoryIcon}                from "../../../basic/methods";
import {Keys}                              from "../../../languages";

export const StatusTheme: TCategoryIconTotality = CreateCategoryIcon(UiIcons.Src.StatusTheme.Definition);

export const Definition : TCategoryIconDefinition = {
    id:              "Status" ,
    name:            Keys.category.icons.status.name ,
    description:     Keys.category.icons.status.description  ,
    icons:           [StatusTheme],
    children:        [
        BooleanDefinition ,
        StatusIconDefinition,
        VisitDefinition ,
        LightDefinition,
        PinDefinition ,
        ResizeDefinition ,
        LockedDefinition ,
    ]
}
