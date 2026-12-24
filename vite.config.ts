/// <reference types="vitest" />
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/three/") || id.includes("node_modules/three-stdlib/")) {
            return "three";
          }
          if (id.includes("@react-three/rapier") || id.includes("@dimforge/rapier")) {
            return "rapier";
          }
          if (id.includes("@react-three/") || id.includes("postprocessing")) {
            return "r3f";
          }
          if (id.includes("node_modules/gsap/") || id.includes("@gsap/")) {
            return "gsap";
          }
          if (id.includes("node_modules/react/") || id.includes("node_modules/react-dom/")) {
            return "react";
          }
        },
      },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.ts",
  },
});
