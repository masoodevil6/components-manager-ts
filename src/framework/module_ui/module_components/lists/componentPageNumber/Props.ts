import {DefineProp} from "@/core_components";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import {Keys} from "../../../module_categories/languages/keys/components/pageNumber";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";

const k = Keys.category.components.pageNumber.props;

/**
 * Props اختصاصی ComponentPageNumber
 *
 * بازآفرینی Props Legacy:
 *   prop_size, prop_pageSelected, prop_pageTotal, prop_pageGap
 *   + رنگ‌های فرم، انتخاب‌شده، انتخاب‌نشده و آیکون‌ها
 */
export const Props = {
    prop_size: DefineProp<UtilConst.Sizes>({
        prop: "prop_size", default: UtilConst.Sizes.M,
        name: k.size.name, description: k.size.description,
    }),
    prop_pageSelected: DefineProp<number>({
        prop: "prop_pageSelected", default: 1,
        name: k.pageSelected.name, description: k.pageSelected.description,
    }),
    prop_pageTotal: DefineProp<number>({
        prop: "prop_pageTotal", default: 0,
        name: k.pageTotal.name, description: k.pageTotal.description,
    }),
    prop_pageGap: DefineProp<number>({
        prop: "prop_pageGap", default: 2,
        name: k.pageGap.name, description: k.pageGap.description,
    }),
    prop_backgroundColorForm: DefineProp<string>({
        prop: "prop_backgroundColorForm",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1),
        name: k.backgroundColorForm.name, description: k.backgroundColorForm.description,
    }),
    prop_backgroundColorUnSelected: DefineProp<string>({
        prop: "prop_backgroundColorUnSelected",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
        name: k.backgroundColorUnSelected.name, description: k.backgroundColorUnSelected.description,
    }),
    prop_backgroundColorUnSelected2: DefineProp<string>({
        prop: "prop_backgroundColorUnSelected2",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_2),
        name: k.backgroundColorUnSelected2.name, description: k.backgroundColorUnSelected2.description,
    }),
    prop_backgroundColorSelected: DefineProp<string>({
        prop: "prop_backgroundColorSelected",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
        name: k.backgroundColorSelected.name, description: k.backgroundColorSelected.description,
    }),
    prop_backgroundColorSelected2: DefineProp<string>({
        prop: "prop_backgroundColorSelected2",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_2),
        name: k.backgroundColorSelected2.name, description: k.backgroundColorSelected2.description,
    }),
    prop_colorUnSelected: DefineProp<string>({
        prop: "prop_colorUnSelected",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
        name: k.colorUnSelected.name, description: k.colorUnSelected.description,
    }),
    prop_colorSelected: DefineProp<string>({
        prop: "prop_colorSelected",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
        name: k.colorSelected.name, description: k.colorSelected.description,
    }),
    prop_colorIcon: DefineProp<string>({
        prop: "prop_colorIcon",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.SHAN, UtilConst.ColorGrad.GRADE_1),
        name: k.colorIcon.name, description: k.colorIcon.description,
    }),
    prop_backgroundColorIcon: DefineProp<string>({
        prop: "prop_backgroundColorIcon",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
        name: k.backgroundColorIcon.name, description: k.backgroundColorIcon.description,
    }),
    prop_backgroundColorIcon2: DefineProp<string>({
        prop: "prop_backgroundColorIcon2",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_2),
        name: k.backgroundColorIcon2.name, description: k.backgroundColorIcon2.description,
    }),
};

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
