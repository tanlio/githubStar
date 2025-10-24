import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import buildZip from "./rollup-plugin-build-zip";

import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const [_, itemName] = process.env.npm_lifecycle_event.split(":");

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), buildZip()],
  envDir: "src/env",
  server: {
    host: "0.0.0.0",
  },
  build: {
    outDir: `../../dist/${itemName}`,
    emptyOutDir: true
  },
  resolve: {
    alias: {
      "@components": resolve(__dirname, "../../components"),
      "@slice": "/src/store/slice",
      "@item": "/src",
      "@request": resolve(__dirname, "../../request"),
    },
  },
});
