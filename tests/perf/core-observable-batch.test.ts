import {describe, expect, it, vi} from "vitest";
import {App, Scope} from "@/core_observable";

describe("Observable.batch", () => {
    it("preserves immediate updates and subscription order outside batch", () => {
        const source = new App(1);
        const events: string[] = [];
        const derived = source.map(value => { events.push(`map:${value}`); return value * 2; });
        derived.subscribe(value => events.push(`derived:${value}`));
        source.subscribe(value => events.push(`source:${value}`));
        events.length = 0;
        source.set(2);
        expect(events).toEqual(["map:2", "derived:4", "source:2"]);
    });

    it("reduces a two-property 200-cycle baseline from 400 computations to 200", () => {
        const first = new App(0), second = new App(0);
        const calculate = vi.fn((a, b) => a + b);
        const result = App.computed(calculate, [first, second]);
        calculate.mockClear();
        for (let index = 1; index <= 200; index++) { first.set(index); second.set(index); }
        expect(calculate).toHaveBeenCalledTimes(400);
        calculate.mockClear();
        for (let index = 201; index <= 400; index++) App.batch(() => { first.set(index); second.set(index); });
        expect(calculate).toHaveBeenCalledTimes(200);
        expect(result.get()).toBe(800);
    });

    it("returns results, nests, reads source writes immediately and delays derived reads", () => {
        const source = new App(1), result = source.map(value => value * 2);
        const listener = vi.fn();
        result.subscribe(listener);
        expect(App.batch(() => {
            source.set(2);
            expect(source.get()).toBe(2);
            expect(result.get()).toBe(2);
            expect(App.batch(() => { source.set(3); return "inner"; })).toBe("inner");
            expect(listener).not.toHaveBeenCalled();
            return "outer";
        })).toBe("outer");
        expect(listener.mock.calls).toEqual([[6]]);
    });

    it("stabilizes uneven diamond graphs once before notifying consumers", () => {
        const source = new App(1);
        const left = source.map(value => value * 2);
        const right = source.map(value => value + 1).map(value => value * 3);
        const calculate = vi.fn((a, b, c) => [a, b, c]);
        const result = App.computed(calculate, [source, left, right]);
        const events: any[] = [];
        source.subscribe(value => events.push([value, result.get()]));
        const listener = vi.fn();
        result.subscribe(listener);
        calculate.mockClear();
        App.batch(() => { source.set(2); source.set(3); });
        expect(calculate).toHaveBeenCalledTimes(1);
        expect(listener.mock.calls).toEqual([[[3, 6, 12]]]);
        expect(events).toEqual([[3, [3, 6, 12]]]);
    });

    it("deduplicates source subscriptions per observable and skips equal writes", () => {
        const first = new App(1), second = new App(1);
        const shared = vi.fn();
        first.subscribe(shared); second.subscribe(shared);
        App.batch(() => { first.set(1); second.set(1); });
        expect(shared).not.toHaveBeenCalled();
        App.batch(() => { first.set(2); second.set(3); first.set(4); });
        expect(shared.mock.calls).toEqual([[4], [3]]);
    });

    it("keeps duplicate dependency behavior outside batch but coalesces it inside batch", () => {
        const source = new App(0), calculate = vi.fn((a, b) => a + b);
        const result = App.computed(calculate, [source, source]);
        calculate.mockClear();
        source.set(1);
        expect(calculate).toHaveBeenCalledTimes(2);
        calculate.mockClear();
        App.batch(() => source.set(2));
        expect(calculate).toHaveBeenCalledTimes(1);
        expect(result.get()).toBe(4);
    });

    it("ends the batch before an async continuation", async () => {
        const source = new App(0), listener = vi.fn();
        source.subscribe(listener);
        const completion = App.batch(async () => {
            source.set(1); source.set(2);
            expect(listener).not.toHaveBeenCalled();
            await Promise.resolve();
            source.set(3); source.set(4);
        });
        expect(listener.mock.calls).toEqual([[2]]);
        await completion;
        expect(listener.mock.calls).toEqual([[2], [3], [4]]);
    });

    it("preserves a pending notification when writes return to the original value", () => {
        const source = new App(0), listener = vi.fn();
        source.subscribe(listener);
        App.batch(() => { source.set(1); source.set(0); });
        expect(listener.mock.calls).toEqual([[0]]);
    });

    it("initializes newly created derivations immediately and skips already disposed scopes", () => {
        const source = new App(1), scope = new Scope();
        scope.dispose();
        const calculate = vi.fn(value => value * 2);
        const disposed = source.map(calculate, scope);
        App.batch(() => {
            source.set(2);
            const fresh = source.map(value => value * 3);
            expect(fresh.get()).toBe(6);
            source.set(3);
        });
        expect(disposed.get()).toBe(2);
        expect(calculate).toHaveBeenCalledTimes(1);
    });

    it("cancels queued scope work and unsubscribed listeners, including resubscription", () => {
        const source = new App(1), scope = new Scope();
        const calculate = vi.fn(value => value * 2);
        const derived = source.map(calculate, scope);
        const listener = vi.fn();
        const unsub = source.subscribe(listener);
        App.batch(() => {
            source.set(2);
            scope.dispose(); scope.dispose(); unsub();
            source.subscribe(listener);
        });
        expect(calculate).toHaveBeenCalledTimes(1);
        expect(derived.get()).toBe(2);
        expect(listener).not.toHaveBeenCalled();
        source.set(3);
        expect(listener.mock.calls).toEqual([[3]]);
    });

    it("handles reentrant writes synchronously and stabilizes them before the next callback", () => {
        const first = new App(0), second = new App(0);
        const sum = App.computed((a, b) => a + b, [first, second]);
        const events: string[] = [];
        first.subscribe(() => { events.push("first"); App.batch(() => second.set(2)); });
        second.subscribe(() => events.push(`second:${sum.get()}`));
        sum.subscribe(value => events.push(`sum:${value}`));
        App.batch(() => first.set(1));
        expect(events).toEqual(["first", "sum:3", "second:3"]);
    });

    it("flushes writes on body errors, preserves the original error and resets the scheduler", () => {
        const source = new App(0), derived = source.map(value => value + 1);
        const bodyError = new Error("body"), listenerError = new Error("listener");
        source.subscribe(() => { throw listenerError; });
        const notified = vi.fn();
        derived.subscribe(notified);
        expect(() => App.batch(() => { source.set(2); throw bodyError; })).toThrow(bodyError);
        expect(notified.mock.calls).toEqual([[3]]);
        expect(() => App.batch(() => source.set(3))).toThrow(listenerError);
        expect(derived.get()).toBe(4);
        expect(() => source.set(4)).toThrow(listenerError);
        expect(derived.get()).toBe(5);
    });

    it("continues independent derivations after a computation throws", () => {
        const source = new App(0);
        const failure = new Error("compute");
        source.map(value => { if (value === 1) throw failure; return value; });
        const good = source.map(value => value + 10);
        expect(() => App.batch(() => source.set(1))).toThrow(failure);
        expect(good.get()).toBe(11);
        App.batch(() => source.set(2));
        expect(good.get()).toBe(12);
    });

    it("propagates falsy thrown values and still flushes pending work", () => {
        const source = new App(0), result = source.map(value => value + 1);
        let caught = false;
        try { App.batch(() => { source.set(2); throw undefined; }); }
        catch (error) { caught = true; expect(error).toBeUndefined(); }
        expect(caught).toBe(true);
        expect(result.get()).toBe(3);
    });

    it("batches all built-in derivations with scope cleanup", () => {
        const scope = new Scope(), source = new App<any>([1]), context = new App(1);
        const list = vi.fn((item, _index, values) => item + values.n);
        const object = vi.fn((_key, item, _index, values) => item + values.n);
        const objectSource = new App({a: 1});
        const listResult = App.for(source, list, {n: context}, {}, scope);
        const objectResult = App.forObject(objectSource, object, {n: context}, {}, scope);
        const branch = vi.fn(() => "yes");
        const condition = App.conditionWhen([source, context], () => true, branch, undefined, scope);
        const array = source.map<number[]>(values => values.map(value => value * 2), scope);
        const mapped = context.map(value => ({1: "one", 2: "two"}[value] || "none"), scope);
        const boolean = context.map(value => value ? "true" : "false", scope);
        const switched = App.conditionSwitch(context, {2: () => "two"}, scope);
        list.mockClear(); object.mockClear(); branch.mockClear();
        App.batch(() => { source.set([2]); objectSource.set({a: 2}); context.set(2); });
        expect(list).toHaveBeenCalledTimes(1); expect(object).toHaveBeenCalledTimes(1);
        expect(branch).toHaveBeenCalledTimes(1);
        expect([listResult.get(), objectResult.get(), condition.get(), array.get(), mapped.get(), boolean.get(), switched.get()])
            .toEqual([[4], [4], "yes", [4], "two", "true", "two"]);
        scope.dispose();
        App.batch(() => { source.set([3]); objectSource.set({a: 3}); context.set(0); });
        expect(list).toHaveBeenCalledTimes(1); expect(object).toHaveBeenCalledTimes(1);
        expect(branch).toHaveBeenCalledTimes(1);
    });
});
