import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"
import { fileURLToPath } from "node:url"

const a2uiWebCore = (path: string) =>
  fileURLToPath(
    new URL(
      `./node_modules/@a2ui/react/node_modules/@a2ui/web_core/${path}`,
      import.meta.url
    )
  )

export default defineConfig({
  plugins: [react()],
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
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.{test,spec}.{ts,tsx}"],
    exclude: ["tests/visual/**", "node_modules/**"],
  },
})
