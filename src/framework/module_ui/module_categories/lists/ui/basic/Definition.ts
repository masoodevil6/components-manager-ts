import * as UICategories                from "@/ui_categories"
import {ComponentStructure} from "../../../../module_components/lists/componentStructure/ComponentStructure";
import {Definition as ComponentStructureDefinition} from "../../../../module_components/lists/componentStructure/Definition";
import {Keys}                          from "../../../languages"
import {Layout}                        from "./layout"
import {ElementCreator}                from "./elementCreator"
import {LayoutCreator}                  from "./layoutCreator"
import {Icon}                          from "../simples/icon"
import {Definition as BuilderDefinition} from "./builder"
import {Definition as PositionDefinition} from "./position"


/**
 * ComponentStructure — به عنوان یک component قابل instantiate در category basic ثبت می‌شود
 * قابل دسترسی از طریق: UiCategory.UI.Basic.ComponentStructure(config, methods, identity)
 *
 * نکته: callable برمی‌گرداند ComponentStructure instance (نه HTMLElement)
 *   — consumer می‌تواند set/get/executeMethod را صدا بزند
 *   — برای افزودن به DOM: instance.getElement()
 */

const ComponentStructureCallable = (
    config?:   Record<string, any>,
    methods?:  Record<string, any>,
    identity?: {
        unique?: any;
        emit?:   any;
        events?: Record<string, any>;
    },
): ComponentStructure => {
    const { content, ...props } = config ?? {};

    const instance = new ComponentStructure(
        "structure",
        null,
        identity as any,
    );

    if (typeof content === "function") {
        instance._CONTENT_RENDERER = content;
    }

    instance.renderComponent(
        props as any,
        methods as any,
    );

    return instance;
};

export const ComponentStructureTotality = Object.assign(
    ComponentStructureCallable,
    { info: ComponentStructureDefinition }
);


export const Definition : UICategories.TCategoryComponentDefinition = {
    id:          "basic",
    name:        Keys.category.components.basic.name,
    description: Keys.category.components.basic.description,

    children: [BuilderDefinition, PositionDefinition],

    components: [
        ComponentStructureTotality,
        Layout,
        Icon as any,
    ]
}
