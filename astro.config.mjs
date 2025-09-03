// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://astro.build/config
export default defineConfig({
  vite: {
    server: {
      allowedHosts: [
        "localhost",
        "127.0.0.1",
        "0.0.0.0",
        "::1",
        ".tunnelmole.net",
      ],
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
  },
  integrations: [tailwind()],
  // Configuración de seguridad para permitir recursos externos
  security: {
    checkOrigin: false,
  },
});
