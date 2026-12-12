// Size the cuts from the bar's height, keeping their angle stable at every width.
// Only the title panel stretches; mirror the background, never the content.
const panelClip = "polygon(0 0, calc(100% - var(--title-bar-slant)) 0, 100% 100%, var(--title-bar-slant) 100%)";
export const TITLE_BAR_SHAPES = [
    {part: "icon-panel", x: "0px", width: "var(--title-bar-icon-panel)", opacity: 1},
    {part: "title-panel", x: "var(--title-bar-title-start)", width: "calc(100% - var(--title-bar-title-start) - var(--title-bar-tail))", opacity: 1},
    ...[1, 0.8, 0.6, 0.4].map((opacity, index) => ({
        part: `stripe-${index + 1}`,
        x: `calc(100% - var(--title-bar-tail) + ${index} * var(--title-bar-stripe-step))`,
        width: "calc(var(--title-bar-stripe-width) + var(--title-bar-slant))",
        opacity,
    })),
].map(shape => ({...shape, clipPath: panelClip}));
