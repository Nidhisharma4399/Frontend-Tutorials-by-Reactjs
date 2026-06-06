import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

// detect environment
const isDev = process.env.NODE_ENV !== "production";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "container",
      remotes: {
        header: isDev
          ? "http://localhost:9001/remoteEntry.js"
          : "http://localhost:9001/assets/remoteEntry.js",
        content: isDev
          ? "http://localhost:9002/remoteEntry.js"
          : "http://localhost:9002/assets/remoteEntry.js",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 9000,
  },
  build: {
    target: "esnext",
  },
});
