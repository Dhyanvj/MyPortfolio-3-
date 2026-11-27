// A small spherical model shared by the static SVG and the optional WebGL view.
export const plate = { width: 540, height: 460, cx: 269, cy: 230, radius: 182 };
const rad = Math.PI / 180;
export const palette = {
  water: '#424e93', grid: '#505991', route: '#d7caff', alternate: '#8d94e4',
  halo: '#6867c1', terminal: '#ffdda5', ring: '#bfad9c',
  land: ['#535e99', '#636db3', '#7780cc', '#8a91dd', '#a2a6ee', '#b6baf7']
};

// Deliberately simplified outlines, in longitude/latitude, for the etched land texture.
const outlines = [
  // Africa, Madagascar and the Arabian peninsula.
  '-17,15 -17,21 -15,24 -12,27 -10,30 -9,33 -6,35 -5,36 0,35 5,37 10,37 11,34 15,32 20,30.5 22,32 27,31 31.5,31.5 32.4,29.4 35,24 37.4,20.5 39,16 42.8,12.2 44,11 51.4,12 50,8 48,4 44,1 42,-1 40,-4 40.5,-10.5 39.5,-15.5 36,-18.5 34.7,-20.5 35.5,-24 33,-26.5 32.6,-28.6 29.8,-31.5 26,-34 20,-35 18.4,-34.2 16.8,-29 15,-27 14,-22 12,-17.2 11.7,-13.6 13.5,-12 12.5,-8 13,-6 11,-4 9,-1 9.5,4 7.8,4.5 6,4.2 4.7,6.4 1,6 -2,5 -6.5,4.5 -10,6 -13,9 -16.5,12',
  '49.5,-12 50.5,-16 48,-24 46,-25.8 44,-24 43,-21 44.5,-16 47,-15',
  '34.6,29.6 36,31.4 38,32.5 43,33.2 48,30.4 48,28.5 50.5,26 51,24 54,24 56,26.3 57,23.7 59.8,22.2 58,19.8 55,17.8 53,16.5 49,14.6 44,12.5 43,14 42,17.5 39,20.6 37,24.8',
  // Eurasia, western European peninsulas and the British Isles.
  '-9.5,37 -9.6,43 -5,44 -2,43.4 -1.2,46.2 -4.8,48.4 -1.6,48.7 -1.6,49.7 1,50.2 3,51.5 5,53.5 8.2,54 8.4,56.8 10.5,57.7 10.6,55 13,54.5 18,54.8 20,55.3 21,57 24,57.5 24,59.4 30,60 22,60.5 21,62.5 24,65.6 20.5,64 17.5,62.5 17.5,60 16,58.5 14.2,55.3 12,56.2 11,58.8 8,58 5.5,59.5 5,62.5 10,65 14,67.3 18,69 24,71.3 30,70.5 35,69.5 40,68 40,66.5 34,66.7 33,65 38,64 41,65 45,66 47,68 56,69.5 65,69 69,73 76,73 80,72 88,75 96,76 104,77 112,74 117,73.2 125,73 133,71 140,72 149,70.8 159,70 168,69 179,67 179,62 171,61 164,59.3 162,54 158,51 155.5,55.5 156,60 147,60 142,58 139,55 141,51 140,47 135,45 132,42.5 130,42 129,38.5 129.5,35 126,34.3 125.7,37.7 124.5,39.5 121,41 121.8,38.8 119,39 118,37 122,37.5 119.5,35 121.7,31 121.3,28.7 118,24.5 114,22 110,21 108,21.5 106,20.5 105,18.3 108.5,15 109.2,12 107,10.3 104.5,9.7 104.7,11.2 101,12.7 100.8,13.8 99.8,12 99.6,9.5 102.4,6 104,1.4 101.5,2.5 99,6.5 98,10 98.6,14 96,16 94.3,15.7 93.2,19.8 91,22.5 89,21.6 87,21.5 85,19.7 82.3,17 80.2,15 80.1,11 78,8.5 77.3,8.1 76,11 74,14.8 72.6,18.7 72.4,20.9 70.4,20.7 68.1,23.4 66.7,24.8 63,25.2 60.5,25.2 57,25.9 56,27.2 54,26.7 51,28 49,30.5 47,31 43,33.5 36,32.7 35,36.1 32.6,36 30.5,36.1 29,37 27.2,36.5 26,38.6 26.6,40.6 29,41.3 27.4,42 24,40.5 22.5,40.2 24.2,37.7 23,36.5 21.4,36.7 21,38.5 20,39.8 19.4,41.7 18,42.5 15,44 13.5,45.5 12.2,45 12,44.5 14,42.7 16,41.9 18.5,40.1 17.5,40.2 16.7,39.4 16.2,38 15.4,38 15.7,39.8 14,40.7 12.4,41.7 11,42.5 10,44 8.5,44.4 7.4,43.7 5,43.2 3.3,43.1 3,42 0.5,40.6 -0.7,38.7 -3,36.7 -6,36 -7.4,37',
  '-5.7,50 -2.8,50.3 0.9,50.8 1.6,52 -0.4,54 -2,55.6 -1.7,57.5 -3.8,58.6 -5.2,58.4 -5.7,56.5 -4.8,55.5 -3,54.8 -3.3,53.4 -4.9,52.8 -5.2,51.7 -3.2,51.4',
  '-10.5,51.6 -8,51.4 -6,52.3 -6,53.5 -5.5,54.6 -7.4,55.4 -9.6,54.4 -10.5,53.5',
  '-24.4,65 -22,63.5 -18,63.4 -14,64.3 -13.6,65.4 -16,66.5 -19,66 -22.5,66.4',
  '8.2,38.8 9.5,39.2 9.6,40.8 9.1,41.3 8.2,40.8', '12.4,38 15.5,38.2 15.1,36.6 14,36.7', '80,9.8 81.8,7.5 80.9,5.8 79.7,6.5',
  // North America, Greenland, the Caribbean and South America.
  '-168,65 -164,70 -153,71 -143,70 -137,69 -130,69 -125,70 -125,73 -118,74 -113,72 -109,69 -100,68 -95,69 -96,73 -90,73 -85,69 -81,68 -84,65 -91,63 -93,59 -88,56 -83,55 -81,52 -79,55 -79,58 -77,62 -73,62 -69,60 -65,61 -62,58 -58,55 -56,52 -60,50 -66,50 -64,48 -61,47 -59,45 -64,44 -67,45 -70,43 -70,42 -72,41 -74,40.5 -76,38 -75.5,35.4 -79.5,32.5 -81.5,31 -80,26 -81,24.7 -82.5,27.5 -83,29 -86,30.5 -88,30.3 -89,29 -91,29 -94,29.6 -97.4,26 -97,22.2 -94.8,18.4 -91.5,18.5 -90.4,21 -86.7,21.7 -87.5,18 -88,16 -85,15.8 -83,15 -83.5,11 -82,9.5 -79.8,9.4 -77.7,8.4 -77.7,7.5 -80.4,8.3 -81.8,7.4 -83,8.5 -86.5,11 -88,13 -92,14.5 -95,16 -98,16 -102,17.5 -105.5,20.7 -106,24 -110,27 -113.5,31.2 -114.6,31.6 -112.5,27.5 -110,23.6 -110.7,22.9 -114.4,27.7 -117,32.6 -120.5,34.4 -122,37 -124.3,40 -124.2,46 -123,48.5 -127,50.5 -130.5,54.5 -136,58.9 -141,60 -147,60.8 -152.5,58.9 -159,55.2 -163,55 -158,59 -164,60 -165,62',
  '-73,76 -68,79 -65,81 -55,82 -43,83.5 -25,83 -16.5,81 -18,78 -20,73 -23,70 -31,67.5 -38,65.8 -41,61.8 -44,59.8 -47,60.8 -51,64 -54,69 -56,72 -58,75 -64,76',
  '-80,73 -80,76 -74,77 -69,75 -66,71 -62,67 -64,64 -69,64 -74,68 -80,69',
  '-84.5,22 -81,23.3 -77,21.7 -74,20.2 -77.3,19.9 -81.7,21.8', '-74.5,18 -73,19.5 -70,19.8 -68.2,18.4 -71,18',
  '-81,4 -79,8.4 -77,8.6 -75,10.5 -71.5,12.5 -71.6,10.7 -68.5,11.4 -65,10.2 -62,10.7 -60.6,8.4 -57,6 -53,5.8 -50.1,1 -49,0 -48,-0.4 -45,-1.2 -41,-2.7 -38,-3.9 -35,-5 -34.7,-8 -36,-11.5 -38.9,-15 -39.6,-18 -40.8,-20.5 -41,-22 -43,-23 -46,-24 -48.5,-26 -48.5,-28.5 -51,-31.5 -53.3,-33.8 -55,-35 -58,-34.5 -57,-36 -56.6,-38.3 -59.8,-39 -62,-39.2 -62.5,-41.3 -65,-42.4 -63.5,-42.7 -65.6,-45 -67.4,-46.2 -65.6,-47.3 -67.6,-49.4 -68.5,-52.5 -66,-55 -69,-55.5 -72,-53.7 -75,-51 -74,-48 -75,-46 -73,-43 -73.5,-40 -72,-37 -71.4,-33 -71,-30 -70,-25 -70.4,-18.3 -74,-15.5 -76.5,-13.7 -79,-8.8 -81.3,-5.8 -80,-3.8 -79.7,-2.2 -80.6,-0.8 -80,1.2 -78.8,2.4',
  // Australia, New Zealand and principal islands of East Asia.
  '113,-22 115,-20 119,-20 122,-18 123,-16 126,-14 129,-15 130,-12 133,-12 136,-12 137,-15 140.5,-17 142,-10.7 144,-14 146,-18 149,-21 153,-26 153.5,-29 151,-33 150,-37 147,-38.5 143,-38.1 140,-36 137,-35 136,-32 134,-33 131,-31.5 127,-32 123,-34 120,-34 117,-35 115,-34 114,-31',
  '95,5.7 98,4.2 103,-0.2 106,-5.5 104,-5.9 100,-2 98,0.5', '105,-6 111,-7.1 114.5,-8 114.2,-8.8 109,-7.8', '108.5,2 112,2.8 116,7 119,5 118,1 116,-4 112,-3 109,-1',
  '130.2,31.3 131.6,31.2 132.1,33.5 134.1,33.7 135,34.5 137,34.5 140,36 140.5,40 141.5,41.3 142,39.5 141.5,36 139.6,34.8 136,33.6 132,32',
  '141,41.5 144.5,43 145.5,44.3 142,45.5 141,44 139.7,42.5'
].map(polygon => polygon.split(' ').map(pair => pair.split(',').map(Number)));

export const cities = [
  { label: 'London', lat: 51.51, lon: -0.13, align: 'above' },
  { label: 'New York', lat: 40.71, lon: -74.01, align: 'left' },
  { label: 'Mumbai', lat: 19.08, lon: 72.88, align: 'right' },
  { label: 'Cape Town', lat: -33.93, lon: 18.42, align: 'above' },
  { label: 'São Paulo', lat: -23.55, lon: -46.63, align: 'inset' }
];
const routes = [[1, 0, .36], [0, 2, .35], [4, 0, .32], [3, 2, .30], [4, 3, .18]];
const direction = (lat, lon) => [
  Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lon * rad)
];
export const cityPoints = cities.map(city => direction(city.lat, city.lon));

function landAtLatitude(lat) {
  const spans = [];
  for (const polygon of outlines) {
    const crossings = [];
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const [x, y] = polygon[i], [previousX, previousY] = polygon[j];
      if ((y > lat) !== (previousY > lat)) crossings.push((previousX - x) * (lat - y) / (previousY - y) + x);
    }
    crossings.sort((a,b) => a-b);
    for (let i = 0; i + 1 < crossings.length; i += 2) spans.push([crossings[i], crossings[i + 1]]);
  }
  return spans;
}

export function createModel() {
  const land = [], water = [], grid = [];
  for (let row = 0, lat = -85; lat < 86; row++, lat += 1.57) {
    const count = Math.round(360 * Math.cos(lat * rad) / 1.57);
    const spans = landAtLatitude(lat);
    for (let column = 0; column < count; column++) {
      const lon = -180 + 360 * (column + (row % 2) / 2) / count;
      const isLand = spans.some(([left, right]) => lon >= left && lon < right);
      if (isLand) land.push(direction(lat, lon));
      else if (column % 3 === 0 && row % 3 === 0) water.push(direction(lat, lon));
    }
  }
  for (let lon = -180; lon < 180; lon += 15) {
    grid.push(Array.from({ length: 91 }, (_, i) => direction(i * 2 - 90, lon)));
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    grid.push(Array.from({ length: 181 }, (_, i) => direction(lat, i * 2 - 180)));
  }
  const arcs = routes.map(([start, end, rise]) => {
    const a = cityPoints[start], b = cityPoints[end];
    const omega = Math.acos(a.reduce((sum, value, i) => sum + value * b[i], 0));
    return Array.from({ length: 73 }, (_, index) => {
      const t = index / 72;
      const radius = 1 + rise * Math.sin(t * Math.PI);
      return a.map((value, i) => (value * Math.sin((1 - t) * omega) + b[i] * Math.sin(t * omega)) / Math.sin(omega) * radius);
    });
  });
  return { land, water, grid, arcs };
}

export function camera(yaw = 0, pitch = 0) {
  const longitude = (8 + yaw) * rad, latitude = (23 + pitch) * rad, roll = -10 * rad;
  const east = [Math.cos(longitude), 0, -Math.sin(longitude)];
  const north = [-Math.sin(longitude) * Math.sin(latitude), Math.cos(latitude), -Math.cos(longitude) * Math.sin(latitude)];
  const up = direction(23 + pitch, 8 + yaw);
  return [
    east.map((n, i) => n * Math.cos(roll) - north[i] * Math.sin(roll)),
    north.map((n, i) => n * Math.cos(roll) + east[i] * Math.sin(roll)), up
  ];
}

export function project(point, axes) {
  // A long focal length preserves the map's readability close to the limb.
  const [x, y, z] = axes.map(axis => point[0] * axis[0] + point[1] * axis[1] + point[2] * axis[2]);
  const k = 7.937254 / (8 - z);
  return { x: plate.cx + plate.radius * x * k, y: plate.cy - plate.radius * y * k, z, light: Math.max(0, Math.min(5, Math.floor((.47 - x * .31 + y * .38 + z * .27) * 5.8))) };
}

const rgba = (hex, alpha = 1) => [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16) / 255).concat(alpha);

function makeRenderer(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: true, depth: false, antialias: true, powerPreference: 'low-power', premultipliedAlpha: false });
  if (!gl) return null;

  const vertex = `#version 300 es
    in vec3 position;
    uniform vec3 east, north, up;
    uniform float size, pixelScale;
    out float lighting, z;
    void main(){
      float x = dot(east,position), y = dot(north,position);
      z = dot(up,position);
      lighting = clamp(floor((.47 - x*.31 + y*.38 + z*.27)*5.8),0.,5.);
      float factor = 7.937254/(8.-z);
      vec2 p = vec2(269.+182.*x*factor,230.-182.*y*factor);
      gl_Position = vec4(p * vec2(2./540.,-2./460.) + vec2(-1.,1.),0.,1.);
      gl_PointSize = size * pixelScale;
    }`;
  const fragment = `#version 300 es
    precision mediump float;
    uniform vec4 color;
    uniform int mode;
    uniform vec3 inks[6];
    in float lighting, z;
    out vec4 pixel;
    void main(){
      if(z < .124) discard;
      pixel = color;
      if(mode == 1) pixel.rgb = inks[int(lighting)];
      if(mode != 0){
        float r = distance(gl_PointCoord,vec2(.5));
        if(r > .5) discard;
        pixel.a *= 1.-smoothstep(.29,.50,r);
        if(mode == 3) pixel.a *= smoothstep(.31,.42,r);
      }
    }`;
  const program = gl.createProgram();
  const shaders = [];
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      shaders.forEach(item => gl.deleteShader(item));
      gl.deleteProgram(program);
      return null;
    }
    gl.attachShader(program, shader);
    shaders.push(shader);
  }
  gl.linkProgram(program);
  shaders.forEach(shader => gl.deleteShader(shader));
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const attr = gl.getAttribLocation(program, 'position');
  const uniform = Object.fromEntries(['east','north','up','size','color','mode','pixelScale','inks[0]'].map(key => [key, gl.getUniformLocation(program,key)]));
  gl.uniform3fv(uniform['inks[0]'], palette.land.flatMap(ink => rgba(ink).slice(0,3)));
  gl.enableVertexAttribArray(attr);
  const draws = [];
  function layer(points, primitive, color, opacity, size, mode) {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points.flat()), gl.STATIC_DRAW);
    draws.push({ buffer, count: points.length, primitive, color: rgba(color, opacity), size, mode });
  }
  const segments = lines => lines.flatMap(line => line.slice(1).flatMap((p, i) => [line[i], p]));
  const model = createModel();
  layer(model.water, gl.POINTS, palette.water, .82, 1.5, 2);
  layer(segments(model.grid), gl.LINES, palette.grid, .36, 1, 0);
  layer(model.land, gl.POINTS, palette.land[2], 1, 2.12, 1);
  layer(segments(model.arcs.slice(0,3)), gl.LINES, palette.route, 1, 1, 0);
  layer(segments(model.arcs.slice(3)), gl.LINES, palette.alternate, 1, 1, 0);
  layer(cityPoints, gl.POINTS, palette.terminal, .16, 16, 2);
  layer(cityPoints, gl.POINTS, palette.terminal, .82, 11, 3);
  layer(cityPoints, gl.POINTS, palette.terminal, 1, 5.3, 2);
  return axes => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
    const width = Math.min(1280, Math.round(canvas.clientWidth * ratio));
    const height = Math.round(width * plate.height / plate.width);
    if (!width) return;
    if (width !== canvas.width || height !== canvas.height) {
      canvas.width = width; canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    gl.clear(gl.COLOR_BUFFER_BIT);
    axes.forEach((axis,i) => gl.uniform3fv(uniform[['east','north','up'][i]], axis));
    gl.uniform1f(uniform.pixelScale, width / plate.width);
    for (const draw of draws) {
      gl.uniform1f(uniform.size, draw.size);
      gl.uniform1i(uniform.mode, draw.mode);
      gl.uniform4fv(uniform.color, draw.color);
      gl.bindBuffer(gl.ARRAY_BUFFER, draw.buffer);
      gl.vertexAttribPointer(attr, 3, gl.FLOAT, false, 0, 0);
      gl.drawArrays(draw.primitive, 0, draw.count);
    }
  };
}

function enableScene(figure) {
  const canvas = figure.querySelector('canvas');
  const rotate = figure.querySelector('.route-rotate');
  const labels = [...figure.querySelectorAll('.route-label')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(pointer: fine)');
  let draw, frame = 0, visible = true, base = 0, x = 0, y = 0, targetX = 0, targetY = 0;
  let lost = false;
  let initializationFailed = false;
  const views = [0, -10, 10];

  function labelPositions(axes) {
    cityPoints.forEach((point, i) => {
      const projected = project(point, axes);
      const label = labels[i];
      label.style.left = projected.x / plate.width * 100 + '%';
      label.style.top = projected.y / plate.height * 100 + '%';
      label.style.visibility = projected.z < .124 ? 'hidden' : '';
    });
  }
  function showStatic() {
    cancelAnimationFrame(frame);
    frame = 0;
    figure.classList.remove('route-active');
    labelPositions(camera());
    x = y = targetX = targetY = base = 0;
  }
  function allowed() { return visible && !document.hidden && !reduce.matches && !lost && !initializationFailed; }
  function paint() {
    frame = 0;
    if (!allowed()) return;
    x += (targetX - x) * .19;
    y += (targetY - y) * .19;
    const moving = Math.abs(targetX - x) + Math.abs(targetY - y) > .035;
    if (!moving) { x = targetX; y = targetY; }
    if (!moving && x === 0 && y === 0) { showStatic(); return; }
    const axes = camera(x, y);
    draw(axes);
    labelPositions(axes);
    figure.classList.add('route-active');
    if (moving) frame = requestAnimationFrame(paint);
  }
  function requestFrame() {
    if (draw && !frame && allowed()) frame = requestAnimationFrame(paint);
  }
  function initialize() {
    if (draw || !allowed()) return;
    try { draw = makeRenderer(canvas); } catch { draw = null; }
    initializationFailed = !draw;
    rotate.hidden = !draw;
  }
  function sync() {
    if (!allowed()) {
      showStatic();
    }
    // Creating a GPU context can be slow. Keep the plate static until a visitor
    // actually moves over it or requests another view.
    rotate.hidden = reduce.matches || lost || initializationFailed || typeof WebGL2RenderingContext === 'undefined';
  }
  figure.addEventListener('pointermove', event => {
    if (!fine.matches || !allowed()) return;
    initialize();
    if (!draw) return;
    const bounds = figure.getBoundingClientRect();
    targetX = views[base] + ((event.clientX - bounds.left) / bounds.width - .5) * 13;
    targetY = (.5 - (event.clientY - bounds.top) / bounds.height) * 9;
    requestFrame();
  }, { passive: true });
  figure.addEventListener('pointerleave', () => {
    targetX = views[base]; targetY = 0; requestFrame();
  });
  rotate.addEventListener('click', () => {
    initialize();
    if (!draw) return;
    base = (base + 1) % views.length;
    targetX = views[base]; targetY = 0; requestFrame();
  });
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault(); lost = true; sync();
  });
  canvas.addEventListener('webglcontextrestored', () => {
    draw = null; lost = false; initializationFailed = false; sync();
  });
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener('change', sync);
  if ('ResizeObserver' in window) new ResizeObserver(() => {
    if (figure.classList.contains('route-active')) requestFrame();
  }).observe(figure);
  if ('IntersectionObserver' in window) {
    visible = false;
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }).observe(figure);
  } else sync();
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('.route-plate').forEach(enableScene);
}
