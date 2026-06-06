import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "header", // 👈 change accordingly: header, sidebar, content, footer
      filename: "remoteEntry.js",
      exposes: {
        "./Header": "./src/Header.jsx", // 👈 change for each app
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 3001, // 👈 change per app: 3001, 3002, 3003, 3004
  },
  build: {
    target: "esnext",
    cssCodeSplit: false,
  },
});
