import {existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync} from "node:fs";
import {basename, dirname, join, relative, resolve} from "node:path";
import {fileURLToPath} from "node:url";
import ts from "typescript";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const registryFile = join(root, "src/framework/module_ui/module_components/lists/index.ts");
const registrySource = readFileSync(registryFile, "utf8");

function kebabCase(value) {
    return value
        .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
        .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
        .toLowerCase();
}

function relativeImport(fromFile, targetFile) {
    const path = relative(dirname(fromFile), targetFile).replaceAll("\\", "/").replace(/\.tsx?$/, "");
    return path.startsWith(".") ? path : `./${path}`;
}

const moduleEntries = new Map();
for (const match of registrySource.matchAll(/export\s+\*\s+as\s+(Component\w+)\s+from\s+["']([^"']+)["']/g)) {
    const [, publicName, modulePath] = match;
    if (moduleEntries.has(publicName)) throw new Error(`Duplicate component registry entry: ${publicName}`);

    const directory = resolve(dirname(registryFile), modulePath);
    const indexFile = join(directory, "index.ts");
    const moduleSource = readFileSync(indexFile, "utf8");
    const componentMatch = moduleSource.match(/export\s*\{\s*(\w+)\s+as\s+Component\b[^}]*\}\s*from\s*["']([^"']+)["']/s);
    const definitionMatch = moduleSource.match(/export\s*\{\s*Definition\s*\}\s*from\s*["']([^"']+)["']/);
    if (!componentMatch || !definitionMatch) {
        throw new Error(`Could not resolve Component and Definition exports for ${publicName} (${modulePath}).`);
    }

    const [, className, classPath] = componentMatch;
    const [, definitionPath] = definitionMatch;
    const classFile = resolve(directory, `${classPath}.ts`);
    const definitionFile = resolve(directory, `${definitionPath}.ts`);
    const definitionSource = readFileSync(definitionFile, "utf8");
    const definitionMetadata = Object.fromEntries(["id", "name", "version"].map((field) => {
        const value = definitionSource.match(new RegExp(`\\b${field}\\s*:\\s*[\"']([^\"']+)[\"']`))?.[1];
        return [field, value ?? null];
    }));
    const factoryName = publicName.replace(/^Component/, "");
    if (!factoryName) throw new Error(`Invalid component class name for ${publicName}: ${className}`);

    const typeFiles = ["Props.ts", "Methods.ts", "Types.ts"]
        .map((file) => join(directory, file))
        .filter((file) => statSync(file, {throwIfNoEntry: false})?.isFile() ?? false);

    moduleEntries.set(publicName, {
        publicName,
        className,
        factoryName,
        slug: kebabCase(factoryName),
        classFile,
        definitionFile,
        definitionMetadata,
        typeFiles,
    });
}

if (moduleEntries.size === 0) throw new Error(`No component entries found in ${registryFile}.`);

const lazyOutputDir = join(root, "src/consumer/ui");
mkdirSync(lazyOutputDir, {recursive: true});
const lazyFrameworkFile = join(lazyOutputDir, "framework.ts");
const consumerFrameworkFile = join(root, "src/consumer/framework.ts");
const lazyComponents = [...moduleEntries.values()].map((entry) => {
    const entryFile = join(lazyOutputDir, `${entry.slug}.ts`);
    const localClassName = entry.className === "default" ? `${entry.factoryName}ComponentClass` : entry.className;
    const imports = [
        `import {MtCreateComponentFactory} from ${JSON.stringify(relativeImport(entryFile, join(root, "src/framework/module_ui/module_categories/basic/methods/MtCreateComponentFactory.ts")))};`,
        entry.className === "default"
            ? `import ${localClassName} from ${JSON.stringify(relativeImport(entryFile, entry.classFile))};`
            : `import {${entry.className}} from ${JSON.stringify(relativeImport(entryFile, entry.classFile))};`,
        `import {Definition} from ${JSON.stringify(relativeImport(entryFile, entry.definitionFile))};`,
    ];
    const typeExports = entry.typeFiles.map((file) => `export type * from ${JSON.stringify(relativeImport(entryFile, file))};`);
    const source = entry.publicName === "ComponentStructure"
        ? [
            `/** Generated lazy entry for ${entry.publicName}; edit the component registry to change the available set. */`,
            `import {${entry.className}} from ${JSON.stringify(relativeImport(entryFile, entry.classFile))};`,
            `import {Definition} from ${JSON.stringify(relativeImport(entryFile, entry.definitionFile))};`,
            "",
            `export const ${entry.factoryName} = Object.assign((config?: Record<string, any>, methods?: Record<string, any>, identity?: {unique?: any; emit?: any; events?: Record<string, any> | null}) => {`,
            "    const {content, ...props} = config ?? {};",
            `    const instance = new ${localClassName}(\"structure\", null, identity as any);`,
            "    if (typeof content === \"function\") (instance as any)._CONTENT_RENDERER = content;",
            "    instance.renderComponent(props as any, methods as any);",
            "    return instance;",
            "}, {info: Definition});",
            ...typeExports,
            "",
        ].join("\n")
        : [
            `/** Generated lazy entry for ${entry.publicName}; edit the component registry to change the available set. */`,
            ...imports,
            "",
            `export const ${entry.factoryName} = MtCreateComponentFactory(Definition, ${localClassName});`,
            ...typeExports,
            "",
        ].join("\n");
    writeFileSync(entryFile, source);
    return entry;
});

const lazyIndexFile = join(lazyOutputDir, "index.ts");
const loaderRows = lazyComponents.map((entry) =>
    `    ${JSON.stringify(entry.slug)}: () => import(${JSON.stringify(`./${entry.slug}`)}).then((module) => module[${JSON.stringify(entry.factoryName)}]),`,
);
const componentRegistryByName = new Map(lazyComponents.map((entry) => [entry.publicName, entry]));
const categorySourceFiles = new Map();

function resolveTypeScriptModule(fromFile, moduleSpecifier) {
    const base = resolve(dirname(fromFile), moduleSpecifier);
    const candidates = /\.tsx?$/.test(base) ? [base] : [`${base}.ts`, join(base, "index.ts")];
    return candidates.find((candidate) => existsSync(candidate));
}

function getTypeScriptSource(file) {
    const normalized = resolve(file);
    if (!categorySourceFiles.has(normalized)) {
        categorySourceFiles.set(normalized, ts.createSourceFile(
            normalized,
            readFileSync(normalized, "utf8"),
            ts.ScriptTarget.Latest,
            true,
        ));
    }
    return categorySourceFiles.get(normalized);
}

function componentFromSourceText(sourceText) {
    for (const match of sourceText.matchAll(/\b(Component[A-Z][A-Za-z0-9_]*)(?:\.Component)?\b/g)) {
        const entry = componentRegistryByName.get(match[1]);
        if (entry) return entry;
    }
    return undefined;
}

function componentForCategoryExport(file, exportName, visiting = new Set()) {
    const normalized = resolve(file);
    const visitKey = `${normalized}:${exportName}`;
    if (visiting.has(visitKey)) return undefined;
    visiting.add(visitKey);

    const source = getTypeScriptSource(normalized);
    const localDeclarations = new Map();
    for (const statement of source.statements) {
        if (ts.isVariableStatement(statement)) {
            for (const declaration of statement.declarationList.declarations) {
                if (ts.isIdentifier(declaration.name)) localDeclarations.set(declaration.name.text, statement);
            }
        } else if ((ts.isFunctionDeclaration(statement) || ts.isClassDeclaration(statement)) && statement.name) {
            localDeclarations.set(statement.name.text, statement);
        }
    }

    for (const statement of source.statements) {
        if (!ts.isExportDeclaration(statement) || !statement.exportClause) continue;

        if (ts.isNamedExports(statement.exportClause)) {
            const exported = statement.exportClause.elements.find((element) => element.name.text === exportName);
            if (!exported) continue;
            const originalName = exported.propertyName?.text ?? exported.name.text;
            if (statement.moduleSpecifier && ts.isStringLiteral(statement.moduleSpecifier)) {
                const target = resolveTypeScriptModule(normalized, statement.moduleSpecifier.text);
                if (target) return componentForCategoryExport(target, originalName, visiting);
            } else if (originalName !== exportName) {
                return componentForCategoryExport(normalized, originalName, visiting);
            }
        }
    }

    const declaration = localDeclarations.get(exportName);
    if (!declaration) return undefined;
    const directMatch = componentFromSourceText(declaration.getText(source));
    if (directMatch) return directMatch;

    // Some category factories are small wrappers around a local callable (for example
    // ComponentStructureTotality). Follow only identifiers referenced by that wrapper;
    // aggregate Definition objects are deliberately not treated as component factories.
    if (!/Object\.assign|=>|\bfunction\b/.test(declaration.getText(source))) return undefined;
    const declarationText = declaration.getText(source);
    for (const [localName, localDeclaration] of localDeclarations) {
        if (localName === exportName || !new RegExp(`\\b${localName}\\b`).test(declarationText)) continue;
        const nestedMatch = componentFromSourceText(localDeclaration.getText(source));
        if (nestedMatch) return nestedMatch;
    }

    return undefined;
}

function buildLazyCategoryTree(file, ancestors = new Set()) {
    const normalized = resolve(file);
    if (ancestors.has(normalized)) return {};
    const nextAncestors = new Set(ancestors).add(normalized);
    const source = getTypeScriptSource(normalized);
    const tree = {};

    for (const statement of source.statements) {
        if (!ts.isExportDeclaration(statement) || !statement.moduleSpecifier || !ts.isStringLiteral(statement.moduleSpecifier)) continue;
        const target = resolveTypeScriptModule(normalized, statement.moduleSpecifier.text);
        if (!target) continue;

        if (!statement.exportClause) {
            Object.assign(tree, buildLazyCategoryTree(target, nextAncestors));
            continue;
        }

        if (ts.isNamespaceExport(statement.exportClause)) {
            tree[statement.exportClause.name.text] = buildLazyCategoryTree(target, nextAncestors);
            continue;
        }

        if (!ts.isNamedExports(statement.exportClause)) continue;
        for (const exported of statement.exportClause.elements) {
            const publicName = exported.name.text;
            const originalName = exported.propertyName?.text ?? publicName;
            const component = componentForCategoryExport(target, originalName);
            if (component) tree[publicName] = component;
        }
    }

    return tree;
}

const categoryRootFile = join(root, "src/framework/module_ui/module_categories/lists/ui/index.ts");
const lazyCategoryTree = buildLazyCategoryTree(categoryRootFile);
const categoryLeaves = [];
function collectCategoryLeaves(node, path = ["UI"]) {
    for (const [name, value] of Object.entries(node)) {
        if (value && typeof value === "object" && "slug" in value) categoryLeaves.push({entry: value, path: [...path, name]});
        else collectCategoryLeaves(value, [...path, name]);
    }
}
collectCategoryLeaves(lazyCategoryTree);
const categorizedComponents = new Set(categoryLeaves.map(({entry}) => entry.publicName));
const missingCategories = lazyComponents.filter((entry) => !categorizedComponents.has(entry.publicName));
if (missingCategories.length) {
    throw new Error(`Could not resolve category paths for lazy components: ${missingCategories.map(({publicName}) => publicName).join(", ")}`);
}

function collectFiles(directory) {
    const files = [];
    for (const child of readdirSync(directory, {withFileTypes: true})) {
        const path = join(directory, child.name);
        if (child.isDirectory()) files.push(...collectFiles(path));
        else if (child.isFile()) files.push(path);
    }
    return files;
}

function getVariableObject(source, variableName) {
    for (const statement of source.statements) {
        if (!ts.isVariableStatement(statement)) continue;
        for (const declaration of statement.declarationList.declarations) {
            if (ts.isIdentifier(declaration.name) && declaration.name.text === variableName) {
                const initializer = unwrapExpression(declaration.initializer);
                if (initializer && ts.isObjectLiteralExpression(initializer)) return initializer;
            }
        }
    }
    return null;
}

function getObjectProperty(object, name) {
    return object?.properties.find((property) =>
        ts.isPropertyAssignment(property) &&
        ((ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)) && property.name.text === name),
    ) ?? null;
}

function getStringProperty(object, name, source) {
    const property = getObjectProperty(object, name);
    const initializer = property && ts.isPropertyAssignment(property) ? unwrapExpression(property.initializer) : null;
    return initializer && ts.isStringLiteral(initializer) ? initializer.text : null;
}

function collectImportedComponents(file, object, categoryPath, categoryBySlug) {
    const source = getTypeScriptSource(file);
    const importedNames = new Map();
    const localDeclarations = new Map();
    for (const statement of source.statements) {
        if (ts.isVariableStatement(statement)) {
            for (const declaration of statement.declarationList.declarations) {
                if (ts.isIdentifier(declaration.name)) localDeclarations.set(declaration.name.text, statement);
            }
        }
        if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)) continue;
        const bindings = statement.importClause?.namedBindings;
        if (!bindings || !ts.isNamedImports(bindings)) continue;
        const target = resolveTypeScriptModule(file, statement.moduleSpecifier.text);
        if (!target) continue;
        for (const specifier of bindings.elements) {
            importedNames.set(specifier.name.text, {target, exportName: specifier.propertyName?.text ?? specifier.name.text});
        }
    }

    const componentsProperty = getObjectProperty(object, "components");
    if (componentsProperty && ts.isPropertyAssignment(componentsProperty)) {
        const components = unwrapExpression(componentsProperty.initializer);
        if (components && ts.isArrayLiteralExpression(components)) {
            for (const item of components.elements) {
                const componentName = unwrapExpression(item);
                if (!componentName || !ts.isIdentifier(componentName)) continue;
                const imported = importedNames.get(componentName.text);
                const component = imported
                    ? componentForCategoryExport(imported.target, imported.exportName)
                    : componentFromSourceText(localDeclarations.get(componentName.text)?.getText(source) ?? "");
                if (!component) continue;
                const previous = categoryBySlug.get(component.slug);
                if (previous && previous !== categoryPath) {
                    throw new Error(`Component ${component.publicName} belongs to multiple generated category paths (${previous}, ${categoryPath}).`);
                }
                categoryBySlug.set(component.slug, categoryPath);
            }
        }
    }

    const childrenProperty = getObjectProperty(object, "children");
    if (!childrenProperty || !ts.isPropertyAssignment(childrenProperty)) return;
    const children = unwrapExpression(childrenProperty.initializer);
    if (!children || !ts.isArrayLiteralExpression(children)) return;
    for (const child of children.elements) {
        const childObject = unwrapExpression(child);
        if (!childObject || !ts.isObjectLiteralExpression(childObject)) continue;
        const childId = getStringProperty(childObject, "id", source);
        if (childId) collectImportedComponents(file, childObject, `${categoryPath}/${childId}`, categoryBySlug);
    }
}

const registryCategoryMetadataByRoot = new Map();

function collectRegistryCategoryMetadata(file, object, rootId, parentPath = []) {
    if (!object || !ts.isObjectLiteralExpression(object)) return;
    const source = getTypeScriptSource(file);
    const id = getStringProperty(object, "id", source);
    if (!id) return;

    const path = [...parentPath, id].join("/");
    const nameProperty = getObjectProperty(object, "name");
    const nameInitializer = nameProperty && ts.isPropertyAssignment(nameProperty)
        ? unwrapExpression(nameProperty.initializer)
        : null;
    let nameExpression = JSON.stringify(id);
    if (nameInitializer && ts.isPropertyAccessExpression(nameInitializer)) {
        const expression = nameInitializer.getText(source);
        if (expression.startsWith("Keys.category.components.")) {
            nameExpression = expression.replace(/^Keys\./, "CategoryKeys.");
        }
    } else if (nameInitializer && ts.isStringLiteral(nameInitializer)) {
        nameExpression = JSON.stringify(nameInitializer.text);
    }

    let categories = registryCategoryMetadataByRoot.get(rootId);
    if (!categories) {
        categories = new Map();
        registryCategoryMetadataByRoot.set(rootId, categories);
    }
    categories.set(path, {key: path, nameExpression});

    const childrenProperty = getObjectProperty(object, "children");
    if (!childrenProperty || !ts.isPropertyAssignment(childrenProperty)) return;
    const children = unwrapExpression(childrenProperty.initializer);
    if (!children || !ts.isArrayLiteralExpression(children)) return;
    for (const child of children.elements) {
        const childObject = unwrapExpression(child);
        if (childObject && ts.isObjectLiteralExpression(childObject)) {
            collectRegistryCategoryMetadata(file, childObject, rootId, [...parentPath, id]);
        }
    }
}

function addRegistryLoaderCategoryOverrides(categoryBySlug) {
    const uiCategoryDirectory = dirname(categoryRootFile);
    for (const file of collectFiles(uiCategoryDirectory).filter((candidate) => candidate.endsWith("RegistryLoader.ts"))) {
        const source = getTypeScriptSource(file);
        const root = getVariableObject(source, "ROOT_DEFINITION");
        const rootId = getStringProperty(root, "id", source);
        const groups = getVariableObject(source, "GROUP_LOADERS");
        if (!rootId || !groups) continue;

        collectRegistryCategoryMetadata(file, root, rootId);

        for (const property of groups.properties) {
            if (!ts.isPropertyAssignment(property) || !(ts.isIdentifier(property.name) || ts.isStringLiteral(property.name))) continue;
            const groupName = property.name.text;
            const importPath = property.initializer.getText(source).match(/\bimport\s*\(\s*["']([^"']+)["']\s*\)/)?.[1];
            if (!importPath) continue;
            const groupFile = resolveTypeScriptModule(file, importPath);
            if (!groupFile) throw new Error(`Could not resolve category group ${rootId}/${groupName} from ${file}.`);
            const groupSource = getTypeScriptSource(groupFile);
            const definition = getVariableObject(groupSource, "Definition");
            const groupId = getStringProperty(definition, "id", groupSource) ?? groupName;
            collectImportedComponents(groupFile, definition, `${rootId}/${groupId}`, categoryBySlug);
            collectRegistryCategoryMetadata(groupFile, definition, rootId, [rootId]);
        }
    }
}

const componentCategoryBySlug = new Map();
for (const {entry, path} of categoryLeaves) {
    const defaultCategoryPath = path.slice(1, -1).map((part) => part.charAt(0).toLowerCase() + part.slice(1)).join("/");
    if (!componentCategoryBySlug.has(entry.slug)) componentCategoryBySlug.set(entry.slug, defaultCategoryPath);
}
const componentCategoryOverrides = new Map();
addRegistryLoaderCategoryOverrides(componentCategoryOverrides);
for (const [slug, categoryPath] of componentCategoryOverrides) componentCategoryBySlug.set(slug, categoryPath);

function serializeLazyCategoryTree(node, path = ["UI"]) {
    const lines = Object.entries(node).map(([name, value]) => {
        if (value && typeof value === "object" && "slug" in value) {
            const categoryPath = [...path, name];
            return `    ${JSON.stringify(name)}: createLazyCategoryComponent(${JSON.stringify(value.slug)}, ${JSON.stringify(value.factoryName)}, ${JSON.stringify(categoryPath)}, ${JSON.stringify(value.definitionMetadata)}),`;
        }
        return `    ${JSON.stringify(name)}: ${serializeLazyCategoryTree(value, [...path, name])},`;
    });
    return `\n{\n${lines.join("\n")}\n}`;
}

function serializeLazyCategoryType(node, depth = 0) {
    const indent = "    ".repeat(depth);
    const childIndent = "    ".repeat(depth + 1);
    const lines = Object.entries(node).map(([name, value]) => {
        if (value && typeof value === "object" && "slug" in value) {
            return `${childIndent}${JSON.stringify(name)}: LazyCategoryComponent<${JSON.stringify(value.slug)}>;`;
        }
        return `${childIndent}${JSON.stringify(name)}: ${serializeLazyCategoryType(value, depth + 1)};`;
    });
    return `Readonly<{\n${lines.join("\n")}\n${indent}}>`;
}

const lazyCategoryTreeSource = serializeLazyCategoryTree(lazyCategoryTree);
const lazyCategoryTreeTypeSource = serializeLazyCategoryType(lazyCategoryTree);

function exportedObjectLiteral(file, declarationName) {
    const source = getTypeScriptSource(file);
    for (const statement of source.statements) {
        if (!ts.isVariableStatement(statement)) continue;
        const declaration = statement.declarationList.declarations.find((item) =>
            ts.isIdentifier(item.name) && item.name.text === declarationName,
        );
        let initializer = declaration?.initializer;
        while (initializer && (
            ts.isSatisfiesExpression(initializer) ||
            ts.isAsExpression(initializer) ||
            ts.isTypeAssertionExpression(initializer) ||
            ts.isParenthesizedExpression(initializer)
        )) initializer = initializer.expression;
        if (initializer && ts.isObjectLiteralExpression(initializer)) {
            return {source, object: initializer};
        }
    }
    return undefined;
}

function getStaticPropertyName(node) {
    if (ts.isIdentifier(node) || ts.isStringLiteral(node) || ts.isNumericLiteral(node)) return node.text;
    return undefined;
}

function enumValuesInSource(source) {
    const values = new Map();
    for (const statement of source.statements) {
        if (!ts.isEnumDeclaration(statement)) continue;
        const members = new Map();
        let numericValue = 0;
        for (const member of statement.members) {
            const memberName = getStaticPropertyName(member.name);
            if (!memberName) continue;
            const initializer = member.initializer;
            const value = initializer && ts.isStringLiteral(initializer)
                ? initializer.text
                : initializer && ts.isNumericLiteral(initializer)
                    ? Number(initializer.text)
                    : numericValue;
            members.set(memberName, value);
            if (typeof value === "number") numericValue = value + 1;
        }
        values.set(statement.name.text, {members, values: [...members.values()]});
    }
    return values;
}

function literalValue(node, enums) {
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
    if (ts.isNumericLiteral(node)) return Number(node.text);
    if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
    if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
    if (node.kind === ts.SyntaxKind.NullKeyword) return null;
    if (ts.isPrefixUnaryExpression(node) && node.operator === ts.SyntaxKind.MinusToken && ts.isNumericLiteral(node.operand)) return -Number(node.operand.text);
    if (ts.isArrayLiteralExpression(node)) return node.elements.map((item) => literalValue(item, enums));
    if (ts.isObjectLiteralExpression(node)) {
        return Object.fromEntries(node.properties
            .filter(ts.isPropertyAssignment)
            .map((property) => [getStaticPropertyName(property.name), literalValue(property.initializer, enums)])
            .filter(([name]) => name !== undefined));
    }
    if (ts.isPropertyAccessExpression(node) && ts.isIdentifier(node.expression)) {
        const enumDefinition = enums.get(node.expression.text);
        if (enumDefinition?.members.has(node.name.text)) return enumDefinition.members.get(node.name.text);
    }
    return undefined;
}

function jsonSchemaForType(node, source, enums = enumValuesInSource(source), aliases = new Set()) {
    if (!node) return {};
    switch (node.kind) {
        case ts.SyntaxKind.StringKeyword: return {type: "string"};
        case ts.SyntaxKind.NumberKeyword: return {type: "number"};
        case ts.SyntaxKind.BooleanKeyword: return {type: "boolean"};
        case ts.SyntaxKind.NullKeyword: return {type: "null"};
        case ts.SyntaxKind.AnyKeyword:
        case ts.SyntaxKind.UnknownKeyword: return {"x-typescript-type": node.getText(source)};
        default: break;
    }
    if (ts.isParenthesizedTypeNode(node)) return jsonSchemaForType(node.type, source, enums, aliases);
    if (ts.isLiteralTypeNode(node)) {
        if (node.literal.kind === ts.SyntaxKind.NullKeyword) return {type: "null"};
        const value = literalValue(node.literal, enums);
        if (value !== undefined) return {const: value, type: typeof value};
    }
    if (ts.isUnionTypeNode(node)) return {anyOf: node.types.map((type) => jsonSchemaForType(type, source, enums, aliases))};
    if (ts.isIntersectionTypeNode(node)) return {allOf: node.types.map((type) => jsonSchemaForType(type, source, enums, aliases))};
    if (ts.isArrayTypeNode(node)) return {type: "array", items: jsonSchemaForType(node.elementType, source, enums, aliases)};
    if (ts.isTupleTypeNode(node)) return {type: "array", prefixItems: node.elements.map((item) => jsonSchemaForType(item, source, enums, aliases)), minItems: node.elements.length, maxItems: node.elements.length};
    if (ts.isTypeLiteralNode(node)) {
        const properties = Object.fromEntries(node.members
            .filter(ts.isPropertySignature)
            .map((property) => [getStaticPropertyName(property.name), jsonSchemaForType(property.type, source, enums, aliases)])
            .filter(([name]) => name !== undefined));
        const required = node.members
            .filter(ts.isPropertySignature)
            .filter((property) => !property.questionToken)
            .map((property) => getStaticPropertyName(property.name))
            .filter(Boolean);
        return {type: "object", properties, ...(required.length ? {required} : {})};
    }
    if (ts.isTypeReferenceNode(node)) {
        const typeName = node.typeName.getText(source);
        const argumentsList = node.typeArguments ?? [];
        if (["Array", "ReadonlyArray"].includes(typeName) && argumentsList[0]) {
            return {type: "array", items: jsonSchemaForType(argumentsList[0], source, enums, aliases)};
        }
        if (typeName === "Record" && argumentsList[1]) {
            return {type: "object", additionalProperties: jsonSchemaForType(argumentsList[1], source, enums, aliases)};
        }
        const enumDefinition = enums.get(typeName);
        if (enumDefinition) {
            const enumValues = enumDefinition.values;
            return {type: enumValues.every((value) => typeof value === "number") ? "number" : "string", enum: enumValues};
        }
        if (["Partial", "Readonly", "Required"].includes(typeName) && argumentsList[0]) {
            return jsonSchemaForType(argumentsList[0], source, enums, aliases);
        }
        const localAlias = source.statements.find((statement) =>
            ts.isTypeAliasDeclaration(statement) && statement.name.text === typeName,
        );
        if (localAlias && !aliases.has(typeName)) {
            return jsonSchemaForType(localAlias.type, source, enums, new Set(aliases).add(typeName));
        }
        return {"x-typescript-type": node.getText(source)};
    }
    return {"x-typescript-type": node.getText(source)};
}

function readPropsSchema(entry) {
    const propsFiles = [
        join(root, "src/framework/module_ui/module_components/lists/componentStructure/Props.ts"),
        join(dirname(entry.definitionFile), "Props.ts"),
    ].filter((file, index, files) => existsSync(file) && files.indexOf(file) === index);
    const properties = {};

    for (const file of propsFiles) {
        const found = exportedObjectLiteral(file, "Props");
        if (!found) continue;
        const enums = enumValuesInSource(found.source);
        for (const property of found.object.properties) {
            if (!ts.isPropertyAssignment(property)) continue;
            const name = getStaticPropertyName(property.name);
            if (!name) continue;
            const initializer = property.initializer;
            const propOptions = ts.isCallExpression(initializer) && initializer.arguments[0] && ts.isObjectLiteralExpression(initializer.arguments[0])
                ? initializer.arguments[0]
                : ts.isObjectLiteralExpression(initializer)
                    ? initializer
                    : undefined;
            const defaultProperty = propOptions?.properties.find((item) => ts.isPropertyAssignment(item) && getStaticPropertyName(item.name) === "default");
            const defaultInitializer = defaultProperty && ts.isPropertyAssignment(defaultProperty) ? defaultProperty.initializer : undefined;
            const assertedDefault = defaultInitializer && ts.isAsExpression(defaultInitializer) ? defaultInitializer : undefined;
            const typeNode = (ts.isCallExpression(initializer) ? initializer.typeArguments?.[0] : undefined) ?? assertedDefault?.type;
            let schema = jsonSchemaForType(typeNode, found.source, enums);
            let inferredType = typeNode?.getText(found.source);
            if (!typeNode && defaultInitializer) {
                const value = unwrapExpression(defaultInitializer);
                if (ts.isStringLiteral(value) || ts.isNoSubstitutionTemplateLiteral(value)) { schema = {type: "string"}; inferredType = "string"; }
                else if (ts.isNumericLiteral(value)) { schema = {type: "number"}; inferredType = "number"; }
                else if (value.kind === ts.SyntaxKind.TrueKeyword || value.kind === ts.SyntaxKind.FalseKeyword) { schema = {type: "boolean"}; inferredType = "boolean"; }
                else if (ts.isArrayLiteralExpression(value)) { schema = {type: "array", items: {}}; inferredType = "unknown[]"; }
                else if (ts.isObjectLiteralExpression(value)) { schema = {type: "object", additionalProperties: true}; inferredType = "Record<string, unknown>"; }
            }
            const defaultValue = defaultProperty && ts.isPropertyAssignment(defaultProperty)
                ? literalValue(unwrapExpression(defaultProperty.initializer), enums)
                : undefined;
            properties[name] = {
                ...schema,
                "x-typescript-type": inferredType ?? null,
                ...(defaultValue !== undefined ? {default: defaultValue} : {}),
            };
        }
    }

    return {type: "object", properties};
}

function readCallbacks(entry) {
    const methodsFile = join(dirname(entry.definitionFile), "Methods.ts");
    if (!existsSync(methodsFile)) return [];
    const found = exportedObjectLiteral(methodsFile, "Methods");
    if (!found) return [];
    return found.object.properties
        .filter(ts.isPropertyAssignment)
        .map((method) => {
            const key = getStaticPropertyName(method.name);
            if (!key || !ts.isObjectLiteralExpression(method.initializer)) return undefined;
            const values = Object.fromEntries(method.initializer.properties
                .filter(ts.isPropertyAssignment)
                .map((property) => [getStaticPropertyName(property.name), property.initializer])
                .filter(([name]) => name !== undefined));
            const callback = values.name && literalValue(values.name, enumValuesInSource(found.source));
            const description = values.description && literalValue(values.description, enumValuesInSource(found.source));
            const keysFrom = (node) => {
                while (node && (ts.isAsExpression(node) || ts.isSatisfiesExpression(node) || ts.isTypeAssertionExpression(node) || ts.isParenthesizedExpression(node))) node = node.expression;
                return node && ts.isObjectLiteralExpression(node)
                ? node.properties.map((property) => getStaticPropertyName(property.name)).filter(Boolean)
                : [];
            };
            return {
                key,
                ...(typeof callback === "string" ? {callback} : {}),
                ...(typeof description === "string" ? {description} : {}),
                componentArguments: keysFrom(values.args),
                dataArguments: keysFrom(values.dataArgs),
            };
        })
        .filter(Boolean);
}

function unwrapExpression(node) {
    while (node && (
        ts.isAsExpression(node) ||
        ts.isSatisfiesExpression(node) ||
        ts.isTypeAssertionExpression(node) ||
        ts.isParenthesizedExpression(node)
    )) node = node.expression;
    return node;
}

function exampleIdFromExport(file, exportName) {
    const source = getTypeScriptSource(file);
    for (const statement of source.statements) {
        if (!ts.isVariableStatement(statement)) continue;
        const declaration = statement.declarationList.declarations.find((item) =>
            ts.isIdentifier(item.name) && item.name.text === exportName,
        );
        const initializer = unwrapExpression(declaration?.initializer);
        if (initializer && ts.isObjectLiteralExpression(initializer)) {
            const id = initializer.properties.find((property) =>
                ts.isPropertyAssignment(property) && getStaticPropertyName(property.name) === "id",
            );
            if (id && ts.isPropertyAssignment(id)) {
                const value = literalValue(id.initializer, enumValuesInSource(source));
                if (typeof value === "string") return value;
            }
        }
        if (initializer && ts.isCallExpression(initializer)) {
            const value = initializer.arguments[0] && literalValue(initializer.arguments[0], enumValuesInSource(source));
            if (typeof value === "string") return value;
        }
    }
    return undefined;
}

function readExampleIds(entry) {
    const exampleIndexFile = join(dirname(entry.definitionFile), "examples", "index.ts");
    if (!existsSync(exampleIndexFile)) return [];
    const found = exportedObjectLiteral(exampleIndexFile, "Examples");
    if (!found) return [];

    const importedExamples = new Map();
    for (const statement of found.source.statements) {
        if (!ts.isImportDeclaration(statement) || !statement.moduleSpecifier || !ts.isStringLiteral(statement.moduleSpecifier)) continue;
        const target = resolveTypeScriptModule(exampleIndexFile, statement.moduleSpecifier.text);
        if (!target) continue;
        if (statement.importClause?.name) importedExamples.set(statement.importClause.name.text, {file: target, name: "default"});
        const bindings = statement.importClause?.namedBindings;
        if (bindings && ts.isNamedImports(bindings)) {
            for (const element of bindings.elements) importedExamples.set(element.name.text, {
                file: target,
                name: element.propertyName?.text ?? element.name.text,
            });
        }
    }
    for (const statement of found.source.statements) {
        if (!ts.isExportDeclaration(statement) || !statement.moduleSpecifier || !ts.isStringLiteral(statement.moduleSpecifier)) continue;
        if (!statement.exportClause || !ts.isNamedExports(statement.exportClause)) continue;
        const target = resolveTypeScriptModule(exampleIndexFile, statement.moduleSpecifier.text);
        if (!target) continue;
        for (const element of statement.exportClause.elements) {
            importedExamples.set(element.name.text, {
                file: target,
                name: element.propertyName?.text ?? element.name.text,
            });
        }
    }

    const ids = [];
    for (const property of found.object.properties) {
        const exampleName = getStaticPropertyName(property.name);
        if (!exampleName) continue;
        const value = unwrapExpression(ts.isPropertyAssignment(property)
            ? property.initializer
            : ts.isShorthandPropertyAssignment(property)
                ? property.name
                : undefined);
        let id;
        if (value && ts.isObjectLiteralExpression(value)) {
            const idProperty = value.properties.find((candidate) =>
                ts.isPropertyAssignment(candidate) && getStaticPropertyName(candidate.name) === "id",
            );
            if (idProperty && ts.isPropertyAssignment(idProperty)) {
                const literal = literalValue(idProperty.initializer, enumValuesInSource(found.source));
                if (typeof literal === "string") id = literal;
            }
        } else if (value && ts.isCallExpression(value)) {
            const literal = value.arguments[0] && literalValue(value.arguments[0], enumValuesInSource(found.source));
            if (typeof literal === "string") id = literal;
        } else if (value && ts.isIdentifier(value)) {
            const imported = importedExamples.get(exampleName) ?? importedExamples.get(value.text);
            if (imported) id = exampleIdFromExport(imported.file, imported.name);
        }
        if (id && !ids.includes(id)) ids.push(id);
    }
    return ids;
}

const loaderSource = [
    "/** Dynamically load one component by its generated public slug. */",
    "const componentLoaders = {",
    ...loaderRows,
    "} as const;",
    "",
    "export type LazyComponentSlug = keyof typeof componentLoaders;",
    "export type LazyComponentFactory<TSlug extends LazyComponentSlug> = Awaited<ReturnType<(typeof componentLoaders)[TSlug]>>;",
    "",
    "const componentPromises = new Map<LazyComponentSlug, Promise<unknown>>();",
    "",
    "export function loadComponent<TSlug extends LazyComponentSlug>(slug: TSlug): Promise<LazyComponentFactory<TSlug>> {",
    "    const cached = componentPromises.get(slug);",
    "    if (cached) return cached as Promise<LazyComponentFactory<TSlug>>;",
    "    const loader = (componentLoaders as Record<string, (() => Promise<unknown>) | undefined>)[slug];",
    "    if (!loader) return Promise.reject(new Error(`Unknown component slug: ${String(slug)}`));",
    "    const pending = loader().catch((error: unknown) => {",
    "        componentPromises.delete(slug);",
    "        throw error;",
    "    });",
    "    componentPromises.set(slug, pending);",
    "    return pending as Promise<LazyComponentFactory<TSlug>>;",
    "}",
    "",
].join("\n");
writeFileSync(lazyIndexFile, loaderSource);

const componentRegistryCatalogFile = join(
    root,
    "src/framework/module_ui/module_components/lists/componentElementCreator/ComponentRegistryCatalog.ts",
);
const componentRegistryMetadataFile = join(
    root,
    "src/framework/module_ui/module_components/lists/componentElementCreator/ComponentRegistryMetadata.ts",
);
const componentRegistryCategoryIndexFile = join(
    root,
    "src/framework/module_ui/module_components/lists/componentElementCreator/ComponentRegistryCategories.ts",
);
const componentRegistryLoaderRows = lazyComponents.map((entry) => {
    const componentImport = relativeImport(componentRegistryCatalogFile, entry.classFile);
    const definitionImport = relativeImport(componentRegistryCatalogFile, entry.definitionFile);
    if (entry.publicName === "ComponentStructure") {
        return [
            `    ${JSON.stringify(entry.slug)}: () => Promise.all([import(${JSON.stringify(componentImport)}), import(${JSON.stringify(definitionImport)})]).then(([componentModule, definitionModule]) => Object.assign((config?: Record<string, any>, methods?: Record<string, any>, identity?: {unique?: any; emit?: any; events?: Record<string, any> | null}) => {`,
            "        const {content, ...props} = config ?? {};",
            "        const instance = new componentModule.ComponentStructure(\"structure\", null, identity as any);",
            "        if (typeof content === \"function\") (instance as any)._CONTENT_RENDERER = content;",
            "        instance.renderComponent(props as any, methods as any);",
            "        return instance;",
            "    }, {info: definitionModule.Definition})),",
        ].join("\n");
    }
    const classExport = entry.className === "default" ? "default" : entry.className;
    return `    ${JSON.stringify(entry.slug)}: () => Promise.all([import(${JSON.stringify(componentImport)}), import(${JSON.stringify(definitionImport)})]).then(([componentModule, definitionModule]) => MtCreateComponentFactory(definitionModule.Definition, componentModule[${JSON.stringify(classExport)}])),`;
});
const componentRegistryLeavesById = new Map();
for (const leaf of categoryLeaves) {
    const componentId = leaf.entry.definitionMetadata.id ?? leaf.entry.slug;
    if (!componentRegistryLeavesById.has(componentId)) componentRegistryLeavesById.set(componentId, leaf);
}
const componentRegistryMetadataRows = [...componentRegistryLeavesById.values()].map(({entry, path}) => {
    const componentId = entry.definitionMetadata.id ?? entry.slug;
    const name = entry.definitionMetadata.name ?? componentId;
    const version = entry.definitionMetadata.version ?? null;
    const categoryPath = componentCategoryBySlug.get(entry.slug) ?? path.slice(1, -1).map((part) => part.charAt(0).toLowerCase() + part.slice(1)).join("/");
    const key = `__all__::${path.join("/")}::${componentId}`;
    return `    Object.freeze({key: ${JSON.stringify(key)}, categoryKey: "__all__", categoryPath: ${JSON.stringify(categoryPath)}, name: ${JSON.stringify(name)}, componentId: ${JSON.stringify(componentId)}, component: createLazyComponentReference(${JSON.stringify(componentId)}, ${JSON.stringify(name)}, ${JSON.stringify(version)}, ${JSON.stringify(entry.slug)}), loadComponent: () => import(${JSON.stringify(relativeImport(componentRegistryMetadataFile, componentRegistryCatalogFile))}).then(({loadCatalogComponent}) => loadCatalogComponent(${JSON.stringify(entry.slug)}))}),`;
});
const componentRegistryCategoryFiles = new Map();
for (const [rootId, categories] of registryCategoryMetadataByRoot) {
    const categoryFile = join(
        dirname(componentRegistryMetadataFile),
        `ComponentRegistryCategories${rootId.charAt(0).toUpperCase()}${rootId.slice(1)}.ts`,
    );
    const keyFile = join(
        root,
        "src/framework/module_ui/module_categories/languages/keys/components",
        `${rootId}.ts`,
    );
    if (!existsSync(keyFile)) {
        throw new Error(`Could not resolve translation keys for generated category metadata root ${rootId} (${keyFile}).`);
    }
    const categoryTypeImport = relativeImport(categoryFile, componentRegistryMetadataFile);
    const categoryRows = [...categories.values()].map(({key, nameExpression}) =>
        `    Object.freeze({key: ${JSON.stringify(key)}, name: ${nameExpression}}),`,
    );
    const categorySource = [
        `/** Generated category metadata for ${rootId}; edit the RegistryLoader and category keys to change it. */`,
        `import {Keys as CategoryKeys} from ${JSON.stringify(relativeImport(categoryFile, keyFile))};`,
        `import type {ComponentRegistryCategoryEntry} from ${JSON.stringify(categoryTypeImport)};`,
        "",
        "export const CATEGORY_METADATA: readonly ComponentRegistryCategoryEntry[] = Object.freeze([",
        ...categoryRows,
        "]);",
        "",
    ].join("\n");
    writeFileSync(categoryFile, categorySource);
    componentRegistryCategoryFiles.set(rootId, categoryFile);
}
const componentRegistryCategoryLoaderRows = [...componentRegistryCategoryFiles].map(([rootId, categoryFile]) =>
    `    ${JSON.stringify(rootId)}: () => import(${JSON.stringify(relativeImport(componentRegistryCategoryIndexFile, categoryFile))}).then(({CATEGORY_METADATA}) => CATEGORY_METADATA),`,
);
const componentRegistryCategoryIndexSource = [
    "/** Generated lazy category metadata loaders for ComponentElementCreator. */",
    `import type {ComponentRegistryCategoryEntry} from ${JSON.stringify(relativeImport(componentRegistryCategoryIndexFile, componentRegistryMetadataFile))};`,
    "",
    "const categoryLoaders: Record<string, () => Promise<readonly ComponentRegistryCategoryEntry[]>> = {",
    ...componentRegistryCategoryLoaderRows,
    "};",
    "",
    "export function loadComponentRegistryCategories(rootKey: string): Promise<readonly ComponentRegistryCategoryEntry[] | null> {",
    "    const loader = categoryLoaders[rootKey];",
    "    return loader ? loader() : Promise.resolve(null);",
    "}",
    "",
].join("\n");
writeFileSync(componentRegistryCategoryIndexFile, componentRegistryCategoryIndexSource);
const componentRegistryCatalogSource = [
    "/** Generated on-demand component loaders for ComponentElementCreator; edit the component registry to change the available set. */",
    `import {MtCreateComponentFactory} from ${JSON.stringify(relativeImport(componentRegistryCatalogFile, join(root, "src/framework/module_ui/module_categories/basic/methods/MtCreateComponentFactory.ts")))};`,
    "",
    "type ComponentCatalogSlug = string;",
    "type ComponentCatalogLoader = () => Promise<Function>;",
    "",
    "const componentLoaders: Record<ComponentCatalogSlug, ComponentCatalogLoader> = {",
    ...componentRegistryLoaderRows,
    "};",
    "const componentPromises = new Map<ComponentCatalogSlug, Promise<Function>>();",
    "",
    "function loadCatalogComponent(slug: ComponentCatalogSlug): Promise<Function> {",
    "    const cached = componentPromises.get(slug);",
    "    if (cached) return cached;",
    "    const loader = componentLoaders[slug];",
    "    if (!loader) return Promise.reject(new Error(`Unknown component catalog slug: ${slug}`));",
    "    const pending = loader().catch((error: unknown) => {",
    "        componentPromises.delete(slug);",
    "        throw error;",
    "    });",
    "    componentPromises.set(slug, pending);",
    "    return pending;",
    "}",
    "export {loadCatalogComponent};",
    "",
].join("\n");
writeFileSync(componentRegistryCatalogFile, componentRegistryCatalogSource);

const componentRegistryMetadataSource = [
    "/** Generated metadata-only catalog for ComponentElementCreator; edit the public UI category exports to change its entries. */",
    "export type ComponentRegistryCatalogEntry = Readonly<{key: string; categoryKey: string; categoryPath: string; name: string; componentId: string; component: Function; loadComponent: () => Promise<Function>}>;",
    "export type ComponentRegistryCategoryEntry = Readonly<{key: string; name: unknown}>;",
    "",
    "function createLazyComponentReference(id: string, name: string, version: string | null, slug: string): Function {",
    "    const reference = (() => { throw new Error(`Component ${id} must be loaded before it can be created.`); }) as Function & {info?: unknown; loadComponent?: () => Promise<Function>};",
    "    reference.info = {id, name, version};",
    `    reference.loadComponent = () => import(${JSON.stringify(relativeImport(componentRegistryMetadataFile, componentRegistryCatalogFile))}).then(({loadCatalogComponent}) => loadCatalogComponent(slug));`,
    "    return reference;",
    "}",
    "",
    "export const COMPONENT_REGISTRY_CATALOG: readonly ComponentRegistryCatalogEntry[] = Object.freeze([",
    ...componentRegistryMetadataRows,
    "]);",
    "",
].join("\n");
writeFileSync(componentRegistryMetadataFile, componentRegistryMetadataSource);

const lazyFrameworkSource = [
    `import {loadComponent} from ${JSON.stringify(relativeImport(lazyFrameworkFile, lazyIndexFile))};`,
    `import type {LazyComponentFactory, LazyComponentSlug} from ${JSON.stringify(relativeImport(lazyFrameworkFile, lazyIndexFile))};`,
    "",
    "export type LazyComponentInfo<TSlug extends LazyComponentSlug = LazyComponentSlug> = Readonly<{id: string | null; name: string | null; version: string | null; slug: TSlug; component: string; categoryPath: readonly string[]}>;",
    "export type LazyCategoryComponent<TSlug extends LazyComponentSlug> = Readonly<{load: {(): Promise<LazyComponentFactory<TSlug>>; (...args: Parameters<LazyComponentFactory<TSlug>>): Promise<ReturnType<LazyComponentFactory<TSlug>>>}; info: LazyComponentInfo<TSlug>}>;",
    "",
    "function createLazyCategoryComponent<TSlug extends LazyComponentSlug>(slug: TSlug, component: string, categoryPath: readonly string[], definition: {id: string | null; name: string | null; version: string | null}): LazyCategoryComponent<TSlug> {",
    "    const info = Object.freeze({...definition, slug, component, categoryPath: Object.freeze([...categoryPath])}) as LazyComponentInfo<TSlug>;",
    "    const load = (...args: Parameters<LazyComponentFactory<TSlug>>) => {",
    "        const pendingFactory = loadComponent(slug);",
    "        return args.length === 0 ? pendingFactory : pendingFactory.then((factory) => factory(...args));",
    "    };",
    "    return Object.freeze({load: load as LazyCategoryComponent<TSlug>[\"load\"], info});",
    "}",
    "",
    `type LazyCategoryTree = ${lazyCategoryTreeTypeSource};`,
    `const categoryUI: LazyCategoryTree = ${lazyCategoryTreeSource} as const;`,
    "",
    "export type LazyUIFramework = Readonly<{UI: Readonly<{Category: Readonly<{UI: LazyCategoryTree}>}>}>;",
    "export const Framework: LazyUIFramework = Object.freeze({UI: Object.freeze({Category: Object.freeze({UI: categoryUI})})});",
    "export const lazyCategoryPaths = Object.freeze([",
    ...categoryLeaves.map(({entry, path}) => `    Object.freeze({...${JSON.stringify(entry.definitionMetadata)}, slug: ${JSON.stringify(entry.slug)}, component: ${JSON.stringify(entry.factoryName)}, categoryPath: Object.freeze(${JSON.stringify(path)})}),`),
    "] as const);",
    "",
    "export const lazyComponentManifest = Object.freeze({version: 1, apiVersion: 1, components: lazyCategoryPaths});",
    "",
    "",
].join("\n");
writeFileSync(lazyFrameworkFile, lazyFrameworkSource);

const lazyComponentMetadata = lazyComponents.map((entry) => {
    const paths = categoryLeaves
        .filter(({entry: categoryEntry}) => categoryEntry.publicName === entry.publicName)
        .map(({path}) => `Framework.UI.Category.${path.join(".")}`);
    const typeFiles = Object.fromEntries(entry.typeFiles.map((file) => [basename(file, ".ts").toLowerCase(), relative(root, file).replaceAll("\\", "/")]));
    const schemasFile = join(dirname(entry.definitionFile), "Schemas.ts");
    const methods = readCallbacks(entry);
    return {
        registryName: entry.publicName,
        definition: entry.definitionMetadata,
        slug: entry.slug,
        exportName: entry.factoryName,
        entryPoint: "component-manager/lazy/framework",
        categoryPaths: paths,
        propsSchema: readPropsSchema(entry),
        methods,
        events: methods.map(({key, callback}) => ({name: key, ...(callback ? {callback} : {})})),
        examples: readExampleIds(entry),
        typeDeclarations: {factory: "component-manager/lazy/framework"},
        sourceFiles: {
            ...typeFiles,
            ...(existsSync(schemasFile) ? {schemas: relative(root, schemasFile).replaceAll("\\", "/")} : {}),
            component: relative(root, entry.classFile).replaceAll("\\", "/"),
            definition: relative(root, entry.definitionFile).replaceAll("\\", "/"),
        },
    };
});

writeFileSync(join(lazyOutputDir, "manifest.json"), `${JSON.stringify({version: 1, apiVersion: 1, entryPoint: "component-manager/lazy/framework", components: lazyComponentMetadata}, null, 2)}\n`);
console.log(`[lazy-components] generated lazy loaders for all ${lazyComponents.length} registry components.`);
console.log(`[lazy-components] generated ${categoryLeaves.length} lazy category paths for ${categorizedComponents.size} components.`);
