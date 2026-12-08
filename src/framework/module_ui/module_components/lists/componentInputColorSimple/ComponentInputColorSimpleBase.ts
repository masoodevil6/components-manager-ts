import * as CoreComponents from "@/core_components";
import * as CoreEvent from "@/core_event";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {Props, type PropsType} from "./Props";
import {Schemas, type SchemasType} from "./Schemas";
import {Methods, type MethodsType} from "./Methods";
import {Definition} from "./Definition";

export type InputColorSimpleIdentity = {
    unique?: CoreEvent.TStepRef | null;
    emit?: CoreEvent.TEmitHandler | null;
    events?: Record<string, any> | null;
};

export class ComponentInputColorSimpleBase<TWorkflow extends CoreComponents.ComponentWorkflow<any> = CoreComponents.ComponentWorkflow>
    extends CoreComponents.App<PropsType & Record<string, any>, SchemasType, any, MethodsType, TWorkflow> {
    protected _COMPONENT_STEP: TWorkflow | null = null;

    constructor(identity?: InputColorSimpleIdentity, step?: TWorkflow) {
        super("input-color-simple", null);
        this._COMPONENT_UNIQUE = identity?.unique ?? null;
        this._COMPONENT_EMIT = identity?.emit ?? null;
        this._COMPONENT_STEP = step ?? null;
        if (step && identity?.unique) CoreEvent.SubEvent(identity.unique, "input-color-simple", step);
    }

    protected disposeStep(): void {
        if (this._COMPONENT_STEP) CoreEvent.dispose(this._COMPONENT_STEP);
        this._COMPONENT_STEP = null;
    }

    protected _COMPONENT_DEFINITION = Definition;
    protected _COMPONENT_PATTERN = CoreComponents.DefineProp<PropsType & Record<string, any>>({...ComponentStructureTrait.props, ...Props} as any);
    protected _COMPONENT_SCHEMA = CoreComponents.DefineSchema<SchemasType, PropsType & Record<string, any>>({...Schemas} as any);
    protected _COMPONENT_METHODS = CoreComponents.DefineMethod<MethodsType, PropsType & Record<string, any>>({...Methods} as any);
    protected _COMPONENT_TEMPLATES = {};
}
