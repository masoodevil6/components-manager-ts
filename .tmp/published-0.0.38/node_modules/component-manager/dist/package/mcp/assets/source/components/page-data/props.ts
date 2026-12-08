import {DefineProp} from "@/core_components";
import * as UtilConst from "@/util_consts";
import * as UtilStyle from "@/util_styles";
import {Keys} from "../../../module_categories/languages/keys/components/pageData";
import type {ExtractPropsType, ExtractPropsConfigType} from "../../tools/type/TypeHelpers";

const k = Keys.category.components.pageData.props;

export type PageDataLanguage = "fa" | "en";

export interface PageDataLangLabels {
    fromPage: string;
    toPage: string;
    totalPage: string;
}

export type PageDataLangs = Record<string, PageDataLangLabels>;

const DEFAULT_LANGS: PageDataLangs = {
    fa: {fromPage: " ", toPage: "تا ", totalPage: "از "},
    en: {fromPage: "", toPage: "To ", totalPage: "of "},
};

/**
 * Props اختصاصی ComponentPageData
 * Legacy: prop_fromData, prop_toData, prop_totalData, prop_langSelected, prop_langs
 */
export const Props = {
    prop_size: DefineProp<UtilConst.Sizes>({
        prop: "prop_size", default: UtilConst.Sizes.M,
        name: k.size.name, description: k.size.description,
    }),
    prop_fromData: DefineProp<number>({
        prop: "prop_fromData", default: 0,
        name: k.fromData.name, description: k.fromData.description,
    }),
    prop_toData: DefineProp<number>({
        prop: "prop_toData", default: 0,
        name: k.toData.name, description: k.toData.description,
    }),
    prop_totalData: DefineProp<number>({
        prop: "prop_totalData", default: 0,
        name: k.totalData.name, description: k.totalData.description,
    }),
    prop_colorDescription: DefineProp<string>({
        prop: "prop_colorDescription",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY, UtilConst.ColorGrad.GRADE_1),
        name: k.colorDescription.name, description: k.colorDescription.description,
    }),
    prop_colorData: DefineProp<string>({
        prop: "prop_colorData",
        default: UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY, UtilConst.ColorGrad.GRADE_1),
        name: k.colorData.name, description: k.colorData.description,
    }),
    prop_langSelected: DefineProp<PageDataLanguage | null>({
        prop: "prop_langSelected", default: null,
        name: k.langSelected.name, description: k.langSelected.description,
    }),
    prop_langs: DefineProp<PageDataLangs>({
        prop: "prop_langs", default: DEFAULT_LANGS,
        name: k.langs.name, description: k.langs.description,
    }),
};

export type PropsType = ExtractPropsType<typeof Props>;
export type PropsConfigType = ExtractPropsConfigType<typeof Props>;
