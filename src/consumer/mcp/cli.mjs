import {fileURLToPath} from "node:url";
import {dirname, join} from "node:path";
import {StdioServerTransport} from "@modelcontextprotocol/server/stdio";
import {createComponentManagerMcpServer} from "./server.mjs";

const packageVersion = "__COMPONENT_MANAGER_VERSION__";
const mcpDirectory = dirname(fileURLToPath(import.meta.url));

if (process.argv.includes("--help") || process.argv.includes("-h")) {
    process.stdout.write("component-manager-mcp: read-only MCP server for component-manager consumer docs and catalogs.\n");
    process.stdout.write("Connect over stdio from an MCP host; do not write logs to stdout while connected.\n");
    process.exit(0);
}

try {
    const server = createComponentManagerMcpServer({
        assetsRoot: join(mcpDirectory, "assets"),
        version: packageVersion,
    });
    await server.connect(new StdioServerTransport());
} catch (error) {
    process.stderr.write(`[component-manager-mcp] ${error instanceof Error ? error.stack ?? error.message : String(error)}\n`);
    process.exitCode = 1;
}
