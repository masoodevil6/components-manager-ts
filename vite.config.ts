import { defineConfig, type ProxyOptions } from 'vite';
import path from 'path';
import {readdirSync, readFileSync, existsSync} from 'fs';
import {validateInternalProjects} from './inside-project/manifest';

const internalProjectsDir = path.resolve(__dirname, './inside-project');
const manifests = readdirSync(internalProjectsDir, {withFileTypes: true})
  .filter((entry) => entry.isDirectory())
  .map((entry) => path.join(internalProjectsDir, entry.name, 'inside-project.json'))
  .filter(existsSync)
  .map((file) => JSON.parse(readFileSync(file, 'utf8')));
const internalProjects = validateInternalProjects(manifests);
const internalProjectProxyPort = (project: (typeof internalProjects)[number]) => {
  const envName = `INTERNAL_PROJECT_${project.id.replace(/[^a-z0-9]/gi, '_').toUpperCase()}_PROXY_PORT`;
  const configuredPort = process.env[envName];
  if (configuredPort === undefined) return project.devPort;
  const port = Number(configuredPort);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error(`${envName} must be a valid port number.`);
  return port;
};
const internalProjectProductionPreviewPort = (project: (typeof internalProjects)[number]) => {
  const envName = `INTERNAL_PROJECT_${project.id.replace(/[^a-z0-9]/gi, '_').toUpperCase()}_PRODUCTION_PROXY_PORT`;
  const configuredPort = process.env[envName];
  if (configuredPort === undefined) return project.productionPort!;
  const port = Number(configuredPort);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error(`${envName} must be a valid port number.`);
  return port;
};
const disableInternalProjectCache: NonNullable<ProxyOptions['configure']> = (proxy) => {
  proxy.on('proxyReq', (request) => {
    request.removeHeader('if-none-match');
    request.removeHeader('if-modified-since');
  });
  proxy.on('proxyRes', (response) => {
    response.headers['cache-control'] = 'no-store';
    response.headers.pragma = 'no-cache';
    delete response.headers.etag;
    delete response.headers['last-modified'];
    delete response.headers.expires;
  });
};

export default defineConfig({
  server: {host: '127.0.0.1', proxy: Object.fromEntries(internalProjects.flatMap((project) => [
    [project.previewBase, {target: `http://127.0.0.1:${internalProjectProxyPort(project)}`, ws: true, configure: disableInternalProjectCache}],
    ...(project.productionPreviewBase ? [[project.productionPreviewBase, {target: `http://127.0.0.1:${internalProjectProductionPreviewPort(project)}`, configure: disableInternalProjectCache}]] : []),
  ]))},
  resolve: {
    alias: [
      // ─── CORE ───────────────────────────────────────────────
      { find: '@/core_configs',      replacement: path.resolve(__dirname, './src/framework/module_core/module_configs') },
      { find: '@/core_components',   replacement: path.resolve(__dirname, './src/framework/module_core/module_components') },
      { find: '@/core_event',        replacement: path.resolve(__dirname, './src/framework/module_core/module_event') },
      { find: '@/core_languages',    replacement: path.resolve(__dirname, './src/framework/module_core/module_languages') },
      { find: '@/core_observable',   replacement: path.resolve(__dirname, './src/framework/module_core/module_observable') },
      { find: '@/core_reactive',     replacement: path.resolve(__dirname, './src/framework/module_core/module_reactive') },
      { find: '@/core_route',        replacement: path.resolve(__dirname, './src/framework/module_core/module_route') },
      { find: '@/core',              replacement: path.resolve(__dirname, './src/framework/module_core') },

      // ─── UI ─────────────────────────────────────────────────
      { find: '@/ui_controller', replacement: path.resolve(__dirname, './src/framework/module_ui/module_controller') },
      { find: '@/ui_categories', replacement: path.resolve(__dirname, './src/framework/module_ui/module_categories') },
      { find: '@/ui_components', replacement: path.resolve(__dirname, './src/framework/module_ui/module_components') },
      { find: '@/ui_icons', replacement: path.resolve(__dirname, './src/framework/module_ui/module_icons') },
      { find: '@/ui_pages', replacement: path.resolve(__dirname, './src/framework/module_ui/module_pages') },
      { find: '@/ui', replacement: path.resolve(__dirname, './src/framework/module_ui') },

      // ─── UTIL ───────────────────────────────────────────────

      { find: '@/util_brands', replacement: path.resolve(__dirname, './src/framework/module_util/module_brands') },
      { find: '@/util_consts', replacement: path.resolve(__dirname, './src/framework/module_util/module_consts') },
      { find: '@/util_styles', replacement: path.resolve(__dirname, './src/framework/module_util/module_styles') },
      { find: '@/util_shapes', replacement: path.resolve(__dirname, './src/framework/module_util/module_shapes') },
      { find: '@/util_validators', replacement: path.resolve(__dirname, './src/framework/module_util/module_validators') },
      { find: '@/util_convertor', replacement: path.resolve(__dirname, './src/framework/module_util/module_convertor') },
      { find: '@/util_files', replacement: path.resolve(__dirname, './src/framework/module_util/module_files') },
      { find: '@/util_dates', replacement: path.resolve(__dirname, './src/framework/module_util/module_dates') },
      { find: '@/util_excels', replacement: path.resolve(__dirname, './src/framework/module_util/module_excel') },
      { find: '@/util_tools', replacement: path.resolve(__dirname, './src/framework/module_util/module_tools') },
      { find: '@/util_options_std', replacement: path.resolve(__dirname, './src/framework/module_util/module_options_std') },
      { find: '@/util', replacement: path.resolve(__dirname, './src/framework/module_util') },

      // ─── PERFORMANCE ────────────────────────────────────────
      { find: '@/performance', replacement: path.resolve(__dirname, './src/framework/module_performance') },

      // ─── FRAMEWORK (پیش از @ قرار دارد) ─────────────────────
      { find: '@/framework', replacement: path.resolve(__dirname, './src/framework') },

      // ─── FALLBACK (همیشه آخرین مورد) ────────────────────────
      { find: '@', replacement: path.resolve(__dirname, './src') },
    ]
  }
});
