import { resolve } from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
import type { Plugin } from "vite";

/**
 * Content Security Policy für den Produktions-Build. GitHub Pages kann keine
 * HTTP-Header setzen, deshalb als <meta>-Tag. Nur im Build: der Dev-Server
 * braucht Inline-Skripte für Hot Reload.
 * - connect-src: EmailJS-API für das Kontaktformular
 * - style-src 'unsafe-inline': react-hot-toast setzt Styles zur Laufzeit,
 *   außerdem nutzen React-Komponenten style-Attribute
 */
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'self' https://api.emailjs.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = (): Plugin => ({
  name: "security-meta-tags",
  apply: "build",
  transformIndexHtml: () => [
    {
      tag: "meta",
      attrs: {
        "http-equiv": "Content-Security-Policy",
        content: CONTENT_SECURITY_POLICY,
      },
      injectTo: "head-prepend",
    },
    {
      tag: "meta",
      attrs: { name: "referrer", content: "strict-origin-when-cross-origin" },
      injectTo: "head-prepend",
    },
  ],
});

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  plugins: [
    react(),
    securityHeaders(),
    ViteImageOptimizer({
      // Raster images only: SVGs would require the optional svgo dependency
      test: /\.(jpe?g|png|gif|tiff|webp|avif)$/i,
      png: {
        quality: 70,
      },
      jpeg: {
        quality: 70,
      },
      jpg: {
        quality: 70,
      },
      webp: {
        lossless: false,
        quality: 75,
      },
      avif: {
        lossless: false,
        quality: 70,
      },
    }),
  ],
  build: {
    rollupOptions: {
      external: [],
      // Zwei Seiten: Startseite und Datenschutzerklärung
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        datenschutz: resolve(import.meta.dirname, "datenschutz/index.html"),
      },
    },
  },
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "src"),
    },
  },
  define: {
    "import.meta.env.VITE_SERVICE_ID": JSON.stringify(
      process.env.VITE_SERVICE_ID,
    ),
    "import.meta.env.VITE_TEMPLATE_ID": JSON.stringify(
      process.env.VITE_TEMPLATE_ID,
    ),
    "import.meta.env.VITE_OPTIONS": JSON.stringify(process.env.VITE_OPTIONS),
  },
});
