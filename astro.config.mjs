// @ts-check
import { defineConfig } from "astro/config";

// Static output for Render's free Static Site service.
// Each route builds to <route>/index.html so /challenge and /challenge/ both work.
export default defineConfig({
  output: "static",
  trailingSlash: "ignore",
  build: { format: "directory" },
});
