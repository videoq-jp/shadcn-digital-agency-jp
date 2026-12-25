import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { fileURLToPath, URL } from "node:url"
import { defineConfig } from "vite"
import { codexA2uiPlugin } from "./scripts/a2ui/plugin"

const a2uiWebCore = (path: string) =>
  fileURLToPath(
    new URL(
      `./node_modules/@a2ui/react/node_modules/@a2ui/web_core/${path}`,
      import.meta.url
    )
  )

export default defineConfig({
  plugins: [react(), tailwindcss(), codexA2uiPlugin()],
  resolve: {
    alias: [
      {
        find: "@",
        replacement: fileURLToPath(new URL("./src", import.meta.url)),
      },
      // @a2ui/react renders with its nested web_core; share that single copy.
      {
        find: /^@a2ui\/web_core$/,
        replacement: a2uiWebCore("src/index.js"),
      },
      {
        find: /^@a2ui\/web_core\/v1_0$/,
        replacement: a2uiWebCore("src/v1_0/index.js"),
      },
    ],
  },
})
