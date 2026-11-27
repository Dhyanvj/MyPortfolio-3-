import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { education, identity, projects } from '../src/content.mjs';

for (const dir of ['src','scripts','public','tests']) {
  for (const file of readdirSync(dir).filter(name => /\.m?js$/.test(name))) {
    execFileSync(process.execPath, ['--check', join(dir,file)]);
  }
}
for (const name of ['index.html','thank-you.html']) {
  const html = readFileSync('dist/' + name,'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate ID in ' + name);
  for (const [, path] of html.matchAll(/(?:href|src|data-src)="(?!https?:|mailto:)([^"]+)"/g)) {
    if (path.startsWith('#')) assert(ids.includes(path.slice(1)), 'Missing anchor ' + path);
    else {
      const local = decodeURIComponent(path.split('#')[0]);
      assert(existsSync('dist' + local), 'Missing built asset ' + path);
    }
  }
  for (const [, candidates] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const item of candidates.split(',')) {
      assert(existsSync('dist' + item.trim().split(' ')[0]), 'Missing image candidate ' + item);
    }
  }
}
const originals = [...projects.map(p => p.image.file), ...education.filter(d => d.image).map(d => d.image.file), 'Portfolio.jpg', identity.cv.slice(1)];
for (const file of originals.filter(existsSync)) {
  assert(readFileSync(file).equals(readFileSync('dist/'+file)), 'Original changed in build: ' + file);
}
console.log('JavaScript syntax, generated documents, anchors, image candidates and original downloads verified.');
