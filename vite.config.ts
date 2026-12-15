import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: "/",
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    {
      name: "github-pages-routes",
      apply: "build" as const,
      // GitHub Pages needs a physical entry point for each BrowserRouter path.
      async writeBundle({ dir }: { dir?: string }) {
        if (!dir) return;
        const { copyFile, mkdir } = await import("node:fs/promises");
        for (const route of ["calendar", "services", "albums", "about", "contact"]) {
          const folder = path.join(dir, route);
          await mkdir(folder, { recursive: true });
          await copyFile(path.join(dir, "index.html"), path.join(folder, "index.html"));
        }
      },
    },
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"],
  },
}));
