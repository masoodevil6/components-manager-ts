import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import {Keys} from "../../../../module_categories/languages";

export const StaticMultiExample: ComponentExample = {
    id:"input_acl_static_multi",
    name:Keys.category.components.inputAcl.examples.staticMulti.name,
    description:Keys.category.components.inputAcl.examples.staticMulti.description,
    render:():HTMLElement=>UiCategory.UI.Inputs.InputAcl({
        prop_name:"staticPermissions",
        prop_labelTitle:"Static permissions",
        prop_title:"Choose permissions",
        prop_type:"static",
        prop_list:[
            {id:"read",name:"Read"},
            {id:"write",name:"Write"},
            {id:"manage",name:"Manage"},
        ],
        prop_value:[{id:"read",name:"Read"}],
        prop_concat:" · ",
        prop_multiSelect:true,
    },{}).getElement() as HTMLElement,
};
