// Starts the built SSR server and checks every page renders real content on the server.
import { spawn } from 'node:child_process';

const PORT = process.env.SMOKE_PORT ?? '4173';
const pages = {
  '/about': 'Welcome to Northside Budokan',
  '/classes': 'Beginner Aikido',
  '/donate': 'Support the Dojo',
  '/instructors': 'Hana Mori',
  '/news-events': 'New beginner series',
  '/resources': 'Dojo etiquette',
  '/seminars': 'Winter Intensive',
  '/storefront': 'Oak Bokken',
  '/visit': 'Training hours',
  '/': 'Welcome to Northside Budokan',
  '/no-such-page': 'Welcome to Northside Budokan',
};

const server = spawn('node', ['dist/dojo-website/server/server.mjs'], { env: { ...process.env, PORT }, stdio: 'inherit' });
let failures = 0;

try {
  for (let i = 0; ; i++) {
    try { await fetch(`http://127.0.0.1:${PORT}/about`); break; } catch { if (i > 50) throw new Error('server did not start'); await new Promise((r) => setTimeout(r, 200)); }
  }
  for (const [path, expected] of Object.entries(pages)) {
    const res = await fetch(`http://127.0.0.1:${PORT}${path}`);
    const html = await res.text();
    const ok = res.ok && html.includes(expected) && html.includes('<app-root');
    console.log(`${ok ? 'PASS' : 'FAIL'} ${path} -> ${res.status}`);
    if (!ok) failures++;
  }
} catch (e) {
  console.error(e);
  failures++;
} finally {
  server.kill();
}
process.exit(failures ? 1 : 0);
