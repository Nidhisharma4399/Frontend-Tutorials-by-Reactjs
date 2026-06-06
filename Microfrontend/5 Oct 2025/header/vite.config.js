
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
    }),
  ],
  server: {
    port: 9001, // or 9002 for content
    cors: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
    fs: {
      strict: false,
    },
  },

});
