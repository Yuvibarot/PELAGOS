import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? (process.env.GITHUB_ACTIONS ? '/PELAGOS/' : '/'),
  plugins: [react()],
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
          if (lessonMatch) return `lesson-${lessonMatch[1]}`;
          if (id.includes('/src/data/assessmentCatalog')) return 'assessment-catalog';
          return undefined;
        },
      },
    },
  },
});
