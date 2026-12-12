import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  // GitHub Pages project sites need /<repo>/; local/dev and custom domains use /
  const rawBase = process.env.BASE_PATH || '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

  return {
    base,
    root: path.resolve(__dirname, 'client'),
    publicDir: path.resolve(__dirname, 'client/public'),
    build: {
      outDir: path.resolve(__dirname, 'dist'),
      emptyOutDir: true,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              { name: 'vendor-react', test: /[\\/]node_modules[\\/](react|react-dom|react-router-dom)[\\/]/ },
              { name: 'vendor-gsap', test: /[\\/]node_modules[\\/](gsap|@gsap|lenis)[\\/]/ },
              { name: 'vendor-radix', test: /[\\/]node_modules[\\/]@radix-ui[\\/]/ },
            ],
          },
        },
      },
    },
    plugins: [
      react(),
      tailwindcss(),
      // Preload primary Latin typography (.woff2 only: Instrument Serif 400 normal & Inter Tight variable normal)
      {
        name: 'preload-primary-fonts',
        apply: 'build',
        transformIndexHtml(html, ctx) {
          if (!ctx.bundle) {
            return html;
          }
          const preloadTargets = Object.keys(ctx.bundle).filter(
            (fileName) =>
              fileName.endsWith('.woff2') &&
              (fileName.includes('instrument-serif-latin-400-normal') ||
                fileName.includes('inter-tight-latin-wght-normal'))
          );
          if (preloadTargets.length === 0) {
            return html;
          }
          const tags = preloadTargets.map((fileName) => ({
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'font',
              type: 'font/woff2',
              crossorigin: 'anonymous',
              href: `${base}${fileName}`,
            },
            injectTo: 'head' as const,
          }));
          return {html, tags};
        },
      },
      // Copies client/src/assets into dist/src/assets so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'client/src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'client'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify - file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
