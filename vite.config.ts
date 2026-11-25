import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// `npm run build`        -> dist/ (deploy anywhere, e.g. GitHub Pages)
// `npm run build:single` -> dist-single/index.html (one file, works by double-click, offline)
export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: mode === "single" ? [react(), viteSingleFile()] : [react()],
  build: mode === "single" ? { outDir: "dist-single", assetsInlineLimit: 100_000_000 } : { outDir: "dist" },
}));
