import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Production-grade build configuration:
// - esbuild minification (fast + small output) for JS
// - CSS minification enabled by default in build
// - manual vendor chunk so React/Router are cached separately from app code
export default defineConfig({
  plugins: [react()],
  build: {
    minify: true,
    cssMinify: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (
              id.includes("react-router-dom") ||
              id.includes("react-dom") ||
              id.includes("/react/")
            ) {
              return "vendor";
            }
          }
        },
      },
    },
  },
});
