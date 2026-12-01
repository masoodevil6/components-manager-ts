import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import {Keys} from "../../../../module_categories/languages";

export const StaticSingleExample: ComponentExample = {
    id:"input_acl_static_single",
    name:Keys.category.components.inputAcl.examples.staticSingle.name,
    description:Keys.category.components.inputAcl.examples.staticSingle.description,
    render:():HTMLElement=>UiCategory.UI.Inputs.InputAcl({
        prop_name:"defaultRole",
        prop_labelTitle:"Default role",
        prop_title:"Choose one role",
        prop_type:"static",
        prop_list:[
            {id:"viewer",name:"Viewer"},
            {id:"editor",name:"Editor"},
            {id:"owner",name:"Owner"},
        ],
        prop_value:[{id:"viewer",name:"Viewer"}],
        prop_multiSelect:false,
    },{}).getElement() as HTMLElement,
};
