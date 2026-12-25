import fs from 'node:fs';
import path from 'node:path';

const buildDir = path.resolve(process.cwd(), 'build');
const indexHtml = path.join(buildDir, 'index.html');
const fallbackHtml = path.join(buildDir, '404.html');
const nojekyll = path.join(buildDir, '.nojekyll');

if (fs.existsSync(indexHtml)) {
  fs.copyFileSync(indexHtml, fallbackHtml);
}
fs.writeFileSync(nojekyll, '');
console.log('[postbuild] Created build/404.html and build/.nojekyll');
