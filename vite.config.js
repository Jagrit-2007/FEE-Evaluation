import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

// Single base path setting (change to '/FEE-Evaluation/' for GitHub Pages project deploy)
const BASE_PATH = '/';

function spaFallbackBasePlugin(base) {
  return {
    name: 'spa-fallback-base',
    writeBundle(options) {
      const outDir = options.dir || 'dist';
      const fallbackPath = path.resolve(outDir, '404.html');
      if (fs.existsSync(fallbackPath)) {
        const content = fs.readFileSync(fallbackPath, 'utf-8');
        fs.writeFileSync(fallbackPath, content.replaceAll('__VITE_BASE__', base));
      }
    },
  };
}

export default defineConfig({
  base: BASE_PATH,
  plugins: [react(), spaFallbackBasePlugin(BASE_PATH)],
});
