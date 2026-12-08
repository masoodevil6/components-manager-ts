import assert from "node:assert/strict";
import {existsSync, readFileSync} from "node:fs";
import Ajv from "ajv";

const sourceManifest = JSON.parse(readFileSync("src/consumer/ui/manifest.json", "utf8"));
const sourceSchema = JSON.parse(readFileSync("docs/mcp/component-manifest.schema.json", "utf8"));
const packageManifestPath = "dist/package/lazy/manifest.json";
const packageSchemaPath = "dist/package/lazy/manifest.schema.json";

assert.ok(existsSync(packageManifestPath), "Run the package build before checking the published lazy manifest.");
assert.ok(existsSync(packageSchemaPath), "The package build did not emit the lazy manifest schema.");

const packageManifest = JSON.parse(readFileSync(packageManifestPath, "utf8"));
const packageSchema = JSON.parse(readFileSync(packageSchemaPath, "utf8"));
assert.deepEqual(packageManifest, sourceManifest, "The packaged manifest is stale relative to the generated registry.");
assert.deepEqual(packageSchema, sourceSchema, "The packaged manifest schema is stale relative to the source contract.");

const validate = new Ajv({allErrors: true, strict: false}).compile(sourceSchema);
assert.ok(validate(sourceManifest), `Generated lazy manifest does not match its schema: ${JSON.stringify(validate.errors)}`);

const registryNames = sourceManifest.components.map(({registryName}) => registryName);
const registrySource = readFileSync("src/framework/module_ui/module_components/lists/index.ts", "utf8");
const expectedRegistryNames = [...registrySource.matchAll(/export\s+\*\s+as\s+(Component\w+)\s+from\s+["'][^"']+["']/g)].map((match) => match[1]);
assert.ok(expectedRegistryNames.length > 0, "The component registry must contain public entries.");
assert.equal(new Set(registryNames).size, registryNames.length, "The manifest must not contain duplicate component registry entries.");
assert.deepEqual([...registryNames].sort(), expectedRegistryNames.sort(), "The manifest must contain exactly the public component registry entries.");
assert.ok(sourceManifest.components.every((component) =>
    component.categoryPaths.length > 0 && component.categoryPaths.every((path) => path.startsWith("Framework.UI.Category.UI.")),
), "Every component must have at least one public lazy category path.");
const componentsByName = new Map(sourceManifest.components.map((component) => [component.definition.name, component]));
for (const name of ["componentInputGroup", "componentForm", "componentWidget", "componentIframe"]) {
    assert.ok(componentsByName.get(name)?.examples.length > 0, `${name} must expose its registered examples in the lazy manifest.`);
}
assert.ok(
    componentsByName.get("componentMessages")?.categoryPaths.includes("Framework.UI.Category.UI.Contents.Messages"),
    "componentMessages must expose its canonical Contents.Messages lazy category path.",
);

console.log(`[lazy-manifest] PASS: schema valid; ${registryNames.length} components, ${sourceManifest.components.reduce((total, component) => total + component.categoryPaths.length, 0)} category paths; source and package metadata match.`);
