import { camera, cities, cityPoints, createModel, palette, plate, project } from '../public/scene.js';

const axes = camera();
const format = value => Number(value.toFixed(1));
const pointAt = point => project(point, axes);

function trace(line) {
  let visible = false;
  return line.map(point => {
    const p = pointAt(point);
    if (p.z < .124) { visible = false; return ''; }
    const command = visible ? 'L' : 'M';
    visible = true;
    return command + format(p.x) + ' ' + format(p.y);
  }).join('');
}

function stipple(points, land) {
  const groups = Array.from({ length: land ? palette.land.length : 1 }, () => []);
  for (const point of points) {
    const p = pointAt(point);
    if (p.z < .124) continue;
    groups[land ? p.light : 0].push('M' + format(p.x) + ' ' + format(p.y) + 'h.01');
  }
  return groups.map((group, i) => `<path stroke="${land ? palette.land[i] : palette.water}" stroke-width="${land ? 1.68 : .86}" stroke-linecap="round" d="${group.join('')}"/>`).join('');
}

export function renderStaticGlobe() {
  const model = createModel();
  const dots = cityPoints.map(point => {
    const { x, y } = pointAt(point);
    return `<g transform="translate(${format(x)} ${format(y)})"><circle r="8" fill="${palette.terminal}" opacity=".13"/><circle r="5" fill="none" stroke="${palette.terminal}" stroke-width=".8"/><circle r="2.4" fill="${palette.terminal}"/></g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 460" fill="none">
    ${stipple(model.water, false)}
    <path stroke="${palette.grid}" stroke-opacity=".56" stroke-width=".62" d="${model.grid.map(trace).join('')}"/>
    ${stipple(model.land, true)}
    ${model.arcs.map((arc, i) => `<path d="${trace(arc)}" stroke="${i < 3 ? palette.route : palette.alternate}" stroke-width="${i < 3 ? 1.3 : 1}" />`).join('')}
    ${dots}
  </svg>`;
}

function backdrop() {
  return `<svg class="route-art-layer" aria-hidden="true" viewBox="0 0 540 460" fill="none">
    <defs>
      <radialGradient id="route-aura"><stop offset=".64" stop-color="#6572df" stop-opacity=".27"/><stop offset=".9" stop-color="#414eb0" stop-opacity=".13"/><stop offset="1" stop-color="#23294c" stop-opacity="0"/></radialGradient>
      <radialGradient id="route-surface" cx=".34" cy=".15" r=".91"><stop stop-color="#414679"/><stop offset=".26" stop-color="#313760"/><stop offset=".67" stop-color="#202746"/><stop offset=".94" stop-color="#10182f"/><stop offset="1" stop-color="#262d52"/></radialGradient>
      <linearGradient id="route-limb" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#c0c4fa"/><stop offset=".42" stop-color="#818bd9"/><stop offset=".77" stop-color="#333c61"/><stop offset="1" stop-color="#535c92"/></linearGradient>
    </defs>
    <circle cx="269" cy="230" r="223" fill="url(#route-aura)"/>
    <g stroke="#949bcc" opacity=".23" stroke-width=".65">
      <circle cx="269" cy="230" r="195" stroke-dasharray="1 9"/>
      <path d="M57 230h13m399 0h14M269 28v7m0 395v5"/>
      <path d="M22 67v7m-3.5-3.5h7M509 365v7m-3.5-3.5h7M85 121v5m-2.5-2.5h5M460 389v5m-2.5-2.5h5M488 109v5m-2.5-2.5h5"/>
    </g>
    <circle cx="269" cy="230" r="182" fill="url(#route-surface)" stroke="url(#route-limb)" stroke-width="1.1"/>
  </svg>`;
}

export function renderScene() {
  const labels = cities.map((city, i) => {
    const { x, y } = pointAt(cityPoints[i]);
    return `<span class="route-label route-label-${city.align}" style="left:${(x / plate.width * 100).toFixed(2)}%;top:${(y / plate.height * 100).toFixed(2)}%">${city.label}</span>`;
  }).join('');
  return `<figure class="route-plate">
    <figcaption class="route-caption"><span class="route-brand"><svg viewBox="0 0 24 18" width="24" height="18" fill="none" aria-hidden="true"><path d="M2 14C5 13 7 3 13 3s7 6 8 7M2 14c7 0 8-5 13-5l6 1" stroke="currentColor"/><g fill="currentColor"><circle cx="2" cy="14" r="1.6"/><circle cx="13" cy="3" r="1.6"/><circle cx="21" cy="10" r="1.6"/></g></svg>TripMate</span><span class="route-study">Route study</span></figcaption>
    <div class="route-viewport" role="img" aria-label="Illustrative 3D globe with raised travel routes connecting London, New York, São Paulo, Cape Town and Mumbai.">
      ${backdrop()}
      <img class="route-art-layer route-static" src="/route-globe.svg" width="540" height="460" alt="" fetchpriority="high" decoding="async">
      <canvas class="route-art-layer route-canvas" aria-hidden="true" width="540" height="460"></canvas>
      <div class="route-labels" aria-hidden="true">${labels}</div>
    </div>
    <button class="route-rotate" type="button" aria-label="Rotate globe" hidden><svg width="17" height="17" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M14.6 7a6.1 6.1 0 1 0 .1 4.1M15 3.5V7h-3.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Rotate globe</span></button>
  </figure>`;
}
