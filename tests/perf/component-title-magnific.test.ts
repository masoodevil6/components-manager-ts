// @vitest-environment jsdom
import {afterEach, describe, expect, it, vi} from "vitest";
import * as CoreConfig from "@/core_configs";
import * as CoreObservable from "@/core_observable";
import * as UiCategory from "@/ui_categories";
import * as UiIcons from "@/ui_icons";
import {TitleMagnificDirection} from "@/ui_components/lists/componentTitleMagnific/Props";

describe("componentTitleMagnific", () => {
    const mounted: Array<{dispose(): void}> = [];
    let originalDirection = false;

    afterEach(() => {
        mounted.splice(0).forEach((component) => component.dispose());
        document.body.replaceChildren();
        CoreConfig.Settings.DirectionRtl.set(originalDirection);
        vi.unstubAllGlobals();
    });

    it("renders the icon and title and mirrors the banner when direction changes", async () => {
        originalDirection = CoreConfig.Settings.DirectionRtl.get();
        CoreConfig.Settings.DirectionRtl.set(false);
        const title = new CoreObservable.App("Lorem Ipsum Dolor");
        const direction = new CoreObservable.App(TitleMagnificDirection.AUTO);
        const svgAngle = new CoreObservable.App("15deg");
        const component = UiCategory.UI.Contents.Titles.TitleMagnific({
            prop_title: title,
            prop_icon: UiIcons.Src.Site.Definition,
            prop_direction: direction,
            prop_svgAngle: svgAngle,
        });
        mounted.push(component);

        const root = component.getElement() as HTMLElement;
        document.body.append(root);
        await vi.waitFor(() => expect(root.querySelector("component-icon")).not.toBeNull());

        expect(root.querySelector("b")?.textContent).toBe("Lorem Ipsum Dolor");
        expect(root.querySelector<HTMLElement>("[data-part-name='part-title-magnific-banner']")?.style.direction).toBe("ltr");
        const content = root.querySelector<HTMLElement>("[data-part-name='part-title-magnific-content']");
        expect(content?.style.direction).toBe("ltr");
        expect(content?.style.flexDirection).toBe("row");
        const svgGroup = root.querySelector<SVGElement>("[data-part-name='part-title-magnific-svg'] g");
        expect(svgGroup?.getAttribute("transform")).toBe("translate(0 0)");
        const mainPaths = Array.from(root.querySelectorAll<SVGPathElement>("[data-part-name='part-title-magnific-svg'] path"));
        const slashPath = mainPaths[3];
        const defaultSlash = slashPath?.getAttribute("d");
        const defaultPathData = mainPaths.map((path) => path.getAttribute("d"));
        expect(defaultSlash).toBe("M53.13 8 L86.13 8 L58 113 L25 113 Z");

        svgAngle.set("10deg");
        await vi.waitFor(() => expect(slashPath?.getAttribute("d")).not.toBe(defaultSlash));
        const pathCoordinates = (path: string) => Array.from(path.matchAll(/[ML]([\d.]+) ([\d.]+)/g), (match) => [Number(match[1]), Number(match[2])]);
        const defaultSlashPoints = pathCoordinates(defaultSlash ?? "");
        const reducedAngleSlashPoints = pathCoordinates(slashPath?.getAttribute("d") ?? "");
        expect(reducedAngleSlashPoints[0][0] - reducedAngleSlashPoints[3][0]).toBeLessThan(defaultSlashPoints[0][0] - defaultSlashPoints[3][0]);
        mainPaths.forEach((path, index) => expect(path.getAttribute("d")).not.toBe(defaultPathData[index]));

        CoreConfig.Settings.DirectionRtl.set(true);
        await vi.waitFor(() => expect(root.querySelector<HTMLElement>("[data-part-name='part-title-magnific-banner']")?.style.direction).toBe("rtl"));
        expect(content?.style.direction).toBe("rtl");
        expect(content?.style.flexDirection).toBe("row");
        expect(svgGroup?.getAttribute("transform")).toBe("translate(576 0) scale(-1 1)");

        CoreConfig.Settings.DirectionRtl.set(false);
        direction.set(TitleMagnificDirection.RTL);
        await vi.waitFor(() => expect(content?.style.direction).toBe("rtl"));
        expect(root.querySelector<HTMLElement>("[data-part-name='part-title-magnific-banner']")?.style.direction).toBe("rtl");
        expect(svgGroup?.getAttribute("transform")).toBe("translate(576 0) scale(-1 1)");

        direction.set(TitleMagnificDirection.LTR);
        await vi.waitFor(() => expect(root.querySelector<HTMLElement>("[data-part-name='part-title-magnific-banner']")?.style.direction).toBe("ltr"));
        expect(content?.style.direction).toBe("ltr");
        expect(svgGroup?.getAttribute("transform")).toBe("translate(0 0)");

        title.set("Updated title");
        await vi.waitFor(() => expect(root.querySelector("b")?.textContent).toBe("Updated title"));
        expect(root.querySelectorAll<SVGPathElement>("[data-part-name='part-title-magnific-svg'] path")[1]?.getAttribute("fill")).toBe("var(--primaryColor2)");
    });

    it("keeps the title readable without an icon and applies the configured palette", () => {
        originalDirection = CoreConfig.Settings.DirectionRtl.get();
        const component = UiCategory.UI.Contents.Titles.TitleMagnific({prop_title: "Without icon"});
        mounted.push(component);
        const root = component.getElement() as HTMLElement;
        document.body.append(root);

        expect(root.querySelector("b")?.textContent).toBe("Without icon");
        expect(root.querySelector("component-icon")).toBeNull();
        expect(root.querySelector<HTMLElement>("[data-part-name='part-title-magnific-logo']")?.style.top).toBe("");
        expect(root.querySelector("b")?.getAttribute("style")).not.toContain("top:");
        const content = root.querySelector<HTMLElement>("[data-part-name='part-title-magnific-content']");
        expect(content?.style.paddingTop).toBe("20px");
        expect(content?.style.paddingBottom).toBe("20px");
        expect(content?.style.transform).toBe("translateY(-4.83%)");
        const paths = root.querySelectorAll<SVGPathElement>("[data-part-name='part-title-magnific-svg'] path");
        expect(paths).toHaveLength(11);
        expect(paths[1]?.getAttribute("fill")).toBe("var(--primaryColor2)");
        expect(paths[7]?.getAttribute("fill")).toBe("var(--shanColor2)");
        expect(paths[7]?.getAttribute("d")).toBe("M224.88 34 L540.88 34 L524 97 L208 97 Z");
        expect(paths[8]?.getAttribute("fill")).toBe("var(--primaryColor2)");
        expect(paths[9]?.getAttribute("fill")).toBe("var(--primaryColor2)");
        expect(paths[10]?.getAttribute("fill")).toBe("var(--shanColor2)");
        expect(paths[3]?.getAttribute("d")).toBe("M53.13 8 L86.13 8 L58 113 L25 113 Z");
        const pathCoordinates = (path: string) => Array.from(path.matchAll(/[ML]([\d.]+) ([\d.]+)/g), (match) => [Number(match[1]), Number(match[2])]);
        const logoPanelPoints = pathCoordinates(paths[1]?.getAttribute("d") ?? "");
        const titlePanelPoints = pathCoordinates(paths[7]?.getAttribute("d") ?? "");
        const logoAccentPoints = pathCoordinates(paths[8]?.getAttribute("d") ?? "");
        const titleAccentPoints = pathCoordinates(paths[9]?.getAttribute("d") ?? "");
        const titleLightAccentPoints = pathCoordinates(paths[10]?.getAttribute("d") ?? "");
        const xAtY = (start: number[], end: number[], y: number) => start[0] + (end[0] - start[0]) * (y - start[1]) / (end[1] - start[1]);
        const renderedAngle = (points: number[][]) => (points[1][0] - points[2][0]) / (points[2][1] - points[1][1]);
        const titlePanelAngle = renderedAngle(titlePanelPoints);

        expect(logoAccentPoints[2][0] - logoPanelPoints[1][0]).toBeCloseTo(3.5, 1);
        expect(logoAccentPoints[0][1]).toBe(27);
        expect(renderedAngle(logoAccentPoints)).toBeCloseTo(titlePanelAngle, 2);
        expect(titleAccentPoints[0][1]).toBe(90);
        expect(xAtY(titlePanelPoints[1], titlePanelPoints[2], titleAccentPoints[1][1]) - titleAccentPoints[1][0]).toBeCloseTo(3.5, 1);
        expect(xAtY(titlePanelPoints[1], titlePanelPoints[2], titleAccentPoints[2][1]) - titleAccentPoints[2][0]).toBeCloseTo(3.5, 1);
        expect(renderedAngle(titleAccentPoints)).toBeCloseTo(titlePanelAngle, 2);
        expect(xAtY(titlePanelPoints[0], titlePanelPoints[3], titleLightAccentPoints[1][1]) - titleLightAccentPoints[1][0]).toBeCloseTo(4, 1);
        expect(xAtY(titlePanelPoints[0], titlePanelPoints[3], titleLightAccentPoints[2][1]) - titleLightAccentPoints[2][0]).toBeCloseTo(4, 1);
        expect(renderedAngle(titleLightAccentPoints)).toBeCloseTo(titlePanelAngle, 2);

        ([[0, 1], [2, 3], [4, 5], [6, 7]] as const).forEach(([shadowIndex, panelIndex]) => {
            const shadow = pathCoordinates(paths[shadowIndex]?.getAttribute("d") ?? "");
            const panel = pathCoordinates(paths[panelIndex]?.getAttribute("d") ?? "");
            shadow.forEach(([x, y], pointIndex) => {
                expect(x - panel[pointIndex][0]).toBe(3);
                expect(y - panel[pointIndex][1]).toBe(3);
            });
        });
        expect(root.querySelector("b")?.getAttribute("style")).toContain("var(--primaryColor1)");
        expect(root.querySelector<HTMLElement>("[data-part-name='part-title-magnific-description']")?.style.display).toBe("none");
    });

    it("renders an optional description with the configured angled shape and colors", async () => {
        originalDirection = CoreConfig.Settings.DirectionRtl.get();
        CoreConfig.Settings.DirectionRtl.set(false);
        const svgAngle = new CoreObservable.App("18deg");
        const component = UiCategory.UI.Contents.Titles.TitleMagnific({
            prop_title: "With description",
            prop_description: "A helpful subtitle",
            prop_direction: TitleMagnificDirection.RTL,
            prop_svgAngle: svgAngle,
        });
        mounted.push(component);
        const root = component.getElement() as HTMLElement;
        document.body.append(root);

        const panel = root.querySelector<HTMLElement>("[data-part-name='part-title-magnific-description']");
        const descriptionPaths = root.querySelectorAll<SVGPathElement>("[data-part-name='part-title-magnific-description-shape'] path");
        const shape = descriptionPaths[1];
        const initialDescriptionPath = shape?.getAttribute("d");
        expect(panel?.style.display).toBe("flex");
        expect(panel?.style.width).toBe("50%");
        expect(root.querySelector("[data-part-name='part-title-magnific-description-text']")?.textContent).toBe("A helpful subtitle");
        expect(shape?.getAttribute("fill")).toBe("var(--secondaryColor1)");
        const descriptionPanelPath = shape?.getAttribute("d") ?? "";
        const coordinates = (path: string) => Array.from(path.matchAll(/[ML]([\d.]+) ([\d.]+)/g), (match) => [Number(match[1]), Number(match[2])]);
        const descriptionPoints = coordinates(descriptionPanelPath);
        const descriptionSlope = (descriptionPoints[1][0] - descriptionPoints[2][0]) / (descriptionPoints[2][1] - descriptionPoints[1][1]);
        expect(descriptionSlope).toBeGreaterThan(0);
        expect(panel?.style.insetInlineStart).toBe("10.6%");
        expect(panel?.style.top).toContain("calc(100% -");
        expect(root.querySelector<SVGElement>("[data-part-name='part-title-magnific-description-shape']")?.getAttribute("viewBox")).toBe("0 0 600 48");
        const descriptionShadowPoints = coordinates(descriptionPaths[0]?.getAttribute("d") ?? "");
        const descriptionPanelPoints = coordinates(shape?.getAttribute("d") ?? "");
        descriptionShadowPoints.forEach(([x, y], pointIndex) => {
            expect(x - descriptionPanelPoints[pointIndex][0]).toBe(3);
            expect(y - descriptionPanelPoints[pointIndex][1]).toBe(3);
        });
        const descriptionGroup = root.querySelector<SVGGElement>("[data-part-name='part-title-magnific-description-shape'] g");
        expect(descriptionGroup?.getAttribute("transform")).toMatch(/^translate\([\d.]+ 0\) scale\(-1 1\)$/);
        expect(root.querySelector<HTMLElement>("[data-part-name='part-title-magnific-description-text']")?.getAttribute("style")).toContain("var(--shanColor1)");

        svgAngle.set("24deg");
        await vi.waitFor(() => expect(shape?.getAttribute("d")).not.toBe(initialDescriptionPath));
    });

    it("compensates the description angle for its rendered width and height", () => {
        originalDirection = CoreConfig.Settings.DirectionRtl.get();
        const initialSizes = new Map([
            ["part-title-magnific-heading", {width: 800, height: 100}],
            ["part-title-magnific-description", {width: 400, height: 24}],
        ]);
        const observers: Array<{target: Element | null; resize(width: number, height: number): void}> = [];
        class ResizeObserverMock {
            private callback: ResizeObserverCallback;
            target: Element | null = null;
            constructor(callback: ResizeObserverCallback) {
                this.callback = callback;
                observers.push(this);
            }
            observe(target: Element): void {
                this.target = target;
                const name = target.getAttribute("data-part-name") ?? "";
                const size = initialSizes.get(name);
                if (size) this.resize(size.width, size.height);
            }
            resize(width: number, height: number): void {
                if (!this.target) return;
                const entry = {target: this.target, contentRect: {width, height}} as ResizeObserverEntry;
                this.callback([entry], this as unknown as ResizeObserver);
            }
            disconnect(): void {}
        }
        vi.stubGlobal("ResizeObserver", ResizeObserverMock);

        const component = UiCategory.UI.Contents.Titles.TitleMagnific({
            prop_title: "Measured angle",
            prop_description: "Resize-aware description",
            prop_svgAngle: "18deg",
        });
        mounted.push(component);
        const root = component.getElement() as HTMLElement;
        const shape = root.querySelector<SVGPathElement>("[data-part-name='part-title-magnific-description-shape'] path:nth-of-type(2)");
        const points = (path: string) => Array.from(path.matchAll(/[ML]([\d.]+) ([\d.]+)/g), (match) => [Number(match[1]), Number(match[2])]);
        const getVisibleSlope = (width: number, height: number) => {
            const shapePoints = points(shape?.getAttribute("d") ?? "");
            const horizontal = (shapePoints[1][0] - shapePoints[2][0]) * width / 600;
            const vertical = (shapePoints[2][1] - shapePoints[1][1]) * height / 48;
            return horizontal / vertical;
        };

        expect(getVisibleSlope(400, 24)).toBeCloseTo(Math.tan(18 * Math.PI / 180), 3);
        const firstPath = shape?.getAttribute("d");
        const descriptionObserver = observers.find((observer) => observer.target?.getAttribute("data-part-name") === "part-title-magnific-description");
        descriptionObserver?.resize(500, 24);
        expect(shape?.getAttribute("d")).not.toBe(firstPath);
        expect(getVisibleSlope(500, 24)).toBeCloseTo(Math.tan(18 * Math.PI / 180), 3);
    });
});
