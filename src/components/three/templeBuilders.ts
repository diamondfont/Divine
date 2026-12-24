import * as THREE from 'three';
import type { TempleId } from '../../types';

export interface TempleSceneAssets {
  group: THREE.Group;
  diyaFlames: THREE.Mesh[];
  flameHalos: THREE.Sprite[];
  bannerFlags: THREE.Mesh[];
  prayerWheelGroup?: THREE.Object3D;
  sanctumLightPos: THREE.Vector3;
  dispose: () => void;
}

interface SharedMaterials {
  sandstone: THREE.MeshStandardMaterial;
  sandstoneDark: THREE.MeshStandardMaterial;
  garnetStone: THREE.MeshStandardMaterial;
  saffronStone: THREE.MeshStandardMaterial;
  crimsonLacquer: THREE.MeshStandardMaterial;
  ivoryPlaster: THREE.MeshStandardMaterial;
  gold: THREE.MeshPhysicalMaterial;
  antiqueBronze: THREE.MeshStandardMaterial;
  timber: THREE.MeshStandardMaterial;
  sanctumGlow: THREE.MeshBasicMaterial;
  sanctumVoid: THREE.MeshStandardMaterial;
  flame: THREE.MeshBasicMaterial;
  poolAmber: THREE.MeshPhysicalMaterial;
  harmikaEyes: THREE.MeshStandardMaterial;
  mandalaFloor: THREE.MeshStandardMaterial;
  flagSaffron: THREE.MeshStandardMaterial;
  flagGold: THREE.MeshStandardMaterial;
  flagCrimson: THREE.MeshStandardMaterial;
  haloTex: THREE.CanvasTexture;
  textures: THREE.Texture[];
}

function createFlameHaloTexture(): THREE.CanvasTexture {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 240, 175, 0.95)');
    grad.addColorStop(0.32, 'rgba(255, 160, 48, 0.55)');
    grad.addColorStop(0.7, 'rgba(217, 74, 18, 0.16)');
    grad.addColorStop(1, 'rgba(217, 74, 18, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMandalaFloorTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  // Deep oiled royal garnet-marble stone disc
  const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.5);
  bg.addColorStop(0, '#4F1B24');
  bg.addColorStop(0.55, '#2E0E17');
  bg.addColorStop(0.88, '#210912');
  bg.addColorStop(1, '#3B181A');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Subtle concentric gold sanctuary rings
  const ringRadii = [190, 290, 382, 438, 468, 492];
  ringRadii.forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = idx % 2 === 0 ? 'rgba(255, 210, 108, 0.55)' : 'rgba(222, 128, 44, 0.35)';
    ctx.lineWidth = idx === 4 ? 7 : idx === 3 ? 3 : 2;
    ctx.stroke();
  });

  // 24 radiant lotus petals encircling the temple base
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < 24; i++) {
    ctx.rotate((Math.PI * 2) / 24);
    ctx.beginPath();
    ctx.moveTo(0, -384);
    ctx.quadraticCurveTo(22, -416, 0, -438);
    ctx.quadraticCurveTo(-22, -416, 0, -384);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(245, 190, 82, 0.38)' : 'rgba(217, 94, 28, 0.32)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 222, 134, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // 16 subtle compass rays radiating under the dais
  for (let i = 0; i < 16; i++) {
    ctx.rotate((Math.PI * 2) / 16);
    ctx.beginPath();
    ctx.moveTo(0, -190);
    ctx.lineTo(0, -382);
    ctx.strokeStyle = 'rgba(248, 206, 112, 0.16)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createSandstoneTextures(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  // Rich carved Agra/Khajuraho warm honey-sienna sandstone (never chalky pale!)
  ctx.fillStyle = '#9F5D30';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#8e8e8e';
  bCtx.fillRect(0, 0, size, size);

  const rowH = 48;
  for (let row = 0; row < Math.ceil(size / rowH); row++) {
    const y = row * rowH;
    const offset = (row % 2) * 48;
    for (let col = -1; col < 7; col++) {
      const x = col * 96 + offset;
      const shade = ((row * 23 + col * 37) % 34) - 17;
      const r = Math.min(255, Math.max(0, 174 + shade));
      const g = Math.min(255, Math.max(0, 102 + Math.round(shade * 0.72)));
      const b = Math.min(255, Math.max(0, 52 + Math.round(shade * 0.5)));
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x + 3, y + 3, 90, rowH - 5);

      // Subtle top highlight bevel on each carved block
      ctx.fillStyle = 'rgba(255, 224, 162, 0.16)';
      ctx.fillRect(x + 3, y + 3, 90, 4);

      // Deep warm carved mortar recess
      ctx.fillStyle = 'rgba(48, 22, 12, 0.65)';
      ctx.fillRect(x, y, 96, 3);
      ctx.fillRect(x, y, 3, rowH);

      // Carved frieze diamond band every 3rd row
      if (row % 3 === 1) {
        ctx.fillStyle = 'rgba(255, 206, 112, 0.22)';
        for (let dx = 16; dx < 88; dx += 24) {
          ctx.beginPath();
          ctx.moveTo(x + dx, y + 12);
          ctx.lineTo(x + dx + 8, y + rowH / 2);
          ctx.lineTo(x + dx, y + rowH - 12);
          ctx.lineTo(x + dx - 8, y + rowH / 2);
          ctx.closePath();
          ctx.fill();
        }
      }

      bCtx.fillStyle = '#242424';
      bCtx.fillRect(x, y, 96, 4);
      bCtx.fillRect(x, y, 4, rowH);
    }
  }

  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 3600; i++) {
    const px = Math.floor(rand() * size);
    const py = Math.floor(rand() * size);
    const light = rand() > 0.52;
    ctx.fillStyle = light ? 'rgba(255,214,152,0.12)' : 'rgba(54,24,10,0.18)';
    ctx.fillRect(px, py, 2, 2);
    bCtx.fillStyle = light ? 'rgba(230,230,230,0.22)' : 'rgba(28,28,28,0.26)';
    bCtx.fillRect(px, py, 2, 2);
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 2);
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

function createHarmikaEyesTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#E8B64C';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#6E1E14';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, size - 14, size - 14);
  ctx.strokeStyle = '#FFF0C2';
  ctx.lineWidth = 3;
  ctx.strokeRect(20, 20, size - 40, size - 40);

  const drawEye = (cx: number, cy: number) => {
    ctx.fillStyle = '#FFF8E6';
    ctx.beginPath();
    ctx.moveTo(cx - 42, cy);
    ctx.quadraticCurveTo(cx, cy - 28, cx + 42, cy);
    ctx.quadraticCurveTo(cx, cy + 20, cx - 42, cy);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#24120B';
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.fillStyle = '#2A140B';
    ctx.beginPath();
    ctx.arc(cx, cy - 1, 13, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFF0C8';
    ctx.beginPath();
    ctx.arc(cx - 4, cy - 5, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#24120B';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - 46, cy - 16);
    ctx.quadraticCurveTo(cx, cy - 42, cx + 46, cy - 16);
    ctx.stroke();
  };

  drawEye(76, 118);
  drawEye(180, 118);

  ctx.fillStyle = '#B82B14';
  ctx.beginPath();
  ctx.arc(128, 76, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#FFF0C8';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.strokeStyle = '#24120B';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(128, 162, 14, Math.PI * 0.2, Math.PI * 1.9);
  ctx.moveTo(128, 176);
  ctx.bezierCurveTo(130, 198, 116, 214, 134, 218);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createSharedMaterials(maxAnisotropy: number): SharedMaterials {
  const sandstoneTex = createSandstoneTextures(maxAnisotropy);
  const harmikaTex = createHarmikaEyesTexture(maxAnisotropy);
  const mandalaTex = createMandalaFloorTexture(maxAnisotropy);
  const haloTex = createFlameHaloTexture();

  return {
    sandstone: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: sandstoneTex.map,
      bumpMap: sandstoneTex.bumpMap,
      bumpScale: 0.06,
      roughness: 0.78,
      metalness: 0.08,
    }),
    sandstoneDark: new THREE.MeshStandardMaterial({
      color: 0x6b3a22,
      bumpMap: sandstoneTex.bumpMap,
      bumpScale: 0.045,
      roughness: 0.82,
      metalness: 0.12,
    }),
    garnetStone: new THREE.MeshStandardMaterial({
      color: 0x3b151e,
      roughness: 0.42,
      metalness: 0.26,
    }),
    saffronStone: new THREE.MeshStandardMaterial({
      color: 0xcf6322,
      bumpMap: sandstoneTex.bumpMap,
      bumpScale: 0.045,
      roughness: 0.66,
      metalness: 0.14,
    }),
    crimsonLacquer: new THREE.MeshStandardMaterial({
      color: 0x8d2219,
      roughness: 0.56,
      metalness: 0.12,
    }),
    ivoryPlaster: new THREE.MeshStandardMaterial({
      color: 0xf4e4c4,
      roughness: 0.66,
      metalness: 0.05,
    }),
    gold: new THREE.MeshPhysicalMaterial({
      color: 0xf4c44e,
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 0.55,
      clearcoatRoughness: 0.18,
      emissive: 0x4f2e08,
      emissiveIntensity: 0.3,
    }),
    antiqueBronze: new THREE.MeshStandardMaterial({
      color: 0x9b6b2c,
      metalness: 0.86,
      roughness: 0.3,
    }),
    timber: new THREE.MeshStandardMaterial({
      color: 0x3f1f14,
      roughness: 0.76,
      metalness: 0.06,
    }),
    sanctumGlow: new THREE.MeshBasicMaterial({
      color: 0xffc662,
    }),
    sanctumVoid: new THREE.MeshStandardMaterial({
      color: 0x1a090a,
      roughness: 0.95,
      metalness: 0.0,
    }),
    flame: new THREE.MeshBasicMaterial({
      color: 0xffe48d,
    }),
    poolAmber: new THREE.MeshPhysicalMaterial({
      color: 0x5c2214,
      roughness: 0.08,
      metalness: 0.82,
      clearcoat: 0.9,
      clearcoatRoughness: 0.06,
      emissive: 0x3d1408,
      emissiveIntensity: 0.35,
    }),
    harmikaEyes: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: harmikaTex,
      roughness: 0.28,
      metalness: 0.55,
      emissive: 0x553008,
      emissiveIntensity: 0.25,
    }),
    mandalaFloor: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: mandalaTex,
      roughness: 0.38,
      metalness: 0.34,
    }),
    flagSaffron: new THREE.MeshStandardMaterial({
      color: 0xe66516,
      emissive: 0x5a2004,
      emissiveIntensity: 0.25,
      roughness: 0.78,
      side: THREE.DoubleSide,
    }),
    flagGold: new THREE.MeshStandardMaterial({
      color: 0xf4c048,
      emissive: 0x523406,
      emissiveIntensity: 0.22,
      roughness: 0.74,
      side: THREE.DoubleSide,
    }),
    flagCrimson: new THREE.MeshStandardMaterial({
      color: 0xa6261a,
      emissive: 0x3c0a06,
      emissiveIntensity: 0.22,
      roughness: 0.78,
      side: THREE.DoubleSide,
    }),
    haloTex,
    textures: [sandstoneTex.map, sandstoneTex.bumpMap, harmikaTex, mandalaTex, haloTex],
  };
}

function addDiyaLamp(
  parent: THREE.Group,
  x: number,
  y: number,
  z: number,
  scale: number,
  mats: SharedMaterials,
  flames: THREE.Mesh[],
  halos: THREE.Sprite[],
) {
  const lamp = new THREE.Group();
  lamp.position.set(x, y, z);
  lamp.scale.setScalar(scale);

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.14, 14), mats.garnetStone);
  base.position.y = 0.07;
  lamp.add(base);

  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 0.42, 12), mats.gold);
  ped.position.y = 0.32;
  ped.castShadow = true;
  lamp.add(ped);

  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.09, 0.15, 16), mats.antiqueBronze);
  bowl.position.y = 0.56;
  bowl.castShadow = true;
  lamp.add(bowl);

  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.28, 10), mats.flame);
  flame.position.y = 0.75;
  flame.userData = { baseY: 0.75, phase: x * 1.9 + z * 2.3 };
  lamp.add(flame);
  flames.push(flame);

  const haloMat = new THREE.SpriteMaterial({
    map: mats.haloTex,
    color: 0xffb84a,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const halo = new THREE.Sprite(haloMat);
  halo.position.y = 0.76;
  halo.scale.set(0.88, 0.88, 1);
  halo.userData = { baseScale: 0.88, phase: x * 1.9 + z * 2.3 };
  lamp.add(halo);
  halos.push(halo);

  parent.add(lamp);
}

function addKalashaFinial(
  parent: THREE.Group,
  x: number,
  y: number,
  z: number,
  scale: number,
  mats: SharedMaterials,
) {
  const points = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.28, 0.04),
    new THREE.Vector2(0.18, 0.16),
    new THREE.Vector2(0.36, 0.38),
    new THREE.Vector2(0.32, 0.6),
    new THREE.Vector2(0.12, 0.76),
    new THREE.Vector2(0.2, 0.88),
    new THREE.Vector2(0.07, 1.04),
    new THREE.Vector2(0.025, 1.5),
    new THREE.Vector2(0.0, 1.62),
  ];
  const mesh = new THREE.Mesh(new THREE.LatheGeometry(points, 20), mats.gold);
  mesh.position.set(x, y, z);
  mesh.scale.setScalar(scale);
  mesh.castShadow = true;
  parent.add(mesh);
}

function addSculptedPillar(
  parent: THREE.Group,
  x: number,
  y: number,
  z: number,
  height: number,
  mats: SharedMaterials,
) {
  const g = new THREE.Group();
  g.position.set(x, y, z);

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 0.42), mats.garnetStone);
  plinth.position.y = 0.1;
  g.add(plinth);

  const shaftPts = [
    new THREE.Vector2(0.18, 0.0),
    new THREE.Vector2(0.14, 0.18),
    new THREE.Vector2(0.12, height * 0.45),
    new THREE.Vector2(0.16, height * 0.68),
    new THREE.Vector2(0.1, height * 0.82),
    new THREE.Vector2(0.22, height * 0.94),
    new THREE.Vector2(0.2, height),
  ];
  const shaft = new THREE.Mesh(new THREE.LatheGeometry(shaftPts, 12), mats.sandstone);
  shaft.position.y = 0.18;
  shaft.castShadow = true;
  g.add(shaft);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.025, 8, 16), mats.gold);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.18 + height * 0.68;
  g.add(ring);

  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.46), mats.saffronStone);
  cap.position.y = 0.18 + height + 0.06;
  g.add(cap);

  parent.add(g);
}

function addMandalaIslandBase(
  parent: THREE.Group,
  mats: SharedMaterials,
  radius = 4.9,
) {
  // Deep carved lotus-mandala dais floor
  const topDisc = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius + 0.14, 0.22, 64), mats.mandalaFloor);
  topDisc.position.y = 0.15;
  topDisc.receiveShadow = true;
  parent.add(topDisc);

  // Sculpted stepped dark garnet stone base under-rim
  const lowerRim = new THREE.Mesh(new THREE.CylinderGeometry(radius + 0.14, radius + 0.48, 0.26, 48), mats.garnetStone);
  lowerRim.position.y = -0.02;
  lowerRim.receiveShadow = true;
  parent.add(lowerRim);

  // Gleaming gilded double torus cornice hugging the sanctuary dais
  const goldTrimTop = new THREE.Mesh(new THREE.TorusGeometry(radius - 0.04, 0.055, 10, 80), mats.gold);
  goldTrimTop.rotation.x = Math.PI / 2;
  goldTrimTop.position.y = 0.26;
  parent.add(goldTrimTop);

  const goldTrimBot = new THREE.Mesh(new THREE.TorusGeometry(radius + 0.14, 0.03, 8, 72), mats.antiqueBronze);
  goldTrimBot.rotation.x = Math.PI / 2;
  goldTrimBot.position.y = 0.08;
  parent.add(goldTrimBot);
}

function addMiniChhatri(
  parent: THREE.Group,
  x: number,
  y: number,
  z: number,
  mats: SharedMaterials,
) {
  const chhatri = new THREE.Group();
  chhatri.position.set(x, y, z);

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, 0.14, 8), mats.garnetStone);
  base.position.y = 0.07;
  chhatri.add(base);

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.85, 8), mats.sandstone);
    p.position.set(Math.cos(a) * 0.42, 0.52, Math.sin(a) * 0.42);
    p.castShadow = true;
    chhatri.add(p);
  }

  const eave = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.58, 0.12, 8), mats.crimsonLacquer);
  eave.position.y = 0.96;
  chhatri.add(eave);

  const domePts = [
    new THREE.Vector2(0.5, 0.0),
    new THREE.Vector2(0.52, 0.14),
    new THREE.Vector2(0.42, 0.34),
    new THREE.Vector2(0.24, 0.48),
    new THREE.Vector2(0.0, 0.54),
  ];
  const dome = new THREE.Mesh(new THREE.LatheGeometry(domePts, 18), mats.gold);
  dome.position.y = 1.02;
  dome.castShadow = true;
  chhatri.add(dome);

  addKalashaFinial(chhatri, 0, 1.54, 0, 0.2, mats);
  parent.add(chhatri);
}

function buildNagaraTemple(mats: SharedMaterials): {
  group: THREE.Group;
  flames: THREE.Mesh[];
  halos: THREE.Sprite[];
  flags: THREE.Mesh[];
  sanctumLightPos: THREE.Vector3;
} {
  const group = new THREE.Group();
  const flames: THREE.Mesh[] = [];
  const halos: THREE.Sprite[] = [];
  const flags: THREE.Mesh[] = [];

  addMandalaIslandBase(group, mats, 4.95);

  // 1. Stepped Royal Jagati Plinth in dark garnet & rich carved sandstone
  const jagati1 = new THREE.Mesh(new THREE.BoxGeometry(6.9, 0.44, 6.2), mats.garnetStone);
  jagati1.position.set(0, 0.48, 0);
  jagati1.castShadow = true;
  jagati1.receiveShadow = true;
  group.add(jagati1);

  const jagati2 = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.38, 5.5), mats.sandstone);
  jagati2.position.set(0, 0.88, 0);
  jagati2.castShadow = true;
  jagati2.receiveShadow = true;
  group.add(jagati2);

  const jagatiGold = new THREE.Mesh(new THREE.BoxGeometry(6.38, 0.1, 5.68), mats.gold);
  jagatiGold.position.set(0, 1.11, 0);
  group.add(jagatiGold);

  // Front grand entrance staircase flanked by brass lamp posts
  for (let i = 0; i < 4; i++) {
    const step = new THREE.Mesh(
      new THREE.BoxGeometry(1.85, 0.18, 0.42),
      i % 2 === 0 ? mats.garnetStone : mats.sandstoneDark,
    );
    step.position.set(0, 0.34 + i * 0.21, 3.45 - i * 0.28);
    step.castShadow = true;
    step.receiveShadow = true;
    group.add(step);
  }
  for (const sx of [-1.05, 1.05]) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.78, 1.38), mats.crimsonLacquer);
    cheek.position.set(sx, 0.65, 3.18);
    cheek.castShadow = true;
    group.add(cheek);
  }

  // 2. Garbhagriha Sanctum Core
  const sanctum = new THREE.Mesh(new THREE.BoxGeometry(2.75, 1.9, 2.75), mats.sandstone);
  sanctum.position.set(0, 2.1, -0.78);
  sanctum.castShadow = true;
  sanctum.receiveShadow = true;
  group.add(sanctum);

  // Rich sculpted mouldings & crimson/gold accent bands
  for (const [by, mat] of [
    [1.42, mats.crimsonLacquer],
    [2.18, mats.gold],
    [2.95, mats.saffronStone],
  ] as const) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(3.04, 0.14, 3.04), mat);
    band.position.set(0, by, -0.78);
    group.add(band);
  }

  // Cardinal carved golden shrine niches
  for (const [dx, dz, rot] of [
    [0, -1, 0],
    [1, 0, Math.PI / 2],
    [-1, 0, Math.PI / 2],
  ] as const) {
    const niche = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.68, 0.34), mats.saffronStone);
    niche.position.set(dx * 1.46, 2.08, -0.78 + dz * 1.46);
    niche.rotation.y = rot;
    niche.castShadow = true;
    group.add(niche);

    const inner = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.96, 0.38), mats.sanctumGlow);
    inner.position.set(dx * 1.49, 1.98, -0.78 + dz * 1.49);
    inner.rotation.y = rot;
    group.add(inner);

    const arch = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.14, 0.36), mats.gold);
    arch.position.set(dx * 1.47, 2.02, -0.78 + dz * 1.47);
    arch.rotation.y = rot;
    group.add(arch);
  }

  // 3. Soaring Sculpted Pancharatha Rekha-Shikhara Spire
  const spirePts = [
    new THREE.Vector2(1.48, 0.0),
    new THREE.Vector2(1.44, 0.48),
    new THREE.Vector2(1.32, 1.15),
    new THREE.Vector2(1.15, 1.82),
    new THREE.Vector2(0.92, 2.45),
    new THREE.Vector2(0.65, 2.98),
    new THREE.Vector2(0.44, 3.38),
    new THREE.Vector2(0.32, 3.55),
    new THREE.Vector2(0.0, 3.58),
  ];
  const shikhara = new THREE.Mesh(new THREE.LatheGeometry(spirePts, 8), mats.sandstone);
  shikhara.rotation.y = Math.PI / 8;
  shikhara.position.set(0, 3.02, -0.78);
  shikhara.castShadow = true;
  shikhara.receiveShadow = true;
  group.add(shikhara);

  // 4 cardinal gilded & saffron ribs soaring upward
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const ribPts = [
      new THREE.Vector2(0.48, 0.0),
      new THREE.Vector2(0.44, 0.85),
      new THREE.Vector2(0.36, 1.72),
      new THREE.Vector2(0.24, 2.55),
      new THREE.Vector2(0.14, 3.35),
      new THREE.Vector2(0.05, 3.5),
    ];
    const rib = new THREE.Mesh(new THREE.LatheGeometry(ribPts, 8), mats.saffronStone);
    rib.position.set(Math.sin(angle) * 0.72, 3.04, -0.78 + Math.cos(angle) * 0.72);
    rib.scale.set(1.12, 0.98, 0.65);
    rib.rotation.y = angle;
    rib.castShadow = true;
    group.add(rib);
  }

  // Gleaming golden bhumi rings ascending the spire
  for (let h = 0; h < 7; h++) {
    const t = h / 7;
    const y = 3.25 + t * 2.8;
    const r = 1.44 - t * 0.88;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(r, h % 2 === 0 ? 0.048 : 0.032, 8, 24),
      h % 2 === 0 ? mats.gold : mats.crimsonLacquer,
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, y, -0.78);
    group.add(ring);
  }

  // 8 Clustered miniature Urushringa spires (lower 4 + upper 4)
  const addUrushringaRing = (radius: number, baseY: number, scale: number, angleOffset: number) => {
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + angleOffset;
      const ox = Math.cos(a) * radius;
      const oz = -0.78 + Math.sin(a) * radius;
      const miniPts = [
        new THREE.Vector2(0.44 * scale, 0.0),
        new THREE.Vector2(0.37 * scale, 0.58 * scale),
        new THREE.Vector2(0.24 * scale, 1.2 * scale),
        new THREE.Vector2(0.11 * scale, 1.62 * scale),
        new THREE.Vector2(0.0, 1.68 * scale),
      ];
      const mini = new THREE.Mesh(new THREE.LatheGeometry(miniPts, 10), mats.saffronStone);
      mini.position.set(ox, baseY, oz);
      mini.castShadow = true;
      group.add(mini);
      addKalashaFinial(group, ox, baseY + 1.64 * scale, oz, 0.16 * scale, mats);
    }
  };
  addUrushringaRing(1.32, 3.04, 1.0, Math.PI / 4);
  addUrushringaRing(0.92, 4.18, 0.72, 0);

  // Carved golden Amalaka crown & gleaming Kalasha
  const amalaka = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.19, 12, 28), mats.gold);
  amalaka.rotation.x = Math.PI / 2;
  amalaka.position.set(0, 6.62, -0.78);
  amalaka.castShadow = true;
  group.add(amalaka);

  addKalashaFinial(group, 0, 6.78, -0.78, 0.76, mats);

  // Sacred fluttering saffron Dhvaja banner
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.036, 2.05, 8), mats.gold);
  pole.position.set(0.42, 7.0, -0.78);
  group.add(pole);

  const flagShape = new THREE.Shape();
  flagShape.moveTo(0, 0);
  flagShape.lineTo(1.35, 0.28);
  flagShape.lineTo(0, 0.58);
  flagShape.closePath();
  const flag = new THREE.Mesh(new THREE.ShapeGeometry(flagShape), mats.flagSaffron);
  flag.position.set(0.42, 7.36, -0.78);
  flag.userData = { baseRotY: 0.08, phase: 0.2 };
  group.add(flag);
  flags.push(flag);

  // 4. Sculpted Mandapa Pavilion with turned pillars & golden torana arch
  const mandapaBase = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.3, 2.2), mats.garnetStone);
  mandapaBase.position.set(0, 1.25, 1.5);
  mandapaBase.receiveShadow = true;
  group.add(mandapaBase);

  for (const [px, pz] of [
    [-1.12, 2.28],
    [1.12, 2.28],
    [-1.12, 0.9],
    [1.12, 0.9],
  ]) {
    addSculptedPillar(group, px, 1.38, pz, 1.34, mats);
  }

  // Glowing golden inner sanctum doorway radiating light
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.26, 1.54, 0.24), mats.gold);
  doorFrame.position.set(0, 2.02, 0.6);
  group.add(doorFrame);

  const doorOpening = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.28, 0.28), mats.sanctumVoid);
  doorOpening.position.set(0, 1.9, 0.62);
  group.add(doorOpening);

  const innerGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 1.05), mats.sanctumGlow);
  innerGlow.position.set(0, 1.88, 0.78);
  group.add(innerGlow);

  // Golden Torana arch spanning front mandapa pillars
  const torana = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.075, 10, 28, Math.PI), mats.gold);
  torana.position.set(0, 2.06, 2.28);
  group.add(torana);

  // Phamsana stepped pyramidal Mandapa roof with gold eaves
  for (let i = 0; i < 4; i++) {
    const w = 3.2 - i * 0.62;
    const d = 2.48 - i * 0.44;
    const tier = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.24, d),
      i % 2 === 0 ? mats.crimsonLacquer : mats.sandstone,
    );
    tier.position.set(0, 3.12 + i * 0.28, 1.5);
    tier.castShadow = true;
    group.add(tier);

    const lip = new THREE.Mesh(new THREE.BoxGeometry(w + 0.14, 0.06, d + 0.14), mats.gold);
    lip.position.set(0, 3.25 + i * 0.28, 1.5);
    group.add(lip);
  }
  addKalashaFinial(group, 0, 4.24, 1.5, 0.44, mats);

  // 2 Flanking Royal Corner Chhatri Domes (back courtyard corners)
  addMiniChhatri(group, -2.5, 1.15, -2.1, mats);
  addMiniChhatri(group, 2.5, 1.15, -2.1, mats);

  // 6 Glowing Brass Courtyard Diya Lamps
  addDiyaLamp(group, -2.55, 1.15, 2.18, 0.85, mats, flames, halos);
  addDiyaLamp(group, 2.55, 1.15, 2.18, 0.85, mats, flames, halos);
  addDiyaLamp(group, -1.6, 0.26, 3.82, 0.78, mats, flames, halos);
  addDiyaLamp(group, 1.6, 0.26, 3.82, 0.78, mats, flames, halos);
  addDiyaLamp(group, -3.95, 0.26, 0.2, 0.78, mats, flames, halos);
  addDiyaLamp(group, 3.95, 0.26, 0.2, 0.78, mats, flames, halos);

  return { group, flames, halos, flags, sanctumLightPos: new THREE.Vector3(0, 2.0, 1.4) };
}

function buildDravidianTemple(mats: SharedMaterials): {
  group: THREE.Group;
  flames: THREE.Mesh[];
  halos: THREE.Sprite[];
  flags: THREE.Mesh[];
  sanctumLightPos: THREE.Vector3;
} {
  const group = new THREE.Group();
  const flames: THREE.Mesh[] = [];
  const halos: THREE.Sprite[] = [];
  const flags: THREE.Mesh[] = [];

  addMandalaIslandBase(group, mats, 5.05);

  const courtyard = new THREE.Mesh(new THREE.BoxGeometry(7.7, 0.36, 6.6), mats.garnetStone);
  courtyard.position.set(0, 0.44, 0);
  courtyard.receiveShadow = true;
  group.add(courtyard);

  // Mirror-amber sacred reflection tank with floating lotus diyas
  const tankFrame = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.22, 1.98), mats.gold);
  tankFrame.position.set(0, 0.58, 2.08);
  group.add(tankFrame);

  const tankWater = new THREE.Mesh(new THREE.PlaneGeometry(4.06, 1.56), mats.poolAmber);
  tankWater.rotation.x = -Math.PI / 2;
  tankWater.position.set(0, 0.71, 2.08);
  group.add(tankWater);

  // 3 floating glowing lotus diyas on the reflection tank
  for (const fx of [-1.15, 0, 1.15]) {
    const floatFlame = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 8), mats.flame);
    floatFlame.position.set(fx, 0.8, 2.08 + (fx === 0 ? -0.18 : 0.18));
    floatFlame.userData = { baseY: 0.8, phase: fx * 2.5 };
    group.add(floatFlame);
    flames.push(floatFlame);

    const hMat = new THREE.SpriteMaterial({
      map: mats.haloTex,
      color: 0xffb348,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const hs = new THREE.Sprite(hMat);
    hs.position.set(fx, 0.82, 2.08 + (fx === 0 ? -0.18 : 0.18));
    hs.scale.set(0.65, 0.65, 1);
    hs.userData = { baseScale: 0.65, phase: fx * 2.5 };
    group.add(hs);
    halos.push(hs);
  }

  // Flanking Prakara courtyard walls with crimson copings & gold finials
  for (const wx of [-3.35, 3.35]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.4, 3.7), mats.sandstone);
    wall.position.set(wx, 1.28, -0.78);
    wall.castShadow = true;
    group.add(wall);

    const coping = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.18, 3.84), mats.crimsonLacquer);
    coping.position.set(wx, 2.04, -0.78);
    group.add(coping);

    addKalashaFinial(group, wx, 2.12, 0.85, 0.22, mats);
    addKalashaFinial(group, wx, 2.12, -2.4, 0.22, mats);
  }

  // Monumental Adhishthana base split by glowing vaulted gateway passage
  const gopZ = -0.88;
  for (const sx of [-1.72, 1.72]) {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.3, 2.58), mats.sandstone);
    pier.position.set(sx, 1.74, gopZ);
    pier.castShadow = true;
    pier.receiveShadow = true;
    group.add(pier);

    for (const px of [-0.62, 0, 0.62]) {
      const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.92, 2.74), mats.crimsonLacquer);
      pilaster.position.set(sx + px, 1.74, gopZ);
      group.add(pilaster);

      const capGold = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 2.8), mats.gold);
      capGold.position.set(sx + px, 2.68, gopZ);
      group.add(capGold);
    }
  }

  const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.56, 2.64), mats.gold);
  lintel.position.set(0, 2.62, gopZ);
  lintel.castShadow = true;
  group.add(lintel);

  const portalShadow = new THREE.Mesh(new THREE.BoxGeometry(1.24, 1.76, 2.15), mats.sanctumVoid);
  portalShadow.position.set(0, 1.48, gopZ);
  group.add(portalShadow);

  const gatewayGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.38), mats.sanctumGlow);
  gatewayGlow.position.set(0, 1.48, gopZ + 1.1);
  group.add(gatewayGlow);

  // 5 Receding Sculpted Talas with crimson/saffron/gold overhanging kapota eaves & shrines
  const miniGeo = new THREE.BoxGeometry(0.26, 0.36, 0.32);
  const shrineMatrices: THREE.Matrix4[] = [];
  const dummy = new THREE.Object3D();

  const tierMats = [mats.crimsonLacquer, mats.saffronStone, mats.sandstone, mats.crimsonLacquer, mats.saffronStone];
  let currY = 2.9;
  for (let t = 0; t < 5; t++) {
    const w = 5.42 - t * 0.72;
    const d = 2.48 - t * 0.28;
    const h = 0.62 - t * 0.04;

    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), tierMats[t]);
    body.position.set(0, currY + h / 2, gopZ);
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.26, 0.12, d + 0.26), mats.gold);
    band.position.set(0, currY + h + 0.05, gopZ);
    group.add(band);

    const countX = Math.max(4, 8 - t);
    for (let i = 0; i < countX; i++) {
      const fx = -w * 0.43 + (i / (countX - 1)) * w * 0.86;
      for (const side of [1, -1]) {
        dummy.position.set(fx, currY + h * 0.54, gopZ + side * (d / 2 + 0.06));
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 0.94 + (i % 2) * 0.26, 1);
        dummy.updateMatrix();
        shrineMatrices.push(dummy.matrix.clone());
      }
    }

    currY += h + 0.13;
  }

  const instShrines = new THREE.InstancedMesh(miniGeo, mats.gold, shrineMatrices.length);
  shrineMatrices.forEach((m, i) => instShrines.setMatrixAt(i, m));
  instShrines.instanceMatrix.needsUpdate = true;
  instShrines.computeBoundingSphere();
  group.add(instShrines);

  // Curved Sala Barrel-Vault Crown Roof with gilded Kirtimukha sun discs
  const crownShape = new THREE.Shape();
  crownShape.moveTo(-0.56, 0);
  crownShape.quadraticCurveTo(-0.64, 0.68, 0, 1.08);
  crownShape.quadraticCurveTo(0.64, 0.68, 0.56, 0);
  crownShape.closePath();

  const crownGeo = new THREE.ExtrudeGeometry(crownShape, {
    depth: 2.4,
    bevelEnabled: true,
    bevelThickness: 0.07,
    bevelSize: 0.05,
    bevelSegments: 2,
  });
  crownGeo.center();
  const crown = new THREE.Mesh(crownGeo, mats.crimsonLacquer);
  crown.rotation.y = Math.PI / 2;
  crown.position.set(0, currY + 0.5, gopZ);
  crown.castShadow = true;
  group.add(crown);

  for (const sx of [-1.28, 1.28]) {
    const sunDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 20), mats.gold);
    sunDisc.rotation.z = Math.PI / 2;
    sunDisc.position.set(sx, currY + 0.56, gopZ);
    group.add(sunDisc);
  }

  // 7 gleaming gold Kalasham Finials
  for (let i = 0; i < 7; i++) {
    const kx = -0.98 + (i / 6) * 1.96;
    addKalashaFinial(group, kx, currY + 1.0, gopZ, 0.3, mats);
  }

  // Twin tall Deepastambha Brass Lamp Towers flanking the tank
  for (const lx of [-2.52, 2.52]) {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.2, 2.42, 12), mats.gold);
    pillar.position.set(lx, 1.82, 2.08);
    pillar.castShadow = true;
    group.add(pillar);

    for (const dy of [1.52, 2.15, 2.78]) {
      const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.14, 0.12, 14), mats.antiqueBronze);
      tray.position.set(lx, dy, 2.08);
      group.add(tray);

      const glow = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.22, 8), mats.flame);
      glow.position.set(lx, dy + 0.18, 2.08);
      glow.userData = { baseY: dy + 0.18, phase: lx + dy };
      group.add(glow);
      flames.push(glow);

      const hm = new THREE.SpriteMaterial({
        map: mats.haloTex,
        color: 0xffb84a,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const hs = new THREE.Sprite(hm);
      hs.position.set(lx, dy + 0.2, 2.08);
      hs.scale.set(0.75, 0.75, 1);
      hs.userData = { baseScale: 0.75, phase: lx + dy };
      group.add(hs);
      halos.push(hs);
    }
  }

  addDiyaLamp(group, -1.75, 0.62, 3.12, 0.75, mats, flames, halos);
  addDiyaLamp(group, 1.75, 0.62, 3.12, 0.75, mats, flames, halos);

  return { group, flames, halos, flags, sanctumLightPos: new THREE.Vector3(0, 1.8, 0.85) };
}

function buildStupaTemple(mats: SharedMaterials): {
  group: THREE.Group;
  flames: THREE.Mesh[];
  halos: THREE.Sprite[];
  flags: THREE.Mesh[];
  prayerWheelGroup: THREE.Object3D;
  sanctumLightPos: THREE.Vector3;
} {
  const group = new THREE.Group();
  const flames: THREE.Mesh[] = [];
  const halos: THREE.Sprite[] = [];
  const flags: THREE.Mesh[] = [];

  addMandalaIslandBase(group, mats, 5.05);

  // Broad luminous ivory terraces bordered by crimson & molten gold
  const terrace1 = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.56, 6.6), mats.ivoryPlaster);
  terrace1.position.set(0, 0.54, 0);
  terrace1.castShadow = true;
  terrace1.receiveShadow = true;
  group.add(terrace1);

  const trim1 = new THREE.Mesh(new THREE.BoxGeometry(6.76, 0.14, 6.76), mats.crimsonLacquer);
  trim1.position.set(0, 0.85, 0);
  group.add(trim1);

  const terrace2 = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.52, 5.1), mats.ivoryPlaster);
  terrace2.position.set(0, 1.14, 0);
  terrace2.castShadow = true;
  terrace2.receiveShadow = true;
  group.add(terrace2);

  const trim2 = new THREE.Mesh(new THREE.BoxGeometry(5.26, 0.12, 5.26), mats.gold);
  trim2.position.set(0, 1.42, 0);
  group.add(trim2);

  for (let i = 0; i < 4; i++) {
    const stairGroup = new THREE.Group();
    stairGroup.rotation.y = (i * Math.PI) / 2;
    for (let s = 0; s < 4; s++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.22, 0.34), mats.garnetStone);
      step.position.set(0, 0.38 + s * 0.28, 3.6 - s * 0.28);
      stairGroup.add(step);
    }
    group.add(stairGroup);
  }

  // Luminous Anda Dome + golden lotus drum band
  const domePts = [
    new THREE.Vector2(2.12, 0.0),
    new THREE.Vector2(2.26, 0.2),
    new THREE.Vector2(2.18, 0.44),
    new THREE.Vector2(2.08, 0.74),
    new THREE.Vector2(1.94, 1.22),
    new THREE.Vector2(1.66, 1.68),
    new THREE.Vector2(1.22, 2.1),
    new THREE.Vector2(0.66, 2.36),
    new THREE.Vector2(0.0, 2.42),
  ];
  const dome = new THREE.Mesh(new THREE.LatheGeometry(domePts, 40), mats.ivoryPlaster);
  dome.position.set(0, 1.48, 0);
  dome.castShadow = true;
  dome.receiveShadow = true;
  group.add(dome);

  const sash = new THREE.Mesh(new THREE.TorusGeometry(1.98, 0.09, 12, 56), mats.gold);
  sash.rotation.x = Math.PI / 2;
  sash.position.set(0, 2.55, 0);
  group.add(sash);

  const lowerGoldBand = new THREE.Mesh(new THREE.TorusGeometry(2.24, 0.055, 10, 56), mats.crimsonLacquer);
  lowerGoldBand.rotation.x = Math.PI / 2;
  lowerGoldBand.position.set(0, 1.68, 0);
  group.add(lowerGoldBand);

  // Gilded Harmika Box with painted sacred wisdom eyes
  const harmika = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.98, 1.26), mats.harmikaEyes);
  harmika.position.set(0, 4.2, 0);
  harmika.castShadow = true;
  group.add(harmika);

  const harmikaCap = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.14, 1.44), mats.gold);
  harmikaCap.position.set(0, 4.74, 0);
  group.add(harmikaCap);

  // 13-Ring Golden Enlightenment Spire
  const spirePts: THREE.Vector2[] = [new THREE.Vector2(0.58, 0)];
  for (let i = 0; i < 13; i++) {
    const t = i / 13;
    const baseR = 0.58 * (1 - t * 0.78);
    const y0 = t * 2.15;
    spirePts.push(new THREE.Vector2(baseR, y0 + 0.04));
    spirePts.push(new THREE.Vector2(baseR * 0.8, y0 + 0.14));
  }
  spirePts.push(new THREE.Vector2(0.06, 2.25));
  spirePts.push(new THREE.Vector2(0, 2.3));

  const spire = new THREE.Mesh(new THREE.LatheGeometry(spirePts, 28), mats.gold);
  spire.position.set(0, 4.8, 0);
  spire.castShadow = true;
  group.add(spire);

  const parasol = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.58, 0.14, 24), mats.antiqueBronze);
  parasol.position.set(0, 7.06, 0);
  group.add(parasol);
  addKalashaFinial(group, 0, 7.12, 0, 0.5, mats);

  // Perimeter Rotating Brass Prayer Wheel Ring (24 cylinders!)
  const prayerWheelGroup = new THREE.Group();
  const wheelCount = 24;
  const wheelGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.44, 14);
  const wheelInst = new THREE.InstancedMesh(wheelGeo, mats.gold, wheelCount);
  const postGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.74, 6);
  const postInst = new THREE.InstancedMesh(postGeo, mats.timber, wheelCount);
  const dummy = new THREE.Object3D();

  for (let i = 0; i < wheelCount; i++) {
    const a = (i / wheelCount) * Math.PI * 2;
    const r = 3.85;
    dummy.position.set(Math.cos(a) * r, 0.64, Math.sin(a) * r);
    dummy.rotation.set(0, -a, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    wheelInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(Math.cos(a) * r, 0.62, Math.sin(a) * r);
    dummy.updateMatrix();
    postInst.setMatrixAt(i, dummy.matrix);
  }
  wheelInst.computeBoundingSphere();
  postInst.computeBoundingSphere();
  prayerWheelGroup.add(wheelInst);
  prayerWheelGroup.add(postInst);
  group.add(prayerWheelGroup);

  // 4 Warm Saffron / Gold / Crimson Prayer Flag Lines sloping gracefully from the spire
  const flagMats = [mats.flagSaffron, mats.flagGold, mats.flagCrimson];
  const corners = [
    [-2.95, -2.95],
    [2.95, -2.95],
    [2.95, 2.95],
    [-2.95, 2.95],
  ];
  corners.forEach(([cx, cz], idx) => {
    const start = new THREE.Vector3(0, 6.12, 0);
    const end = new THREE.Vector3(cx, 1.38, cz);
    const mid = start.clone().lerp(end, 0.5);
    mid.y -= 0.48;
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const cord = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.014, 4, false), mats.gold);
    group.add(cord);

    for (let f = 1; f <= 6; f++) {
      const p = curve.getPoint(f / 7);
      const pennant = new THREE.Mesh(
        new THREE.PlaneGeometry(0.28, 0.24),
        flagMats[(f + idx) % flagMats.length],
      );
      pennant.position.set(p.x, p.y - 0.12, p.z);
      const baseRotY = Math.atan2(cx, cz);
      pennant.rotation.y = baseRotY;
      pennant.userData = { baseRotY, phase: f * 0.9 + idx * 1.4 };
      group.add(pennant);
      flags.push(pennant);
    }
  });

  // 4 Corner Butter-Lamp Offering Braziers with glowing sprite halos
  addDiyaLamp(group, -2.62, 0.9, 2.62, 0.78, mats, flames, halos);
  addDiyaLamp(group, 2.62, 0.9, 2.62, 0.78, mats, flames, halos);
  addDiyaLamp(group, -2.62, 0.9, -2.62, 0.78, mats, flames, halos);
  addDiyaLamp(group, 2.62, 0.9, -2.62, 0.78, mats, flames, halos);

  return { group, flames, halos, flags, prayerWheelGroup, sanctumLightPos: new THREE.Vector3(0, 3.6, 2.8) };
}

export function buildTempleModel(
  templeId: TempleId,
  maxAnisotropy: number,
): TempleSceneAssets {
  const mats = createSharedMaterials(maxAnisotropy);

  let built: {
    group: THREE.Group;
    flames: THREE.Mesh[];
    halos: THREE.Sprite[];
    flags: THREE.Mesh[];
    prayerWheelGroup?: THREE.Object3D;
    sanctumLightPos: THREE.Vector3;
  };

  if (templeId === 'dravidian') {
    built = buildDravidianTemple(mats);
  } else if (templeId === 'stupa') {
    built = buildStupaTemple(mats);
  } else {
    built = buildNagaraTemple(mats);
  }

  const dispose = () => {
    built.group.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose();
        const m = mesh.material;
        if (Array.isArray(m)) {
          m.forEach((mat) => mat.dispose());
        } else {
          m?.dispose();
        }
      } else if ((obj as THREE.Sprite).isSprite) {
        const sprite = obj as THREE.Sprite;
        sprite.material.dispose();
      }
    });
    mats.textures.forEach((t) => t.dispose());
  };

  return {
    group: built.group,
    diyaFlames: built.flames,
    flameHalos: built.halos,
    bannerFlags: built.flags,
    prayerWheelGroup: built.prayerWheelGroup,
    sanctumLightPos: built.sanctumLightPos,
    dispose,
  };
}
