// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import * as Observable from "@/core_observable";
import {ClReactiveElement as Reactive} from "../../src/framework/module_core/module_reactive/class/ClReactiveElement";
import {
    Capture_ComponentWorkflowComposition,
    Register_ComponentWorkflowElement,
    With_ComponentWorkflowComposition,
} from "../../src/framework/module_core/module_components/tools/workflow/ComponentWorkflowComposition";

type Item = {id: string | number; label: string};
const scopes: Observable.Scope[] = [];
const data = (id: string | number, label = String(id)): Item => ({id, label});
function fixture(initial: Item[] = [data("a"), data("b"), data("c")]) {
    const scope = new Observable.Scope();
    scopes.push(scope);
    const source = new Observable.App<readonly Item[]>(initial);
    const disposed: (string | number)[] = [];
    const create = vi.fn((item: Observable.App<Item>, index: Observable.App<number>, rowScope: Observable.Scope) => {
        const element = document.createElement("input");
        element.dataset.id = String(item.get().id);
        element.value = item.get().label;
        element.dataset.index = String(index.get());
        item.subscribe(value => { element.value = value.label; }, rowScope);
        index.subscribe(value => { element.dataset.index = String(value); }, rowScope);
        const id = item.get().id;
        rowScope.track(() => disposed.push(id));
        return element;
    });
    const list = Reactive.keyed(source, {key: item => item.id, create}, scope);
    const prefix = document.createElement("b"), suffix = document.createElement("i");
    const parent = Reactive.div({children: [prefix, list, suffix]});
    document.body.append(parent.element);
    const nodes = () => [...parent.element.querySelectorAll("input")];
    return {scope, source, create, disposed, parent, nodes, prefix, suffix, list};
}
afterEach(() => {
    scopes.splice(0).forEach(scope => scope.dispose());
    document.body.replaceChildren();
});

describe("explicit keyed reactive children", () => {
    it("inserts, deletes and reorders without rebuilding retained nodes", () => {
        const f = fixture();
        const [a, b, c] = f.nodes();
        f.source.set([data("c"), data("d"), data("a")]);
        expect(f.nodes()[0]).toBe(c);
        expect(f.nodes()[2]).toBe(a);
        expect(f.nodes()[1].dataset.id).toBe("d");
        expect(f.create).toHaveBeenCalledTimes(4);
        expect(f.disposed).toEqual(["b"]);
        expect(b.isConnected).toBe(false);
        expect(f.nodes().map(node => node.dataset.index)).toEqual(["0", "1", "2"]);
        expect(f.parent.element.firstChild).toBe(f.prefix);
        expect(f.parent.element.lastChild).toBe(f.suffix);
    });

    it("updates a same-key item in place and leaves unchanged editors and DOM untouched", () => {
        const a = data("a"), b = data("b");
        const f = fixture([a, b]);
        const [first, second] = f.nodes();
        second.value = "unsaved edit";
        second.focus();
        second.setSelectionRange(2, 5);
        const mutations = new MutationObserver(() => {});
        mutations.observe(f.parent.element, {childList: true, subtree: true});
        f.source.set([data("a", "changed"), b]);
        expect(f.nodes()[0]).toBe(first);
        expect(first.value).toBe("changed");
        expect(second.value).toBe("unsaved edit");
        expect(document.activeElement).toBe(second);
        expect([second.selectionStart, second.selectionEnd]).toEqual([2, 5]);
        expect(mutations.takeRecords()).toHaveLength(0);
        mutations.disconnect();
        expect(f.create).toHaveBeenCalledTimes(2);
    });

    it("preserves focused editor and its selection when its node moves", () => {
        const a = data("a"), b = data("b"), c = data("c");
        const f = fixture([a, b, c]);
        const input = f.nodes()[2];
        input.value = "unsaved editor";
        input.focus();
        input.setSelectionRange(1, 6, "backward");
        f.source.set([c, a, b]);
        expect(f.nodes()[0]).toBe(input);
        expect(document.activeElement).toBe(input);
        expect(input.value).toBe("unsaved editor");
        expect([input.selectionStart, input.selectionEnd, input.selectionDirection]).toEqual([1, 6, "backward"]);
    });

    it("rejects duplicates before changing DOM or disposing existing resources, then recovers", () => {
        const f = fixture();
        const before = f.nodes();
        expect(() => f.source.set([data("a"), data("a")])).toThrow("Duplicate");
        f.nodes().forEach((node, i) => expect(node).toBe(before[i]));
        expect(f.disposed).toEqual([]);
        expect(f.create).toHaveBeenCalledTimes(3);
        f.source.set([data("b")]);
        expect(f.nodes()[0]).toBe(before[1]);
    });

    it.each([NaN, Infinity, null, {}, undefined])("rejects invalid key %s", key => {
        const f = fixture();
        expect(() => f.source.set([data(key as any)])).toThrow("keys must");
        expect(f.nodes()).toHaveLength(3);
    });

    it("distinguishes numeric and string keys and disposes/recreates a removed key", () => {
        const f = fixture([data(1), data("1")]);
        const [numeric, string] = f.nodes();
        f.source.set([data("1")]);
        expect(f.nodes()[0]).toBe(string);
        f.source.set([data(1), data("1")]);
        expect(f.nodes()[0]).not.toBe(numeric);
        expect(f.nodes()[1]).toBe(string);
        expect(f.disposed).toEqual([1]);
    });

    it("bounds item resources through 200 replacements and cancels pending work on owner disposal", () => {
        const f = fixture([data("stable"), data("initial")]);
        const stable = f.nodes()[0];
        const ownerCount = (f.scope as any).disposables.length;
        const childCount = (f.scope as any).children.length;
        for (let i = 0; i < 200; i++) f.source.set([data("stable"), data(i)]);
        expect(f.nodes()[0]).toBe(stable);
        expect(f.nodes()).toHaveLength(2);
        expect(f.disposed).toHaveLength(200);
        expect((f.scope as any).disposables).toHaveLength(ownerCount);
        expect((f.scope as any).children).toHaveLength(childCount);
        Observable.App.batch(() => {
            f.source.set([data("queued")]);
            f.scope.dispose();
        });
        expect(f.create).toHaveBeenCalledTimes(202);
        expect(f.disposed).toHaveLength(202);
        expect((f.source as any)._subscribers.size).toBe(0);
        expect(f.nodes()).toHaveLength(0);
        expect(f.parent.element.childNodes).toHaveLength(2);
        f.scope.dispose();
        expect(f.disposed).toHaveLength(202);
    });

    it("releases scoped subscriptions and native listeners when an item is removed", () => {
        const owner = new Observable.Scope(); scopes.push(owner);
        const source = new Observable.App<readonly number[]>([1]);
        const globalValue = new Observable.App("initial");
        const click = vi.fn();
        let element!: HTMLElement;
        const parent = Reactive.div({children: Reactive.keyed(source, {
            key: id => id,
            create: (_item, _index, scope) => {
                element = document.createElement("button");
                globalValue.subscribe(value => { element.textContent = value; }, scope);
                element.addEventListener("click", click);
                scope.track(() => element.removeEventListener("click", click));
                return element;
            },
        }, owner)});
        element.click();
        source.set([]);
        globalValue.set("after removal");
        element.click();
        expect(click).toHaveBeenCalledOnce();
        expect(element.textContent).toBe("");
        expect((globalValue as any)._subscribers.size).toBe(0);
        expect(parent.element.children).toHaveLength(0);
    });

    it("batches item and index updates so shared computations see the final pair once", () => {
        const owner = new Observable.Scope(); scopes.push(owner);
        const source = new Observable.App<readonly Item[]>([data("a"), data("b")]);
        const pairs: string[] = [];
        const parent = Reactive.div({children: Reactive.keyed(source, {
            key: item => item.id,
            create: (item, index, scope) => {
                Observable.App.computed((value, position) => {
                    if (value.id === "b") pairs.push(`${value.label}:${position}`);
                }, [item, index], scope);
                return document.createElement("span");
            },
        }, owner)});
        source.set([data("b", "changed"), data("a")]);
        expect(pairs).toEqual(["b:1", "changed:0"]);
        expect(parent.element.children).toHaveLength(2);
    });

    it("cleans partial factories on failure without removing the previous list", () => {
        const owner = new Observable.Scope(); scopes.push(owner);
        const source = new Observable.App<readonly string[]>(["old"]);
        const cleanup = vi.fn();
        const parent = Reactive.div({children: Reactive.keyed(source, {
            key: item => item,
            create: (item, _index, scope) => {
                scope.track(() => cleanup(item.get()));
                if (item.get() === "fail") throw new Error("factory failure");
                return document.createElement("span");
            },
        }, owner)});
        const old = parent.element.children[0];
        expect(() => source.set(["new", "fail"])).toThrow("factory failure");
        expect(parent.element.children[0]).toBe(old);
        expect(parent.element.children).toHaveLength(1);
        expect(cleanup.mock.calls.map(call => call[0]).sort()).toEqual(["fail", "new"]);
        source.set(["old", "ok"]);
        expect(parent.element.children[0]).toBe(old);
    });

    it("rejects reused/attached elements and unsubscribes on initial mount failure", () => {
        const owner = new Observable.Scope(); scopes.push(owner);
        const source = new Observable.App<readonly number[]>([1, 2]);
        const element = document.createElement("span");
        expect(() => Reactive.div({children: Reactive.keyed(source, {key: id => id, create: () => element}, owner)})).toThrow("unique detached");
        expect((source as any)._subscribers.size).toBe(0);
        document.body.append(element);
        expect(() => Reactive.div({children: Reactive.keyed(source, {key: id => id, create: () => element}, owner)})).toThrow("unique detached");
    });

    it("prevents descriptor reuse and respects an already disposed owner", () => {
        const f = fixture();
        expect(() => Reactive.div({children: f.list})).toThrow("only be mounted once");
        const owner = new Observable.Scope(); owner.dispose();
        const source = new Observable.App<readonly number[]>([1]);
        const create = vi.fn(() => document.createElement("span"));
        const parent = Reactive.div({children: Reactive.keyed(source, {key: id => id, create}, owner)});
        expect(create).not.toHaveBeenCalled();
        expect(parent.element.childNodes).toHaveLength(0);
        expect((source as any)._subscribers.size).toBe(0);
    });

    it("supports SVG nodes and independent adjacent keyed ranges", () => {
        const owner = new Observable.Scope(); scopes.push(owner);
        const source = new Observable.App<readonly number[]>([1, 2]);
        const circles = Reactive.keyed(source, {key: id => id, create: () => document.createElementNS("http://www.w3.org/2000/svg", "circle")}, owner);
        const texts = Reactive.keyed(source, {key: id => id, create: () => document.createElementNS("http://www.w3.org/2000/svg", "text")}, owner);
        const svg = Reactive.svg({children: [circles, texts]});
        const before = [...svg.element.children];
        source.set([2, 1]);
        expect([...svg.element.children]).toEqual([before[1], before[0], before[3], before[2]]);
        expect([...svg.element.children].every(node => node.namespaceURI === "http://www.w3.org/2000/svg")).toBe(true);
    });

    it("reports externally moved nodes and recursive source writes", () => {
        const f = fixture();
        const moved = f.nodes()[0];
        document.body.append(moved);
        expect(() => f.source.set([data("a")])).toThrow("range");
        const owner = new Observable.Scope(); scopes.push(owner);
        const source = new Observable.App<readonly number[]>([1]);
        expect(() => Reactive.div({children: Reactive.keyed(source, {
            key: id => id,
            create: () => {
                source.set([2]);
                return document.createElement("span");
            },
        }, owner)})).toThrow("while rendering");
        expect((source as any)._subscribers.size).toBe(0);
    });

    it("restores captured workflow composition for later factories and embedded components", () => {
        const owner = new Observable.Scope(); scopes.push(owner);
        const source = new Observable.App<number[]>([]);
        const attach = vi.fn();
        const component = {getComponentWorkflow: () => ({identity: Symbol("child")} as any)};
        With_ComponentWorkflowComposition(attach, () => Reactive.div({children: Reactive.keyed(source, {
            key: id => id,
            create: () => {
                expect(Capture_ComponentWorkflowComposition()).not.toBeNull();
                const element = document.createElement("section");
                Register_ComponentWorkflowElement(element, component);
                return element;
            },
        }, owner)}));
        expect(Capture_ComponentWorkflowComposition()).toBeNull();
        source.set([1]);
        expect(attach).toHaveBeenCalledWith(component, undefined);
        expect(Capture_ComponentWorkflowComposition()).toBeNull();
    });

    it("does not create further items or resurrect nodes if the owner is disposed by a factory", () => {
        const owner = new Observable.Scope(); scopes.push(owner);
        const source = new Observable.App<number[]>([1, 2, 3]);
        const cleanup = vi.fn();
        const create = vi.fn((_item, _index, scope) => {
            scope.track(cleanup);
            owner.dispose();
            return document.createElement("span");
        });
        const parent = Reactive.div({children: Reactive.keyed(source, {key: id => id, create}, owner)});
        expect(create).toHaveBeenCalledOnce();
        expect(cleanup).toHaveBeenCalledOnce();
        expect(parent.element.childNodes).toHaveLength(0);
        expect((source as any)._subscribers.size).toBe(0);
    });

    it("does not commit a new page if an item cleanup disposes the owner", () => {
        const owner = new Observable.Scope(); scopes.push(owner);
        const source = new Observable.App<number[]>([1]);
        const cleanup = vi.fn();
        const parent = Reactive.div({children: Reactive.keyed(source, {
            key: id => id,
            create: (item, _index, scope) => {
                scope.track(() => {
                    cleanup(item.get());
                    if (item.get() === 1) owner.dispose();
                });
                return document.createElement("span");
            },
        }, owner)});
        source.set([2]);
        expect(parent.element.childNodes).toHaveLength(0);
        expect(cleanup.mock.calls.map(call => call[0]).sort()).toEqual([1, 2]);
        expect((source as any)._subscribers.size).toBe(0);
    });
});
