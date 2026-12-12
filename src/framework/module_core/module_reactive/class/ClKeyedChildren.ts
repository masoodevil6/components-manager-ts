import {ClObservable} from "../../module_observable/class/ClObservable";
import {ClScope} from "../../module_observable/class/ClScope";

export type KeyedChildrenOptions<T, K extends string | number> = {
    key: (item: T) => K;
    /** Return one new detached element. Register owned resources on the item scope. */
    create: (item: ClObservable<T>, index: ClObservable<number>, scope: ClScope) => Element;
};

export type KeyedChildrenSource<T> = {
    get(): readonly T[];
    subscribe(listener: (items: readonly T[]) => void): () => void;
};

type Entry<T> = {item: ClObservable<T>; index: ClObservable<number>; scope: ClScope; element: Element};
type Composition = <T>(render: () => T) => T;

/** Explicit, single-mount list descriptor; ordinary Observable arrays retain their behavior. */
export class ClKeyedChildren<T, K extends string | number> {
    readonly __isKeyedChildren = true;
    private mounted = false;

    constructor(
        private readonly source: KeyedChildrenSource<T>,
        private readonly options: KeyedChildrenOptions<T, K>,
        private readonly owner: ClScope,
    ) {}

    mount(parent: Element, compose: Composition, attach: (element: Element) => void): void {
        if (this.mounted) throw new Error("Keyed children can only be mounted once");
        this.mounted = true;
        const start = parent.ownerDocument.createComment("keyed-start");
        const end = parent.ownerDocument.createComment("keyed-end");
        let entries = new Map<K, Entry<T>>();
        let active = true;
        let rendering = false;
        let unsubscribe: (() => void) | undefined;
        const release = (entry: Entry<T>) => {
            entry.scope.dispose();
            entry.element.remove();
        };
        const dispose = () => {
            if (!active) return;
            active = false;
            unsubscribe?.();
            entries.forEach(release);
            entries.clear();
            start.remove();
            end.remove();
        };
        this.owner.track(dispose);
        if (!active) return;
        parent.append(start, end);

        const render = (items: readonly T[]) => {
            if (!active) return;
            if (rendering) throw new Error("Keyed children cannot update their source while rendering");
            if (!Array.isArray(items)) throw new TypeError("Keyed children require an array");
            rendering = true;
            const created: Entry<T>[] = [];
            try {
                // Validate every key before allocating resources or changing existing entries.
                const keys = items.map(item => this.options.key(item));
                const seen = new Set<K>();
                for (const key of keys) {
                    if ((typeof key !== "string" && typeof key !== "number") || (typeof key === "number" && !Number.isFinite(key))) {
                        throw new TypeError("Keyed children keys must be strings or finite numbers");
                    }
                    if (seen.has(key)) throw new Error(`Duplicate keyed children key: ${String(key)}`);
                    seen.add(key);
                }
                const next = new Map<K, Entry<T>>();
                const elements = new Set([...entries.values()].map(entry => entry.element));
                for (let i = 0; i < items.length; i++) {
                    const key = keys[i];
                    let entry = entries.get(key);
                    if (!entry) {
                        const scope = new ClScope();
                        const item = new ClObservable(items[i]);
                        const index = new ClObservable(i);
                        try {
                            const element = compose(() => this.options.create(item, index, scope));
                            if (!element || element.nodeType !== 1 || element.parentNode || elements.has(element)) {
                                throw new TypeError("Keyed create must return a unique detached Element");
                            }
                            elements.add(element);
                            entry = {item, index, scope, element};
                            created.push(entry);
                            if (!active) {
                                created.forEach(release);
                                return;
                            }
                            compose(() => attach(element));
                        } catch (error) {
                            scope.dispose();
                            throw error;
                        }
                    }
                    next.set(key, entry);
                }
                if (!active) {
                    created.forEach(release);
                    return;
                }
                // An already removed/moved node is an ownership violation, not a new mount.
                if (start.parentNode !== parent || end.parentNode !== parent) throw new Error("Keyed children markers were removed");
                const owned = new Set<Node>();
                let boundary: ChildNode | null = start.nextSibling;
                for (; boundary && boundary !== end; boundary = boundary.nextSibling) owned.add(boundary);
                if (boundary !== end || owned.size !== entries.size) throw new Error("Keyed children range was modified externally");
                for (const entry of entries.values()) {
                    if (!owned.has(entry.element)) throw new Error("Keyed child was moved outside its range");
                }

                // moveBefore preserves focus/browser state where supported. Older DOMs restore
                // focus and input selection after insertBefore (which can dispatch blur/focus).
                const focused = parent.ownerDocument.activeElement as HTMLElement | null;
                const retainedFocus = focused && [...next.values()].some(entry => entry.element === focused || entry.element.contains(focused));
                const input = retainedFocus && (focused!.tagName === "INPUT" || focused!.tagName === "TEXTAREA") ? focused as HTMLInputElement : null;
                const selection = input && input.selectionStart != null ? [input.selectionStart, input.selectionEnd, input.selectionDirection] as const : null;
                entries.forEach((entry, key) => { if (!next.has(key)) release(entry); });
                if (!active) {
                    created.forEach(release);
                    return;
                }
                entries = next;
                let cursor: ChildNode | null = start.nextSibling;
                for (const entry of entries.values()) {
                    if (entry.element !== cursor) {
                        const moveBefore = (parent as Element & {moveBefore?: (node: Node, before: Node | null) => void}).moveBefore;
                        if (moveBefore && parent.isConnected && entry.element.isConnected && entry.element.ownerDocument === parent.ownerDocument) {
                            moveBefore.call(parent, entry.element, cursor);
                        } else {
                            parent.insertBefore(entry.element, cursor);
                        }
                    }
                    cursor = entry.element.nextSibling;
                }
                if (retainedFocus && parent.ownerDocument.activeElement !== focused) {
                    focused!.focus({preventScroll: true});
                    if (input && selection) input.setSelectionRange(selection[0], selection[1], selection[2] ?? undefined);
                }
                ClObservable.batch(() => {
                    let i = 0;
                    entries.forEach(entry => {
                        entry.item.set(items[i]);
                        entry.index.set(i++);
                    });
                });
            } catch (error) {
                // A factory failure must not retain partially created item scopes.
                const committed = new Set(entries.values());
                created.forEach(entry => {
                    if (!committed.has(entry)) release(entry);
                });
                throw error;
            } finally {
                rendering = false;
            }
        };
        unsubscribe = this.source.subscribe(render);
        try {
            render(this.source.get());
        } catch (error) {
            dispose();
            throw error;
        }
    }
}
