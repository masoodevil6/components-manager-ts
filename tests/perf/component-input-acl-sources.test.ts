import {afterEach, describe, expect, it, vi} from "vitest";
import "./setup";
import * as CoreComponents from "@/core_components";
import * as CoreReactive from "@/core_reactive";
import {ComponentInputAcl} from "../../src/framework/module_ui/module_components/lists/componentInputAcl/ComponentInputAcl";

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.body.replaceChildren();
});

describe("ComponentInputAcl data sources", () => {
    it("requests the first server page when its lazy menu is opened by a click", async () => {
        const fetchMock=vi.fn(async()=>({
            status:200,ok:true,headers:{get:()=>"application/json"},
            json:async()=>({data:[{id:4,name:"4 - site_one"},{id:5,name:"5 - site_two"}],error:false,msg:"",client:{existRequest:true},admin:{is_login:true},extra:{module:null}}),
        }) as unknown as Response);
        vi.stubGlobal("fetch",fetchMock);
        const component=new ComponentInputAcl({
            prop_type:"server",prop_requestUrl:"/api/access-items",prop_responseItemsPath:"data",
        } as any);
        try {
            const root=component.getElement();
            document.body.appendChild(root);
            expect(fetchMock).not.toHaveBeenCalled();
            root.querySelector<HTMLElement>('[aria-disabled="false"]')!.click();
            await vi.waitFor(()=>expect((component as any)._POSITION_MENU?.get("prop_menuIsOpen")).toBe(true));
            await vi.waitFor(()=>expect(fetchMock).toHaveBeenCalledOnce());
            await vi.waitFor(()=>expect(root.textContent).toContain("4 - site_one"));
            expect(root.textContent).toContain("5 - site_two");
            const widgetBody=(component as any)._AVAILABLE_WIDGET.getElement().querySelector('[data-part-name="part-widget-body"]') as HTMLElement;
            expect(widgetBody.closest(".d-none")).toBeNull();
            expect((fetchMock.mock.calls[0] as any)[1].body.get("page")).toBe("1");
        } finally {
            (component as any)._POSITION_MENU?.closeMenu();
            await new Promise(resolve=>setTimeout(resolve,0));
            (component as any)._POSITION_MENU?._FLOAT_MENU_INSTANCE?.dispose();
            component.dispose();
        }
    });

    it("filters local entries and replaces the selected entry in single-select mode", () => {
        const component = new ComponentInputAcl({
            prop_type:"static",
            prop_multiSelect:false,
            prop_list:[
                {id:"viewer",name:"Viewer"},
                {id:"editor",name:"Editor"},
            ],
            prop_value:[{id:"viewer",name:"Viewer"}],
        } as any);

        try {
            component.getElement();
            (component as any)._SEARCH.set("edit");
            (component as any).applyStaticFilter();
            expect((component as any)._AVAILABLE.get()).toEqual([{id:"editor",name:"Editor"}]);

            (component as any).toggle({id:"editor",name:"Editor"});
            expect((component as any)._STAGED.get()).toEqual([{id:"editor",name:"Editor"}]);
            (component as any).toggle({id:"editor",name:"Editor"});
            expect((component as any)._STAGED.get()).toEqual([{id:"editor",name:"Editor"}]);
        } finally {
            component.dispose();
        }
    });

    it("renders static options directly in the available-items panel", async () => {
        const component = new ComponentInputAcl({
            prop_type:"static",
            prop_list:[
                {id:"viewer",name:"Viewer"},
                {id:"editor",name:"Editor"},
            ],
        } as any);

        try {
            document.body.appendChild(component.getElement());
            const runtime=await (component as any).loadMenuRuntime();
            (component as any)._MENU_RUNTIME=runtime;

            const availablePanel=(component as any).createMenuChild("availablePanel",()=>new runtime.Border.Component({
                prop_workflowChildName:"availablePanel",
                prop_content:CoreReactive.App.section({children:[]}),
            } as any));
            (component as any)._AVAILABLE_WORKFLOW_PARENT=availablePanel;
            const panel=CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
                (child:any,childName?:string)=>{
                    if(child!==availablePanel)availablePanel.renderWorkflowChild(child,childName);
                },
                ()=> (component as any).renderAvailable({"data-part-name":"part-input-acl-available-list"},{}),
                availablePanel.getComponentWorkflow(),
            );
            (component as any)._AVAILABLE_WORKFLOW_PARENT=null;
            availablePanel.set("prop_content",panel as any);
            document.body.appendChild(availablePanel.getElement());
            (component as any).onPositionMenuVisibilityChanged(true);

            (component as any)._SEARCH.set("edit");
            (component as any).applyStaticFilter();
            expect(availablePanel.getElement().textContent).toContain("Editor");
            expect(availablePanel.getElement().textContent).not.toContain("Viewer");
            (component as any)._SEARCH.set("");
            (component as any).applyStaticFilter();

            expect(availablePanel.getElement().textContent).toContain("Viewer");
            expect(availablePanel.getElement().textContent).toContain("Editor");
            const availableList=availablePanel.getElement().querySelector('[data-part-name="part-input-acl-available-list"]') as HTMLElement|null;
            expect(availableList).not.toBeNull();
            const entriesBeforeScroll=(component as any)._AVAILABLE.get();
            availableList!.scrollTop=80;
            availableList!.dispatchEvent(new Event("scroll"));
            expect(availableList!.scrollTop).toBe(80);
            expect((component as any)._AVAILABLE.get()).toBe(entriesBeforeScroll);
            expect(availablePanel.getElement().querySelectorAll("component-border").length).toBeGreaterThanOrEqual(2);
            expect(availablePanel.getElement().querySelectorAll("component-icon").length).toBeGreaterThanOrEqual(2);
            const panelChildren=CoreComponents.Tools.Workflow.Get_ComponentWorkflowChildren(availablePanel.getComponentWorkflow())
                .map((entry:any)=>entry[0]);
            const aclChildren=CoreComponents.Tools.Workflow.Get_ComponentWorkflowChildren(component.getComponentWorkflow())
                .map((entry:any)=>entry[0]);
            expect(panelChildren).toContain("availableItem_string:viewer");
            expect(panelChildren).toContain("availableItem_string:editor");
            expect(aclChildren).not.toContain("availableItem_string:viewer");
            expect(aclChildren).not.toContain("availableItem_string:editor");
            expect((component as any)._AVAILABLE_WIDGET).toBeNull();
        } finally {
            component.dispose();
        }
    });

    it("keeps static available rows mounted by id when the list changes", async () => {
        const component = new ComponentInputAcl({
            prop_type:"static",
            prop_list:[
                {id:"viewer",name:"Viewer"},
                {id:"editor",name:"Editor"},
            ],
        } as any);

        try {
            document.body.appendChild(component.getElement());
            const runtime=await (component as any).loadMenuRuntime();
            (component as any)._MENU_RUNTIME=runtime;
            const panel=(component as any).createMenuChild("availablePanel",()=>new runtime.Border.Component({
                prop_workflowChildName:"availablePanel",
                prop_content:CoreReactive.App.section({children:[]}),
            } as any));
            (component as any)._AVAILABLE_WORKFLOW_PARENT=panel;
            const content=CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
                (child:any,childName?:string)=>{if(child!==panel)panel.renderWorkflowChild(child,childName);},
                ()=> (component as any).renderAvailable({"data-part-name":"part-input-acl-available-list"},{}),
                panel.getComponentWorkflow(),
            );
            (component as any)._AVAILABLE_WORKFLOW_PARENT=null;
            panel.set("prop_content",content as any);
            document.body.appendChild(panel.getElement());

            const list=(component as any)._AVAILABLE_LIST_ELEMENT as HTMLElement;
            const viewerRow=list.firstElementChild;
            Object.defineProperty(list,"clientHeight",{configurable:true,value:100});
            Object.defineProperty(list,"scrollHeight",{configurable:true,value:1000});
            list.scrollTop=80;

            (component as any)._AVAILABLE.set([
                {id:"viewer",name:"Viewer updated"},
                {id:"editor",name:"Editor"},
                {id:"admin",name:"Admin"},
            ]);

            expect((component as any)._AVAILABLE_LIST_ELEMENT).toBe(list);
            expect(list.firstElementChild).toBe(viewerRow);
            expect(list.textContent).toContain("Viewer updated");
            expect(list.textContent).toContain("Admin");
            expect(list.scrollTop).toBe(80);
        } finally {
            component.dispose();
        }
    });

    it("keeps selected entries rendered as another option is selected", async () => {
        const component = new ComponentInputAcl({
            prop_type:"static",
            prop_multiSelect:true,
            prop_list:[
                {id:"viewer",name:"Viewer"},
                {id:"editor",name:"Editor"},
            ],
            prop_value:[{id:"viewer",name:"Viewer"}],
        } as any);

        try {
            document.body.appendChild(component.getElement());
            const runtime=await (component as any).loadMenuRuntime();
            (component as any)._MENU_RUNTIME=runtime;

            const selected=CoreComponents.Tools.Workflow.With_ComponentWorkflowComposition(
                (child:any,childName?:string)=>{if(child!==component)(component as any).renderWorkflowChild(child,childName);},
                ()=> (component as any).renderSelected({"data-part-name":"part-input-acl-selected-list"},{}),
                component.getComponentWorkflow(),
            );
            document.body.appendChild(selected.getElement());
            (component as any).toggle({id:"editor",name:"Editor"});

            expect(selected.getElement().textContent).toContain("Viewer");
            expect(selected.getElement().textContent).toContain("Editor");
            expect(selected.getElement().querySelectorAll('[data-part-name="part-input-acl-selected-list"] > component-border').length).toBe(2);
            expect(selected.getElement().querySelectorAll("component-icon").length).toBe(2);
        } finally {
            component.dispose();
        }
    });

    it("keeps selected borders mounted by id and ignores duplicate selected ids", async () => {
        const component = new ComponentInputAcl({
            prop_type:"static",
            prop_multiSelect:true,
            prop_list:[
                {id:"viewer",name:"Viewer"},
                {id:"editor",name:"Editor"},
                {id:"admin",name:"Admin"},
            ],
            prop_value:[
                {id:"viewer",name:"Viewer"},
                {id:"viewer",name:"Viewer duplicate"},
                {id:"editor",name:"Editor"},
            ],
        } as any);

        try {
            document.body.appendChild(component.getElement());
            const runtime=await (component as any).loadMenuRuntime();
            (component as any)._MENU_RUNTIME=runtime;

            const selected=(component as any).renderSelected({"data-part-name":"part-input-acl-selected-list"},{});
            document.body.appendChild(selected.getElement());
            const selectedItems=()=>selected.getElement().querySelectorAll('[data-part-name="part-input-acl-selected-list"] > component-border');
            const initialBorders=selectedItems();
            const viewerBorder=initialBorders[0];

            expect(initialBorders.length).toBe(2);
            expect(selected.getElement().textContent).toContain("Viewer");
            expect(selected.getElement().textContent).toContain("Editor");
            const panelSurface=selected.getElement().querySelector('[data-part-name="part-border"]') as HTMLElement|null;
            expect(panelSurface?.style.borderStyle).toBe("solid");
            expect(panelSurface?.style.borderColor).toBe("var(--primaryColor1)");
            const viewerBorderSurface=viewerBorder.querySelector('[data-part-name="part-border"]') as HTMLElement|null;
            expect(viewerBorderSurface?.style.borderStyle).toBe("solid");
            expect(viewerBorderSurface?.style.borderColor).toBe("var(--secondaryColor1)");

            (component as any).toggle({id:"admin",name:"Admin"});
            expect(selectedItems().length).toBe(3);
            expect(selectedItems()[0]).toBe(viewerBorder);
            expect(selected.getElement().textContent).toContain("Admin");

            (component as any).toggle({id:"editor",name:"Editor"});
            expect(selectedItems().length).toBe(2);
            expect(selected.getElement().textContent).not.toContain("Editor");

            (component as any).toggle({id:"editor",name:"Editor"});
            expect(selectedItems().length).toBe(3);
            expect(selected.getElement().textContent).toContain("Editor");
        } finally {
            component.dispose();
        }
    });

    it("uses the ComponentWidget fetch runtime and reads an item list from a nested response path", async () => {
        const fetchMock = vi.fn(async (_input:RequestInfo | URL, _init?:RequestInit) => ({
            status:200,
            ok:true,
            headers:{get:()=>"application/json"},
            json:async()=>({data:{result:{list:[{id:7,name:"Read"},{id:8,name:"Write"}]}}}),
        }) as unknown as Response);
        vi.stubGlobal("fetch",fetchMock);
        const component = new ComponentInputAcl({
            prop_type:"server",
            prop_requestUrl:"/api/access-items",
            prop_requestHeaders:{"X-ACL-Test":"header"},
            prop_requestData:{module:"admin"},
            prop_responseItemsPath:"data.result.list",
            prop_requestCount:25,
        } as any);

        try {
            document.body.appendChild(component.getElement());
            const runtime=await (component as any).loadMenuRuntime();
            (component as any)._MENU_RUNTIME=runtime;
            const panel=(component as any).renderAvailable({"data-part-name":"part-input-acl-available-list"},{});
            document.body.appendChild(panel.getElement());
            await new Promise(resolve=>setTimeout(resolve,0));
            await (component as any).fetchPage(true);

            expect((component as any)._AVAILABLE.get()).toEqual([
                {id:7,name:"Read"},
                {id:8,name:"Write"},
            ]);
            expect(fetchMock).toHaveBeenCalledOnce();
            const [url,init]=fetchMock.mock.calls[0] as any;
            expect(url).toBe("/api/access-items");
            expect(new Headers(init.headers).get("x-acl-test")).toBe("header");
            expect(init.body).toBeInstanceOf(FormData);
            expect((init.body as FormData).get("module")).toBe("admin");
            expect((init.body as FormData).get("count")).toBe("25");
            expect((init.body as FormData).get("search")).toBe("");
            expect((init.body as FormData).get("page")).toBe("1");
        } finally {
            component.dispose();
        }
    });

    it("attaches server-backed rows to the available-items Widget as pages are appended", async () => {
        const component = new ComponentInputAcl({
            prop_type:"server",
            prop_requestUrl:"/api/access-items",
            prop_responseItemsPath:"data.result.list",
        } as any);

        try {
            document.body.appendChild(component.getElement());
            const runtime=await (component as any).loadMenuRuntime();
            (component as any)._MENU_RUNTIME=runtime;

            const panel=(component as any).renderAvailable({},{});
            document.body.appendChild(panel.getElement());
            const widget=(component as any)._AVAILABLE_WIDGET;
            expect(widget).toBeTruthy();

            (component as any)._AVAILABLE.set([{id:7,name:"Read"}]);
            await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
            const scrollElement=(component as any)._AVAILABLE_LIST_ELEMENT as HTMLElement;
            const existingRow=scrollElement.firstElementChild;
            Object.defineProperty(scrollElement,"clientHeight",{configurable:true,value:100});
            Object.defineProperty(scrollElement,"scrollHeight",{configurable:true,value:1000});
            scrollElement.scrollTop=80;
            scrollElement.dispatchEvent(new Event("scroll"));
            expect((component as any)._AVAILABLE_SCROLL_ELEMENT).toBe(scrollElement);
            (component as any)._PAGE=2;
            vi.spyOn(widget,"request").mockResolvedValue({
                response:{data:{result:{list:[{id:8,name:"Write"}]}}},
            } as any);
            await (component as any).fetchPage(false);
            await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));

            expect((component as any)._ERROR.get()).toBeNull();
            expect(scrollElement.scrollTop).toBe(80);
            expect(scrollElement.firstElementChild).toBe(existingRow);
            expect(panel.getElement().textContent).toContain("Read");
            expect(panel.getElement().textContent).toContain("Write");
            const widgetChildren=CoreComponents.Tools.Workflow.Get_ComponentWorkflowChildren(widget.getComponentWorkflow())
                .map((entry:any)=>entry[0]);
            const aclChildren=CoreComponents.Tools.Workflow.Get_ComponentWorkflowChildren(component.getComponentWorkflow())
                .map((entry:any)=>entry[0]);
            expect(widgetChildren).toContain("availableItem_number:7");
            expect(widgetChildren).toContain("availableItem_number:8");
            expect(aclChildren).not.toContain("availableItem_number:7");
            expect(aclChildren).not.toContain("availableItem_number:8");
        } finally {
            component.dispose();
        }
    });

    it("keeps server pagination when the position menu is reopened", async () => {
        const requestedPages:number[]=[];
        const request=vi.fn(async (config:any) => {
            requestedPages.push(config.data.data.find((field:any)=>field.name==="page").value);
            return {response:{data:{result:{list:[{id:7,name:"Read"},{id:8,name:"Write"}]}}}};
        });
        const component = new ComponentInputAcl({
            prop_type:"server",
            prop_requestUrl:"/api/access-items",
            prop_responseItemsPath:"data.result.list",
            prop_requestCount:25,
        } as any);
        (component as any)._AVAILABLE_WIDGET={request};

        try {
            (component as any).onPositionMenuVisibilityChanged(true);
            await Promise.resolve();
            await Promise.resolve();

            expect(request).toHaveBeenCalledOnce();
            expect((component as any)._AVAILABLE.get()).toEqual([
                {id:7,name:"Read"},
                {id:8,name:"Write"},
            ]);
            expect((component as any)._PAGE).toBe(2);

            await (component as any).fetchPage(false);
            expect(requestedPages).toEqual([1,2]);
            expect((component as any)._PAGE).toBe(3);

            (component as any).onPositionMenuVisibilityChanged(false);
            await new Promise(resolve=>setTimeout(resolve,0));
            (component as any).onPositionMenuVisibilityChanged(true);
            await Promise.resolve();

            expect(request).toHaveBeenCalledTimes(2);
            expect((component as any)._AVAILABLE.get()).toHaveLength(2);
            expect((component as any)._PAGE).toBe(3);
        } finally {
            component.dispose();
        }
    });
});
