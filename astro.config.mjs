import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://www.baekdukim.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
