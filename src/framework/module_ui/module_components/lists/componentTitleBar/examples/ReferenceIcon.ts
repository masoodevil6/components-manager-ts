import * as Reactive from "@/core_reactive";
import type {IconDefinition} from "../../../../module_icons/basic/interface";
import {Keys} from "../../../../module_categories/languages/keys/components/titleBar";

// Cubic Bezier anchors extracted from the Shape 2 vector mask in Title.psd.
// Consumers still supply their own icon through prop_icon.
export const ReferenceIcon: IconDefinition = {
    title: Keys.icon, viewBoxX: 90, viewBoxY: 94,
    render: () => [
        Reactive.App.svgPath({attrs: {fill: "currentColor", "fill-rule": "evenodd", d: "M45.402 0 C70.230 0 89.988 20.569 89.988 46.859 C89.988 73.148 70.230 94.007 45.134 94.007 C20.034 94.007 0.012 73.148 0.012 46.859 C0.012 20.569 20.034 0 45.134 0 Z M44.866 9.423 C25.912 9.423 11.223 26.282 11.223 46.859 C11.223 67.721 25.912 84.294 45.402 84.294 C64.356 84.581 78.776 67.721 78.776 47.145 C78.776 26.282 64.356 9.423 45.134 9.423 Z M38.192 71.148 H28.045 V24.282 C32.050 23.712 37.659 22.856 44.866 22.856 C53.144 22.856 56.881 24.282 59.818 26.569 C62.488 28.569 64.356 31.999 64.356 36.572 C64.356 42.285 60.355 46.002 55.281 47.715 V48.288 C59.551 49.715 61.687 53.432 63.024 59.718 C64.356 66.861 65.424 69.435 66.228 71.148 H55.545 C54.213 69.435 53.412 65.435 52.076 59.718 C51.276 54.858 48.603 52.571 42.997 52.571 H38.192 Z M38.460 44.859 H43.265 C48.871 44.859 53.412 42.859 53.412 37.999 C53.412 33.712 50.475 30.856 44.066 30.856 C41.397 30.856 39.528 31.142 38.460 31.429 Z"}}),
    ],
};
