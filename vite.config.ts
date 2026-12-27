import { defineConfig } from "vite"
import { devtools } from "@tanstack/devtools-vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { publishedProjects } from "./src/content/projects"

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    tailwindcss(),
    tanstackStart({
      pages: publishedProjects.map(({ slug }) => ({
        path: `/projects/${slug}`,
      })),
      prerender: {
        enabled: true,
        autoSubfolderIndex: true,
        autoStaticPathsDiscovery: true,
        crawlLinks: true,
        // Skip built assets and file downloads (e.g. screenshot links, PDFs):
        // the crawler reads responses as text and would corrupt binary files.
        filter: ({ path }) => {
          const clean = path.split(/[?#]/)[0]
          return !clean.startsWith("/assets/") && !/\.[a-z0-9]+$/i.test(clean)
        },
        failOnError: true,
      },
    }),
    viteReact(),
  ],
})

export default config
