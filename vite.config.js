import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { siteConfig } from './src/config.js';

// Thay %SITE_URL% trong index.html bằng địa chỉ web thật (cho ảnh xem trước khi chia sẻ link)
const siteUrlInHtml = () => ({
  name: 'site-url-in-html',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteConfig.siteUrl),
});

export default defineConfig({
  plugins: [react(), siteUrlInHtml()],
  base: './', // để ảnh/JS tải đúng khi web nằm ở thư mục con trên GitHub Pages
  server: {
    port: 3000,
    open: false,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
});
