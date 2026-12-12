import * as CoreObservable  from "@/core_observable";
import * as CoreEvent       from "@/core_event";
import {ClStyleValue} from "../../../module_util/module_styles/class/ClStyleValue";
import {
    Attach_Current_ComponentWorkflowChild,
    Capture_ComponentWorkflowComposition,
    Get_ComponentWorkflowElementDescendants,
    Get_ComponentWorkflowElementOwner,
    With_ComponentWorkflowComposition,
} from "../../module_components/tools/workflow/ComponentWorkflowComposition";
///------------------------------
import {EnElementNamespace} from "../enums/EnElementNamespace";
import {ClKeyedChildren, type KeyedChildrenOptions, type KeyedChildrenSource} from "./ClKeyedChildren";

type ClassValue = string | string[];
type StyleMap = Record<string, string>;
type AttrMap = Record<string, string | boolean | null | undefined>;

type TEventHandler = (e: Event, event?: CoreEvent.TEventHelper) => void;
type EventMap = Record<string, TEventHandler>;

type Options = {
    props?: any;
    propsBind?: any;
    children?: any;
    className?: ClassValue;
    classBind?: any;
    styles?: StyleMap;
    stylesCustom?: string;
    stylesBind?: any;
    attrs?: AttrMap;
    attrsBind?: Record<string, CoreObservable.TObservableValue<any>>;
    on?: EventMap;
    unique?: CoreEvent.TStepRef;            // اتصال اعلانی المان به Step (رشته ممنوع — بخش ۳۰ پلن)
    emit?: CoreEvent.TEmitHandler;          // Request Handler این المان — دریافت Request از CoreEvents و بازگرداندن Response (بخش ۱۴ Clarification پلن)
    existingElement?: HTMLElement | SVGElement;  // injection یک DOM element موجود به‌جای createElement
};

type EventListenerRecord = {
    event: string;
    handler: EventListener;
};

function getNativeElement(value: any): Element | null {
    if (typeof value?.getElement !== "function") return null;

    const element = value.getElement();
    return element && typeof element === "object" && element.nodeType === 1
        ? element as Element
        : null;
}



export class ClReactiveElement {

    static version: string = "1.0.0-beta";

    tagName: string;
    element: HTMLElement | SVGElement;

    private _options: Options;
    private _eventListeners: EventListenerRecord[] = [];
    private _states: Set<string> = new Set();
    private _children: any[] = [];
    private _hoverHandlers: Record<string, any> = {};
    private _bindings: (() => void)[] = [];
    private _hoverState?: CoreObservable.App<boolean>;
    private _focusState?: CoreObservable.App<boolean>;
    private _activeState?: CoreObservable.App<boolean>;
    // Track events before the first Observable read, including reads inside user callbacks.
    private _hoverValue = false;
    private _focusValue = false;
    private _activeValue = false;

    get hover(): CoreObservable.App<boolean> {
        return this._hoverState ??= new CoreObservable.App(this._hoverValue);
    }

    set hover(value: CoreObservable.App<boolean>) { this._hoverState = value; }

    get focus(): CoreObservable.App<boolean> {
        return this._focusState ??= new CoreObservable.App(this._focusValue);
    }

    set focus(value: CoreObservable.App<boolean>) { this._focusState = value; }

    get active(): CoreObservable.App<boolean> {
        return this._activeState ??= new CoreObservable.App(this._activeValue);
    }

    set active(value: CoreObservable.App<boolean>) { this._activeState = value; }

    private _trackInteraction(state: "hover" | "focus" | "active", events: string[], capture = false) {
        const valueKey = `_${state}Value` as "_hoverValue" | "_focusValue" | "_activeValue";
        const observableKey = `_${state}State` as "_hoverState" | "_focusState" | "_activeState";
        const handler = (event: Event) => {
            const value = event.type === events[0];
            this[valueKey] = value;
            this[observableKey]?.set(value);
        };
        events.forEach(event => this.element.addEventListener(event, handler, capture));
    }

    constructor(
        tagName: string,
        options: Options = {} ,
        namespace: EnElementNamespace = EnElementNamespace.HTML
    ) {

        this.tagName = tagName;
        this._options = options;


        if (options.existingElement) {
            this.element = options.existingElement;
        } else if (namespace === EnElementNamespace.SVG) {
            this.element = document.createElementNS(
                "http://www.w3.org/2000/svg",
                this.tagName
            );
        } else {
            this.element = document.createElement(this.tagName);
        }

        this._trackInteraction("hover", ["mouseenter", "mouseleave"]);
        // Preserve capture order and avoid implicitly focusable SVG shapes.
        if (this.element.namespaceURI !== "http://www.w3.org/2000/svg") {
            this._trackInteraction("focus", ["focus", "blur"], true);
        }
        this._trackInteraction("active", ["mousedown", "mouseup", "mouseleave"]);

        // Phase 7 (بخش ۳.۱ ب پلن): ثبت emit handler این المان در CoreEvents
        // bind(this) → this در emit به این ClReactiveElement instance اشاره می‌کند
        // تا مصرف‌کننده بتواند از getAttr/getStyle/getClassName استفاده کند
        if (this._options.unique && this._options.emit) {
            CoreEvent.App.registerEmit(this._options.unique, this._options.emit.bind(this));
        }

        this._applyOptions();
    }

    private _bindObservable<T>(observable: CoreObservable.App<T>, callback: (v: T) => void) {
        callback(observable.get());
        const unsub = observable.subscribe(callback);
        this._bindings.push(unsub);
    }

    // props
    _applyProps(props) {
        if (!props) return;

        Object.entries(props).forEach(([key, value]) => {
            this.element[key] = value;
        });
    }

    _applyPropsBind<T>(propsBind: T) {
        if (!propsBind) return;

        Object.entries(propsBind).forEach(([key, observable]) => {
            this._bindObservable(observable, value => {
                this.element[key] = value;
            });
        });
    }

    // className
    private _applyClassName(className?: ClassValue) {

        if (!className) return;

        if (typeof className === "string") {
            this.element.className = className;
        }
        else if (Array.isArray(className)) {
            this.element.className = className.join(" ");
        }
    }

    private _applyClassBind(classBind: CoreObservable.App<any>[]) {

        if (!classBind) return;

        classBind.forEach(observable => {

            let prev: string[] = [];

            this._bindObservable(observable, value => {

                if (prev.length) {
                    this.element.classList.remove(...prev);
                }

                let next: string[] = [];

                if (Array.isArray(value)) {
                    next = value.filter(Boolean);
                }
                else if (typeof value === "string") {
                    next = [value];
                }

                if (next.length) {
                    this.element.classList.add(...next.filter(Boolean));
                }

                prev = next;

            });

        });

    }



    private _toCssPropertyName(name: string): string {
        return name.replace(/[A-Z]/g, m => "-" + m.toLowerCase());
    }

    private _setStyle(key: string, value: any) {

        if (key.startsWith("--")) {

            if (value == null) {
                this.element.style.removeProperty(key);
                return;
            }

            if (
                value &&
                typeof value === "object" &&
                value.important
            ) {
                this.element.style.setProperty(
                    key,
                    String(value.value),
                    "important"
                );
            } else {
                this.element.style.setProperty(
                    key,
                    String(value)
                );
            }

            return;
        }

        //console.log(" ---------------------- SET " , value , value instanceof StyleValue);

        if (
            value &&
            typeof value === "object" &&
            value.important
        ) {

            this.element.style.setProperty(
                this._toCssPropertyName(key),
                String(value.value),
                "important"
            );

            return;
        }

        (this.element.style as any)[key] = value;
    }


    // styles
    private _applyStyles(styles?: StyleMap) {

        if (!styles) return;

        Object.entries(styles).forEach(([key, value]) => {
            this._setStyle(key, value);
        });

    }

    private _applyStylesBind(
        stylesBind: Record<string, CoreObservable.App<any>> | CoreObservable.App<Record<string, any>>
    ) {

        if (!stylesBind) return;

        if (CoreObservable.App.isObservable(stylesBind)) {

            this._bindObservable(stylesBind, value => {
                if (value && typeof value === "object") {
                    Object.entries(value).forEach(([styleKey, styleValue]) => {
                        this._setStyle(styleKey, styleValue);
                    });
                }
            });

            return;
        }

        Object.entries(stylesBind).forEach(([key, observable]) => {


            if (!CoreObservable.App.isObservable(observable)) {
                return;
            }

            this._bindObservable(observable, value => {

                if (value instanceof ClStyleValue) {
                    this._setStyle(key, value);
                    return;
                }

                if (value && typeof value === "object") {

                    Object.entries(value).forEach(([styleKey, styleValue]) => {
                        this._setStyle(styleKey, styleValue);
                    });

                } else {

                    this._setStyle(key, value);

                }

            });

        });

    }

    private _applyCustomStyle(css?: string) {

        if (!css) return;

        const style = document.createElement("style");
        style.textContent = css;

        this.element.prepend(style);
    }

    // attrs
    private _applyAttrs(attrs?: AttrMap) {

        if (!attrs) return;

        Object.entries(attrs).forEach(([key, value]) => {

            if (value !== false && value != null) {
                this.element.setAttribute(key, String(value));
            }

        });
    }

    private _applyAttrsBind(attrsBind?: Record<string, CoreObservable.TObservableValue<any>>) {

        if (!attrsBind) return;

        Object.entries(attrsBind).forEach(([key, value]) => {

            if (CoreObservable.App.isObservable(value)) {
                this._bindObservable(value, v => {
                    if (v === false || v == null) {
                        this.element.removeAttribute(key);
                    }
                    else {
                        this.element.setAttribute(key, String(v));
                    }
                });
            }
            else {
                if (value === false || value == null) {
                    this.element.removeAttribute(key);
                }
                else {
                    this.element.setAttribute(key, String(value));
                }
            }

        });
    }

    // children
    private _setChildren(children: any) {
       // this.element.textContent = "";
        this._children = [];
        const workflowComposition = Capture_ComponentWorkflowComposition();
        const withWorkflowComposition = <T>(render: () => T): T => workflowComposition
            ? With_ComponentWorkflowComposition(workflowComposition, render)
            : render();
        const renderWorkflowComponent = (component: any): any => withWorkflowComposition(() => {
            if (typeof component?.getReactiveElement === "function") return component.getReactiveElement();
            if (typeof component?.getElement === "function") return component.getElement();
            return null;
        });
        const attachEmbeddedWorkflowComponents = (element: Element): void => {
            if (!workflowComposition) return;
            withWorkflowComposition(() => {
                const owner = Get_ComponentWorkflowElementOwner(element);
                if (owner) {
                    Attach_Current_ComponentWorkflowChild(owner);
                    return;
                }
                Get_ComponentWorkflowElementDescendants(element).forEach((component) => {
                    Attach_Current_ComponentWorkflowChild(component);
                });
            });
        };

        // اگر function است اجرا کن
        if (typeof children === "function") {
            children = children(this);
        }

        const append = (child: any) => {
            if (child === null || child === undefined || child === false || child === true) return;

            if (Array.isArray(child)) {
                child.forEach(append);
                return;
            }

            if (child?.__isKeyedChildren === true && typeof child.mount === "function") {
                child.mount(this.element, withWorkflowComposition, attachEmbeddedWorkflowComponents);
                return;
            }

            if (typeof child?.getComponentWorkflow === "function") {
                append(renderWorkflowComponent(child));
                return;
            }

            if (CoreObservable.App.isObservable(child)) {
                const start = document.createComment("obs-start");
                const end = document.createComment("obs-end");

                this.element.appendChild(start);
                this.element.appendChild(end);

                let textNode: Text | null = null;
                const render = (value: any) => {
                    const isSimpleText = typeof value === "number" || (
                        typeof value === "string" && (
                            this.tagName === "text" || !value.trim().startsWith("<")
                        )
                    );
                    // Reuse only a direct text result still occupying this entire range.
                    if (isSimpleText && textNode && start.nextSibling === textNode && textNode.nextSibling === end) {
                        textNode.nodeValue = String(value);
                        return;
                    }
                    textNode = null;

                    // پاک کردن فقط محدوده خود observable
                    let node = start.nextSibling;
                    while (node && node !== end) {
                        const next = node.nextSibling;
                        node.remove();
                        node = next;
                    }

                    // 👇 این مهمه
                    const insert = (v: any) => {
                        if (v === null || v === undefined || v === false || v === true) return;

                        if (Array.isArray(v)) {
                            v.forEach(insert);
                            return;
                        }

                        if (typeof v?.getComponentWorkflow === "function") {
                            insert(renderWorkflowComponent(v));
                            return;
                        }

                        const reactiveElement = getNativeElement(v);
                        if (reactiveElement) {
                            attachEmbeddedWorkflowComponents(reactiveElement);
                            end.before(reactiveElement);
                            return;
                        }

                        if (v && typeof v === "object" && v.nodeType === 1) {
                            attachEmbeddedWorkflowComponents(v);
                            end.before(v);
                            return;
                        }

                        // Text inside SVG <text> elements is literal content. Parsing it as HTML
                        // would drop markers such as "</>" because they look like an empty tag.
                        if (typeof v === "string" && this.tagName !== "text" && v.trim().startsWith("<")) {
                            const template = document.createElement("template");
                            template.innerHTML = v;
                            end.before(template.content.cloneNode(true));
                            return;
                        }

                        const textNode = document.createTextNode(String(v));
                        end.before(textNode);
                    };

                    insert(value);
                    if (isSimpleText) textNode = start.nextSibling as Text;
                };

                render(child.get());
                const unsub = child.subscribe(render);
                this._bindings.push(unsub);

                return;
            }

            const reactiveElement = getNativeElement(child);
            if (reactiveElement) {
                attachEmbeddedWorkflowComponents(reactiveElement);
                this._children.push(reactiveElement);
                this.element.appendChild(reactiveElement);
                return;
            }

            if (child && typeof child === "object" && child.nodeType === 1) {
                attachEmbeddedWorkflowComponents(child);
                this._children.push(child);
                this.element.appendChild(child);
                return;
            }

            // Preserve markup-like strings as text inside SVG <text> elements.
            if (typeof child === "string" && this.tagName !== "text" && child.trim().startsWith("<")) {
                const template = document.createElement("template");
                template.innerHTML = child;
                this.element.appendChild(template.content.cloneNode(true));
                return;
            }

            const textNode = document.createTextNode(String(child));
            this.element.appendChild(textNode);
        };

        append(children);
    }

    // events
    private _setEvents() {

        this._eventListeners.forEach(({ event, handler }) => {
            this.element.removeEventListener(event, handler);
        });

        this._eventListeners = [];

        const events = this._options.on;
        if (!events) return;

        Object.entries(events).forEach(([event, handler]) => {

            const wrapped: EventListener = (e) => {

                if (this._states.has("disabled") && event !== "mouseenter" && event !== "mouseleave") {
                    e.preventDefault();
                    e.stopPropagation();
                    return;
                }

                // Phase 7 (بخش ۶.۲ پلن): تزریق helper رویداد — event.request(map)
                handler(e, { request: (map, source) => CoreEvent.App.request(map, source) });

            };

            this.element.addEventListener(event, wrapped);
            this._eventListeners.push({ event, handler: wrapped });

        });
    }

    _addEvent(event: string, handler: (e: Event) => void){
        const wrappedHandler = (e: Event) => {
            if (this._states.has("disabled") && event !== "mouseenter" && event !== "mouseleave"){
                e.preventDefault();
                e.stopPropagation();
                return;
            }
            handler?.call(this , e);
        }

        this.element.addEventListener(event , wrappedHandler);
        this._eventListeners.push({event , handler: wrappedHandler});

        return this;
    }

    _removeEvent(event: string, handler: EventListener | null = null){
        this._eventListeners = this._eventListeners.filter(item=>{
            if (item.event !== event) return true;
            if (handler && item.handler !== handler) return true;
            this.element.removeEventListener(item.event , item.handler);
            return false;
        })
        return this;
    }

    on(event: string, handler: (e: Event) => void){
        return this._addEvent(event , handler);
    }

    off(event: string, handler: EventListener | null = null){
        return this._removeEvent(event , handler);
    }


    //--------------------------------------------------
    // Getters — خواندن مقادیر فعلی (Plan 8.2.5)
    //--------------------------------------------------

    // --- Attr ---

    /**
     * خواندن مقدار یک attribute
     * @param name — نام attribute (مثل "role", "data-id")
     * @returns مقدار attribute یا null اگر وجود نداشته باشد
     */
    getAttr(name: string): string | null {
        return this.element.getAttribute(name);
    }

    /**
     * بررسی وجود یک attribute
     * @param name — نام attribute
     * @returns true اگر attribute وجود داشته باشد
     */
    hasAttr(name: string): boolean {
        return this.element.hasAttribute(name);
    }

    // --- Style ---

    /**
     * خواندن مقدار یک style property
     * @param key — نام CSS property (مثل "color", "border-width", "--custom")
     * @returns مقدار style یا رشته خالی اگر تنظیم نشده باشد
     *
     * نکته: برای CSS custom properties (--var) از getPropertyValue استفاده می‌شود.
     *       برای regular properties از style[key] خوانده می‌شود.
     */
    getStyle(key: string): string {
        if (key.startsWith("--")) {
            return this.element.style.getPropertyValue(key);
        }
        // تبدیل kebab-case به camelCase برای دسترسی via style object
        const camelKey = key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
        return (this.element.style as any)[camelKey] || "";
    }

    /**
     * بررسی وجود یک style property (تنظیم‌شده و غیر خالی)
     * @param key — نام CSS property
     * @returns true اگر style تنظیم شده و مقدار غیر خالی داشته باشد
     */
    hasStyle(key: string): boolean {
        return this.getStyle(key) !== "";
    }

    // --- ClassName ---

    /**
     * خواندن لیست classهای فعلی
     * @returns آرایه از class names
     */
    getClassName(): string[] {
        return Array.from(this.element.classList);
    }

    /**
     * بررسی وجود یک class
     * @param name — نام class
     * @returns true اگر class وجود داشته باشد
     */
    hasClass(name: string): boolean {
        return this.element.classList.contains(name);
    }


    private _applyOptions() {

        const o = this._options;

        if (o.children != null) this._setChildren(o.children);

        if (o.props) this._applyProps(o.props);
        if (o.propsBind) this._applyPropsBind(o.propsBind);

        if (o.attrs) this._applyAttrs(o.attrs);
        if (o.attrsBind) this._applyAttrsBind(o.attrsBind);

        if (o.className) this._applyClassName(o.className);
        if (o.classBind) {

            if (typeof o.classBind === "function") {
                this._applyClassBind(o.classBind(this));
            }
            else {
                this._applyClassBind(o.classBind);
            }

        }

        if (o.styles) this._applyStyles(o.styles);
        if (o.stylesCustom) this._applyCustomStyle(o.stylesCustom);
        if (o.stylesBind) {

            if (typeof o.stylesBind === "function") {
                this._applyStylesBind(o.stylesBind(this));
            }
            else {
                this._applyStylesBind(o.stylesBind);
            }

        }

        if (o.on) this._setEvents();
    }

    getReactiveElement(): ClReactiveElement {
        return this;
    }

    getElement(): HTMLElement {
        return this.element;
    }

    remove() {
        this.element?.remove?.();

        // Phase 7 (بخش ۳.۱ ج پلن): آزادسازی emit handler ثبت‌شده این المان — جلوگیری از memory leak (پیوست ب-۳)
        if (this._options.unique && this._options.emit) {
            CoreEvent.App.dispose(this._options.unique);
        }
    }

    static create(tagName: string, options?: Options) {
        return new ClReactiveElement(tagName, options);
    }

    static keyed<T, K extends string | number>(
        source: KeyedChildrenSource<T>,
        options: KeyedChildrenOptions<T, K>,
        scope: CoreObservable.Scope,
    ): ClKeyedChildren<T, K> {
        return new ClKeyedChildren(source, options, scope);
    }

    static component(componentName: string ,o?: Options) { return new ClReactiveElement(`component-${componentName}`, o) }
    static part(el: string = "section" ,o?: Options) {
        /*const className = ["position-relative"]
        if (o == null){
            o = {
                className: className
            }
        }
        else{
            if (o.hasOwnProperty("className")){
                o["className"] = [...className , ...o.className];
            }
            else {
                o["className"] = className;
            }
        }*/

        return new ClReactiveElement(el, o)
    }



    ///---------------------------------
    ///
    ///---------------------------------
    focusFn(options?: FocusOptions) : ClReactiveElement {
        this.getElement().focus(options);
        return this;
    }
    blurFn() : ClReactiveElement {
        this.getElement().blur();
        return this;
    }


    ///---------------------------------
    /// INIT Element
    ///---------------------------------

    /// HTML
    static div(o?: Options) { return new ClReactiveElement("div", o) }
    static form(o?: Options) { return new ClReactiveElement("form", o) }
    static button(o?: Options) { return new ClReactiveElement("button", o) }
    static b(o?: Options) { return new ClReactiveElement("b", o) }
    static span(o?: Options) { return new ClReactiveElement("span", o) }
    static section(o?: Options) { return new ClReactiveElement("section", o) }
    static a(o?: Options) { return new ClReactiveElement("a", o) }
    static label(o?: Options) { return new ClReactiveElement("label", o) }
    static input(o?: Options) { return new ClReactiveElement("input", o) }
    static h1(o?: Options) { return new ClReactiveElement("h1", o) }
    static h2(o?: Options) { return new ClReactiveElement("h2", o) }
    static h3(o?: Options) { return new ClReactiveElement("h3", o) }
    static p(o?: Options) { return new ClReactiveElement("p", o) }
    static ul(o?: Options) { return new ClReactiveElement("ul", o) }
    static li(o?: Options) { return new ClReactiveElement("li", o) }
    static img(o?: Options) { return new ClReactiveElement("img", o) }
    static i(o?: Options) { return new ClReactiveElement("i", o) }
    static style(o?: Options) { return new ClReactiveElement("style", o) }
    static select(o?: Options) { return new ClReactiveElement("select", o) }
    static option(o?: Options) { return new ClReactiveElement("option", o) }


    /// SVG
    static svg(o?: Options) { return new ClReactiveElement("svg", o , EnElementNamespace.SVG) }
    static svgFragment(o?: Options) { return new ClReactiveElement("fragment", o , EnElementNamespace.SVG) }
    static svgCircle(o?: Options) { return new ClReactiveElement("circle", o , EnElementNamespace.SVG) }
    static svgEllipse(o?: Options) { return new ClReactiveElement("ellipse", o , EnElementNamespace.SVG) }
    static svgLine(o?: Options) { return new ClReactiveElement("line", o , EnElementNamespace.SVG) }
    static svgPath(o?: Options) { return new ClReactiveElement("path", o , EnElementNamespace.SVG) }
    static svgRect(o?: Options) { return new ClReactiveElement("rect", o , EnElementNamespace.SVG) }
    static svgText(o?: Options) { return new ClReactiveElement("text", o , EnElementNamespace.SVG) }
    static svgDefs(o?: Options) { return new ClReactiveElement("defs", o , EnElementNamespace.SVG) }
    static svgFilter(o?: Options) { return new ClReactiveElement("filter", o , EnElementNamespace.SVG) }
    static svgFeGaussianBlur(o?: Options) { return new ClReactiveElement("feGaussianBlur", o , EnElementNamespace.SVG) }
    static svgFeMerge(o?: Options) { return new ClReactiveElement("feMerge", o , EnElementNamespace.SVG) }
    static svgFeMergeNode(o?: Options) { return new ClReactiveElement("feMergeNode", o , EnElementNamespace.SVG) }
    static svgG(o?: Options) { return new ClReactiveElement("g", o , EnElementNamespace.SVG) }
    static svgAnimate(o?: Options) { return new ClReactiveElement("animate", o , EnElementNamespace.SVG) }
    static svgAnimateTransform(o?: Options) { return new ClReactiveElement("animateTransform", o , EnElementNamespace.SVG) }
    static svgAnimateMotion(o?: Options) { return new ClReactiveElement("animateMotion", o , EnElementNamespace.SVG) }
    static svgPolygon(o?: Options) { return new ClReactiveElement("polygon", o , EnElementNamespace.SVG) }
}
