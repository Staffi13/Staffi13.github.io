import {defineConfig} from 'astro/config';
import tailwind from '@tailwindcss/vite';
import {existsSync} from 'node:fs';
if (existsSync('.env')) process.loadEnvFile();
const site = new URL(process.env.SITE_URL || (process.argv.includes('build') ? 'https://norsia.pages.dev' : process.env.CF_PAGES_URL || 'http://localhost:4321'));
if(site.href !== site.origin+'/' || (site.protocol !== 'https:' && !['localhost','127.0.0.1'].includes(site.hostname)))
  throw new Error('SITE_URL must be an HTTPS origin or local preview URL');
export default defineConfig({
  site:site.origin, output:'static', trailingSlash:'always',
  devToolbar:{enabled:false}, vite:{plugins:[tailwind()]},
  build:{inlineStylesheets:'auto'}
});
