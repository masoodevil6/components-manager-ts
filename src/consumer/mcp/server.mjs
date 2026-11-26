import {McpServer} from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import {readFileSync} from "node:fs";
import {isAbsolute, join, relative, resolve, sep} from "node:path";

const DOCUMENT_KINDS = ["index", "install", "guide", "component-catalog", "component-guide", "icon-catalog", "icon-guide"];

function resolveAssetPath(assetsRoot, relativePath) {
    const root = resolve(assetsRoot);
    const target = resolve(root, relativePath);
    const fromRoot = relative(root, target);
    if (fromRoot === ".." || fromRoot.startsWith(`..${sep}`) || isAbsolute(fromRoot)) {
        throw new Error(`MCP asset path escapes the packaged data directory: ${relativePath}`);
    }
    return target;
}

function readJson(assetsRoot, relativePath) {
    return JSON.parse(readFileSync(resolveAssetPath(assetsRoot, relativePath), "utf8"));
}

function tokenize(query) {
    return query.toLocaleLowerCase().split(/[\s/\\._:-]+/).filter(Boolean);
}

function scoreMatch(queryTokens, fields) {
    const normalizedFields = fields.filter(Boolean).map((field) => String(field).toLocaleLowerCase());
    let score = 0;
    for (const token of queryTokens) {
        const titleMatch = normalizedFields[0]?.includes(token);
        const match = normalizedFields.some((field) => field.includes(token));
        if (!match) return 0;
        score += titleMatch ? 5 : 1;
    }
    return score;
}

function textResult(value) {
    return {content: [{type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2)}]};
}

function createDocReader(assetsRoot, documents) {
    const byId = new Map(documents.map((document) => [document.id, document]));
    return (id) => {
        const document = byId.get(id);
        if (!document) throw new Error(`Unknown consumer document id: ${id}`);
        const text = readFileSync(resolveAssetPath(assetsRoot, document.path), "utf8");
        return {document, text};
    };
}

export function createComponentManagerMcpServer({assetsRoot, version}) {
    const documentsManifest = readJson(assetsRoot, "docs/mcp/consumer-documents.json");
    const readDocument = createDocReader(assetsRoot, documentsManifest.documents);
    const componentSource = documentsManifest.discoverySources.find(({id}) => id === "components");
    const iconSource = documentsManifest.discoverySources.find(({id}) => id === "icons");
    if (!componentSource || !iconSource) throw new Error("Consumer MCP discovery sources are incomplete.");

    const componentManifest = readJson(assetsRoot, componentSource.manifestPath);
    const iconManifest = readJson(assetsRoot, iconSource.manifestPath);
    const server = new McpServer({
        name: "component-manager",
        version,
        instructions: "Read-only MCP tools for consumer-facing component-manager documentation, component metadata, and icon metadata. Use search_consumer_docs before reading a guide; component and icon manifests are discovery metadata, not executable UI factories.",
    });

    server.registerResource(
        "consumer-document-index",
        "component-manager://discovery/consumer-documents",
        {title: "Consumer documentation index", description: "Manifest of consumer guides and their stable resource URIs.", mimeType: "application/json"},
        async (uri) => ({contents: [{uri: uri.href, mimeType: "application/json", text: JSON.stringify(documentsManifest, null, 2)}]}),
    );

    const sourceById = new Map([["components", componentSource], ["icons", iconSource]]);
    for (const sourceId of ["components", "icons"]) {
        const source = sourceById.get(sourceId);
        const manifest = sourceId === "components" ? componentManifest : iconManifest;
        server.registerResource(
            `${sourceId}-manifest`,
            `component-manager://discovery/${sourceId}`,
            {title: `${sourceId === "components" ? "Component" : "Icon"} discovery manifest`, description: `Published ${sourceId} metadata for consumer tooling.`, mimeType: "application/json"},
            async (uri) => ({contents: [{uri: uri.href, mimeType: "application/json", text: JSON.stringify(manifest, null, 2)}]}),
        );
        server.registerResource(
            `${sourceId}-manifest-schema`,
            `component-manager://discovery/${sourceId}/schema`,
            {title: `${sourceId === "components" ? "Component" : "Icon"} manifest schema`, description: `Schema for the ${sourceId} discovery manifest.`, mimeType: "application/schema+json"},
            async (uri) => ({contents: [{uri: uri.href, mimeType: "application/schema+json", text: readFileSync(resolveAssetPath(assetsRoot, source.schemaPath), "utf8")}]}),
        );
    }

    for (const document of documentsManifest.documents) {
        server.registerResource(
            document.id,
            document.uri,
            {title: document.title, description: document.summary, mimeType: "text/markdown"},
            async (uri) => ({contents: [{uri: uri.href, mimeType: "text/markdown", text: readDocument(document.id).text}]}),
        );
    }

    server.registerTool(
        "search_consumer_docs",
        {
            description: "Search consumer-facing guides for installation, components, icons, language, controllers, pages, workflow, configuration, and utilities.",
            inputSchema: z.object({
                query: z.string().trim().min(1).describe("Terms describing the consumer task or API"),
                kind: z.enum(DOCUMENT_KINDS).optional().describe("Optional documentation kind filter"),
                limit: z.number().int().min(1).max(50).optional().describe("Maximum results; defaults to 10"),
            }),
        },
        async ({query, kind, limit = 10}) => {
            const queryTokens = tokenize(query);
            const results = documentsManifest.documents
                .filter((document) => !kind || document.kind === kind)
                .map((document) => ({
                    document,
                    score: scoreMatch(queryTokens, [document.title, document.id, document.summary, ...document.keywords]),
                }))
                .filter(({score}) => score > 0)
                .sort((left, right) => right.score - left.score || left.document.path.localeCompare(right.document.path))
                .slice(0, limit)
                .map(({document, score}) => ({id: document.id, uri: document.uri, kind: document.kind, title: document.title, summary: document.summary, score}));
            return textResult(results);
        },
    );

    server.registerTool(
        "read_consumer_doc",
        {
            description: "Read a consumer guide by its stable id returned by search_consumer_docs.",
            inputSchema: z.object({id: z.string().trim().min(1).describe("Stable guide id, for example consumer.language.readme")}),
        },
        async ({id}) => {
            try {
                const {document, text} = readDocument(id);
                return textResult({id: document.id, uri: document.uri, title: document.title, markdown: text});
            } catch (error) {
                return { ...textResult(error instanceof Error ? error.message : String(error)), isError: true };
            }
        },
    );

    server.registerTool(
        "search_components",
        {
            description: "Search the published component catalog by name, id, slug, category path, prop, or example metadata.",
            inputSchema: z.object({
                query: z.string().trim().min(1).describe("Component name, id, category, prop, or example term"),
                categoryPath: z.string().optional().describe("Optional full category path to restrict results"),
                limit: z.number().int().min(1).max(50).optional().describe("Maximum results; defaults to 10"),
            }),
        },
        async ({query, categoryPath, limit = 10}) => {
            const queryTokens = tokenize(query);
            const results = componentManifest.components
                .filter((component) => !categoryPath || component.categoryPaths?.includes(categoryPath))
                .map((component) => ({
                    component,
                    score: scoreMatch(queryTokens, [
                        component.definition?.name ?? component.registryName,
                        component.definition?.id,
                        component.slug,
                        component.exportName,
                        ...(component.categoryPaths ?? []),
                        ...Object.keys(component.propsSchema?.properties ?? {}),
                        ...(component.examples ?? []),
                    ]),
                }))
                .filter(({score}) => score > 0)
                .sort((left, right) => right.score - left.score || left.component.slug.localeCompare(right.component.slug))
                .slice(0, limit)
                .map(({component, score}) => ({
                    name: component.definition?.name ?? component.registryName,
                    id: component.definition?.id,
                    slug: component.slug,
                    entryPoint: component.entryPoint,
                    categoryPaths: component.categoryPaths ?? [],
                    propNames: Object.keys(component.propsSchema?.properties ?? {}),
                    examples: component.examples ?? [],
                    score,
                }));
            return textResult(results);
        },
    );

    server.registerTool(
        "get_component",
        {
            description: "Get consumer-safe metadata and prop schema for one component by name, id, or slug.",
            inputSchema: z.object({component: z.string().trim().min(1).describe("Component name, id, or slug")}),
        },
        async ({component}) => {
            const search = component.toLocaleLowerCase();
            const entry = componentManifest.components.find((candidate) => [
                candidate.definition?.name,
                candidate.definition?.id,
                candidate.registryName,
                candidate.slug,
                candidate.exportName,
            ].some((value) => typeof value === "string" && value.toLocaleLowerCase() === search));
            if (!entry) return {...textResult(`Component not found: ${component}`), isError: true};
            const {sourceFiles: _sourceFiles, ...consumerEntry} = entry;
            return textResult(consumerEntry);
        },
    );

    server.registerTool(
        "search_icons",
        {
            description: "Search the published icon catalog by slug, export path, or framework icon path.",
            inputSchema: z.object({
                query: z.string().trim().min(1).describe("Icon name, slug, or framework path"),
                limit: z.number().int().min(1).max(50).optional().describe("Maximum results; defaults to 10"),
            }),
        },
        async ({query, limit = 10}) => {
            const queryTokens = tokenize(query);
            const results = iconManifest.icons
                .map((icon) => ({icon, score: scoreMatch(queryTokens, [icon.slug, icon.exportPath, ...(icon.frameworkPaths ?? [])])}))
                .filter(({score}) => score > 0)
                .sort((left, right) => right.score - left.score || left.icon.slug.localeCompare(right.icon.slug))
                .slice(0, limit)
                .map(({icon, score}) => ({...icon, score}));
            return textResult(results);
        },
    );

    return server;
}
