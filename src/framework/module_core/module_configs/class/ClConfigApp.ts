
// --------------------------------
import {ClConfigState          as ConfigState}                  from "../class/ClConfigState";
import {TConfigStateDefinition as ConfigStateDefinition}        from "../type/TConfigStateDefinition";
import {getClConfigRuntime} from "./ClConfigRuntime";

export class ClConfigApp {

    private static _runtime = getClConfigRuntime();

    private static _states = new Map<
        string,
        ConfigState<any>
    >();

    static {
        this._runtime.listeners.add((name, value) => {
            this._states.get(name)?.set(value);
        });
    }

    public static state<T>(
        definition: ConfigStateDefinition<T>
    ): ConfigState<T> {

        let state = this._states.get(definition.name);

        if (!state) {
            if (!this._runtime.values.has(definition.name)) {
                this._runtime.values.set(definition.name, definition.default);
            }

            state = new ConfigState<T>(
                this._runtime.values.get(definition.name) as T
            );

            this._states.set(
                definition.name,
                state
            );

            state.observable().subscribe((value) => {
                if (this._runtime.values.get(definition.name) === value) return;
                this._runtime.values.set(definition.name, value);
                this._runtime.listeners.forEach((listener) => listener(definition.name, value));
            });
        }

        return state as ConfigState<T>;
    }
}
