import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  server: {
    port: 3000,
  },
  plugins: [
    tsConfigPaths(),
    tanstackStart({
      customViteReactPlugin: true,
      prerender: {
        enabled: true,
        filter: ({ path }) => {
          return path.startsWith("/runbooks");
        },
        retryCount: 2,
        retryDelay: 1000,
        onSuccess: ({ page }) => {
          console.log(`Prerendered: ${page.path}`);
        },
      },
      pages: [
        {
          path: "/runbooks",
          prerender: { enabled: true, }
        }
      ]
    }),
    react(),

    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  define: {
    global: "globalThis",
  },
  assetsInclude: ["**/*.riv"],
  envDir: "../../",
});
