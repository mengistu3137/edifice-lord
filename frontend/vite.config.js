import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

const currentDir = import.meta.dirname;

const caseInsensitiveUiPlugin = {
  name: "case-insensitive-ui",
  resolveId(source, importer) {
    const match = source.match(
      /^(.*\/components\/ui\/|\.\.\/ui\/|\.\/)([a-z])([a-zA-Z0-9]+)(\.jsx)?$/,
    );
    if (match) {
      const prefix = match[1];
      const capitalized = match[2].toUpperCase() + match[3];
      const ext = match[4] || (source.endsWith(".jsx") ? ".jsx" : "");
      return this.resolve(`${prefix}${capitalized}${ext}`, importer, {
        skipSelf: true,
      });
    }
    return null;
  },
};

const LAUNCH_URL = "/login?source=pwa";

export default defineConfig({
  resolve: {
    alias: {
      "@/components/ui/button.jsx": resolve(
        currentDir,
        "src/components/ui/Button.jsx",
      ),
      "@/components/ui/button": resolve(
        currentDir,
        "src/components/ui/Button.jsx",
      ),
      "@/components/ui/card.jsx": resolve(
        currentDir,
        "src/components/ui/Card.jsx",
      ),
      "@/components/ui/card": resolve(currentDir, "src/components/ui/Card.jsx"),
      "@/components/ui/select.jsx": resolve(
        currentDir,
        "src/components/ui/Select.jsx",
      ),
      "@/components/ui/select": resolve(
        currentDir,
        "src/components/ui/Select.jsx",
      ),
      "@/components/ui/badge.jsx": resolve(
        currentDir,
        "src/components/ui/Badge.jsx",
      ),
      "@/components/ui/badge": resolve(
        currentDir,
        "src/components/ui/Badge.jsx",
      ),
      "@/components/ui/input.jsx": resolve(
        currentDir,
        "src/components/ui/Input.jsx",
      ),
      "@/components/ui/input": resolve(
        currentDir,
        "src/components/ui/Input.jsx",
      ),
      "@/components/ui/table.jsx": resolve(
        currentDir,
        "src/components/ui/Table.jsx",
      ),
      "@/components/ui/table": resolve(
        currentDir,
        "src/components/ui/Table.jsx",
      ),
      "@/components/ui/skeleton.jsx": resolve(
        currentDir,
        "src/components/ui/Skeleton.jsx",
      ),
      "@/components/ui/skeleton": resolve(
        currentDir,
        "src/components/ui/Skeleton.jsx",
      ),

      "@": resolve(currentDir, "src"),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
    allowedHosts: true,
  },
  plugins: [
    react(),
    caseInsensitiveUiPlugin,
    tailwindcss(),
    VitePWA({
      registerType: "prompt",
      injectRegister: null,
      manifestFilename: "manifest.json",
      devOptions: { enabled: false },

      includeAssets: [
        "icons/favicon-16x16.png",
        "icons/favicon-32x32.png",
        "icons/favicon-48x48.png",
        "icons/apple-touch-icon.png",
        "offline.html",
      ],

      manifest: {
        id: "/",
        name: "Beekan Bakery Bakery Management",
        short_name: "Beekan Bakery",
        description: "Bakery Production and Branch Sales Management System",
        theme_color: "#1e5bff",
        background_color: "#ffffff",
        display: "standalone",
        display_override: ["standalone", "minimal-ui"],
        start_url: LAUNCH_URL,
        scope: "/",
        orientation: "portrait-primary",
        categories: ["business", "productivity", "utilities"],
        prefer_related_applications: false,
        icons: [
          {
            src: "/icons/icon-64x64.png",
            sizes: "64x64",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons/icon-128x128.png",
            sizes: "128x128",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons/icon-256x256.png",
            sizes: "256x256",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons/android-chrome-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons/android-chrome-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons/maskable-icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "maskable",
          },
          {
            src: "/icons/maskable-icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },

      workbox: {
        importScripts: ["/sw-notifications.js"],
        globPatterns: ["**/*.{js,css,html,svg,png,jpg,jpeg,json,woff2}"],
        navigateFallback: "/index.html",
          navigateFallbackDenylist: [
    /^\/api\//,
    /^\/offline\.html$/,
    /^\/sitemap\.xml$/,
    /^\/robots\.txt$/,
    /^\/google.*\.html$/,
  ],

        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        cleanupOutdatedCaches: true,
        skipWaiting: false,
        clientsClaim: true,

        // Security: Restrict caching strictly to static assets.
        // /api/* requests must NEVER be written to the service worker cache.
        runtimeCaching: [
          {
            urlPattern: ({ request }) =>
              ["style", "script", "worker", "image", "font"].includes(
                request.destination,
              ),
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "Beekan Bakery-assets",
              expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
        ],
      },
    }),
  ],
  build: {
    sourcemap: false,
    minify: "esbuild",
  },
});
