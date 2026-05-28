import { mkdirSync, writeFileSync, copyFileSync, readdirSync, rmSync, readFileSync } from 'fs';
import { cpSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DEPLOY = join(ROOT, '..', 'unclause-deploy'); // outside the git repo — no git check

try { rmSync(DEPLOY, { recursive: true, force: true }); } catch {}

// Static files
cpSync(join(ROOT, 'dist'), join(DEPLOY, 'dist'), { recursive: true });

// API functions
mkdirSync(join(DEPLOY, 'api'), { recursive: true });
const apiFiles = readdirSync(join(ROOT, 'api')).filter(f => f.endsWith('.js'));
for (const file of apiFiles) {
  copyFileSync(join(ROOT, 'api', file), join(DEPLOY, 'api', file));
}

// vercel.json — skip build, serve from dist
writeFileSync(join(DEPLOY, 'vercel.json'), JSON.stringify({
  buildCommand: null,
  outputDirectory: 'dist',
  framework: null,
  rewrites: [{ source: '/(.*)', destination: '/index.html' }],
}, null, 2));

// package.json — ESM for API functions
writeFileSync(join(DEPLOY, 'package.json'), JSON.stringify({ type: 'module', private: true }, null, 2));

// .vercel/project.json — link to the existing Vercel project
const projectJson = readFileSync(join(ROOT, '.vercel', 'project.json'), 'utf-8');
mkdirSync(join(DEPLOY, '.vercel'), { recursive: true });
writeFileSync(join(DEPLOY, '.vercel', 'project.json'), projectJson);

console.log(`\n✓ ${apiFiles.length} API functions + static files ready`);
console.log(`\nNow run:`);
console.log(`  cd "${DEPLOY}"`);
console.log(`  vercel --prod`);
