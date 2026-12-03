// 3D sticker field: every cut-out becomes a thick sticker (extruded outline, picture on the front, shaded walls),
// scattered in depth around a headline drawn as layered textured planes. Swings in when it enters the screen, then
// sways slowly and leans toward the pointer. Prepare shapes and textures with scripts/sticker-shapes.py.
//
//   initStickerField(container, {
//     shapes: STICKER_SHAPES, textures: "img/field/", three: "vendor/three.module.min.js",
//     headline: ["Anything", "is possible."], groundColor: 0x0000ff, count: 70, seed: 7,
//     layout: null,            // or [[name, size, x, y, z, rx, ry, rz], …] to place by hand
//     headlineFont: null,      // CSS font-family for the headline (waits for it to load); default Inter Display
//     fallback: () => {},      // called when WebGL is unavailable (show flat images instead)
//   })

const FOV_DEG = 35;
const CAMERA_Z = 22.5;
const MAX_DPR = 2;
const STICKER_DEPTH = 0.17;
const SIDE_SHADE = 0xd4d4d4;
const INTRO = { delay: 0.25, length: 1.9, swing: 1.29, dolly: 6 };
const SWAY = { period: 8.4, peakAt: 2.1, tiltMid: -0.075, tilt: 0.28, rollMid: -0.075, roll: 0.31 };
const YAW = { period: 24, startAt: 3, amount: 0.18 };
const POINTER_PULL = 0.05;
const FIELD = { width: 30, height: 16, nearZ: 4, farZ: -26, clearW: 15, clearH: 5.5, size: [0.9, 2.3] };
const HEADLINE = { family: '"Inter Display", "Helvetica Neue", Arial, sans-serif', weight: 600, px: 200, lineHeight: 206, scale: 3.4, layers: 4, depth: 0.03 };
// the headline's widest line, tilted by the sway, must fit across the view: narrow screens zoom out until it does
const FIT_MARGIN = 1.3;
const headlineFont = (family) => `${HEADLINE.weight} ${HEADLINE.px}px ${family || HEADLINE.family}`;

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const clamp01 = (v) => Math.min(1, Math.max(0, v));

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Seeded scatter that keeps a clear box around the headline; nearer objects are bigger. */
export function scatterLayout(names, count, seed) {
  const rand = mulberry32(seed);
  const layout = [];
  for (let tries = 0; layout.length < count && tries < count * 40; tries += 1) {
    const z = FIELD.farZ + rand() * (FIELD.nearZ - FIELD.farZ);
    const spread = 1 + (-z / 26) * 0.9; // far objects spread wider so they still fill the frame
    const x = (rand() - 0.5) * FIELD.width * spread;
    const y = (rand() - 0.5) * FIELD.height * spread;
    if (z > -8 && Math.abs(x) < FIELD.clearW / 2 && Math.abs(y) < FIELD.clearH / 2) continue;
    const near = clamp01((z - FIELD.farZ) / (FIELD.nearZ - FIELD.farZ));
    const size = FIELD.size[0] + (FIELD.size[1] - FIELD.size[0]) * (0.4 * rand() + 0.6 * near);
    layout.push([names[layout.length % names.length], size, x, y, z, (rand() - 0.5) * 0.6, (rand() - 0.5) * 0.8, (rand() - 0.5) * 0.9]);
  }
  return layout;
}

function planarUv(THREE) {
  const at = (v, i) => new THREE.Vector2(v[i * 3] + 0.5, v[i * 3 + 1] + 0.5);
  return {
    generateTopUV: (g, v, a, b, c) => [at(v, a), at(v, b), at(v, c)],
    generateSideWallUV: (g, v, a, b, c, d) => [at(v, a), at(v, b), at(v, c), at(v, d)],
  };
}

function stickerGeometry(THREE, points, uvGenerator) {
  const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: STICKER_DEPTH * 0.4, bevelEnabled: true, bevelThickness: STICKER_DEPTH * 0.3, bevelSize: 0.022,
    bevelOffset: -0.022, bevelSegments: 3, curveSegments: 1, UVGenerator: uvGenerator,
  });
  geometry.translate(0, 0, -STICKER_DEPTH * 0.2);
  return geometry;
}

function headlineGroup(THREE, lines, shadowColor, family) {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = Math.ceil(HEADLINE.lineHeight * lines.length + 60);
  const ctx = canvas.getContext("2d");
  ctx.font = headlineFont(family);
  ctx.letterSpacing = "-8px";
  ctx.textAlign = "center";
  ctx.fillStyle = "#fff";
  lines.forEach((line, i) => ctx.fillText(line, canvas.width / 2, HEADLINE.lineHeight * (i + 0.82)));
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const plane = new THREE.PlaneGeometry(canvas.width / canvas.height, 1);
  const group = new THREE.Group();
  group.scale.set(HEADLINE.scale * (lines.length / 2), HEADLINE.scale * (lines.length / 2), 1);
  const widest = Math.max(...lines.map((line) => ctx.measureText(line).width));
  group.userData.width = (widest / canvas.height) * group.scale.y;
  for (let layer = HEADLINE.layers; layer >= 1; layer -= 1) {
    const back = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map, color: shadowColor, alphaTest: 0.5, fog: false }));
    back.position.z = (-HEADLINE.depth * layer) / HEADLINE.layers;
    group.add(back);
  }
  const front = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map, transparent: true, alphaTest: 0.03, fog: false }));
  front.renderOrder = 2;
  group.add(front);
  return group;
}

function buildScene(THREE, canvas, width, height, options) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));
  renderer.setSize(width, height, false);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(options.groundColor, CAMERA_Z + 2.5, CAMERA_Z + 34);
  const camera = new THREE.PerspectiveCamera(FOV_DEG, width / height, 0.1, 120);
  const root = new THREE.Group();
  scene.add(root);
  const headline = options.headline?.length ? headlineGroup(THREE, options.headline, new THREE.Color(options.groundColor).multiplyScalar(0.92), options.headlineFont) : null;
  if (headline) root.add(headline);
  const loader = new THREE.TextureLoader();
  const uv = planarUv(THREE);
  const cache = new Map();
  const names = Object.keys(options.shapes);
  const layout = options.layout || scatterLayout(names, options.count, options.seed);
  for (const [name, size, x, y, z, rx, ry, rz] of layout) {
    const shape = options.shapes[name];
    if (!shape) continue;
    if (!cache.has(name)) {
      const map = loader.load(`${options.textures}${name}.webp`);
      map.colorSpace = THREE.SRGBColorSpace;
      cache.set(name, [stickerGeometry(THREE, shape.pts, uv), [new THREE.MeshBasicMaterial({ map }), new THREE.MeshBasicMaterial({ map, color: SIDE_SHADE })]]);
    }
    const [geometry, materials] = cache.get(name);
    const mesh = new THREE.Mesh(geometry, materials);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    mesh.scale.setScalar(size);
    root.add(mesh);
  }
  const resize = () => {
    const w = canvas.parentElement.clientWidth;
    const h = canvas.parentElement.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const visibleWidth = 2 * CAMERA_Z * Math.tan((FOV_DEG * Math.PI) / 360) * camera.aspect;
    camera.zoom = headline ? Math.min(1, visibleWidth / (headline.userData.width * FIT_MARGIN)) : 1;
    camera.updateProjectionMatrix();
  };
  resize();
  return {
    resize,
    draw(seconds, pointer) {
      const intro = 1 - easeInOut(clamp01((seconds - INTRO.delay) / INTRO.length));
      const sway = Math.cos(((seconds - SWAY.peakAt) / SWAY.period) * Math.PI * 2);
      const yaw = seconds > YAW.startAt ? -Math.sin(((seconds - YAW.startAt) / YAW.period) * Math.PI * 2) * YAW.amount : 0;
      root.rotation.set(SWAY.tiltMid + SWAY.tilt * sway - pointer.y * POINTER_PULL, INTRO.swing * intro + yaw + pointer.x * POINTER_PULL, SWAY.rollMid + SWAY.roll * sway);
      camera.position.set(0, 0, CAMERA_Z + INTRO.dolly * intro);
      renderer.render(scene, camera);
    },
  };
}

export async function initStickerField(container, options) {
  const settings = { textures: "img/field/", three: "vendor/three.module.min.js", groundColor: 0x0000ff, count: 70, seed: 7, headline: [], ...options };
  if (!container || !settings.shapes) return;
  const probe = document.createElement("canvas");
  if (!probe.getContext("webgl2")) {
    settings.fallback?.();
    return;
  }
  try {
    const THREE = await import(new URL(settings.three, document.baseURI).href);
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "display:block;width:100%;height:100%";
    container.replaceChildren(canvas);
    if (settings.headlineFont && document.fonts) await document.fonts.load(headlineFont(settings.headlineFont)).catch(() => {});
    const scene = buildScene(THREE, canvas, container.clientWidth, container.clientHeight, settings);
    new ResizeObserver(() => scene.resize()).observe(container);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0 };
    let startedAt = null;
    let frame = 0;
    const tick = (now) => {
      if (startedAt === null) startedAt = now;
      scene.draw(still ? SWAY.peakAt + SWAY.period / 4 : (now - startedAt) / 1000, pointer);
      frame = still ? 0 : requestAnimationFrame(tick);
    };
    container.addEventListener("pointermove", (event) => {
      const box = container.getBoundingClientRect();
      pointer.x = ((event.clientX - box.left) / box.width) * 2 - 1;
      pointer.y = ((event.clientY - box.top) / box.height) * 2 - 1;
    });
    new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      frame = entry.isIntersecting ? requestAnimationFrame(tick) : 0;
    }, { threshold: 0.3 }).observe(container);
  } catch (error) {
    console.error("[showpiece] 3D field unavailable, using the fallback", error);
    settings.fallback?.();
  }
}
