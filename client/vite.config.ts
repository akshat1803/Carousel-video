import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      "/videos": "http://localhost:5000",
      "/api": "http://localhost:5000",
    },
  },
});
