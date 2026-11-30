import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  root: fileURLToPath(new URL(".", import.meta.url)),
  // "/" per luppol.it; "/luppol/" per l'indirizzo di prova buonpastore.github.io/luppol/
  base: process.env.LUPPOL_BASE || "/",
  plugins: [react()],
  build: { outDir: fileURLToPath(new URL("../dist", import.meta.url)), emptyOutDir: true },
  server: { fs: { allow: [fileURLToPath(new URL("..", import.meta.url))] } },
});
