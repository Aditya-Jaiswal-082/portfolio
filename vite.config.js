import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// "npm run build" makes the normal site in dist/.
// "npm run build:single" makes one HTML file that opens with a double click.
export default defineConfig(({ mode }) => {
  const single = mode === "single" || mode === "preview-page";
  return {
    plugins: [react(), ...(single ? [viteSingleFile()] : [])],
    build: single ? { outDir: `dist-${mode}`, copyPublicDir: false } : {},
  };
});
