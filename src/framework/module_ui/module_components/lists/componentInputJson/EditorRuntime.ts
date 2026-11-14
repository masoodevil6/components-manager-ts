import {closeBrackets, closeBracketsKeymap} from "@codemirror/autocomplete";
import {defaultKeymap, history, historyKeymap} from "@codemirror/commands";
import {bracketMatching, defaultHighlightStyle, foldAll, foldGutter, foldKeymap, indentOnInput, syntaxHighlighting, unfoldAll} from "@codemirror/language";
import {json} from "@codemirror/lang-json";
import {SearchQuery} from "@codemirror/search";
import {Compartment, EditorState, StateEffect} from "@codemirror/state";
import {Decoration, EditorView, ViewPlugin, drawSelection, highlightActiveLine, highlightActiveLineGutter, highlightSpecialChars, keymap, lineNumbers, placeholder} from "@codemirror/view";

const searchQueryEffect = StateEffect.define<string>();

function createSearchHighlighter(): any {
    return ViewPlugin.fromClass(class {
        private query = "";
        decorations = Decoration.none;

        constructor(view: EditorView) {
            this.decorations = this.createDecorations(view);
        }

        update(update: any): void {
            let queryChanged = false;
            for (const transaction of update.transactions) {
                for (const effect of transaction.effects) {
                    if (!effect.is(searchQueryEffect)) continue;
                    this.query = effect.value;
                    queryChanged = true;
                }
            }
            if (queryChanged || update.docChanged || update.viewportChanged) this.decorations = this.createDecorations(update.view);
        }

        private createDecorations(view: EditorView): any {
            if (!this.query) return Decoration.none;
            const query = new SearchQuery({search: this.query, caseSensitive: false, literal: true});
            const matches: any[] = [];
            for (const range of view.visibleRanges) {
                const cursor = query.getCursor(view.state, range.from, range.to);
                let match = cursor.next();
                while (!match.done) {
                    matches.push(Decoration.mark({class: "cm-input-json-search-match"}).range(match.value.from, match.value.to));
                    match = cursor.next();
                }
            }
            return matches.length ? Decoration.set(matches, true) : Decoration.none;
        }
    }, {decorations: (plugin) => plugin.decorations});
}

export type JsonEditorTheme = Record<string, Record<string, string>>;

export interface JsonEditorInstance {
    readonly view: EditorView;
    destroy(): void;
    setReadOnly(readOnly: boolean): void;
    setPlaceholder(value: string): void;
    setTheme(theme: JsonEditorTheme, dark: boolean): void;
    applyExternalValue(value: string): void;
    applySearch(value: string, allFolded: boolean): void;
    expandAll(): void;
    collapseAll(): void;
}

export function createJsonEditor(options: {
    parent: HTMLElement;
    value: string;
    readOnly: boolean;
    placeholder: string;
    theme: JsonEditorTheme;
    dark: boolean;
    markerDOM: (open: boolean) => HTMLElement;
    onChange: (value: string) => void;
}): JsonEditorInstance {
    const readOnlyCompartment = new Compartment();
    const placeholderCompartment = new Compartment();
    const themeCompartment = new Compartment();
    let applyingExternalValue = false;
    const view = new EditorView({
        state: EditorState.create({
            doc: options.value,
            extensions: [
                lineNumbers(),
                highlightActiveLineGutter(),
                highlightSpecialChars(),
                history(),
                drawSelection(),
                indentOnInput(),
                syntaxHighlighting(defaultHighlightStyle, {fallback: true}),
                bracketMatching(),
                closeBrackets(),
                foldGutter({markerDOM: options.markerDOM}),
                highlightActiveLine(),
                keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, ...foldKeymap]),
                json(),
                createSearchHighlighter(),
                readOnlyCompartment.of([EditorState.readOnly.of(options.readOnly), EditorView.editable.of(!options.readOnly)]),
                placeholderCompartment.of(options.placeholder ? placeholder(options.placeholder) : []),
                themeCompartment.of(EditorView.theme(options.theme, {dark: options.dark})),
                EditorView.updateListener.of((update) => {
                    if (update.docChanged && !applyingExternalValue) options.onChange(update.state.doc.toString());
                }),
            ],
        }),
        parent: options.parent,
    });

    return {
        view,
        destroy: () => view.destroy(),
        setReadOnly: (readOnly) => view.dispatch({effects: readOnlyCompartment.reconfigure([
            EditorState.readOnly.of(readOnly),
            EditorView.editable.of(!readOnly),
        ])}),
        setPlaceholder: (value) => view.dispatch({effects: placeholderCompartment.reconfigure(value ? placeholder(value) : [])}),
        setTheme: (theme, dark) => view.dispatch({effects: themeCompartment.reconfigure(EditorView.theme(theme, {dark}))}),
        applyExternalValue: (value) => {
            const previous = view.state.doc.toString();
            if (previous === value) return;
            let prefix = 0;
            const sharedLimit = Math.min(previous.length, value.length);
            while (prefix < sharedLimit && previous[prefix] === value[prefix]) prefix++;
            let suffix = 0;
            while (suffix < previous.length - prefix && suffix < value.length - prefix && previous[previous.length - suffix - 1] === value[value.length - suffix - 1]) suffix++;
            applyingExternalValue = true;
            try {
                view.dispatch({changes: {from: prefix, to: previous.length - suffix, insert: value.slice(prefix, value.length - suffix)}});
            } finally {
                applyingExternalValue = false;
            }
        },
        applySearch: (value, allFolded) => {
            const searchText = value.trim();
            if (searchText) unfoldAll(view);
            else if (allFolded) foldAll(view);
            const effects: any[] = [searchQueryEffect.of(searchText)];
            if (searchText) {
                const cursor = new SearchQuery({search: searchText, caseSensitive: false, literal: true}).getCursor(view.state);
                const firstMatch = cursor.next();
                if (!firstMatch.done) effects.push(EditorView.scrollIntoView(firstMatch.value.from, {y: "center"}));
            }
            view.dispatch({effects});
        },
        expandAll: () => unfoldAll(view),
        collapseAll: () => foldAll(view),
    };
}
