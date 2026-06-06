import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "content",
      filename: "remoteEntry.js",
      exposes: {
        "./Content": "./src/Content.jsx",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 9002,
    cors: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
  build: {
    target: "esnext",
  },
});
