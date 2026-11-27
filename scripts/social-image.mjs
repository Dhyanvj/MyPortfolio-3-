import { existsSync } from 'node:fs';
import sharp from 'sharp';
import { identity } from '../src/content.mjs';

const xml = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');

export async function renderSocialImage(globe) {
  const [last, ...other] = identity.name.split(' ').reverse();
  const art = globe.replace('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 460" fill="none">',
    '<svg x="600" y="95" width="546" height="465" viewBox="0 0 540 460" fill="none"><circle cx="269" cy="230" r="182" fill="#2d3457" stroke="#8589b9"/>');
  const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#faf9f6"/><path d="M60 140h48" stroke="#484090" stroke-width="3"/>
    <text x="124" y="146" fill="#484090" font-family="sans-serif" font-size="21" letter-spacing="3">${xml(identity.role.toUpperCase())}</text>
    <text x="55" y="273" font-family="serif" font-size="87" letter-spacing="-6" fill="#1d2031">${xml(other.reverse().join(' '))}</text>
    <text x="55" y="362" font-family="serif" font-style="italic" font-size="94" letter-spacing="-6" fill="#484090">${xml(last)}.</text>
    <text x="61" y="433" font-family="sans-serif" font-size="24" fill="#464955">${xml(identity.location)}</text>
    <rect x="600" y="64" width="546" height="504" rx="13" fill="#171c32"/>${art}
    <text x="628" y="105" font-family="monospace" font-size="15" letter-spacing="2" fill="#e5e1f7">TRIPMATE</text>
    <text x="1118" y="105" text-anchor="end" font-family="monospace" font-size="15" letter-spacing="2" fill="#e5e1f7">ROUTE STUDY</text></svg>`;
  const picture = 'dist/media/portrait-220.webp';
  const layers = [];
  if (existsSync('Portfolio.jpg') && existsSync(picture)) {
    const print = await sharp(picture).resize(130,142).extend({ top:6,left:6,right:6,bottom:15,background:'#fffefa' })
      .rotate(-6,{ background:'#0000' }).png().toBuffer();
    layers.push({input:print,left:564,top:392});
  }
  await sharp(Buffer.from(card)).composite(layers).jpeg({quality:87,mozjpeg:true}).toFile('dist/media/social-preview.jpg');
}
