// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";

import vercel from "@astrojs/vercel";

import tailwindcss from "@tailwindcss/vite";

import clerk from "@clerk/astro";

// https://astro.build/config
export default defineConfig({
  output: "server",
  integrations: [react(), clerk()],
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()],
  },
});
