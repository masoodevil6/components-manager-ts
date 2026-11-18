import type {ChartLinerDirection, ChartAxisItem, ChartLinerSeries} from "./Props";

export type ChartLinerPoint = {x: number; y: number; xId: string; yId: string};
export type ChartLinerModelSeries = {id: string; title: string; color: string; description: string; points: ChartLinerPoint[]};
export type ChartLinerModel = {
    primaryIsX: boolean;
    primaryAxis: ChartAxisItem[];
    secondaryAxis: Array<{id: string; value: string}>;
    series: ChartLinerModelSeries[];
};

/** Builds a categorical chart model. The configured axis order is authoritative. */
export function buildChartLinerModel(axis: ChartAxisItem[], series: ChartLinerSeries[], direction: ChartLinerDirection): ChartLinerModel {
    const primaryIsX = direction === "vertical";
    const primaryAxis: ChartAxisItem[] = [];
    const primaryIds = new Set<string>();
    for (const item of Array.isArray(axis) ? axis : []) {
        if (!item || typeof item.id !== "string" || !item.id || primaryIds.has(item.id)) continue;
        primaryIds.add(item.id);
        primaryAxis.push({id: item.id, value: item.value ?? ""});
    }

    const seenSeries = new Set<string>();
    const secondaryIds = new Set<string>();
    const secondaryAxis: Array<{id: string; value: string}> = [];
    const prepared: Array<{id: string; title: string; color: string; description: string; byPrimary: Map<string, string>}> = [];

    for (const item of Array.isArray(series) ? series : []) {
        if (!item || typeof item.id !== "string" || !item.id || seenSeries.has(item.id)) continue;
        seenSeries.add(item.id);
        const byPrimary = new Map<string, string>();
        for (const point of Array.isArray(item.value) ? item.value : []) {
            if (!point || typeof point.x !== "string" || typeof point.y !== "string") continue;
            const primaryId = primaryIsX ? point.x : point.y;
            const secondaryId = primaryIsX ? point.y : point.x;
            if (!primaryIds.has(primaryId) || !secondaryId || byPrimary.has(primaryId)) continue;
            byPrimary.set(primaryId, secondaryId);
            if (!secondaryIds.has(secondaryId)) {
                secondaryIds.add(secondaryId);
                secondaryAxis.push({id: secondaryId, value: secondaryId});
            }
        }
        prepared.push({id: item.id, title: item.title ?? "", color: item.color ?? "", description: item.description ?? "", byPrimary});
    }

    const secondaryIndex = new Map(secondaryAxis.map((item, index) => [item.id, index]));
    const primaryIndex = new Map(primaryAxis.map((item, index) => [item.id, index]));
    const modelSeries = prepared.map((item) => {
        const points: ChartLinerPoint[] = [];
        for (const axisItem of primaryAxis) {
            const secondaryId = item.byPrimary.get(axisItem.id);
            if (secondaryId === undefined) continue;
            const p = primaryIndex.get(axisItem.id)!;
            const s = secondaryIndex.get(secondaryId)!;
            points.push({x: primaryIsX ? p : s, y: primaryIsX ? s : p, xId: primaryIsX ? axisItem.id : secondaryId, yId: primaryIsX ? secondaryId : axisItem.id});
        }
        return {...item, points};
    });

    return {primaryIsX, primaryAxis, secondaryAxis, series: modelSeries};
}
