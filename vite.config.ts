import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? (process.env.GITHUB_ACTIONS ? '/PELAGOS/' : '/'),
  plugins: [react(), {
    name: 'pelagos-offline-shell',
    apply: 'build',
    writeBundle({ dir }, bundle) {
      if (!dir) throw new Error('Missing build directory');
      const fontLicenses = ['@fontsource-variable/dm-sans', '@fontsource/instrument-serif']
        .map((font) => readFileSync(resolve('node_modules', font, 'LICENSE'), 'utf8'));
      writeFileSync(resolve(dir, 'font-licenses.txt'), fontLicenses.join('\n\n'));
      const assets = Object.keys(bundle).filter((name) =>
        /\.(js|css|woff2|webp)$|\/manifest-[^/]+\.json$/.test(name) && !/lesson-D\d{2}-/.test(name)).sort();
      const hash = createHash('sha256');
      const template = readFileSync('public/sw.js', 'utf8');
      hash.update(template);
      for (const name of ['index.html', 'manifest.webmanifest', 'offline-fallback.html', 'favicon.svg', 'pelagos-192.png', 'pelagos-512.png', ...assets]) {
        hash.update(name).update(readFileSync(resolve(dir, name)));
      }
      writeFileSync(resolve(dir, 'sw.js'), template
        .replace('__SHELL_REVISION__', hash.digest('hex').slice(0, 16))
        .replace('/*BUILD_ASSETS*/[]', JSON.stringify(assets)));
    },
  }],
  appType: 'spa',
  build: {
    target: 'es2022',
    sourcemap: true,
    modulePreload: {
      // Lesson records are requested when an academic route needs the registry,
      // not by the landing shell. This keeps the initial navigation light while
      // preserving synchronous content access after the registry is loaded.
      resolveDependencies(_filename, dependencies) {
        return dependencies.filter((dependency) => !/lesson-D\d{2}-/.test(dependency));
      },
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/katex/')) return 'katex';
          const lessonMatch = id.match(/content[\\/]lessons[\\/](D\d{2})-/);
          if (lessonMatch && !id.includes('?url')) return `lesson-${lessonMatch[1]}`;
          return undefined;
        },
      },
    },
  },
});
