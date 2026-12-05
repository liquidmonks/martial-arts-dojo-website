// Usage: WP_API_BASE_URL=https://cms.example.com/wp-json npm run config:wp
import { readFileSync, writeFileSync } from 'node:fs';

const url = (process.env.WP_API_BASE_URL ?? '').trim();
if (url && !/^https?:\/\/[^\s'"`\\]+$/.test(url)) {
  console.error(`WP_API_BASE_URL must be an http(s) URL, got: ${url}`);
  process.exit(1);
}
const file = new URL('../src/environments/environment.ts', import.meta.url);
const next = readFileSync(file, 'utf8').replace(/wpApiBaseUrl: '[^']*'/, `wpApiBaseUrl: '${url}'`);
writeFileSync(file, next);
console.log(url ? `wpApiBaseUrl set to ${url}` : 'wpApiBaseUrl cleared (sample content mode)');
