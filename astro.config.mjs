// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
export default defineConfig({
  output: 'static',

  // Para desplegar en una subruta, ejecutar SHOP_BASE=/shop/ npm run build
  base: process.env.SHOP_BASE || '/',

  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
  adapter: vercel()
});