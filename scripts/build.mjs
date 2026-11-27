import { cp, copyFile, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { education, identity, projects } from '../src/content.mjs';
import { renderPage } from '../src/layout.mjs';
import { renderStaticGlobe } from '../src/scene.mjs';
import { renderSocialImage } from './social-image.mjs';
import { prepareImages } from './images.mjs';

export async function build() {
  await mkdir('dist/fonts', { recursive: true });
  await cp('public', 'dist', { recursive: true });
  const originals = ['Portfolio.jpg', identity.cv.slice(1), ...projects.map(p => p.image.file),
    ...education.filter(d => d.image).map(d => d.image.file)];
  for (const file of originals) {
    if (existsSync(file)) await copyFile(file, 'dist/' + file);
    else console.warn('Missing source asset: ' + file);
  }
  const fonts = [
    ['fraunces', '400-normal', 'fraunces-normal'], ['fraunces', '400-italic', 'fraunces-italic'],
    ['geist', '400-normal', 'geist-normal'], ['geist', '600-normal', 'geist-semibold']
  ];
  for (const [family, style, name] of fonts) {
    await copyFile('node_modules/@fontsource/' + family + '/files/' + family + '-latin-' + style + '.woff2', 'dist/fonts/' + name + '.woff2');
    await copyFile('node_modules/@fontsource/' + family + '/LICENSE', 'dist/fonts/' + family + '-LICENSE.txt');
  }
  await prepareImages('dist/media');
  const globe = renderStaticGlobe();
  await writeFile('dist/route-globe.svg', globe);
  await renderSocialImage(globe);
  await writeFile('dist/index.html', renderPage(true));
  await writeFile('dist/thank-you.html', renderPage(false));
  console.log('Built portfolio and thank-you page in dist/.');
}
if (import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await build();
