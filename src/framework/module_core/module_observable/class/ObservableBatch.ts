export type BatchJob = {priority: number; run: () => void};

let depth = 0;
let flushing = false;
const pending = new Map<number, Set<BatchJob>>();
export const computationJobs = new WeakMap<Function, BatchJob>();

export function isBatching(): boolean {
    return depth > 0 || flushing;
}

export function enqueue(job: BatchJob): void {
    let bucket = pending.get(job.priority);
    if (!bucket) pending.set(job.priority, bucket = new Set());
    bucket.add(job);
}

function flush(errors: unknown[]): void {
    flushing = true;
    try {
        while (pending.size) {
            // Dependency depth first; insertion order breaks ties.
            let priority = Infinity;
            for (const rank of pending.keys()) priority = Math.min(priority, rank);
            const bucket = pending.get(priority)!;
            const next = bucket.values().next().value!;
            bucket.delete(next);
            if (!bucket.size) pending.delete(priority);
            try { next.run(); }
            catch (caught) {
                if (!errors.length) errors.push(caught);
            }
        }
    } finally {
        flushing = false;
    }
}

export function batch<TResult>(fn: () => TResult): TResult {
    depth++;
    let result: TResult;
    const errors: unknown[] = [];
    try { result = fn(); }
    catch (caught) { errors.push(caught); }
    finally { depth--; }
    if (!isBatching()) flush(errors);
    if (errors.length) throw errors[0];
    return result!;
}
