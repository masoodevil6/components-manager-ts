import {ComponentExample} from "@/core_components";
import * as UiCategory from "@/ui_categories";
import {Keys} from "../../../../module_categories/languages";

export const ServerNestedExample: ComponentExample = {
    id:"input_acl_server_nested",
    name:Keys.category.components.inputAcl.examples.serverNested.name,
    description:Keys.category.components.inputAcl.examples.serverNested.description,
    render:():HTMLElement=>UiCategory.UI.Inputs.InputAcl({
        prop_name:"serverPermissions",
        prop_labelTitle:"Server permissions",
        prop_title:"Search permissions",
        prop_type:"server",
        prop_requestUrl:"/api/access-items",
        prop_requestHeaders:{"X-Requested-With":"XMLHttpRequest"},
        prop_requestData:{module:"admin",includeInactive:false},
        prop_responseItemsPath:"data.result.list",
        prop_requestCount:50,
        prop_concat:", ",
        prop_multiSelect:true,
        prop_value:[],
    },{}).getElement() as HTMLElement,
};
