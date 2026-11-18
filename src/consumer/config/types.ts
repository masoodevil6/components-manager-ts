import type {TConfigStateDefinition} from "../../framework/module_core/module_configs/type/TConfigStateDefinition";
import type {TLanguageDefinition} from "../../framework/module_core/contract/language/types/TLanguageDefinition";
import type {TCSizes} from "../../framework/module_util/module_styles/types/const/TCSizes";
import type {CsSizes} from "../../framework/module_util/module_consts/sizes/CsSizes";

export interface ConsumerConfigSetting<T> {
    get(): T;
    set(value: T): void;
    subscribe(listener: (value: T) => void): () => void;
}

export interface ConsumerConfigReadonlySetting<T> {
    get(): T;
    subscribe(listener: (value: T) => void): () => void;
}

export interface ConsumerConfigSettings {
    readonly DirectionRtl: ConsumerConfigSetting<boolean>;
    readonly Language: ConsumerConfigReadonlySetting<TLanguageDefinition>;
    readonly SizeName: ConsumerConfigSetting<TCSizes>;
    readonly FontName: ConsumerConfigSetting<string>;
}

export interface ConsumerConfig {
    /** Standard configuration values shared with every framework entry point in this page. */
    readonly Settings: ConsumerConfigSettings;
    /** Supported framework size names, suitable for `Settings.SizeName.set(...)`. */
    readonly Sizes: typeof CsSizes;
    /** Creates or returns an application-namespaced custom configuration state. */
    state<T>(definition: TConfigStateDefinition<T>): ConsumerConfigSetting<T>;
}
