import type {TCSizes} from "../../../module_util/module_styles/types/const/TCSizes";
import {CsSizes} from "../../../module_util/module_consts/sizes/CsSizes";
///------------------------------
import {TConfigStateDefinition as ConfigStateDefinition}     from "../type/TConfigStateDefinition";

export const StateConfigSizeName : ConfigStateDefinition<TCSizes> = {
    name: "SizeName" ,
    default: CsSizes.M,
}
