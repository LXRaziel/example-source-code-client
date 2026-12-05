// Vite config: React plus the LXRaziel license, version and rate limit plugin.

import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { lxrazielPlugin } from './node/vite/lxrazielPlugin.ts';

export default defineConfig(({ mode }) => ({
  plugins: [react(), lxrazielPlugin({ ...process.env, ...loadEnv(mode, process.cwd(), '') })],
}));
