import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { getPageMetadata, pageMetadata } from "./src/lib/page-metadata";

function setPageMetadata(html: string, pathname: string) {
  const { title, description } = getPageMetadata(pathname);

  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${description}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${description}`);
}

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
      transformIndexHtml: (html: string) => setPageMetadata(html, "/"),
      // GitHub Pages needs a physical entry point for each BrowserRouter path.
      async writeBundle({ dir }: { dir?: string }) {
        if (!dir) return;
        const { mkdir, readFile, writeFile } = await import("node:fs/promises");
        const html = await readFile(path.join(dir, "index.html"), "utf8");
        for (const route of Object.keys(pageMetadata)) {
          if (route === "/") continue;

          const folder = path.join(dir, route.slice(1));
          await mkdir(folder, { recursive: true });
          await writeFile(path.join(folder, "index.html"), setPageMetadata(html, route));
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
