import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreConfig from "@/core_configs";
import * as CoreLanguage from "@/core_languages";
import * as CoreComponents from "@/core_components";
import * as UtilTools from "@/util_tools";
import * as UtilStyle from "@/util_styles";
import * as UtilConst from "@/util_consts";
import {PartAttrDefault} from "@/core_components";
import {Keys} from "../../../module_categories/languages/keys/components/inputAcl";
import {ComponentInputAclBase} from "./ComponentInputAclBase";
import {PropsConfigType, PropsType, AclItem, AclSourceType} from "./Props";
import {Schemas} from "./Schemas";
import {MethodsConfigType} from "./Methods";
import {createInputAclStep} from "./Step";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import {ComponentLabelTraitDefinition} from "../../traits/componentLabelTrait/Definition";
import * as ComponentInputRuntime from "../componentInput/runtime";
import type {WidgetFetchConfig} from "../componentWidget/Props";

type Child = {dispose?:()=>void; disposeStep?:()=>void};
type ComponentValidateInstance = InstanceType<typeof import("../componentValidate/runtime").Component>;
type InputAclValidateRuntime = typeof import("../componentValidate/runtime");
type InputAclLabelRuntime = typeof import("../componentLabel/runtime");
type ComponentPositionMenuInstance = InstanceType<typeof import("../componentPositionMenu/runtime").Component>;
type ComponentInputInstance = InstanceType<typeof import("../componentInput/runtime").Component>;
type ComponentWidgetInstance = InstanceType<typeof import("../componentWidget/runtime").Component>;
type ComponentButtonInstance = InstanceType<typeof import("../componentButton/runtime").Component>;
type AclRowInstance = {
    element: CoreReactive.App;
    name: CoreObservable.App<string>;
    border: Child;
    icon: Child;
};
type InputAclMenuRuntime = {
    PositionMenu: typeof import("../componentPositionMenu/runtime");
    Input: typeof import("../componentInput/runtime");
    Button: typeof import("../componentButton/runtime");
    Border: typeof import("../componentBorder/runtime");
    Icon: typeof import("../componentIcon/runtime");
    IconFactory: typeof import("../../../module_icons/basic/methods");
    ArrowDoubleLeft: typeof import("../../../module_icons/src/arrowDoubleLeft/Definition");
    ArrowDoubleRight: typeof import("../../../module_icons/src/arrowDoubleRight/Definition");
    StatusChecked: typeof import("../../../module_icons/src/statusChecked/Definition");
    StatusUnchecked: typeof import("../../../module_icons/src/statusUnchecked/Definition");
    FilesDelete: typeof import("../../../module_icons/src/filesDelete/Definition");
    Widget: typeof import("../componentWidget/runtime");
};

/** Remote ACL selector. Selection is staged until the position menu is accepted. */
export class ComponentInputAcl extends ComponentInputAclBase<ReturnType<typeof createInputAclStep>>{
    private readonly _AVAILABLE = new CoreObservable.App<AclItem[]>([]);
    private readonly _STAGED = new CoreObservable.App<AclItem[]>([]);
    private readonly _COMMITTED = new CoreObservable.App<AclItem[]>([]);
    private readonly _SEARCH = new CoreObservable.App<string | null>(null);
    private readonly _LOADING = new CoreObservable.App(false);
    private readonly _ERROR = new CoreObservable.App<string | null>(null);
    private readonly _MENU_OPEN = new CoreObservable.App(false);
    private readonly _CHILDREN: Child[] = [];
    private _SOURCE: any = null;
    private _SOURCE_UNSUBSCRIBE: (()=>void) | null = null;
    private _DEBOUNCE: ReturnType<typeof setTimeout> | null = null;
    private _PAGE = 1;
    private _FINISHED = false;
    private _REQUEST_ID = 0;
    private _LOADED_REQUEST_KEY: string | null = null;
    private _IN_FLIGHT_REQUEST_KEY: string | null = null;
    private _DISPOSED = false;
    private _POSITION_MENU: ComponentPositionMenuInstance | null = null;
    private _AVAILABLE_WIDGET: ComponentWidgetInstance | null = null;
    private _FALLBACK_INPUT: ComponentInputInstance | null = null;
    private _SEARCH_INPUT: ComponentInputInstance | null = null;
    private _MENU_SESSION_ACTIVE = false;
    private _MENU_COMMITTING = false;
    private readonly _AVAILABLE_ROWS = new Map<string,AclRowInstance>();
    private readonly _SELECTED_ROWS = new Map<string,AclRowInstance>();
    private readonly _MENU_CONTENT = new CoreObservable.App<CoreReactive.App | null>(null);
    private _MENU_ATTRS: PartAttrDefault | null = null;
    private _MENU_DATA: Record<string, CoreObservable.App<any>> | null = null;
    private _MENU_RUNTIME: InputAclMenuRuntime | null = null;
    private _MENU_RUNTIME_PROMISE: Promise<InputAclMenuRuntime> | null = null;
    private _MENU_RUNTIME_REQUESTED = false;
    private _MENU_WORKFLOW_COMPOSITION: ReturnType<typeof CoreComponents.Tools.Workflow.Capture_ComponentWorkflowComposition> = null;
    private _SELECTED_ROWS_UNSUBSCRIBE: (()=>void) | null = null;
    private _AVAILABLE_ROWS_UNSUBSCRIBE: (()=>void) | null = null;
    private _AVAILABLE_WORKFLOW_PARENT: any = null;
    private _AVAILABLE_SCROLL_ELEMENT: HTMLElement | null = null;
    private _AVAILABLE_LIST_ELEMENT: HTMLElement | null = null;
    private _VALIDATE_RUNTIME: InputAclValidateRuntime | null = null;
    private _VALIDATE_RUNTIME_PROMISE: Promise<InputAclValidateRuntime | null> | null = null;
    private readonly _VALIDATE_RUNTIME_READY = new CoreObservable.App(0);
    private _VALIDATOR: ComponentValidateInstance | null = null;
    private _LABEL_RUNTIME: InputAclLabelRuntime | null = null;
    private _LABEL_RUNTIME_PROMISE: Promise<InputAclLabelRuntime | null> | null = null;
    private readonly _LABEL_RUNTIME_READY = new CoreObservable.App(0);

    constructor(config?:Partial<PropsType & PropsConfigType>, methods?:MethodsConfigType<ComponentInputAcl>, identity?:{unique?:any;emit?:any;events?:Record<string,any>|null}) {
        super(identity, createInputAclStep());
        this.renderComponent({...config} as any, methods as any, identity?.events ?? null);
    }

    dispose(): void {
        if (this._DISPOSED) return;
        this._DISPOSED = true;
        if (this._DEBOUNCE) clearTimeout(this._DEBOUNCE);
        this._SOURCE_UNSUBSCRIBE?.();
        this._SELECTED_ROWS_UNSUBSCRIBE?.();
        this._AVAILABLE_ROWS_UNSUBSCRIBE?.();
        this._SELECTED_ROWS_UNSUBSCRIBE = null;
        this._AVAILABLE_ROWS_UNSUBSCRIBE = null;
        this._CHILDREN.forEach(child => child.dispose ? child.dispose() : child.disposeStep?.());
        this._CHILDREN.length = 0;
        this._FALLBACK_INPUT = null;
        this._AVAILABLE_ROWS.clear();
        this._SELECTED_ROWS.clear();
        this._AVAILABLE_SCROLL_ELEMENT = null;
        this._AVAILABLE_LIST_ELEMENT = null;
        this._MENU_RUNTIME_PROMISE = null;
        this._MENU_DATA = null;
        this._MENU_ATTRS = null;
        this._MENU_RUNTIME_REQUESTED = false;
        this._VALIDATOR = null;
        this._VALIDATE_RUNTIME_PROMISE = null;
        this._LABEL_RUNTIME_PROMISE = null;
        this._MENU_CONTENT.set(null);
        this.getScope().dispose();
        this.disposeStep();
    }

    override renderContentComponent(attrs:PartAttrDefault, _data:Record<string,CoreObservable.App<any>>):CoreReactive.App {
        return CoreReactive.App.section({attrs:{...attrs},className:["d-block","w-100"],children:[
            this.executeSchemaPart(ComponentLabelTraitDefinition.schemas.LABEL.part,{}),
            this.executeSchemaPart(Schemas.MAIN.part,{}),
            this.executeSchemaPart(Schemas.VALIDATE.part,{}),
        ]});
    }

    override renderManagerComponent(partName:string, attrs:PartAttrDefault, data:Record<string,CoreObservable.App<any>>, extra?:any):CoreReactive.App {
        switch(partName) {
            case ComponentStructureTrait.schemas.COMPONENT.part: return ComponentStructureTrait.renderComponentSchema(this,attrs,data);
            case ComponentStructureTrait.schemas.STRUCTURE.part: return ComponentStructureTrait.renderStructureSchema(this,attrs,data);
            case ComponentLabelTraitDefinition.schemas.LABEL.part: return this.renderLabel(attrs,data);
            case Schemas.MAIN.part: return this.renderMain(attrs,data);
            case Schemas.MENU.part: return this.renderMenu(attrs,data);
            case Schemas.SEARCH.part: return this.renderSearch(attrs,data);
            case Schemas.AVAILABLE_LIST.part: return this.renderAvailable(attrs,data);
            case Schemas.SELECTED_LIST.part: return this.renderSelected(attrs,data);
            case Schemas.VALIDATE.part: return this.renderValidate(attrs,data);
            default: return super.renderManagerComponent(partName,attrs,data,extra);
        }
    }

    private renderLabel(_attrs:PartAttrDefault,data:Record<string,CoreObservable.App<any>>):CoreReactive.App {
        const bind=this._COMPONENT_PROPS_BIND;
        const label=data?.prop_labelTitle??bind.prop_labelTitle;
        const tooltip=data?.prop_labelTooltipDescription??bind.prop_labelTooltipDescription;
        const show=data?.prop_labelShow??bind.prop_labelShow;
        return CoreObservable.App.conditionWhen([show,label,tooltip,this._LABEL_RUNTIME_READY],(visible,title,description)=>!!visible&&((title!=null&&title!=="")||(description!=null&&description!=="")),()=>{
            const runtime=this._LABEL_RUNTIME;
            if(!runtime){void this.loadLabelRuntime();return null;}
            const props:any={};
            for(const key of Object.keys(ComponentLabelTraitDefinition.props)) props[key]=data?.[key]??bind[key];
            props.classList=["d-block"];
            props.styles={marginBlockEnd:UtilStyle.Css_Margin(CoreConfig.Settings.SizeName.get())};
        const child=new runtime.Component(props,{CLICK:()=>{
            this.ensureMenuRuntime();
            requestAnimationFrame(()=>((this._SEARCH_INPUT?.getElement() as HTMLElement | undefined)?.querySelector("input") as HTMLInputElement | null)?.focus());
        }} as any);
            this._CHILDREN.push(child as any);
            return child.getReactiveElement() as CoreReactive.App;
        },()=>null,this.getScope()) as any;
    }

    private loadLabelRuntime():Promise<InputAclLabelRuntime|null>{
        if(this._LABEL_RUNTIME)return Promise.resolve(this._LABEL_RUNTIME);
        if(this._LABEL_RUNTIME_PROMISE)return this._LABEL_RUNTIME_PROMISE;
        this._LABEL_RUNTIME_PROMISE=import("../componentLabel/runtime").then(runtime=>{
            this._LABEL_RUNTIME_PROMISE=null;
            if(this._DISPOSED)return runtime;
            this._LABEL_RUNTIME=runtime;
            this._LABEL_RUNTIME_READY.set(this._LABEL_RUNTIME_READY.get()+1);
            return runtime;
        }).catch(error=>{
            this._LABEL_RUNTIME_PROMISE=null;
            if(!this._DISPOSED)console.error("ComponentInputAcl could not load label support",error);
            return null;
        });
        return this._LABEL_RUNTIME_PROMISE;
    }

    private renderMain(attrs:PartAttrDefault,data:Record<string,CoreObservable.App<any>>):CoreReactive.App {
        this.connectValue(data?.prop_value??this._COMPONENT_PROPS_BIND.prop_value);
        const name=data?.prop_name??this._COMPONENT_PROPS_BIND.prop_name;
        const hidden=CoreReactive.App.input({attrs:{type:"hidden",name:name.get()},attrsBind:{value:this._COMMITTED.map((items:AclItem[])=>JSON.stringify(items),this.getScope()) as any}});
        return CoreReactive.App.section({attrs:{...attrs},className:["d-block","w-100"],children:[this.executeSchemaPart(Schemas.MENU.part,{}),hidden]});
    }

    private renderMenu(attrs:PartAttrDefault,data:Record<string,CoreObservable.App<any>>):CoreReactive.App {
        // createComponentElement replaces the render scope. Subscribe while
        // rendering so the initial render does not dispose this listener.
        this._MENU_OPEN.subscribe((isOpen:boolean)=>this.onPositionMenuVisibilityChanged(isOpen),this.getScope());
        this._MENU_ATTRS = attrs;
        this._MENU_DATA = data;
        // The menu body is built after the runtime import resolves, so keep the
        // owner chain to create those children in this component's event runtime.
        this._MENU_WORKFLOW_COMPOSITION = CoreComponents.Tools.Workflow.Capture_ComponentWorkflowComposition();
        if (!this._MENU_CONTENT.get()) this._MENU_CONTENT.set(this.renderMenuFallback(attrs, data));
        return CoreReactive.App.part("section",{attrs:{...attrs},className:["position-relative","w-100"],children:[this._MENU_CONTENT]});
    }

    private renderMenuFallback(attrs:PartAttrDefault,data:Record<string,CoreObservable.App<any>>):CoreReactive.App {
        const bind=this._COMPONENT_PROPS_BIND;
        const disabled=data?.prop_isDisable??bind.prop_isDisable;
        const iconSource=data?.prop_icon??bind.prop_icon;
        const iconColor=data?.prop_iconColor??bind.prop_iconColor;
        const displayValue=CoreObservable.App.computed((items:AclItem[],concat:string)=>items.map(item=>item.name).join(concat??","),[this._COMMITTED,bind.prop_concat],this.getScope());
        const headerBackground=data?.prop_backgroundColorHeaderList??bind.prop_backgroundColorHeaderList;
        const formBackground=CoreObservable.App.computed((background:string|null)=>background??UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY,UtilConst.ColorGrad.GRADE_1),[headerBackground],this.getScope());
        const headerInput=new ComponentInputRuntime.Component({
            prop_value:displayValue as any,
            prop_placeholder:(data?.prop_title??bind.prop_title) as any,
            prop_isDisable:true,
            prop_labelShow:false,
            prop_icon:iconSource as any,
            prop_colorIcon:iconColor as any,
            prop_backgroundColorForm:formBackground as any,
            styles:{flex:"1 1 auto",minWidth:"0",pointerEvents:"none"},
        } as any);
        this._FALLBACK_INPUT=headerInput;
        this._CHILDREN.push(headerInput as any);
        const header=CoreReactive.App.section({
            className:["d-flex","w-100"],
            attrsBind:{"aria-disabled":disabled.map((value:boolean)=>value?"true":"false",this.getScope()) as any},
            styles:{alignItems:"stretch",minWidth:"0",cursor:"pointer"},
            on:{click:()=>{if(!disabled.get())this.ensureMenuRuntime();}},
            children:[headerInput.getReactiveElement()],
        });
        return CoreReactive.App.part("section",{attrs:{...attrs},className:["position-relative","w-100"],stylesBind:{opacity:disabled.map((value:boolean)=>value?"0.6":"1",this.getScope()) as any},children:[header]});
    }

    private ensureMenuRuntime():void {
        if(this._DISPOSED)return;
        const disabled=this._MENU_DATA?.prop_isDisable??this._COMPONENT_PROPS_BIND.prop_isDisable;
        if(disabled?.get?.())return;
        this._MENU_RUNTIME_REQUESTED=true;
        if(this._MENU_RUNTIME){this._MENU_RUNTIME_REQUESTED=false;this.requestPositionMenuOpen();return;}
        if(this._MENU_RUNTIME_PROMISE)return;
        void this.loadMenuRuntime().then((runtime)=>{
            if(this._DISPOSED)return;
            this._MENU_RUNTIME=runtime;
            const attrs=this._MENU_ATTRS??({} as PartAttrDefault);
            const data=this._MENU_DATA??{};
            const composition=this._MENU_WORKFLOW_COMPOSITION;
            const content=composition
                ? CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
                    composition,
                    ()=>this.renderMenuWithRuntime(attrs,data,runtime),
                )
                : this.renderMenuWithRuntime(attrs,data,runtime);
            this._MENU_CONTENT.set(content);
            if(this._FALLBACK_INPUT){
                const fallbackIndex=this._CHILDREN.indexOf(this._FALLBACK_INPUT as any);
                if(fallbackIndex>=0)this._CHILDREN.splice(fallbackIndex,1);
                this._FALLBACK_INPUT.dispose?.();
                this._FALLBACK_INPUT=null;
            }
            if(this._MENU_RUNTIME_REQUESTED){
                this._MENU_RUNTIME_REQUESTED=false;
                this.requestPositionMenuOpen();
            }
        }).catch((error)=>{if(!this._DISPOSED)console.error("ComponentInputAcl could not load its menu runtime",error);});
    }

    private loadMenuRuntime():Promise<InputAclMenuRuntime>{
        if(this._MENU_RUNTIME)return Promise.resolve(this._MENU_RUNTIME);
        if(!this._MENU_RUNTIME_PROMISE){
            this._MENU_RUNTIME_PROMISE=Promise.all([
                import("../componentPositionMenu/runtime"),
                import("../componentInput/runtime"),
                import("../componentButton/runtime"),
                import("../componentBorder/runtime"),
                import("../componentIcon/runtime"),
                import("../../../module_icons/basic/methods"),
                import("../../../module_icons/src/arrowDoubleLeft/Definition"),
                import("../../../module_icons/src/arrowDoubleRight/Definition"),
                import("../../../module_icons/src/statusChecked/Definition"),
                import("../../../module_icons/src/statusUnchecked/Definition"),
                import("../../../module_icons/src/filesDelete/Definition"),
                import("../componentWidget/runtime"),
            ]).then(([PositionMenu,Input,Button,Border,Icon,IconFactory,ArrowDoubleLeft,ArrowDoubleRight,StatusChecked,StatusUnchecked,FilesDelete,Widget])=>{
                const runtime={PositionMenu,Input,Button,Border,Icon,IconFactory,ArrowDoubleLeft,ArrowDoubleRight,StatusChecked,StatusUnchecked,FilesDelete,Widget};
                if(!this._DISPOSED)this._MENU_RUNTIME=runtime;
                return runtime;
            }).catch((error)=>{this._MENU_RUNTIME_PROMISE=null;throw error;});
        }
        return this._MENU_RUNTIME_PROMISE;
    }

    private renderMenuWithRuntime(attrs:PartAttrDefault,data:Record<string,CoreObservable.App<any>>,runtime:InputAclMenuRuntime):CoreReactive.App {
        const bind=this._COMPONENT_PROPS_BIND;
        const disabled=data?.prop_isDisable??bind.prop_isDisable;
        const iconSource=data?.prop_icon??bind.prop_icon;
        const iconColor=data?.prop_iconColor??bind.prop_iconColor;
        const displayValue=CoreObservable.App.computed((items:AclItem[],concat:string)=>items.map(item=>item.name).join(concat??","),[this._COMMITTED,bind.prop_concat],this.getScope());
        const headerBackground=data?.prop_backgroundColorHeaderList??bind.prop_backgroundColorHeaderList;
        const formBackground=CoreObservable.App.computed((background:string|null)=>background??UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY,UtilConst.ColorGrad.GRADE_1),[headerBackground],this.getScope());
        const headerInput=new runtime.Input.Component({
            prop_value:displayValue as any,
            prop_placeholder:(data?.prop_title??bind.prop_title) as any,
            prop_isDisable:true,
            prop_labelShow:false,
            prop_icon:iconSource as any,
            prop_colorIcon:iconColor as any,
            prop_backgroundColorForm:formBackground as any,
            styles:{flex:"1 1 auto",minWidth:"0",pointerEvents:"none"},
        } as any);
        const header=CoreReactive.App.section({className:["d-flex","w-100"],attrsBind:{"aria-disabled":disabled.map((value:boolean)=>value?"true":"false",this.getScope()) as any},styles:{alignItems:"stretch",minWidth:"0"},children:[headerInput.getReactiveElement()]});
        const bodyHeight=data?.prop_bodyHeight??bind.prop_bodyHeight;
        const menuBodyHeight=CoreObservable.App.computed((height:any)=>`${Number(height)||300}px`,[bodyHeight],this.getScope());
        const positionMenu=()=>new runtime.PositionMenu.Component({
            classList:["position-relative","d-block","w-100"],
            prop_structureClass:["w-100"],
            prop_menuSelector:header,
            prop_menuBody:this.executeSchemaPart(Schemas.SEARCH.part,{}),
            prop_menuBodyWidth:"100%",
            prop_menuBodyHeight:menuBodyHeight as any,
            prop_menuBackgroundColor:UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY,UtilConst.ColorGrad.GRADE_1),
            prop_menuBorderColor:(data?.prop_borderColorSelector??bind.prop_borderColorSelector) as any,
            prop_menuBorderWidth:UtilConst.Sizes.M,
            prop_menuIsOpen:this._MENU_OPEN,
            prop_menuBtnAcceptHas:true,
            prop_menuBtnAcceptTitle:CoreLanguage.App.translate(Keys.category.components.inputAcl.texts.accept) as any,
            prop_menuBtnRejectHas:true,
            prop_menuBtnRejectTitle:CoreLanguage.App.translate(Keys.category.components.inputAcl.texts.cancel) as any,
        } as any,{
            CLICK_ACCEPT:(event:Event)=>{
                this.accept(event);
                return true;
            },
            CLICK_REJECT:(event:Event)=>this.cancel(event),
        } as any);
        this._POSITION_MENU=CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
            (child:any,childName:string)=>{if(child!==this)this.renderWorkflowChild(child,childName);},
            positionMenu,
            this.getComponentWorkflow(),
        );
        this._CHILDREN.push(headerInput as any,this._POSITION_MENU as any);
        return CoreReactive.App.part("section",{attrs:{...attrs},className:["position-relative","w-100"],stylesBind:{opacity:disabled.map((value:boolean)=>value?"0.6":"1",this.getScope()) as any},children:[this._POSITION_MENU.getReactiveElement()]});
    }

    private requestPositionMenuOpen():void {
        const menu=this._POSITION_MENU;
        if(!menu||this._DISPOSED||this._MENU_OPEN.get())return;
        setTimeout(()=>{
            if(this._DISPOSED||this._MENU_OPEN.get())return;
            menu.getElement().querySelector<HTMLElement>('[data-part-name="part-formFloatMenu-selector"]')?.click();
        },0);
    }

    private renderSearch(attrs:PartAttrDefault,data:Record<string,CoreObservable.App<any>>):CoreReactive.App {
        const runtime=this._MENU_RUNTIME;
        if(!runtime)return CoreReactive.App.div({attrs:{...attrs}});
        const bind=this._COMPONENT_PROPS_BIND;
        const search=new runtime.Input.Component({
            prop_value:this._SEARCH as any,
            prop_placeholder:CoreLanguage.App.translate(Keys.category.components.inputAcl.texts.search).get(),
            prop_isDisable:(data?.prop_isDisable??bind.prop_isDisable) as any,
            prop_labelShow:false,
            prop_type:runtime.Input.InputTypes.SEARCH,
            prop_icon:(data?.prop_iconSearch??bind.prop_iconSearch) as any,
            prop_colorIcon:(data?.prop_iconSearchColor??bind.prop_iconSearchColor) as any,
        } as any,{
            INPUT_CHANGE:(_event:Event,_dataArgs:any,componentArgs:any)=>this.onSearch(componentArgs?.VALUE??""),
        } as any);
        this._SEARCH_INPUT=search;
        this._CHILDREN.push(search as any);

        const borderColor=CoreObservable.App.computed(
            (color:string|null)=>color??UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY,UtilConst.ColorGrad.GRADE_1),
            [data?.prop_borderColorSelector??bind.prop_borderColorSelector],
            this.getScope(),
        );
        const panelStyles={height:"100%",maxHeight:"100%",minHeight:"0",padding:"0",overflow:"hidden",boxSizing:"border-box"};
        const availablePanel=this.createMenuChild("availablePanel",()=>new runtime.Border.Component({
            classList:["d-block","w-100","h-100"],
            prop_structureClass:["w-100","h-100"],
            prop_workflowChildName:"availablePanel",
            prop_content:CoreReactive.App.section({className:["w-100","h-100"],children:[]}),
            prop_borderColor:borderColor,
            prop_borderType:runtime.Border.BorderTypes.SOLID,
            prop_borderClass:["h-100","p-0"],
            prop_borderStyles:panelStyles,
        } as any));
        // Available rows render inside this Border, so establish it as their
        // workflow owner before the reactive list is built. The composition
        // context must also be captured here: reactive children are inserted
        // later, after this synchronous render has returned.
        this._AVAILABLE_WORKFLOW_PARENT=availablePanel;
        let availableContent!:CoreReactive.App;
        try{
            const availableSchema=Schemas.AVAILABLE_LIST;
            const availableAttrs:PartAttrDefault={
                "data-part-name":availableSchema.part,
                "id":this.getPartId(availableSchema.part),
            };
            const availableData=this.getSchemaPropsInPart(availableSchema.props);
            availableContent=CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
                (child:any,childName?:string)=>{
                    if(child!==availablePanel)(availablePanel as any).renderWorkflowChild(child,childName);
                },
                ()=>this.renderAvailable(availableAttrs,availableData),
                availablePanel.getComponentWorkflow(),
            );
        }finally{
            this._AVAILABLE_WORKFLOW_PARENT=null;
        }
        availablePanel.set("prop_content",availableContent as any);
        const selectedContent=this.executeSchemaPart(Schemas.SELECTED_LIST.part,{});
        const rtl=CoreConfig.Settings.DirectionRtl.observable();
        const selectAllDefinition=CoreObservable.App.computed(
            (directionRtl:boolean)=>directionRtl?runtime.ArrowDoubleLeft.Definition:runtime.ArrowDoubleRight.Definition,
            [rtl],
            this.getScope(),
        );
        const clearAllDefinition=CoreObservable.App.computed(
            (directionRtl:boolean)=>directionRtl?runtime.ArrowDoubleRight.Definition:runtime.ArrowDoubleLeft.Definition,
            [rtl],
            this.getScope(),
        );
        const buttonStyles={
            height:"2.5rem",
            padding:"0",
            border:"0",
            boxSizing:"border-box",
        };
        const selectAllButton=this.createMenuChild("selectAll",()=>new runtime.Button.Component({
            prop_workflowChildName:"selectAll",
            prop_btnType:"submit",
            prop_btnVariant:"icon",
            prop_btnSemantic:"submit",
            prop_btnTitle:CoreLanguage.App.translate(Keys.category.components.inputAcl.texts.selectAll).get(),
            prop_btnTitleStyles:{display:"none"},
            prop_btnIcon:selectAllDefinition as any,
            prop_btnBorderRadius:"50%",
            prop_btnWidth:"2.5rem",
            prop_btnStyles:buttonStyles,
        } as any,{
            CLICK:(event:Event)=>{
                event.preventDefault();
                if(!bind.prop_multiSelect.get())return;
                const current=this._STAGED.get();
                this._STAGED.set([...current,...this._AVAILABLE.get().filter(item=>!this.has(current,item.id))]);
            },
        } as any));
        const clearAllButton=this.createMenuChild("clearAll",()=>new runtime.Button.Component({
            prop_workflowChildName:"clearAll",
            prop_btnType:"submit",
            prop_btnVariant:"icon",
            prop_btnSemantic:"submit",
            prop_btnTitle:CoreLanguage.App.translate(Keys.category.components.inputAcl.texts.clearAll).get(),
            prop_btnTitleStyles:{display:"none"},
            prop_btnIcon:clearAllDefinition as any,
            prop_btnBorderRadius:"50%",
            prop_btnWidth:"2.5rem",
            prop_btnStyles:buttonStyles,
        } as any,{
            CLICK:(event:Event)=>{
                event.preventDefault();
                this._STAGED.set([]);
            },
        } as any));

        const positionButton=(button:ComponentButtonInstance,position:"top"|"bottom"):CoreReactive.App=>CoreReactive.App.section({
            className:["position-absolute"],
            attrs:{"data-position-element":position},
            styles:{
                left:"50%",
                width:"2.5rem",
                height:"2.5rem",
                ...(position==="top"?{top:"35%"}:{bottom:"35%"}),
                transform:position==="top"?"translate(-50%, -50%)":"translate(-50%, 50%)",
                zIndex:"1",
            },
            children:[button.getReactiveElement()],
        });
        const controls=CoreReactive.App.section({
            className:["col-2","position-relative"],
            styles:{height:"100%",maxHeight:"100%",minHeight:"0",padding:"0"},
            children:[
                CoreObservable.App.conditionWhen([bind.prop_multiSelect],(multiSelect:boolean)=>multiSelect,()=>positionButton(selectAllButton,"top"),()=>null,this.getScope()) as any,
                positionButton(clearAllButton,"bottom"),
            ],
        });
        const columns=CoreReactive.App.section({
            className:["row","gx-2","m-0","flex-grow-1"],
            styles:{maxHeight:"100%",minHeight:"0",flex:"1 1 0",alignItems:"stretch"},
            children:[
                CoreReactive.App.section({className:["col-5","h-100"],styles:{height:"100%",maxHeight:"100%",minHeight:"0",padding:"0"},children:[availablePanel.getReactiveElement()]}),
                controls,
                CoreReactive.App.section({className:["col-5","h-100"],styles:{height:"100%",maxHeight:"100%",minHeight:"0",padding:"0"},children:[selectedContent]}),
            ],
        });
        return CoreReactive.App.section({attrs:{...attrs},className:["d-flex","flex-column","gap-2","p-2"],styles:{height:"100%",minHeight:"0",boxSizing:"border-box"},children:[
            search.getReactiveElement(),
            columns,
            CoreObservable.App.conditionWhen([this._ERROR],(error)=>!!error,()=>CoreReactive.App.div({styles:{color:UtilStyle.Css_Color(UtilConst.ColorMain.ERROR,UtilConst.ColorGrad.GRADE_1)},children:[this._ERROR]}),()=>null,this.getScope()),
        ]});
    }

    private createMenuChild<T>(name:string,create:()=>T):T {
        return this.createMenuChildFor(this,name,create);
    }

    private createMenuChildFor<T>(parent:any,name:string,create:()=>T):T {
        const child=CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
            (component:any,childName?:string)=>{
                if(component!==parent)parent.renderWorkflowChild(component,childName??name);
            },
            create,
            parent.getComponentWorkflow(),
        );
        this._CHILDREN.push(child as Child);
        return child;
    }

    private renderAvailable(attrs:PartAttrDefault,_data:Record<string,CoreObservable.App<any>>):CoreReactive.App {
        const runtime=this._MENU_RUNTIME;
        if(!runtime)return CoreReactive.App.section({attrs:{...attrs},className:["w-100","h-100"]});
        const bind=this._COMPONENT_PROPS_BIND;
        const sourceType=this._MENU_DATA?.prop_type??bind.prop_type;
        const workflowParent=this._AVAILABLE_WORKFLOW_PARENT??this;
        const isStatic=sourceType.get()===AclSourceType.STATIC;
        const availableRowsList=CoreReactive.App.section({
            attrs:isStatic?{...attrs}:undefined,
            className:["overflow-auto","w-100","h-100"],
            styles:{minHeight:"0",maxHeight:"100%",overflowY:"auto",overflowX:"hidden",boxSizing:"border-box"},
            on:isStatic?{}:{scroll:(event:Event)=>{
                const element=event.currentTarget as HTMLElement;
                this._AVAILABLE_SCROLL_ELEMENT=element;
                if(element.scrollTop+element.clientHeight+50>=element.scrollHeight)void this.fetchPage(false);
            }},
            children:[],
        });
        this._AVAILABLE_LIST_ELEMENT=availableRowsList.getElement() as HTMLElement;
        this._AVAILABLE_SCROLL_ELEMENT=this._AVAILABLE_LIST_ELEMENT;
        this._AVAILABLE_ROWS_UNSUBSCRIBE?.();

        // Static options are local data; rendering them through ComponentWidget adds
        // an unnecessary runtime boundary and can leave the list empty. Keep the
        // server-backed path in Widget, while both sources share one stable,
        // keyed DOM list. Observable children arrays would detach every row on
        // each update and can reset the browser's scroll position.
        if(isStatic){
            this._AVAILABLE_WIDGET=null;
            const syncRows=(items:AclItem[])=>this.syncAvailableRows(items,workflowParent);
            this._AVAILABLE_ROWS_UNSUBSCRIBE=this._AVAILABLE.subscribe(syncRows,this.getScope());
            this.applyStaticFilter();
            syncRows(this._AVAILABLE.get());
            return availableRowsList;
        }

        const widget=this.createMenuChildFor(workflowParent,"availableListWidget",()=>new runtime.Widget.Component({
            prop_fetch:{url:"",data:null},
            // Keep one stable scroll container in the Widget. Replacing a
            // reactive array removes every row before reinserting it, which
            // can clamp scrollTop to zero while a page is appended.
            prop_layoutContent:availableRowsList,
            prop_widgetClass:["w-100","h-100"],
            prop_widgetStyles:{width:"100%",height:"100%","min-height":"0"},
            prop_widgetWidth:"100%",
            prop_widgetHeight:"100%",
            prop_widgetMinHeight:"0",
            // BorderShow controls the entire Widget body, including its rows.
            // Keep it visible and disable only the decorative border edges.
            prop_componentBorderShow:true,
            prop_componentBorderTopHas:false,
            prop_componentBorderRightHas:false,
            prop_componentBorderBottomHas:false,
            prop_componentBorderLeftHas:false,
            prop_componentBorderStructureStyles:{width:"100%",height:"100%","min-height":"0"},
        } as any));
        this._AVAILABLE_WIDGET=widget;
        const syncRows=(items:AclItem[])=>this.syncAvailableRows(items,widget);
        syncRows(this._AVAILABLE.get());
        this._AVAILABLE_ROWS_UNSUBSCRIBE=this._AVAILABLE.subscribe(syncRows,this.getScope());

        return CoreReactive.App.section({
            attrs:{...attrs},
            className:["w-100","h-100"],
            styles:{minHeight:"0",maxHeight:"100%"},
            children:[widget.getReactiveElement()],
        });
    }

    private syncAvailableRows(items:AclItem[],workflowParent:any):void {
        const listElement=this._AVAILABLE_LIST_ELEMENT;
        if(!listElement||this._DISPOSED)return;
        const elements=this.renderAvailableRows(uniqueAclItems(items),workflowParent).map(row=>row.getElement() as HTMLElement);
        const wanted=new Set(elements);
        Array.from(listElement.children).forEach(child=>{
            if(!wanted.has(child as HTMLElement))child.remove();
        });
        // Reuse the cached element for each id. Appending a page only inserts the
        // new rows; existing nodes stay mounted, so scrollTop remains stable.
        elements.forEach((element,index)=>{
            const current=listElement.children.item(index);
            if(current!==element)listElement.insertBefore(element,current);
        });
    }

    private renderAvailableRows(items:AclItem[],workflowParent:any=this):CoreReactive.App[] {
        const runtime=this._MENU_RUNTIME;
        return runtime?items.map(item=>this.createAclItemRow(item,"available",runtime,workflowParent)):[];
    }

    private renderSelected(attrs:PartAttrDefault,_data:Record<string,CoreObservable.App<any>>):CoreReactive.App {
        const runtime=this._MENU_RUNTIME;
        if(!runtime)return CoreReactive.App.section({attrs:{...attrs},className:["w-100","h-100"]});

        const selectedList=CoreReactive.App.section({
            attrs:{...attrs},
            className:["overflow-auto","w-100","h-100"],
            styles:{minHeight:"0",maxHeight:"100%"},
            children:[],
        });
        const listElement=selectedList.getElement() as HTMLElement;
        const bind=this._COMPONENT_PROPS_BIND;
        const borderColor=CoreObservable.App.computed(
            (color:string|null)=>color??UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY,UtilConst.ColorGrad.GRADE_1),
            [this._MENU_DATA?.prop_borderColorSelector??bind.prop_borderColorSelector],
            this.getScope(),
        );
        const panelStyles={height:"100%",maxHeight:"100%",minHeight:"0",padding:"0",overflow:"hidden",boxSizing:"border-box"};
        // Create the containing Border before its rows so their workflow nodes
        // are composed under this panel from the start, instead of being moved
        // from ComponentInputAcl after rendering.
        const selectedPanel=this.createMenuChild("selectedPanel",()=>new runtime.Border.Component({
            classList:["d-block","w-100","h-100"],
            prop_structureClass:["w-100","h-100"],
            prop_workflowChildName:"selectedPanel",
            prop_content:selectedList,
            prop_borderColor:borderColor,
            prop_borderType:runtime.Border.BorderTypes.SOLID,
            prop_borderClass:["h-100","p-0"],
            prop_borderStyles:panelStyles,
        } as any));
        const renderRows=(items:AclItem[])=>{
            const uniqueItems=uniqueAclItems(items);
            const activeKeys=new Set(uniqueItems.map(item=>aclItemKey(item.id)));
            for(const [key,row] of this._SELECTED_ROWS){
                if(activeKeys.has(key))continue;
                this._SELECTED_ROWS.delete(key);
                this.releaseMenuChild(row.icon,row.border,"icon");
                this.releaseMenuChild(row.border,selectedPanel,`selectedItem_${key}`);
            }
            const elements=uniqueItems.map(item=>this.createAclItemRow(item,"selected",runtime,selectedPanel).getElement() as HTMLElement);
            const wanted=new Set(elements);

            Array.from(listElement.children).forEach(child=>{
                if(!wanted.has(child as HTMLElement))child.remove();
            });

            elements.forEach((element,index)=>{
                const current=listElement.children.item(index);
                if(current!==element)listElement.insertBefore(element,current);
            });
        };

        this._SELECTED_ROWS_UNSUBSCRIBE?.();
        renderRows(this._STAGED.get());
        this._SELECTED_ROWS_UNSUBSCRIBE=this._STAGED.subscribe(renderRows,this.getScope());
        return selectedPanel.getReactiveElement() as CoreReactive.App;
    }

    private releaseMenuChild(child:Child,parent?:any,childName?:string):void {
        const index=this._CHILDREN.indexOf(child);
        if(index>=0)this._CHILDREN.splice(index,1);
        if(parent&&childName&&typeof parent.clearWorkflowChildSlot==="function"){
            parent.clearWorkflowChildSlot(childName);
            return;
        }
        if(child.dispose)child.dispose();
        else child.disposeStep?.();
    }

    /** Build both sides of the ACL with the same Border → Icon + bold title structure. */
    private createAclItemRow(item:AclItem,side:"available"|"selected",runtime:InputAclMenuRuntime,workflowParent:any=this):CoreReactive.App {
        const cache=side==="available"?this._AVAILABLE_ROWS:this._SELECTED_ROWS;
        const key=aclItemKey(item.id);
        const existing=cache.get(key);
        if(existing){
            if(existing.name.get()!==item.name)existing.name.set(item.name);
            return existing.element;
        }

        const bind=this._COMPONENT_PROPS_BIND as unknown as Record<string,CoreObservable.App<any>>;
        const menuData=this._MENU_DATA??{};
        const prop=(name:string):CoreObservable.App<any>=>menuData[name]??bind[name];
        const selected=side==="selected"
            ? new CoreObservable.App(true)
            : CoreObservable.App.computed((items:AclItem[])=>this.has(items,item.id),[this._STAGED],this.getScope());
        const color=(selectedName:string,unselectedName:string,selectedDefault:string,unselectedDefault:string)=>CoreObservable.App.computed(
            (isSelected:boolean,selectedValue:string|null,unselectedValue:string|null)=>isSelected?(selectedValue??selectedDefault):(unselectedValue??unselectedDefault),
            [selected,prop(selectedName),prop(unselectedName)],
            this.getScope(),
        );
        const contentColor=color(
            "prop_itemAclColorSelected","prop_itemAclColorUnSelected",
            UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY,UtilConst.ColorGrad.GRADE_1),
            UtilStyle.Css_Color(UtilConst.ColorMain.PRIMARY,UtilConst.ColorGrad.GRADE_1),
        );
        const backgroundColor=color(
            "prop_itemAclBackgroundColorSelected","prop_itemAclBackgroundColorUnSelected",
            UtilStyle.Css_Color(UtilConst.ColorMain.SHAN,UtilConst.ColorGrad.GRADE_1),
            UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY,UtilConst.ColorGrad.GRADE_4),
        );
        const borderColor=color(
            "prop_itemAclBorderColorSelected","prop_itemAclBorderColorUnSelected",
            UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY,UtilConst.ColorGrad.GRADE_1),
            UtilStyle.Css_Color(UtilConst.ColorMain.SECONDARY,UtilConst.ColorGrad.GRADE_1),
        );
        const hoverColor=(selectedName:string,unselectedName:string,normalColor:CoreObservable.App<any>)=>CoreObservable.App.computed(
            (isSelected:boolean,selectedValue:string|null,unselectedValue:string|null,normal:string)=>isSelected?(selectedValue??normal):(unselectedValue??normal),
            [selected,prop(selectedName),prop(unselectedName),normalColor],
            this.getScope(),
        );
        const contentColorHover=hoverColor("prop_itemAclColorSelectedHover","prop_itemAclColorUnSelectedHover",contentColor);
        const backgroundColorHover=hoverColor("prop_itemAclBackgroundColorSelectedHover","prop_itemAclBackgroundColorUnSelectedHover",backgroundColor);
        const iconColor=CoreObservable.App.computed(
            (isSelected:boolean,selectedIconColor:string|null,unselectedIconColor:string|null,textColor:string)=>
                isSelected?(selectedIconColor??textColor):(unselectedIconColor??textColor),
            [selected,prop("prop_itemAclIconColorSelected"),prop("prop_itemAclIconColorUnSelected"),contentColor],
            this.getScope(),
        );
        const iconDefinition=side==="selected"
            ? runtime.FilesDelete.Definition
            : CoreObservable.App.computed(
                (isSelected:boolean)=>isSelected?runtime.StatusChecked.Definition:runtime.StatusUnchecked.Definition,
                [selected],
                this.getScope(),
            );
        // The Border is created first so its icon can be registered beneath that
        // item's workflow node, while the observable slot fills after construction.
        const iconSlot=new CoreObservable.App<any>(null);
        const name=new CoreObservable.App(item.name);
        const sizeName=CoreConfig.Settings.SizeName.observable();
        const directionRtl=CoreConfig.Settings.DirectionRtl.observable();
        const contentStyles=CoreObservable.App.computed(
            (size:UtilConst.Sizes,isRtl:boolean)=>({display:"flex",alignItems:"center",direction:isRtl?"rtl":"ltr",width:"100%",minWidth:"0",gap:UtilStyle.Css_Margin(size)}),
            [sizeName,directionRtl],
            this.getScope(),
        );
        const iconBoxSize=CoreObservable.App.computed(
            (size:UtilConst.Sizes)=>{
                return UtilStyle.Css_SizeCalc(
                    UtilStyle.Css_Padding(size) as any,
                    UtilConst.Operation.ADD,
                    UtilStyle.Css_Height(size) as any,
                    UtilConst.Operation.ADD,
                    UtilStyle.Css_Padding(size) as any,
                );
            },
            [sizeName],
            this.getScope(),
        );
        const iconContainerStyles=CoreObservable.App.computed(
            (boxSize:string)=>({position:"relative",display:"flex",alignItems:"center",justifyContent:"center",width:boxSize,height:boxSize,flex:"0 0 auto",boxSizing:"border-box"}),
            [iconBoxSize],
            this.getScope(),
        );
        const iconStyles=CoreObservable.App.computed(
            (boxSize:string)=>({width:boxSize,height:boxSize,flex:"0 0 auto",boxSizing:"border-box"}),
            [iconBoxSize],
            this.getScope(),
        );
        const rowStyles=CoreObservable.App.computed(
            (size:UtilConst.Sizes)=>({display:"flex",alignItems:"center",minWidth:"0",boxSizing:"border-box",margin:UtilStyle.Css_Margin(size)}),
            [sizeName],
            this.getScope(),
        );
        const childName=`${side}Item_${key}`;
        const border=this.createMenuChildFor(workflowParent,childName,()=>{
            const instance=new runtime.Border.Component({
                prop_workflowChildName:childName,
                prop_content:CoreReactive.App.section({}),
                prop_borderType:runtime.Border.BorderTypes.SOLID,
                prop_borderClass:["d-block","cursor-pointer"],
                prop_borderStyles:rowStyles as any,
                prop_borderColor:borderColor as any,
                prop_borderColor_hover:borderColor as any,
                prop_contentColor:contentColor as any,
                prop_contentColor_hover:contentColorHover as any,
                prop_contentBackgroundColor:backgroundColor as any,
                prop_contentBackgroundColor_hover:backgroundColorHover as any,
            } as any,{
                CLICK_BORDER:()=>{
                    if(side==="available")this.toggle(item);
                    else this._STAGED.set(this._STAGED.get().filter(value=>value.id!==item.id));
                },
            } as any);
            return instance;
        });
        // Build the live row content in the Border's workflow context. Its
        // observable icon slot is populated later and must retain this owner
        // context when ClReactiveElement inserts the icon.
        const content=CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
            (child:any,nestedName?:string)=>{(border as any).renderWorkflowChild(child,nestedName??"icon");},
            ()=>{
                const iconContainer=CoreReactive.App.section({styles:iconContainerStyles as any,children:[iconSlot]});
                return CoreReactive.App.section({className:["d-flex","align-items-center","w-100"],styles:contentStyles as any,children:[iconContainer,CoreReactive.App.b({className:["text-truncate"],styles:{display:"block",minWidth:"0",flex:"1 1 0%",overflow:"hidden"},children:[name]})]});
            },
            (border as any).getComponentWorkflow(),
        );
        (border as any).set("prop_content",content);
        const iconInstance=CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
            (child:any,childName?:string)=>{(border as any).renderWorkflowChild(child,childName??"icon");},
            ()=>new runtime.Icon.Component({
                prop_workflowChildName:"icon",
                prop_icon:runtime.IconFactory.CreateIcon(iconDefinition as any,{size:24,primaryColor:iconColor as any,scope:this.getScope()}),
                prop_iconTitle:item.name,
                prop_iconClass:["d-flex","align-items-center","justify-content-center"],
                prop_iconStyles:iconStyles as any,
            } as any),
            (border as any).getComponentWorkflow(),
        );
        this._CHILDREN.push(iconInstance as any);
        iconSlot.set(iconInstance);

        const element=CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
            (child:any,nestedName?:string)=>workflowParent.renderWorkflowChild(child,nestedName??childName),
            ()=>border.getReactiveElement(),
            workflowParent.getComponentWorkflow(),
        ) as CoreReactive.App;
        const row={element,name,border,icon:iconInstance as Child};
        cache.set(key,row);
        return row.element;
    }

    private renderValidate(_attrs:PartAttrDefault,data:Record<string,CoreObservable.App<any>>):CoreReactive.App {
        const bind=this._COMPONENT_PROPS_BIND;
        const enabled=data?.prop_hasRules??bind.prop_hasRules;
        const rules=data?.prop_listRules??bind.prop_listRules;
        return CoreObservable.App.conditionWhen([enabled,rules,this._VALIDATE_RUNTIME_READY],(status,list)=>!!status&&Array.isArray(list)&&list.length>0,()=>{
            const runtime=this._VALIDATE_RUNTIME;
            if(!runtime){void this.loadValidateRuntime();return null;}
            if(!this._VALIDATOR)this._VALIDATOR=new runtime.Component({prop_listRules:rules as any,prop_msgRules:(data?.prop_msgRules??bind.prop_msgRules) as any,prop_isAbsolute:(data?.prop_isAbsoluteRule??bind.prop_isAbsoluteRule) as any,prop_title:(data?.prop_title??bind.prop_title) as any,prop_value:this._COMMITTED as any} as any);
            if(!this._CHILDREN.includes(this._VALIDATOR as any))this._CHILDREN.push(this._VALIDATOR as any);
            return this._VALIDATOR.getReactiveElement() as CoreReactive.App;
        },()=>null,this.getScope()) as any;
    }

    private loadValidateRuntime():Promise<InputAclValidateRuntime|null>{
        if(this._VALIDATE_RUNTIME)return Promise.resolve(this._VALIDATE_RUNTIME);
        if(this._VALIDATE_RUNTIME_PROMISE)return this._VALIDATE_RUNTIME_PROMISE;
        this._VALIDATE_RUNTIME_PROMISE=import("../componentValidate/runtime").then(runtime=>{
            this._VALIDATE_RUNTIME_PROMISE=null;
            if(this._DISPOSED)return runtime;
            this._VALIDATE_RUNTIME=runtime;
            this._VALIDATE_RUNTIME_READY.set(this._VALIDATE_RUNTIME_READY.get()+1);
            return runtime;
        }).catch(error=>{
            this._VALIDATE_RUNTIME_PROMISE=null;
            console.error("ComponentInputAcl could not load validation support",error);
            return null;
        });
        return this._VALIDATE_RUNTIME_PROMISE;
    }

    private connectValue(source:any):void {
        if(source===this._SOURCE)return;
        this._SOURCE_UNSUBSCRIBE?.();this._SOURCE=source;
        const current=CoreObservable.App.isObservable(source)?source.get():source;
        const normalize=(value:any):AclItem[]=>{
            const items=uniqueAclItems(Array.isArray(value)?value.filter(isAclItem):[]);
            return this._COMPONENT_PROPS_BIND.prop_multiSelect.get()?items:items.slice(0,1);
        };
        const initial=normalize(current);
        this._COMMITTED.set(initial.map(item=>({...item})));
        this._STAGED.set(initial.map(item=>({...item})));
        if(CoreObservable.App.isObservable(source))this._SOURCE_UNSUBSCRIBE=source.subscribe((value:any)=>{
            const items=normalize(value);
            this._COMMITTED.set(items.map(item=>({...item})));
            if(!this._MENU_OPEN.get())this._STAGED.set(items.map(item=>({...item})));
        },this.getScope());
    }
    private onPositionMenuVisibilityChanged(isOpen:boolean):void {
        if(this._DISPOSED)return;
        if(isOpen){
            if(this._MENU_SESSION_ACTIVE)return;
            this._MENU_SESSION_ACTIVE=true;
            this._STAGED.set(this._COMMITTED.get().map(item=>({...item})));
            if(this._COMPONENT_PROPS_BIND.prop_type.get()===AclSourceType.STATIC){
                this.applyStaticFilter();
            }else{
                // Keep server pages across popup close/open; only load again for a new query.
                const requestKey=this.getServerRequestKey();
                const sameRequestIsRunning=this._LOADING.get()&&this._IN_FLIGHT_REQUEST_KEY===requestKey;
                if(this._LOADED_REQUEST_KEY!==requestKey&&!sameRequestIsRunning){
                    if(this._DEBOUNCE){clearTimeout(this._DEBOUNCE);this._DEBOUNCE=null;}
                    if(this._LOADING.get()){
                        this._REQUEST_ID++;
                        this._LOADING.set(false);
                        this._IN_FLIGHT_REQUEST_KEY=null;
                    }
                    this._AVAILABLE.set([]);this._PAGE=1;this._FINISHED=false;this._ERROR.set(null);
                    void this.fetchPage(true);
                }
            }
            this.executeMethod("OPEN",new Event("click"),{});
            return;
        }
        // Selector clicks close the position menu without invoking its reject callback.
        // Roll back after the visibility change settles so explicit accept/reject can win.
        setTimeout(()=>{
            if(this._MENU_OPEN.get()||!this._MENU_SESSION_ACTIVE||this._MENU_COMMITTING)return;
            this._STAGED.set(this._COMMITTED.get().map(item=>({...item})));
            this._MENU_SESSION_ACTIVE=false;
            this.executeMethod("CANCEL",new Event("click"),{});
        },0);
    }
    private accept(event:Event):boolean {
        const staged=this._STAGED.get();
        const next=(this._COMPONENT_PROPS_BIND.prop_multiSelect.get()?staged:staged.slice(0,1)).map(item=>({...item}));
        this._MENU_COMMITTING=true;this._MENU_SESSION_ACTIVE=false;
        this._COMMITTED.set(next);this.set("prop_value",next);
        if(CoreObservable.App.isObservable(this._SOURCE))this._SOURCE.set(next);else this._SOURCE=next;
        this._MENU_COMMITTING=false;
        this.executeMethod("CHANGE",event,{VALUE:next});this.executeMethod("ACCEPT",event,{VALUE:next});
        return true;
    }
    private cancel(event:Event):void {
        this._MENU_COMMITTING=true;this._MENU_SESSION_ACTIVE=false;
        this._STAGED.set(this._COMMITTED.get().map(item=>({...item})));
        this._MENU_OPEN.set(false);this._MENU_COMMITTING=false;
        this.executeMethod("CANCEL",event,{});
    }
    private clear(event:Event):void {if(this._COMPONENT_PROPS_BIND.prop_isDisable.get())return;this._COMMITTED.set([]);this._STAGED.set([]);this.set("prop_value",[]);if(CoreObservable.App.isObservable(this._SOURCE))this._SOURCE.set([]);else this._SOURCE=[];this.executeMethod("CLEAR",event,{});this.executeMethod("CHANGE",event,{VALUE:[]});}
    private readCommitted():AclItem[]{return this._COMMITTED.get();}
    private toggle(item:AclItem):void {
        const items=this._STAGED.get();
        if(!this._COMPONENT_PROPS_BIND.prop_multiSelect.get()){
            this._STAGED.set([{...item}]);
            return;
        }
        if(this.has(items,item.id)){
            this._STAGED.set(items.filter(value=>value.id!==item.id));
            return;
        }
        this._STAGED.set([...items,{...item}]);
    }
    private has(items:AclItem[],id:string|number):boolean{return items.some(item=>item.id===id);}
    private onSearch(value:string):void {
        this._SEARCH.set(value||null);
        if(this._AVAILABLE_SCROLL_ELEMENT)this._AVAILABLE_SCROLL_ELEMENT.scrollTop=0;
        this._REQUEST_ID++;
        this._LOADING.set(false);
        this._IN_FLIGHT_REQUEST_KEY=null;
        this._LOADED_REQUEST_KEY=null;
        if(this._DEBOUNCE)clearTimeout(this._DEBOUNCE);
        if(this._COMPONENT_PROPS_BIND.prop_type.get()===AclSourceType.STATIC){
            this._PAGE=1;this._FINISHED=true;this._ERROR.set(null);
            this.applyStaticFilter();
            return;
        }
        this._DEBOUNCE=setTimeout(()=>{
            this._PAGE=1;this._FINISHED=false;this._AVAILABLE.set([]);
            void this.fetchPage(true);
        },Math.max(0,Number(this._COMPONENT_PROPS_BIND.prop_requestTimout.get())||400));
    }
    private async fetchPage(reset:boolean):Promise<void> {
        if(this._DISPOSED)return;
        const bind=this._COMPONENT_PROPS_BIND;
        if(bind.prop_type.get()===AclSourceType.STATIC){
            this._PAGE=1;this._FINISHED=true;this._ERROR.set(null);this._LOADING.set(false);
            this.applyStaticFilter();
            return;
        }
        if(this._LOADING.get()||(!reset&&this._FINISHED))return;
        const url=bind.prop_requestUrl.get()?.trim();
        if(!url){this._ERROR.set("A request URL is required for server mode.");this._FINISHED=true;return;}
        if(reset){this._PAGE=1;this._FINISHED=false;this._AVAILABLE.set([]);this._LOADED_REQUEST_KEY=null;}
        const widget=this._AVAILABLE_WIDGET;
        if(!widget){this._ERROR.set("The available-items widget is not ready.");return;}

        const requestId=++this._REQUEST_ID;
        const requestKey=this.getServerRequestKey();
        this._IN_FLIGHT_REQUEST_KEY=requestKey;
        const page=this._PAGE;
        this._LOADING.set(true);this._ERROR.set(null);
        try {
            const requestData=bind.prop_requestData.get()??{};
            const extraFields=Object.entries(requestData).filter(([name])=>!["count","search","page"].includes(name));
            const fields=[
                ...extraFields.map(([name,value])=>({name,value})),
                {name:"count",value:bind.prop_requestCount.get()},
                {name:"search",value:this._SEARCH.get()??""},
                {name:"page",value:page},
            ];
            const fetchConfig:WidgetFetchConfig={
                url,
                method:"POST",
                headers:bind.prop_requestHeaders.get()??undefined,
                contentType:"json",
                data:{contentType:"json",data:fields},
            };
            const result=await widget.request(fetchConfig);
            if(requestId!==this._REQUEST_ID||this._DISPOSED)return;
            if(!result){
                this._ERROR.set("The server request did not return a response.");
                this._FINISHED=true;
                return;
            }
            const path=bind.prop_responseItemsPath.get()??"";
            const payload=UtilTools.Data.GetByPath<unknown>(result.response,path);
            if(!Array.isArray(payload))throw new TypeError(`Expected an array at response path "${path}".`);
            if(!payload.every(isAclItem))throw new TypeError(`Every item at response path "${path}" must contain a string or numeric id and a string name.`);
            const items=payload.map(item=>({id:item.id,name:item.name}));
            const merged=reset?[]:[...this._AVAILABLE.get()];
            const seen=new Set(merged.map(item=>aclItemKey(item.id)));
            for(const item of items){const key=aclItemKey(item.id);if(!seen.has(key)){seen.add(key);merged.push(item);}}
            this._AVAILABLE.set(merged);
            this._LOADED_REQUEST_KEY=requestKey;
            this._FINISHED=items.length===0;
            if(items.length>0)this._PAGE++;
        } catch(error:any) {
            if(requestId===this._REQUEST_ID){
                this._ERROR.set(error?.message??"Request failed.");
                this._FINISHED=true;
            }
        } finally {
            if(requestId===this._REQUEST_ID){
                this._LOADING.set(false);
                this._IN_FLIGHT_REQUEST_KEY=null;
            }
        }
    }

    private getServerRequestKey():string {
        const bind=this._COMPONENT_PROPS_BIND;
        const request={
            url:bind.prop_requestUrl.get()?.trim()??"",
            headers:bind.prop_requestHeaders.get()??null,
            data:bind.prop_requestData.get()??null,
            count:bind.prop_requestCount.get(),
            search:this._SEARCH.get()??"",
        };
        try{return JSON.stringify(request);}
        catch{return `${request.url}|${request.search}`;}
    }

    private applyStaticFilter():void {
        const list=uniqueAclItems(this._COMPONENT_PROPS_BIND.prop_list.get().filter(isAclItem));
        const query=(this._SEARCH.get()??"").trim().toLocaleLowerCase();
        this._AVAILABLE.set(query?list.filter(item=>item.name.toLocaleLowerCase().includes(query)):list);
    }
}

function isAclItem(value:any):value is AclItem{return value!=null&&(typeof value.id==="string"||typeof value.id==="number")&&typeof value.name==="string";}
function aclItemKey(id:string|number):string{return `${typeof id}:${encodeURIComponent(String(id))}`;}
function uniqueAclItems(items:AclItem[]):AclItem[]{
    const seen=new Set<string>();
    return items.reduce<AclItem[]>((result,item)=>{
        const key=aclItemKey(item.id);
        if(!seen.has(key)){
            seen.add(key);
            result.push({id:item.id,name:item.name});
        }
        return result;
    },[]);
}
