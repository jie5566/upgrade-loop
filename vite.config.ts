import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Sub-path for GitHub Pages builds (set in .github/workflows/deploy-pages.yml); "/" locally
  base: process.env.VITE_BASE ?? "/",
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
});
