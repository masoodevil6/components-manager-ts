import * as CoreReactive from "@/core_reactive";
import * as CoreObservable from "@/core_observable";
import * as CoreConfig from "@/core_configs";
import * as UtilStyle from "@/util_styles";
import {PartAttrDefault} from "@/core_components";
import {ComponentStructureTrait} from "../../traits/componentStructureTrait";
import type {PropsType as StructurePropsType} from "../componentStructure/Props";
import {ComponentLayoutBase} from "./ComponentLayoutBase";
import {LayoutColumn, LayoutContentItem, PropsType, PropsConfigType} from "./Props";
import {Schemas} from "./Schemas";
import {createLayoutStep} from "./Step";
import type {MethodsConfigType} from "./Methods";

type LayoutContentRenderer = () => CoreReactive.App;

export type ComponentLayoutConfigType = StructurePropsType & PropsType & {
    content?: LayoutContentRenderer;
};

export class ComponentLayout extends ComponentLayoutBase<ReturnType<typeof createLayoutStep>>{
    private _CONTENT_RENDERER: LayoutContentRenderer | null = null;
    private _COLUMN_MARGIN: CoreObservable.App<any> | null = null;

    constructor(
        config?: Partial<StructurePropsType & PropsConfigType> & {content?: LayoutContentRenderer},
        methods?: MethodsConfigType<ComponentLayout>,
        identity?: {unique?: any; emit?: any; events?: Record<string, any> | null},
    ) {
        const {content, ...props} = config ?? {};
        super(identity, createLayoutStep());
        this._CONTENT_RENDERER = typeof content === "function" ? content : null;
        this._COLUMN_MARGIN = CoreObservable.App.computed(
            (sizeName) => UtilStyle.Css_Margin(sizeName),
            [CoreConfig.Settings.SizeName.observable()],
            this.getScope(),
        );
        this.renderComponent(props as any, methods as any, identity?.events ?? null);
    }

    dispose(): void {
        this.getScope().dispose();
        this.disposeStep();
    }

    override getElement(): HTMLElement {
        return super.getElement() as HTMLElement;
    }

    override renderContentComponent(): CoreReactive.App {
        return this.executeSchemaPart(Schemas.LAYOUT.part, {});
    }

    override renderManagerComponent(
        partName: string,
        attrsDefault: PartAttrDefault,
        data: Record<string, CoreObservable.App<any>>,
        extra?: any,
    ): CoreReactive.App {
        switch (partName) {
            case ComponentStructureTrait.schemas.COMPONENT.part:
                return ComponentStructureTrait.renderComponentSchema(this, attrsDefault, data);
            case ComponentStructureTrait.schemas.STRUCTURE.part:
                return ComponentStructureTrait.renderStructureSchema(this, attrsDefault, data);
            case Schemas.LAYOUT.part:
                return this.renderLayout(attrsDefault, data);
            default:
                return super.renderManagerComponent(partName, attrsDefault, data, extra);
        }
    }

    private renderLayout(
        attrsDefault: PartAttrDefault,
        data: Record<string, CoreObservable.App<any>>,
    ): CoreReactive.App {
        const bind = this._COMPONENT_PROPS_BIND;
        const col = data?.["prop_col"] ?? bind.prop_col;
        const layoutClass = data?.["prop_layoutClass"] ?? bind.prop_layoutClass;
        const layoutStyles = data?.["prop_layoutStyles"] ?? bind.prop_layoutStyles;
        const layoutContent = data?.["prop_layoutContent"] ?? bind.prop_layoutContent;
        const renderedContent = CoreObservable.App.computed(
            (value: LayoutContentItem[] | null, column: LayoutColumn) => {
                const content = value == null
                    ? this._CONTENT_RENDERER?.() ?? null
                    : value;
                return this.renderLayoutContent(content, column);
            },
            [layoutContent, col],
            this.getScope(),
        );

        return CoreReactive.App.section({
            attrs: {...attrsDefault},
            classBind: [layoutClass],
            stylesBind: {styles: layoutStyles},
            children: [renderedContent as any],
        });
    }

    private renderLayoutContent(content: unknown, column: LayoutColumn): CoreReactive.App {
        const items = this.getLayoutItems(content);
        const columnMargin = this._COLUMN_MARGIN as CoreObservable.App<any>;
        const activeChildren = this.beginWorkflowChildComposition();
        let renderedItems: CoreReactive.App[];
        try {
            renderedItems = items.map((item) => {
                const itemColumn = column === LayoutColumn.CUSTOM
                    ? item.col ?? column
                    : column;
                const columnClass = itemColumn && itemColumn !== LayoutColumn.CUSTOM
                    ? itemColumn.toLowerCase().replace("_", "-")
                    : null;
                const classes = [
                    ...(columnClass ? [columnClass, "m-0", "p-0"] : []),
                    ...this.normalizeClasses(item.class),
                ];
                const content = this.normalizeContent(item.content, item.workflowChildName);
                const contentWithSpacing = columnClass
                    ? CoreReactive.App.div({
                        stylesBind: {
                            marginBottom: columnMargin,
                            marginLeft: columnMargin,
                            marginRight: columnMargin,
                        },
                        children: [content],
                    })
                    : content;

                return CoreReactive.App.div({
                    className: classes,
                    styles: {...(item.styles ?? {})},
                    children: [contentWithSpacing],
                });
            });
        } finally {
            this.endWorkflowChildComposition(activeChildren);
        }
        return CoreReactive.App.div({
            className: ["row", "g-0"],
            children: renderedItems,
        });
    }

    private getLayoutItems(content: unknown): LayoutContentItem[] {
        if (content == null || content === false) return [];
        if (Array.isArray(content) && content.every((item) =>
            item != null && typeof item === "object" && "content" in item
        )) {
            return content as LayoutContentItem[];
        }
        return [{content}];
    }

    private normalizeClasses(value: LayoutContentItem["class"]): string[] {
        if (Array.isArray(value)) return value.filter((className) => typeof className === "string");
        return typeof value === "string" && value.length > 0 ? value.split(/\s+/) : [];
    }

    private normalizeContent(content: any, workflowChildName?: string): any {
        if (content == null || content === false) return null;
        if (Array.isArray(content)) return content.map((item) => this.normalizeContent(item));
        if (typeof content === "string" || typeof content === "number") {
            return CoreReactive.App.span({props: {textContent: String(content)}});
        }
        if (typeof HTMLElement !== "undefined" && content instanceof HTMLElement) return content;
        if (content instanceof CoreReactive.App) return content;
        if (typeof content?.getComponentWorkflow === "function") {
            return this.renderWorkflowSlot(content, workflowChildName);
        }
        if (typeof content?.getReactiveElement === "function") return content.getReactiveElement();
        if (typeof content?.getElement === "function") return content.getElement();
        if (CoreObservable.App.isObservable(content)) {
            return content.map((value: any) => this.normalizeContent(value, workflowChildName), this.getScope());
        }
        return null;
    }
}
