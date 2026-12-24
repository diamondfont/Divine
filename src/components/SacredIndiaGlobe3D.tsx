import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Pause, Play, RotateCcw } from 'lucide-react';
import type { Destination } from '../types';

interface SacredIndiaGlobe3DProps {
  destinations: Destination[];
  selectedId: string;
  onSelectDestination: (id: string) => void;
}

const GLOBE_RADIUS = 2.08;

// Exact decimal coordinates for the 6 curated Indian regions
const DEST_GEO: Record<string, { lat: number; lng: number }> = {
  kashmir: { lat: 34.08, lng: 74.79 },
  rajasthan: { lat: 26.91, lng: 75.78 },
  darjeeling: { lat: 27.04, lng: 88.26 },
  sikkim: { lat: 27.33, lng: 88.61 },
  goa: { lat: 15.29, lng: 74.12 },
  kerala: { lat: 9.93, lng: 76.26 },
};

// International visitor hubs connecting via glowing golden flight arcs into India
const GLOBAL_HUBS: { name: string; lat: number; lng: number; targetId: string }[] = [
  { name: 'London', lat: 51.5, lng: -0.12, targetId: 'rajasthan' },
  { name: 'Paris', lat: 48.85, lng: 2.35, targetId: 'kashmir' },
  { name: 'Frankfurt', lat: 50.11, lng: 8.68, targetId: 'kashmir' },
  { name: 'New York', lat: 40.71, lng: -74.0, targetId: 'rajasthan' },
  { name: 'Dubai', lat: 25.2, lng: 55.27, targetId: 'goa' },
  { name: 'Singapore', lat: 1.35, lng: 103.82, targetId: 'kerala' },
  { name: 'Tokyo', lat: 35.68, lng: 139.69, targetId: 'darjeeling' },
  { name: 'Sydney', lat: -33.87, lng: 151.21, targetId: 'kerala' },
];

// Recognizable simplified world landmass polygons [lng, lat][] for our custom royal-gold globe texture
const CONTINENTS: [number, number][][] = [
  // North America
  [
    [-168, 66], [-152, 70], [-132, 70], [-108, 68], [-92, 62], [-78, 62], [-64, 58],
    [-55, 50], [-66, 44], [-74, 40], [-81, 30], [-80, 25], [-84, 30], [-92, 29],
    [-97, 25], [-96, 19], [-88, 21], [-83, 14], [-80, 8], [-84, 10], [-92, 14],
    [-105, 19], [-112, 29], [-117, 32], [-124, 42], [-126, 50], [-138, 59], [-154, 57], [-164, 55],
  ],
  // Greenland
  [[-52, 60], [-42, 60], [-22, 70], [-18, 81], [-44, 83], [-62, 80], [-70, 74], [-56, 68]],
  // South America
  [
    [-80, 9], [-72, 12], [-60, 10], [-50, 1], [-35, -6], [-38, -14], [-42, -23],
    [-52, -34], [-62, -40], [-66, -50], [-68, -55], [-74, -52], [-73, -38], [-71, -18], [-81, -4],
  ],
  // Europe
  [
    [-9, 37], [-9, 43], [-2, 43], [-5, 48], [2, 51], [8, 54], [10, 58], [5, 62], [14, 68],
    [28, 71], [40, 67], [58, 68], [58, 52], [44, 46], [38, 44], [28, 41], [22, 37], [16, 40],
    [13, 45], [6, 43], [0, 39],
  ],
  // United Kingdom
  [[-6, 50], [-5, 55], [-3, 58], [1, 56], [2, 52], [-2, 50]],
  // Africa
  [
    [-17, 15], [-16, 24], [-6, 35], [10, 37], [15, 32], [25, 32], [32, 31], [38, 21],
    [43, 12], [51, 11], [45, 2], [40, -10], [35, -24], [28, -33], [18, -34], [14, -22],
    [12, -8], [8, 4], [-2, 5], [-10, 6], [-16, 11],
  ],
  // Madagascar
  [[44, -25], [47, -15], [50, -13], [49, -22], [46, -25]],
  // Asia (mainland without India cut detailed separately on top for golden highlight)
  [
    [28, 41], [38, 44], [46, 46], [58, 52], [58, 68], [80, 73], [108, 75], [136, 72],
    [168, 68], [178, 64], [162, 58], [142, 54], [135, 44], [128, 35], [121, 31], [119, 23],
    [108, 20], [109, 12], [103, 2], [99, 10], [96, 18], [90, 22], [82, 26], [76, 31],
    [68, 26], [60, 25], [56, 22], [44, 13], [36, 28], [35, 36], [26, 39],
  ],
  // Arabia refinement
  [[35, 29], [43, 13], [52, 16], [59, 22], [50, 29], [44, 32], [36, 31]],
  // Japan
  [[130, 31], [135, 34], [140, 36], [144, 43], [141, 44], [138, 38], [132, 34]],
  // Sumatra / Java / Borneo
  [[95, 5], [105, -6], [116, -8], [114, -6], [103, -2], [98, 2]],
  [[109, 1], [115, 6], [119, 1], [115, -3], [110, -2]],
  // Philippines
  [[120, 14], [122, 19], [126, 10], [123, 7], [121, 12]],
  // Australia
  [
    [114, -22], [122, -16], [131, -12], [142, -11], [149, -20], [153, -28], [149, -37],
    [140, -37], [131, -32], [116, -34], [113, -27],
  ],
  // New Zealand
  [[167, -46], [172, -41], [176, -37], [174, -40], [170, -45]],
];

// Detailed luminous India polygon highlighted in radiant saffron-gold
const INDIA_POLY: [number, number][] = [
  [68.2, 23.8], [69.0, 27.0], [71.2, 29.8], [73.6, 32.8], [74.4, 35.6], [76.5, 35.8],
  [78.6, 33.6], [80.2, 30.8], [83.2, 28.2], [86.8, 27.5], [88.3, 28.0], [89.6, 26.8],
  [92.8, 27.8], [96.6, 28.4], [97.1, 26.2], [95.0, 24.4], [93.0, 22.8], [91.2, 22.6],
  [89.0, 22.0], [87.0, 21.0], [84.6, 18.8], [81.6, 16.2], [80.3, 13.0], [79.6, 10.2],
  [77.5, 8.0], [75.8, 11.2], [74.0, 15.2], [72.8, 19.0], [72.4, 21.6], [69.2, 22.0],
];

const SRI_LANKA_POLY: [number, number][] = [
  [80.0, 9.6], [81.2, 8.8], [81.8, 7.2], [81.0, 6.0], [79.9, 6.4], [79.7, 8.2],
];

function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function createGlobeTexture(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const W = 2048;
  const H = 1024;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = W;
  bumpCanvas.height = H;
  const bctx = bumpCanvas.getContext('2d')!;

  const toXY = (lng: number, lat: number): [number, number] => [
    ((lng + 180) / 360) * W,
    ((90 - lat) / 180) * H,
  ];

  // Rich royal garnet-wine ocean gradient (STRICTLY ZERO BLUE)
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, H);
  oceanGrad.addColorStop(0, '#1B0710');
  oceanGrad.addColorStop(0.28, '#2C0C1A');
  oceanGrad.addColorStop(0.5, '#38101E');
  oceanGrad.addColorStop(0.72, '#2B0C18');
  oceanGrad.addColorStop(1, '#19060E');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, W, H);

  bctx.fillStyle = '#222222';
  bctx.fillRect(0, 0, W, H);

  // Subtle warm radial illumination centered behind the Indian Ocean / India
  const [ix, iy] = toXY(78, 18);
  const indiaOceanGlow = ctx.createRadialGradient(ix, iy, 12, ix, iy, 360);
  indiaOceanGlow.addColorStop(0, 'rgba(217, 95, 22, 0.34)');
  indiaOceanGlow.addColorStop(0.45, 'rgba(138, 42, 24, 0.14)');
  indiaOceanGlow.addColorStop(1, 'rgba(24, 6, 14, 0)');
  ctx.fillStyle = indiaOceanGlow;
  ctx.fillRect(0, 0, W, H);

  // Elegant golden latitude / longitude graticule lines
  ctx.strokeStyle = 'rgba(246, 200, 102, 0.13)';
  ctx.lineWidth = 1.2;
  for (let lat = -75; lat <= 75; lat += 15) {
    const [, y] = toXY(0, lat);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  for (let lng = -180; lng <= 180; lng += 15) {
    const [x] = toXY(lng, 0);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }

  // Equator & Tropic of Cancer subtly brighter in antique gold
  ctx.strokeStyle = 'rgba(255, 212, 118, 0.28)';
  ctx.lineWidth = 1.6;
  const [, eqY] = toXY(0, 0);
  ctx.beginPath();
  ctx.moveTo(0, eqY);
  ctx.lineTo(W, eqY);
  ctx.stroke();

  const drawPoly = (
    c: CanvasRenderingContext2D,
    poly: [number, number][],
    fill: string | CanvasGradient,
    stroke?: string,
    lineW = 1.6,
  ) => {
    if (poly.length < 3) return;
    c.beginPath();
    poly.forEach(([lng, lat], i) => {
      const [x, y] = toXY(lng, lat);
      if (i === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    });
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = lineW;
      c.lineJoin = 'round';
      c.stroke();
    }
  };

  // World continents in warm burnished bronze-saffron with thin golden coastlines
  const landGrad = ctx.createLinearGradient(0, H * 0.1, 0, H * 0.9);
  landGrad.addColorStop(0, '#9A5A2A');
  landGrad.addColorStop(0.5, '#B46B2E');
  landGrad.addColorStop(1, '#7D4421');

  for (const poly of CONTINENTS) {
    drawPoly(ctx, poly, landGrad, 'rgba(255, 218, 130, 0.55)', 1.8);
    drawPoly(bctx, poly, '#8e8e8e');
  }

  // Subtle decorative glowing dots across major world continents
  ctx.fillStyle = 'rgba(255, 224, 150, 0.65)';
  for (const hub of GLOBAL_HUBS) {
    const [hx, hy] = toXY(hub.lng, hub.lat);
    ctx.beginPath();
    ctx.arc(hx, hy, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(hx, hy, 11, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 190, 88, 0.25)';
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 224, 150, 0.85)';
  }

  // Sri Lanka accent
  drawPoly(ctx, SRI_LANKA_POLY, '#D48A34', '#FFE298', 1.6);
  drawPoly(bctx, SRI_LANKA_POLY, '#b8b8b8');

  // INDIA: Radiant molten saffron-gold jewel highlight at center of the globe
  const [indiaX, indiaY] = toXY(78, 22);
  const indiaHalo = ctx.createRadialGradient(indiaX, indiaY, 8, indiaX, indiaY, 130);
  indiaHalo.addColorStop(0, 'rgba(255, 220, 110, 0.72)');
  indiaHalo.addColorStop(0.5, 'rgba(238, 121, 30, 0.35)');
  indiaHalo.addColorStop(1, 'rgba(238, 121, 30, 0)');
  ctx.fillStyle = indiaHalo;
  ctx.fillRect(indiaX - 140, indiaY - 140, 280, 280);

  const indiaGrad = ctx.createLinearGradient(indiaX - 50, indiaY - 80, indiaX + 40, indiaY + 80);
  indiaGrad.addColorStop(0, '#FFE082');
  indiaGrad.addColorStop(0.45, '#F5A62C');
  indiaGrad.addColorStop(1, '#E05E14');
  drawPoly(ctx, INDIA_POLY, indiaGrad, '#FFF3CC', 3.4);
  drawPoly(bctx, INDIA_POLY, '#f0f0f0');

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.anisotropy = 2;

  return { map, bump };
}

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function SacredIndiaGlobe3D({
  destinations,
  selectedId,
  onSelectDestination,
}: SacredIndiaGlobe3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [labelPos, setLabelPos] = useState<{ x: number; y: number; visible: boolean } | null>(null);

  const autoRotateRef = useRef(autoRotate);
  const selectedIdRef = useRef(selectedId);
  const onSelectRef = useRef(onSelectDestination);
  const focusFnRef = useRef<((id: string) => void) | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    selectedIdRef.current = selectedId;
    focusFnRef.current?.(selectedId);
  }, [selectedId]);

  useEffect(() => {
    onSelectRef.current = onSelectDestination;
  }, [onSelectDestination]);

  const activeDest = useMemo(
    () => destinations.find((d) => d.id === selectedId) ?? destinations[0],
    [destinations, selectedId],
  );
  const hoveredDest = useMemo(
    () => (hoveredId ? destinations.find((d) => d.id === hoveredId) ?? null : null),
    [destinations, hoveredId],
  );

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(width / height < 0.85 ? 44 : 36, width / height, 0.2, 80);
    // Start aimed directly at India & incoming international arcs with breathing room for armillary rings
    const initFocus = latLngToVec3(20.5, 76.5, 8.35);
    camera.position.copy(initFocus);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleRestored = () => setContextLost(false);
    renderer.domElement.addEventListener('webglcontextlost', handleLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleRestored);

    // Warm golden observatory lighting (strictly zero blue)
    const amb = new THREE.AmbientLight(0xffcf9e, 0.85);
    scene.add(amb);

    const key = new THREE.DirectionalLight(0xffe1a8, 2.35);
    key.position.set(6, 7, 8);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xff7728, 1.85);
    rim.position.set(-7, -3, -6);
    scene.add(rim);

    // Master globe root group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // 1. Textured Royal Garnet & Molten Gold Earth Sphere
    const { map: globeMap, bump: globeBump } = createGlobeTexture();
    const globeGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 48);
    const globeMat = new THREE.MeshStandardMaterial({
      map: globeMap,
      bumpMap: globeBump,
      bumpScale: 0.03,
      roughness: 0.62,
      metalness: 0.24,
      emissive: new THREE.Color(0x4a1612),
      emissiveIntensity: 0.28,
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    globeGroup.add(globeMesh);

    // 2. Silky Saffron-Gold Atmospheric Corona Glow (softly fades to 0 before outer edge)
    const atmoGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.18, 48, 36);
    const atmoMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          // On a BackSide sphere, dot(-vNormal, vViewDir) is 1.0 at center and 0.0 at outer edge
          float facing = max(0.0, dot(-vNormal, vViewDir));
          float glow = pow(facing, 4.2) * 1.35;
          vec3 col = mix(vec3(0.88, 0.34, 0.08), vec3(1.0, 0.80, 0.36), clamp(facing * 1.3, 0.0, 1.0));
          gl_FragColor = vec4(col, clamp(glow * 0.65, 0.0, 0.72));
        }
      `,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    scene.add(atmoMesh);

    // 3. Ornate Brass Observatory Armillary Rings orbiting gently
    const armRingGeoA = new THREE.TorusGeometry(GLOBE_RADIUS * 1.18, 0.016, 10, 96);
    const armRingMatA = new THREE.MeshStandardMaterial({
      color: 0xf4c45d,
      roughness: 0.3,
      metalness: 0.88,
      emissive: 0x7d4b12,
      emissiveIntensity: 0.35,
    });
    const armRingA = new THREE.Mesh(armRingGeoA, armRingMatA);
    armRingA.rotation.set(0.32, 0.4, 0.18);
    scene.add(armRingA);

    const armRingGeoB = new THREE.TorusGeometry(GLOBE_RADIUS * 1.25, 0.01, 8, 96);
    const armRingMatB = new THREE.MeshBasicMaterial({
      color: 0xff9b40,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const armRingB = new THREE.Mesh(armRingGeoB, armRingMatB);
    armRingB.rotation.set(-0.48, 0.25, -0.35);
    scene.add(armRingB);

    // 4. Local Twinkling 3D Golden Stars surrounding the globe
    const starCount = 130;
    const starPos = new Float32Array(starCount * 3);
    const starPhase = new Float32Array(starCount);
    const starSize = new Float32Array(starCount);
    let seed = 7711;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < starCount; i++) {
      const th = rand() * Math.PI * 2;
      const ph = Math.acos(2 * rand() - 1);
      const r = GLOBE_RADIUS * (1.35 + rand() * 0.95);
      starPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      starPos[i * 3 + 1] = r * Math.cos(ph);
      starPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
      starPhase[i] = rand() * Math.PI * 2;
      starSize[i] = 5 + rand() * 12;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('aPhase', new THREE.BufferAttribute(starPhase, 1));
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(starSize, 1));
    const starMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute float aPhase;
        attribute float aSize;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vTwinkle;
        void main() {
          vTwinkle = 0.25 + 0.75 * (0.5 + 0.5 * sin(uTime * 2.6 + aPhase));
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio * (0.7 + 0.45 * vTwinkle);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying float vTwinkle;
        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          if (d > 0.5) discard;
          float core = pow(smoothstep(0.5, 0.0, d), 3.0);
          float ray = exp(-abs(uv.y) * 24.0) + exp(-abs(uv.x) * 24.0);
          float a = (core + ray * 0.25 * smoothstep(0.5, 0.0, d)) * vTwinkle;
          gl_FragColor = vec4(1.0, 0.88, 0.58, clamp(a, 0.0, 1.0));
        }
      `,
    });
    const miniStars = new THREE.Points(starGeo, starMat);
    scene.add(miniStars);

    // 5. Animated International Golden Flight Arcs -> India!
    const arcDisposables: { dispose: () => void }[] = [];
    const travelers: { curve: THREE.QuadraticBezierCurve3; mesh: THREE.Mesh; speed: number; offset: number }[] = [];
    const dotGeo = new THREE.SphereGeometry(0.036, 12, 12);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xfff3c4 });
    const hubPinGeo = new THREE.SphereGeometry(0.028, 10, 10);
    const hubPinMat = new THREE.MeshBasicMaterial({ color: 0xffd26a });
    arcDisposables.push(dotGeo, dotMat, hubPinGeo, hubPinMat);

    GLOBAL_HUBS.forEach((hub, idx) => {
      const start = latLngToVec3(hub.lat, hub.lng, GLOBE_RADIUS + 0.012);
      const tGeo = DEST_GEO[hub.targetId] ?? DEST_GEO.rajasthan;
      const end = latLngToVec3(tGeo.lat, tGeo.lng, GLOBE_RADIUS + 0.025);

      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(GLOBE_RADIUS + 0.28 + dist * 0.26);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const tubeGeo = new THREE.TubeGeometry(curve, 36, 0.0085, 6, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: idx % 2 === 0 ? 0xffcb5c : 0xff7b2e,
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      globeGroup.add(tube);
      arcDisposables.push(tubeGeo, tubeMat);

      const hubPin = new THREE.Mesh(hubPinGeo, hubPinMat);
      hubPin.position.copy(start);
      globeGroup.add(hubPin);

      const pulse = new THREE.Mesh(dotGeo, dotMat);
      globeGroup.add(pulse);
      travelers.push({ curve, mesh: pulse, speed: 0.22 + (idx % 3) * 0.05, offset: idx * 0.13 });
    });

    // 6. Interactive 3D Destination Beacons across India
    const pinHitMeshes: THREE.Object3D[] = [];
    const pinRecords: {
      id: string;
      anchor: THREE.Vector3;
      core: THREE.Mesh;
      ring: THREE.Mesh;
      ringMat: THREE.MeshBasicMaterial;
      coreMat: THREE.MeshBasicMaterial;
    }[] = [];

    const stemGeo = new THREE.CylinderGeometry(0.01, 0.018, 0.14, 10);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0xffd26a, metalness: 0.85, roughness: 0.25 });
    const coreGeo = new THREE.SphereGeometry(0.055, 16, 16);
    const ringGeo = new THREE.RingGeometry(0.068, 0.095, 28);
    const hitGeo = new THREE.SphereGeometry(0.16, 10, 10);
    const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
    arcDisposables.push(stemGeo, stemMat, coreGeo, ringGeo, hitGeo, hitMat);

    destinations.forEach((dest) => {
      const geo = DEST_GEO[dest.id];
      if (!geo) return;
      const surface = latLngToVec3(geo.lat, geo.lng, GLOBE_RADIUS + 0.008);
      const normal = surface.clone().normalize();

      const pinGroup = new THREE.Group();
      pinGroup.position.copy(surface);
      pinGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.position.y = 0.06;
      pinGroup.add(stem);

      const coreMat = new THREE.MeshBasicMaterial({ color: dest.id === selectedId ? 0xfff6d2 : 0xff7a22 });
      const core = new THREE.Mesh(coreGeo, coreMat);
      core.position.y = 0.14;
      pinGroup.add(core);

      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffd26a,
        transparent: true,
        opacity: dest.id === selectedId ? 0.95 : 0.48,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.015;
      pinGroup.add(ring);

      const hit = new THREE.Mesh(hitGeo, hitMat);
      hit.position.y = 0.1;
      hit.userData = { destinationId: dest.id };
      pinGroup.add(hit);
      pinHitMeshes.push(hit);

      globeGroup.add(pinGroup);
      pinRecords.push({
        id: dest.id,
        anchor: latLngToVec3(geo.lat, geo.lng, GLOBE_RADIUS + 0.24),
        core,
        ring,
        ringMat,
        coreMat,
      });
      arcDisposables.push(coreMat, ringMat);
    });

    // OrbitControls — silky drag to spin anywhere on Earth
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 9.5;
    controls.autoRotate = false;
    controls.update();

    let camTargetDir: THREE.Vector3 | null = null;
    controls.addEventListener('start', () => {
      camTargetDir = null;
      setAutoRotate(false);
    });

    focusFnRef.current = (id: string) => {
      const geo = DEST_GEO[id];
      if (!geo) return;
      camTargetDir = latLngToVec3(geo.lat, geo.lng, 1).normalize();
    };

    // Raycaster for hover + click on 3D destination pins
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const getHitId = (e: PointerEvent): string | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pinHitMeshes, false);
      if (!hits.length) return null;
      const id = hits[0].object.userData.destinationId as string | undefined;
      return id ?? null;
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      const id = getHitId(e);
      setHoveredId((prev) => (prev === id ? prev : id));
      renderer.domElement.style.cursor = id ? 'pointer' : 'grab';
    };
    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const id = getHitId(e);
      if (id) {
        onSelectRef.current(id);
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let frameId = 0;
    let disposed = false;
    const startMs = performance.now();
    const projVec = new THREE.Vector3();
    const camDirVec = new THREE.Vector3();
    let lastLabelUpdate = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 8);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 95);
          }
        };
        frameId = window.setTimeout(poll, 8);
      } else {
        frameId = window.setTimeout(cb, 95);
      }
    }

    function renderFrame(elapsed: number) {
      starMat.uniforms.uTime.value = elapsed;
      miniStars.rotation.y = elapsed * 0.018;
      armRingA.rotation.z = elapsed * 0.08;
      armRingB.rotation.y = -elapsed * 0.06;

      // Gentle observatory globe spin when auto-rotate is enabled
      if (autoRotateRef.current && !prefersReduced && !camTargetDir) {
        globeGroup.rotation.y += isSoftwareGl ? 0.008 : 0.0018;
      }

      // Animate traveling light pulses along international flight arcs toward India
      for (const tr of travelers) {
        const u = (elapsed * tr.speed + tr.offset) % 1;
        tr.curve.getPoint(u, tr.mesh.position);
      }

      // Smoothly bring camera to face selected destination pin when changed via UI
      if (camTargetDir) {
        const worldTarget = camTargetDir.clone().applyQuaternion(globeGroup.quaternion);
        const curDist = camera.position.length();
        const desiredPos = worldTarget.multiplyScalar(curDist);
        if (isSoftwareGl || prefersReduced) {
          camera.position.copy(desiredPos);
          camTargetDir = null;
        } else {
          camera.position.lerp(desiredPos, 0.09);
          if (camera.position.distanceTo(desiredPos) < 0.06) {
            camTargetDir = null;
          }
        }
      }

      // Pulse active destination pin ring
      const activeIdNow = selectedIdRef.current;
      let activeWorldAnchor: THREE.Vector3 | null = null;
      for (const pin of pinRecords) {
        const isActive = pin.id === activeIdNow;
        const pulseScale = isActive ? 1.25 + 0.55 * Math.sin(elapsed * 3.8) : 0.95;
        pin.ring.scale.set(pulseScale, pulseScale, 1);
        pin.ringMat.opacity = isActive ? 0.55 + 0.35 * Math.cos(elapsed * 3.8) : 0.42;
        pin.core.scale.setScalar(isActive ? 1.25 : 0.9);
        pin.coreMat.color.setHex(isActive ? 0xfff6d2 : 0xff7a22);
        if (isActive) {
          activeWorldAnchor = pin.anchor.clone().applyQuaternion(globeGroup.quaternion);
        }
      }

      controls.update();
      renderer.render(scene, camera);

      // Update projected floating label for the active pin (~15fps to avoid React churn)
      if (activeWorldAnchor && elapsed - lastLabelUpdate > 0.06) {
        lastLabelUpdate = elapsed;
        camDirVec.copy(camera.position).normalize();
        const facingDot = activeWorldAnchor.clone().normalize().dot(camDirVec);
        projVec.copy(activeWorldAnchor).project(camera);
        const cw = container!.clientWidth || 480;
        const ch = container!.clientHeight || 480;
        setLabelPos({
          x: (projVec.x * 0.5 + 0.5) * cw,
          y: (-projVec.y * 0.5 + 0.5) * ch,
          visible: facingDot > 0.12 && projVec.z < 1,
        });
      }
    }

    function tick() {
      if (disposed) return;
      const elapsed = prefersReduced ? 1.2 : (performance.now() - startMs) * 0.001;
      renderFrame(elapsed);
      if (prefersReduced) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || disposed) return;
      const w = Math.max(200, Math.floor(entry.contentRect.width));
      const h = Math.max(240, Math.floor(entry.contentRect.height));
      const aspect = w / h;
      camera.fov = aspect < 0.85 ? 44 : 36;
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      starMat.uniforms.uPixelRatio.value = renderer.getPixelRatio();
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', handleLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleRestored);
      globeGeo.dispose();
      globeMat.dispose();
      globeMap.dispose();
      globeBump.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      armRingGeoA.dispose();
      armRingMatA.dispose();
      armRingGeoB.dispose();
      armRingMatB.dispose();
      starGeo.dispose();
      starMat.dispose();
      arcDisposables.forEach((d) => d.dispose());
      renderer.dispose();
      focusFnRef.current = null;
    };
  }, [destinations]);

  const handleResetToIndia = () => {
    setAutoRotate(true);
    focusFnRef.current?.(selectedIdRef.current);
  };

  return (
    <div className="relative h-[340px] w-full min-w-0 flex-1 overflow-hidden rounded-xl border border-[#F5C75E]/28 bg-[radial-gradient(circle_at_50%_48%,rgba(84,22,34,0.88)_0%,rgba(22,6,13,0.98)_74%)] sm:h-[400px] lg:h-[clamp(300px,calc(100vh-20.5rem),510px)]">
      <div
        ref={mountRef}
        data-testid="india-3d-globe"
        className="h-full w-full min-w-0 cursor-grab overflow-hidden active:cursor-grabbing"
        aria-label="Interactive 3D golden globe showing India and international arrival routes"
      />

      {/* Active destination floating beacon tag */}
      {!contextLost && labelPos && labelPos.visible && (
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-md border border-[#FFD97A]/55 bg-[#1B0710]/90 px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-[#FFE8A8] shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
          style={{ left: `${labelPos.x}px`, top: `${Math.max(38, labelPos.y - 8)}px` }}
        >
          {activeDest.name} · {activeDest.coordinates.lat}
        </div>
      )}

      {/* Subtle hover indicator at bottom-left */}
      {hoveredDest && hoveredDest.id !== activeDest.id && (
        <div className="pointer-events-none absolute bottom-3 left-3 rounded-md border border-[#F5C75E]/40 bg-[#1B0710]/90 px-2.5 py-1 text-xs font-medium text-[#FFE49E]">
          Click to explore {hoveredDest.name}
        </div>
      )}

      {/* Compact globe controls (spin toggle & refocus India) */}
      <div className="absolute top-3 right-3 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setAutoRotate((v) => !v)}
          aria-pressed={autoRotate}
          aria-label={autoRotate ? 'Pause globe rotation' : 'Play globe rotation'}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#F5C75E]/35 bg-[#1B0710]/85 text-[#FFD97A] transition-colors hover:bg-[#351020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD97A]"
        >
          {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
        <button
          type="button"
          onClick={handleResetToIndia}
          aria-label="Center globe on India"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#F5C75E]/35 bg-[#1B0710]/85 text-[#FFD97A] transition-colors hover:bg-[#351020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD97A]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="pointer-events-none absolute bottom-3 right-3 rounded-md border border-[#F5C75E]/25 bg-[#1B0710]/82 px-2.5 py-1 text-[11px] text-[#E8CBB8]">
        Drag to spin · Click glowing pins
      </div>

      {contextLost && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-[#FFE8B5]">
          <p className="font-display text-lg font-semibold">Interactive 3D Globe Paused</p>
          <p className="mt-1 max-w-xs text-xs text-[#E3C9B4]">
            Choose any Indian destination below to explore sacred sites and travel details.
          </p>
        </div>
      )}
    </div>
  );
}
