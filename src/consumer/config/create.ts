import * as CoreConfig from "../../framework/module_core/module_configs";
import {CsSizes} from "../../framework/module_util/module_consts/sizes/CsSizes";
import type {IConfigState} from "../../framework/module_core/module_configs/interface/IConfigState";
import type {TConfigStateDefinition} from "../../framework/module_core/module_configs/type/TConfigStateDefinition";
import type {ConsumerConfig, ConsumerConfigSetting} from "./types";

type CreateConsumerConfigOptions = {
    id: string;
    assertActive: () => void;
};

/** Creates the public, consumer-scoped facade over the framework config runtime. */
export const createConsumerConfig = ({id, assertActive}: CreateConsumerConfigOptions) => {
    const subscriptions = new Set<() => void>();

    const wrap = <T>(state: IConfigState<T>): ConsumerConfigSetting<T> => ({
        get: () => {
            assertActive();
            return state.get();
        },
        set: (value) => {
            assertActive();
            state.set(value);
        },
        subscribe: (listener) => {
            assertActive();
            if (typeof listener !== "function") {
                throw new Error("[Framework.Consumer] config.subscribe requires a listener function.");
            }
            const unsubscribeState = state.observable().subscribe(listener);
            let active = true;
            const unsubscribe = () => {
                if (!active) return;
                active = false;
                unsubscribeState();
                subscriptions.delete(unsubscribe);
            };
            subscriptions.add(unsubscribe);
            return unsubscribe;
        },
    });

    const settings = Object.freeze({
        DirectionRtl: wrap(CoreConfig.Settings.DirectionRtl),
        // Locale changes go through app.language.setLocale so Language and DirectionRtl stay consistent.
        Language: Object.freeze({
            get: () => {
                assertActive();
                return CoreConfig.Settings.Language.get();
            },
            subscribe: (listener: (value: ReturnType<typeof CoreConfig.Settings.Language.get>) => void) => {
                assertActive();
                if (typeof listener !== "function") {
                    throw new Error("[Framework.Consumer] config.subscribe requires a listener function.");
                }
                const unsubscribeState = CoreConfig.Settings.Language.observable().subscribe(listener);
                let active = true;
                const unsubscribe = () => {
                    if (!active) return;
                    active = false;
                    unsubscribeState();
                    subscriptions.delete(unsubscribe);
                };
                subscriptions.add(unsubscribe);
                return unsubscribe;
            },
        }),
        SizeName: wrap(CoreConfig.Settings.SizeName),
        FontName: wrap(CoreConfig.Settings.FontName),
    });

    const api: ConsumerConfig = Object.freeze({
        Settings: settings,
        Sizes: CsSizes,
        state: <T>(definition: TConfigStateDefinition<T>) => {
            assertActive();
            const name = String(definition?.name ?? "").trim();
            if (!name) throw new Error("[Framework.Consumer] config state name cannot be empty.");
            const scopedDefinition = {
                ...definition,
                name: `${id}.config.${name}`,
            };
            return wrap(CoreConfig.App.state(scopedDefinition));
        },
    });

    return {
        api,
        dispose: () => {
            for (const unsubscribe of [...subscriptions]) unsubscribe();
            subscriptions.clear();
        },
    };
};
