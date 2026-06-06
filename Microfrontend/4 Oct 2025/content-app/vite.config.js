import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "content", // 👈 change accordingly: header, sidebar, content, footer
      filename: "remoteEntry.js",
      exposes: {
         "./Content": "./src/Content.jsx", // 👈 change for each app
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 3003, // 👈 change per app: 3001, 3002, 3003, 3004
  },
  build: {
    target: "esnext",
    cssCodeSplit: false,
  },
});
