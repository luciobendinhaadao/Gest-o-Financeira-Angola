import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Caminhos relativos para carregar os ficheiros também no GitHub Pages.
  base: "./"
});
