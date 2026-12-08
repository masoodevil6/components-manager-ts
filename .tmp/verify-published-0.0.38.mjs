import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {resolve} from "node:path";
import {Client} from "@modelcontextprotocol/client";
import {StdioClientTransport} from "@modelcontextprotocol/client/stdio";

const root = resolve(process.argv[2], "node_modules/component-manager");
const metadata = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
assert.equal(metadata.version, "0.0.38");
const source = JSON.parse(readFileSync(resolve(root, "dist/package/mcp/assets/source-manifest.json"), "utf8"));
assert.equal(source.packageVersion, metadata.version);
const client = new Client({name: "release-input-icon-check", version: "1.0.0"});
try {
    await client.connect(new StdioClientTransport({command: process.execPath, args: [resolve(root, metadata.bin["component-manager-mcp"])]}));
    const details = await client.callTool({name: "get_component", arguments: {component: "input-icon"}});
    const detailsText = JSON.stringify(details);
    assert.match(detailsText, /input_icon_custom_selector/);
    assert.match(detailsText, /prop_menuSelector/);
    const doc = await client.callTool({name: "read_consumer_doc", arguments: {id: "consumer.components.fetch.inputs.v1.input-icon"}});
    const docText = JSON.stringify(doc);
    assert.match(docText, /input_icon_custom_selector/);
    assert.match(docText, /button\.getReactiveElement/);
    assert.match(docText, /pickerWithButton\.dispose/);
    console.log("[published-release] component-manager@0.0.38 installed from Gitea; MCP custom selector example, guide, props and source version passed.");
} finally {
    await client.close();
}
