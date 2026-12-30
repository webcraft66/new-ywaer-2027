import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // WhatsApp and social link previews need an absolute image URL.
  // On Vercel the production domain is picked up automatically.
  const site = (
    env.VITE_SITE_URL ||
    (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
  ).replace(/\/$/, '');

  return {
    plugins: [
      react(),
      {
        name: 'absolute-og-urls',
        transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', site),
      },
    ],
  };
});
