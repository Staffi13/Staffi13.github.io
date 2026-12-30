import type {APIRoute} from 'astro';
import {routes as declared} from '../site';
const files = Object.keys(import.meta.glob('./**/*.astro'));
const routes = declared.filter(route => files.includes('.'+route+'index.astro') || files.includes('.'+route.slice(0,-1)+'.astro'));
if (routes.length !== declared.length) throw new Error('Missing page in src/pages for sitemap');
export const GET:APIRoute=({site})=> new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(path=>'<url><loc>'+new URL(path,site).href+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}});
