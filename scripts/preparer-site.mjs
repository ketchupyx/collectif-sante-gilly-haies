// Prépare un dossier statique pour un hébergement HTTPS sans toucher aux sources.
import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const target = join(root, 'dist');
const site = new URL(process.argv[2]);
if (site.protocol !== 'https:' || site.search || site.hash || site.username || site.password) {
  throw new Error('Indiquez une URL HTTPS sans identifiants, paramètres ni fragment.');
}
if (!site.pathname.endsWith('/')) site.pathname += '/';
const base = 'https://ketchupyx.github.io/collectif-sante-gilly-haies/';
const publicFiles = ['index.html', 'jobs.html', 'sitemap.xml'];
const files = await Promise.all(publicFiles.map(async name => {
  const source = await readFile(join(root, name), 'utf8');
  if (!source.includes(base)) throw new Error('Adresse source introuvable dans ' + name);
  return [name, source.replaceAll(base, site.href)];
}));

// Ne jamais écraser une publication existante ni y laisser des fichiers obsolètes.
await mkdir(target);
for (const [name, data] of files) await writeFile(join(target, name), data);
await cp(join(root, 'assets'), join(target, 'assets'), {
  recursive: true,
  filter: path => !path.endsWith('consultation.webp')
});
if (site.pathname === '/') {
  await writeFile(join(target, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: ' + site.href + 'sitemap.xml\n');
}
console.log('Version prête dans dist pour ' + site.href);
