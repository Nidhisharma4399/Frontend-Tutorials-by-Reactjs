// header/vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "header",
      filename: "remoteEntry.js",
      exposes: {
        "./Header": "./src/Header.jsx",
      }, 
      shared: ["react", "react-dom"],
      // 👇 enable federation in dev mode
      dev: true,
    }),
  ],
  server: {
    port: 3001,
  },
  build: {
    target: "esnext",
  },
});

