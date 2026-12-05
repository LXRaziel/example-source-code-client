// Vite plugin: checks the license and version in Node when the dev server or a
// build starts (the browser cannot call the LXRaziel API across origins), hands
// the result to the page as __APP_STATUS__, and puts the per IP rate limit and
// the license gate in front of the dev and preview servers.

import type { Plugin } from 'vite';
import { loadConfig } from '../config/env.ts';
import { perIpLimit } from '../http/rateLimit.ts';
import { requireLicense } from '../http/requireLicense.ts';
import { createStatus } from '../status.ts';
import { currentVersion } from '../version/current.ts';

export function lxrazielPlugin(env: NodeJS.ProcessEnv = process.env): Plugin {
  const config = loadConfig(env);
  const current = currentVersion();
  const status = createStatus(config, current);
  const guard = [perIpLimit(config.rateLimitPerMinute), requireLicense(status.license)];
  return {
    name: 'lxraziel',
    async config() {
      const [license, update] = await Promise.all([status.license.get(), status.version.get()]);
      console.info(`License: ${license.message}`);
      console.info(update ? update.message : 'Version check not available.');
      if (update?.updateAvailable) console.info('Run "npm run update" to update the source code, then restart.');
      return {
        server: { port: config.port },
        preview: { port: config.port },
        define: { __APP_STATUS__: JSON.stringify({ version: current, license, update }) },
      };
    },
    configureServer(server) {
      for (const m of guard) server.middlewares.use(m);
    },
    configurePreviewServer(server) {
      for (const m of guard) server.middlewares.use(m);
    },
  };
}
