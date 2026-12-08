import {Keys} from "../../../module_categories/languages/keys/components/inputColorSimple";

const names = Keys.category.components.inputColorSimple.colors;
export const InputColorSimplePalette = Object.freeze([
    {id: "white", value: "#ffffff", name: names.white},
    {id: "gray", value: "#64748b", name: names.gray},
    {id: "black", value: "#0f172a", name: names.black},
    {id: "red", value: "#ef4444", name: names.red},
    {id: "orange", value: "#f97316", name: names.orange},
    {id: "amber", value: "#f59e0b", name: names.amber},
    {id: "yellow", value: "#eab308", name: names.yellow},
    {id: "lime", value: "#84cc16", name: names.lime},
    {id: "green", value: "#22c55e", name: names.green},
    {id: "emerald", value: "#10b981", name: names.emerald},
    {id: "cyan", value: "#06b6d4", name: names.cyan},
    {id: "blue", value: "#3b82f6", name: names.blue},
    {id: "indigo", value: "#6366f1", name: names.indigo},
    {id: "violet", value: "#8b5cf6", name: names.violet},
    {id: "fuchsia", value: "#d946ef", name: names.fuchsia},
    {id: "pink", value: "#ec4899", name: names.pink},
].map((color) => Object.freeze(color)));

export type InputColorSimpleOption = typeof InputColorSimplePalette[number];

/** Normalize HEX without silently mapping unknown colors to a palette entry. */
export function normalizeSimpleColor(value: unknown): string | null {
    if (value == null || value === "") return null;
    if (typeof value !== "string") return String(value);
    const hex = value.trim().toLowerCase();
    if (/^#[0-9a-f]{3}$/.test(hex)) return "#" + [...hex.slice(1)].map((digit) => digit + digit).join("");
    return hex || null;
}

export function findSimpleColor(value: unknown): InputColorSimpleOption | undefined {
    const normalized = normalizeSimpleColor(value);
    return InputColorSimplePalette.find((color) => color.value === normalized);
}
