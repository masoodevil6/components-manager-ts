///------------------------------
import {ClScope as Scope}     from "../class/ClScope";
import {ObservableValue} from "../types"
import {batch, BatchJob, computationJobs, enqueue, isBatching} from "./ObservableBatch";
import {
    Capture_ComponentWorkflowComposition,
    With_ComponentWorkflowComposition,
} from "../../module_components/tools/workflow/ComponentWorkflowComposition";

type Subscriber<T> = (value: T) => void;
type Mapping<T, U> = ((value: T) => U) | { [key: string]: U | ClObservable<U> | undefined; default?: U | ClObservable<U> };

type ChooseMap<TKey extends PropertyKey, TResult> = {
    [K in TKey]?: () => TResult;
} & {
    else?: () => TResult;
};



export class ClObservable<T> {
    private _rank = 0;
    private _value: T;
    private _subscribers: Map<Subscriber<T>, BatchJob>;

    __isObservable = true;
    private _isDispose = false

    static isObservable(obj: any): obj is ClObservable<any> {
        return obj && obj.__isObservable;
    }



    constructor(value: T) {
        this._value = value;
        this._subscribers = new Map();
    }

    get(): T {
        return this._value;
    }

    // Sources update immediately; derived reads wait for the outermost batch exit.
    static batch<TResult>(fn: () => TResult): TResult {
        return batch(fn);
    }

    private static _connect(
        derived: ClObservable<any>, update: () => void,
        observables: ObservableValue<any>[], scope?: Scope,
    ): void {
        const sources = observables.filter(ClObservable.isObservable);
        derived._rank = 1 + Math.max(0, ...sources.map(source => source._rank || 0));
        let active = true;
        const job: BatchJob = {priority: derived._rank, run: () => { if (active) update(); }};
        const unsubs = sources.map(source => {
            const listener = () => update();
            computationJobs.set(listener, job);
            return source.subscribe(listener);
        });
        scope?.track(() => {
            active = false;
            unsubs.forEach(unsub => unsub());
        });
    }

    set(value: T): void {
        if (this._value === value) return;
        this._value = value;
        this._notify();
    }

    /*update(fn: (current: T, observable: Observable<T>) => T): void {
        this.set(fn(this._value, this));
    }*/

    update<TMap extends Record<string, ClObservable<any>>>(
        fn: (
            current: T,
            observable: ClObservable<T>,
            values: {
                [K in keyof TMap]: TMap[K] extends ClObservable<infer U> ? U : never;
            }
        ) => T,
        observables: TMap
    ): void {

        const values = {} as any;

        for (const key in observables) {
            values[key] = observables[key].get();
        }

        this.set(
            fn(this._value, this, values)
        );

    }

    /*duplicate(scope?: Scope): Observable<T> {
        const derived = new Observable(this.get());

        const unsub = this.subscribe(v => {
            derived.set(v);
        });

        this._bindToScope(unsub, scope);

        return derived;
    }*/

    subscribe(fn: Subscriber<T>, scope?: Scope): () => void {
        if (!this._subscribers.has(fn)) {
            const job: BatchJob = computationJobs.get(fn) || {priority: Infinity, run: () => {
                if (this._subscribers.get(fn) === job) fn(this._value);
            }};
            this._subscribers.set(fn, job);
        }

        const unsubscribe = () => this._subscribers.delete(fn);

        if (scope) {
            scope.track(unsubscribe)
        }

        return unsubscribe
    }

    map<U>(fn: (value: T) => U, scope?: Scope): ClObservable<U> {
        const derived = new ClObservable(fn(this._value));

        ClObservable._connect(derived, () => derived.set(fn(this.get())), [this], scope);

        return derived;
    }

    mapBoolean<U>(trueValue: U, falseValue: U, scope?:  Scope): ClObservable<U> {
        return this.map(value => value ? trueValue : falseValue, scope);
    }

    mapList<U>(mapping: Mapping<T, U>, scope?:  Scope): ClObservable<U> {
        return this.map(value => this._mapValue(value, mapping), scope);
    }

    mapArray<U, R>(
        mapper: (item: R, index: number) => U,
        scope?:  Scope
    ): ClObservable<U[]> {
        return this.map(value => (value as R[]).map((item, index) => mapper(item, index)), scope);
    }

    static computed<T>(
        fn: (...args: any[]) => T,
        observables: ObservableValue<any>[],
        scope?: Scope
    ): ClObservable<T> {

        const getValues = () =>
            observables.map(value =>
                ClObservable.isObservable(value)
                    ? value.get()
                    : value
            );

        const derived =
            new ClObservable(fn(...getValues()));

        ClObservable._connect(derived, () => derived.set(fn(...getValues())), observables, scope);

        return derived;
    }



    static conditionSwitch<TKey extends PropertyKey, TResult>(
        observable: ClObservable<TKey>,
        map: ChooseMap<TKey, TResult>,
        scope?:  Scope
    ): ClObservable<TResult | null> {

        const evaluate = (): TResult | null => {

            const value = observable.get();

            if (value != null && value in map) {
                return map[value]!();
            }

            return map.else ? map.else() : null;
        };

        const derived = new ClObservable<TResult | null>(evaluate());

        ClObservable._connect(derived, () => {
            derived.set(evaluate());
        }, [observable], scope);

        return derived;
    }



    static conditionWhen<TResult>(
        observableOrList: ClObservable<any> | ClObservable<any>[],
        condition: (...values: any[]) => boolean,
        onTrue: () => TResult,
        onFalse?: () => TResult,
        scope?:  Scope
    ): ClObservable<TResult | null> {

        const observables = Array.isArray(observableOrList)
            ? observableOrList
            : [observableOrList];

        const getValues = () => observables.map(o => o.get());

        // Branches may create components long after the owning render returned.
        // Capture the owner chain so those children are built in the same event
        // runtime as the component that rendered this condition.
        const workflowComposition = Capture_ComponentWorkflowComposition();
        const runInComposition = <T>(render: () => T): T => workflowComposition
            ? With_ComponentWorkflowComposition(workflowComposition, render)
            : render();

        const evaluate = (): TResult | null => runInComposition(() => {

            const values = getValues();

            if (condition(...values)) {
                return onTrue();
            }

            return onFalse ? onFalse() : null;
        });

        const derived = new ClObservable<TResult | null>(evaluate());

        const update = () => derived.set(evaluate());

        ClObservable._connect(derived, update, observables, scope);

        return derived;
    }


    static for<T, TResult>(
        source: ClObservable<T[]>,
        mapper: (
            item: T,
            index: number,
            context: Record<string, any>,
            consts:  Record<string, any>,
        ) => TResult,
        context: Record<string, ClObservable<any>> = {},
        consts:  Record<string, any> = {},
        scope?:  Scope
    ): ClObservable<TResult[]> {

        const getContextValues = () => {

            const result: Record<string, any> = {};

            Object.entries(context).forEach(([key, observable]) => {
                result[key] = observable.get();
            });

            return result;
        };

        const render = () => {

            const contextValues = getContextValues();

            return source.get().map((item, index) =>
                mapper(
                    item,
                    index,
                    contextValues,
                    consts
                )
            );
        };

        const derived = new ClObservable<TResult[]>(render());

        const update = () => {
            derived.set(render());
        };

        ClObservable._connect(derived, update, [source, ...Object.values(context)], scope);

        return derived;
    }




    static forObject<
        TObject extends Record<string, any>,
        TResult
    >(
        source: ClObservable<TObject>,
        mapper: (
            key: keyof TObject,
            value: TObject[keyof TObject],
            index: number,
            context: Record<string, any>,
            consts:  Record<string, any>,
        ) => TResult,
        context: Record<string, ClObservable<any>> = {},
        consts:  Record<string, any> = {},
        scope?:  Scope
    ): ClObservable<TResult[]> {

        const getContextValues = () => {

            const result: Record<string, any> = {};

            Object.entries(context).forEach(([key, observable]) => {
                result[key] = observable.get();
            });

            return result;
        };

        const render = () => {

            const contextValues = getContextValues();

            return Object.entries(source.get()).map(
                ([key, value], index) =>
                    mapper(
                        key as keyof TObject,
                        value as TObject[keyof TObject],
                        index,
                        contextValues,
                        consts
                    )
            );
        };

        const derived = new ClObservable<TResult[]>(render());

        const update = () => {
            derived.set(render());
        };

        ClObservable._connect(derived, update, [source, ...Object.values(context)], scope);

        return derived;
    }





    private _mapValue<U>(value: T, mapping: Mapping<T, U>): U {
        if (typeof mapping === 'function') {
            return mapping(value);
        } else if (typeof mapping === 'object' && mapping !== null) {

            const hasKey = (value as string | number | symbol) in mapping;
            const mapped = hasKey ? mapping[value as string] : mapping.default;

            if (mapped === null || mapped === undefined) {
                return this._unwrapObservable(mapping.default as any);
            }

            return this._unwrapObservable(mapped)
        }
        return value as unknown as U;
    }


    private _unwrapObservable<U>(val: U | ClObservable<U>): U {
        return val instanceof ClObservable ? val.get() : val;
    }

    private _notify(): void {
        if (this._isDispose) return;
        this._subscribers.forEach((job, fn) => isBatching() ? enqueue(job) : fn(this._value));
    }
}
