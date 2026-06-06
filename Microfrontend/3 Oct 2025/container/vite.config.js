import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "container",
     remotes: {
        header: "http://localhost:3001/remoteEntry.js",
        sidebar: "http://localhost:3002/remoteEntry.js",
        content: "http://localhost:3003/remoteEntry.js",
        footer: "http://localhost:3004/remoteEntry.js",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 3000,
  },
  build: {
    target: "esnext",
  },
});
