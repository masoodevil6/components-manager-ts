import type {PartAttrDefault} from "@/core_components";
import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import * as ComponentCardRowInfo from "../componentCardRowInfo/runtime";
import * as ComponentRecyclerView from "../componentRecyclerView/runtime";

export {ComponentCardRowInfo};

/** Recycler specialization that reconciles reactive component rows with their workflow children. */
export class WorkflowManagedRecyclerView extends ComponentRecyclerView.Component {
    protected override renderComponents(
        attrsDefault?: PartAttrDefault,
        data?: Record<string, CoreObservable.App<any>>,
        extra?: any,
    ): CoreReactive.App {
        const source = data?.prop_formComponents ?? this._COMPONENT_PROPS_BIND.prop_formComponents;
        const managedComponents = CoreObservable.App.computed(
            (items: any[]) => {
                const activeNames = this.beginWorkflowChildComposition();
                try {
                    return (Array.isArray(items) ? items : []).map((item) =>
                        item && typeof item.getComponentWorkflow === "function"
                            ? this.renderWorkflowChild(item)
                            : item,
                    );
                } finally {
                    this.endWorkflowChildComposition(activeNames);
                }
            },
            [source],
            this.getScope(),
        );
        return super.renderComponents(attrsDefault, {...data, prop_formComponents: managedComponents}, extra);
    }
}
