import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: process.env.BASE_PATH,
  build: {
    sourcemap: true,
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter((dep) => !dep.includes("three-")),
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("preload-helper")) return "vite";
          if (!id.includes("node_modules")) return;

          if (
            id.includes("node_modules/three/") ||
            id.includes("node_modules/three-stdlib/") ||
            id.includes("node_modules/@react-three/") ||
            id.includes("node_modules/react-reconciler/") ||
            id.includes("node_modules/use-sync-external-store/")
          ) {
            return "three";
          }

          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/") ||
            id.includes("node_modules/scheduler/")
          ) {
            return "react";
          }

          if (id.includes("node_modules/gsap/ScrollTrigger")) {
            return "gsap-scroll";
          }

          if (
            id.includes("node_modules/gsap/") ||
            id.includes("node_modules/@gsap/")
          ) {
            return "gsap";
          }

          if (id.includes("node_modules/react-icons/")) {
            return "icons";
          }

          if (id.includes("node_modules/@emailjs/")) {
            return "emailjs";
          }
        },
      },
    },
  },
})
