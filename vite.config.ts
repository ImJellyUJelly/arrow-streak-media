import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { serviceMetadata } from "./src/lib/services";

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
        const { mkdir, readFile, writeFile } = await import("node:fs/promises");
        const html = await readFile(path.join(dir, "index.html"), "utf8");
        for (const route of ["calendar", "services", "services/event-photography", "albums", "about", "contact"]) {
          const folder = path.join(dir, route);
          const metadata = serviceMetadata[route as keyof typeof serviceMetadata];
          const page = metadata
            ? html
              .replace(/<title>[^<]*<\/title>/, `<title>${metadata.title}</title>`)
              .replace(/(<meta name="description" content=")[^"]*/, `$1${metadata.description}`)
              .replace(/(<meta property="og:title" content=")[^"]*/, `$1${metadata.title}`)
              .replace(/(<meta property="og:description" content=")[^"]*/, `$1${metadata.description}`)
            : html;
          await mkdir(folder, { recursive: true });
          await writeFile(path.join(folder, "index.html"), page);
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
