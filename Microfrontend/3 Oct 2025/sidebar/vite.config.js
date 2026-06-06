// sidebar/vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "sidebar",
      filename: "remoteEntry.js",
      exposes: {
        "./Sidebar": "./src/Sidebar.jsx",
      },
      shared: ["react", "react-dom"],
      dev: true,          // 👈 enable dev mode for HMR
    }),
  ],
  server: {
    port: 3002,
  },
  build: {
    target: "esnext",
  },
  publicDir: false,      // 👈 ensures remoteEntry.js is served in dev
});

