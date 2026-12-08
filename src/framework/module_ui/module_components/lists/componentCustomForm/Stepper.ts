import type * as CoreReactive from "@/core_reactive";

export type CustomFormStepValue = null | boolean | number | string | CustomFormStepValue[] | {[key: string]: CustomFormStepValue};
export type CustomFormStepDraft = Record<string, CustomFormStepValue>;
export type CustomFormStepContext = {
    readonly stepId: string;
    readonly draft: Readonly<CustomFormStepDraft>;
    readonly busy: boolean;
    readonly signal: AbortSignal;
    updateDraft(patch: CustomFormStepDraft): void;
    next(): Promise<boolean>;
    previous(): void;
    setError(message: string): void;
    clearError(): void;
    onCleanup(cleanup: () => void): void;
};
export type CustomFormStepCheck = {draft: Readonly<CustomFormStepDraft>; signal: AbortSignal};
export type CustomFormStepDefinition = {
    id: string;
    title: string;
    description?: string;
    render(context: CustomFormStepContext): HTMLElement | CoreReactive.App;
    /** Return an error message to reject; void accepts the current draft. */
    validate?(context: CustomFormStepCheck): void | string | Promise<void | string>;
};
export type CustomFormStepperOptions = {
    /** A unique form value name, distinct from the regular fields. */
    name: string;
    /** Empty, enabled group that hosts the draft UI outside the native form. */
    groupId?: string;
    initialDraft?: CustomFormStepDraft;
    steps: readonly CustomFormStepDefinition[];
    finalize?(context: CustomFormStepCheck): CustomFormStepValue | Promise<CustomFormStepValue>;
    labels?: {incomplete?: string};
};
export type CustomFormStepperState = {
    index: number;
    stepId: string;
    busy: boolean;
    completed: boolean;
    error: string;
    draft: Readonly<CustomFormStepDraft>;
};

// JSON-only state keeps snapshots independent and makes submission unambiguous.
function copy<T>(value: T): T {
    const visit = (item: unknown): void => {
        if (item === null || typeof item === "string" || typeof item === "boolean") return;
        if (typeof item === "number" && Number.isFinite(item)) return;
        if (Array.isArray(item)) {item.forEach(visit); return;}
        if (item && typeof item === "object" && [Object.prototype, null].includes(Object.getPrototypeOf(item))) {
            for (const [key, child] of Object.entries(item)) {
                if (["__proto__", "constructor", "prototype"].includes(key)) throw new TypeError("Unsafe step data key");
                visit(child);
            }
            return;
        }
        throw new TypeError("Stepper data must contain only JSON values");
    };
    visit(value);
    return JSON.parse(JSON.stringify(value));
}

/** Owns transitions and draft data; has no dependency on the stepper UI or form DOM. */
export class CustomFormStepperController {
    private draft: CustomFormStepDraft;
    private readonly initialDraft: CustomFormStepDraft;
    private index = 0;
    private busy = false;
    private completed = false;
    private error = "";
    private disposed = false;
    private version = 0;
    private operation: AbortController | null = null;

    constructor(
        readonly options: CustomFormStepperOptions,
        private readonly changed: (mount: boolean) => void,
        private readonly commit: (value: CustomFormStepValue) => void,
    ) {
        if (!options.name.trim() || !options.steps.length || options.steps.some((step) => !step.id.trim())
            || new Set(options.steps.map((step) => step.id)).size !== options.steps.length) {
            throw new TypeError("Stepper requires a name and nonempty, unique step IDs");
        }
        this.initialDraft = copy(options.initialDraft ?? {});
        this.draft = copy(this.initialDraft);
    }

    getState(): CustomFormStepperState {
        return {index: this.index, stepId: this.options.steps[this.index].id, busy: this.busy,
            completed: this.completed, error: this.error, draft: copy(this.draft)};
    }

    updateDraft(patch: CustomFormStepDraft): void {
        if (this.disposed) return;
        const next = copy({...this.draft, ...patch});
        if (JSON.stringify(next) === JSON.stringify(this.draft)) return;
        this.cancel();
        this.draft = next;
        this.completed = false;
        this.error = "";
        this.changed(false);
    }

    setError(message: string): void {
        if (this.disposed) return;
        this.cancel();
        this.error = message;
        this.completed = false;
        this.changed(false);
    }

    async next(): Promise<boolean> {
        if (this.disposed || this.busy || this.completed) return false;
        this.cancel();
        const version = this.version;
        const operation = this.operation = new AbortController();
        this.busy = true;
        this.error = "";
        this.changed(false);
        const valid = () => !this.disposed && version === this.version && !operation.signal.aborted;
        try {
            const check = {draft: copy(this.draft), signal: operation.signal};
            const error = await this.options.steps[this.index].validate?.(check);
            if (!valid()) return false;
            if (typeof error === "string" && error.trim()) {
                this.error = error;
                return false;
            }
            if (this.index < this.options.steps.length - 1) {
                this.index++;
                this.busy = false;
                this.changed(true);
            } else {
                const value = copy(this.options.finalize ? await this.options.finalize({draft: copy(this.draft), signal: operation.signal}) : this.draft);
                if (!valid()) return false;
                this.completed = true;
                this.busy = false;
                this.changed(false);
                this.commit(value);
                if (!valid()) return false;
            }
            return true;
        } catch (error) {
            if (valid()) {
                this.completed = false;
                this.error = error instanceof Error ? error.message : String(error);
            }
            return false;
        } finally {
            if (valid()) {
                this.busy = false;
                this.operation = null;
                this.changed(false);
            }
        }
    }

    previous(): void {
        if (this.disposed || this.index === 0) return;
        this.cancel();
        this.index--;
        this.completed = false;
        this.error = "";
        this.changed(true);
    }

    reset(): void {
        if (this.disposed) return;
        this.cancel();
        this.index = 0;
        this.draft = copy(this.initialDraft);
        this.completed = false;
        this.error = "";
        this.changed(true);
    }

    private cancel(): void {
        this.version++;
        this.operation?.abort();
        this.operation = null;
        this.busy = false;
    }

    dispose(): void {this.disposed = true; this.cancel();}
}
