import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { Language, LightingMood, TempleId } from '../types';
import { TEMPLE_MODELS } from '../data/content';
import { TRANSLATIONS } from '../data/translations';

interface TempleSanctum3DProps {
  templeId: TempleId;
  onSelectTemple: (id: TempleId) => void;
  language: Language;
  onExploreMap: () => void;
}

const TEMPLE_MEDIA: Record<TempleId, { src: string; mood: LightingMood }> = {
  nagara: {
    src: '/src/assets/images/temple_nagara_real_1798053529584.jpg',
    mood: 'dawn',
  },
  dravidian: {
    src: '/src/assets/images/temple_dravidian_real_1798053532415.jpg',
    mood: 'dusk',
  },
  stupa: {
    src: '/src/assets/images/temple_stupa_real_1798053531564.jpg',
    mood: 'golden',
  },
};

const AUTO_ORDER: TempleId[] = ['nagara', 'dravidian', 'stupa'];
const IMG_ASPECT = 16 / 9;

function createGlowDiscTexture(): THREE.CanvasTexture {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 240, 180, 0.96)');
    grad.addColorStop(0.38, 'rgba(255, 168, 56, 0.5)');
    grad.addColorStop(1, 'rgba(217, 83, 22, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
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

export function TempleSanctum3D({
  templeId,
  onSelectTemple,
  language,
  onExploreMap,
}: TempleSanctum3DProps) {
  const t = TRANSLATIONS[language].hero;
  const activeMeta = TEMPLE_MODELS.find((m) => m.id === templeId) ?? TEMPLE_MODELS[0];
  const activeMood = TEMPLE_MEDIA[templeId].mood;

  const [contextLost, setContextLost] = useState(false);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const templeIdRef = useRef<TempleId>(templeId);
  const onSelectTempleRef = useRef(onSelectTemple);
  const isDraggingRef = useRef(false);
  const triggerSwitchRef = useRef<((next: TempleId) => void) | null>(null);

  useEffect(() => {
    onSelectTempleRef.current = onSelectTemple;
  }, [onSelectTemple]);

  useEffect(() => {
    if (templeId !== templeIdRef.current) {
      templeIdRef.current = templeId;
      triggerSwitchRef.current?.(templeId);
    }
  }, [templeId]);

  // Automatic smooth cycling through all 3 real temples
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      if (isDraggingRef.current) return;
      const idx = AUTO_ORDER.indexOf(templeIdRef.current);
      const next = AUTO_ORDER[(idx + 1) % AUTO_ORDER.length];
      templeIdRef.current = next;
      triggerSwitchRef.current?.(next);
      onSelectTempleRef.current(next);
    }, 7500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 1080;
    const height = container.clientHeight || 580;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1b0710);

    const FOV = 40;
    const CAM_Z = 5.2;
    const camera = new THREE.PerspectiveCamera(FOV, width / height, 0.1, 60);
    camera.position.set(0, 0, CAM_Z);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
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

    const loader = new THREE.TextureLoader();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const loadedTextures: Record<TempleId, THREE.Texture> = {} as Record<TempleId, THREE.Texture>;

    AUTO_ORDER.forEach((id) => {
      const tex = loader.load(TEMPLE_MEDIA[id].src);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(4, maxAniso);
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      loadedTextures[id] = tex;
    });

    // 1. Softly blurred matching ambient backdrop filling wide edges cleanly (zero harsh black bars)
    const bgGeo = new THREE.PlaneGeometry(1, 1);
    const bgMat = new THREE.ShaderMaterial({
      uniforms: {
        uTexA: { value: loadedTextures[templeIdRef.current] },
        uTexB: { value: loadedTextures[templeIdRef.current] },
        uMix: { value: 0 },
      },
      depthWrite: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexA;
        uniform sampler2D uTexB;
        uniform float uMix;
        varying vec2 vUv;

        vec3 sampleBlur(sampler2D tex, vec2 uv) {
          vec2 off = vec2(0.022, 0.032);
          vec3 c = texture2D(tex, uv).rgb * 0.24;
          c += texture2D(tex, clamp(uv + vec2(off.x, 0.0), 0.01, 0.99)).rgb * 0.14;
          c += texture2D(tex, clamp(uv - vec2(off.x, 0.0), 0.01, 0.99)).rgb * 0.14;
          c += texture2D(tex, clamp(uv + vec2(0.0, off.y), 0.01, 0.99)).rgb * 0.12;
          c += texture2D(tex, clamp(uv - vec2(0.0, off.y), 0.01, 0.99)).rgb * 0.12;
          c += texture2D(tex, clamp(uv + off, 0.01, 0.99)).rgb * 0.06;
          c += texture2D(tex, clamp(uv - off, 0.01, 0.99)).rgb * 0.06;
          c += texture2D(tex, clamp(uv + vec2(off.x, -off.y), 0.01, 0.99)).rgb * 0.06;
          c += texture2D(tex, clamp(uv + vec2(-off.x, off.y), 0.01, 0.99)).rgb * 0.06;
          return c;
        }

        void main() {
          vec3 a = sampleBlur(uTexA, vUv);
          vec3 b = sampleBlur(uTexB, vUv);
          vec3 col = mix(a, b, smoothstep(0.0, 1.0, uMix));
          // Match warm edge luminance softly so any ultrawide margin blends seamlessly
          col = mix(vec3(0.14, 0.045, 0.065), col * 0.86, 0.88);
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }
      `,
    });
    const bgMesh = new THREE.Mesh(bgGeo, bgMat);
    bgMesh.position.z = -0.35;
    scene.add(bgMesh);

    // 2. Main UNCROPPED full 16:9 temple plane — shows 100% of every image top-to-bottom & side-to-side!
    const fgGeo = new THREE.PlaneGeometry(1, 1);
    const fgMat = new THREE.ShaderMaterial({
      uniforms: {
        uTexA: { value: loadedTextures[templeIdRef.current] },
        uTexB: { value: loadedTextures[templeIdRef.current] },
        uMix: { value: 0 },
        uTime: { value: 0 },
        uFeatherSides: { value: 0 },
      },
      transparent: true,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uTexA;
        uniform sampler2D uTexB;
        uniform float uMix;
        uniform float uTime;
        uniform float uFeatherSides;
        varying vec2 vUv;

        void main() {
          vec3 colA = texture2D(uTexA, vUv).rgb;
          vec3 colB = texture2D(uTexB, vUv).rgb;
          vec3 col = mix(colA, colB, smoothstep(0.0, 1.0, uMix));

          // Ultra-subtle warm candlelight breathing pulse along lower sanctuary steps/water
          float lowerGlow = smoothstep(0.32, 0.0, vUv.y);
          float pulse = 0.5 + 0.5 * sin(uTime * 3.0 + sin(uTime * 1.3));
          col += vec3(0.025, 0.011, 0.002) * lowerGlow * pulse;

          // Soft wide feathered seam only if viewport aspect differs from 16:9
          float edgeMask = 1.0;
          if (uFeatherSides > 0.5) {
            edgeMask = smoothstep(0.0, 0.075, vUv.x) * smoothstep(1.0, 0.925, vUv.x);
          }

          gl_FragColor = vec4(col, edgeMask);
          #include <colorspace_fragment>
        }
      `,
    });
    const fgMesh = new THREE.Mesh(fgGeo, fgMat);
    scene.add(fgMesh);

    const layoutPlanes = (w: number, h: number) => {
      const viewAspect = w / h;
      const visH = 2 * CAM_Z * Math.tan(THREE.MathUtils.degToRad(FOV / 2));
      const visW = visH * viewAspect;

      // Ambient blurred backdrop covers full viewport cleanly with generous margin
      const bgVisH = 2 * (CAM_Z + 0.35) * Math.tan(THREE.MathUtils.degToRad(FOV / 2));
      bgMesh.scale.set(bgVisH * Math.max(viewAspect, IMG_ASPECT) * 1.06, bgVisH * 1.06, 1);

      // Foreground temple photo fits 100% EXACTLY inside viewport (ZERO top/bottom/side crop!)
      if (viewAspect >= IMG_ASPECT) {
        const fgH = visH;
        const fgW = fgH * IMG_ASPECT;
        fgMesh.scale.set(fgW, fgH, 1);
        fgMat.uniforms.uFeatherSides.value = viewAspect > IMG_ASPECT + 0.03 ? 1.0 : 0.0;
      } else {
        const fgW = visW;
        const fgH = fgW / IMG_ASPECT;
        fgMesh.scale.set(fgW, fgH, 1);
        fgMat.uniforms.uFeatherSides.value = 0.0;
      }
    };

    layoutPlanes(width, height);

    // 3. Real-time blinking warm 3D stars drifting across the upper sky
    const starCount = 96;
    const starPos = new Float32Array(starCount * 3);
    const starPhase = new Float32Array(starCount);
    const starSize = new Float32Array(starCount);
    let seed = 8821;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (rand() - 0.5) * 9.4;
      starPos[i * 3 + 1] = 0.35 + rand() * 1.8;
      starPos[i * 3 + 2] = 0.5 + rand() * 1.4;
      starPhase[i] = rand() * Math.PI * 2;
      starSize[i] = rand() > 0.8 ? 13 + rand() * 10 : 5 + rand() * 7;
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
          float wave = 0.5 + 0.5 * sin(uTime * 2.8 + aPhase);
          float flash = pow(max(0.0, sin(uTime * 1.9 + aPhase * 1.7)), 8.0);
          vTwinkle = 0.14 + wave * 0.45 + flash * 0.65;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio * (0.72 + 0.42 * vTwinkle);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying float vTwinkle;
        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          if (d > 0.5) discard;
          float core = pow(smoothstep(0.5, 0.0, d), 3.4);
          float rayX = exp(-abs(uv.y) * 26.0) * smoothstep(0.5, 0.04, abs(uv.x));
          float rayY = exp(-abs(uv.x) * 26.0) * smoothstep(0.5, 0.04, abs(uv.y));
          float a = (core + (rayX + rayY) * 0.45) * vTwinkle * 0.68;
          gl_FragColor = vec4(1.0, 0.9, 0.66, clamp(a, 0.0, 1.0));
        }
      `,
    });
    const skyStars = new THREE.Points(starGeo, starMat);
    scene.add(skyStars);

    // 4. Rising golden diya fireflies floating in 3D foreground depth
    const emberCount = 44;
    const emberPos = new Float32Array(emberCount * 3);
    const emberBaseY = new Float32Array(emberCount);
    const emberSpeed = new Float32Array(emberCount);
    for (let i = 0; i < emberCount; i++) {
      emberPos[i * 3] = (rand() - 0.5) * 9.2;
      emberBaseY[i] = -2.0 + rand() * 4.0;
      emberPos[i * 3 + 1] = emberBaseY[i];
      emberPos[i * 3 + 2] = 0.7 + rand() * 1.6;
      emberSpeed[i] = 0.16 + rand() * 0.28;
    }
    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
    const emberTex = createGlowDiscTexture();
    const emberMat = new THREE.PointsMaterial({
      map: emberTex,
      color: 0xffd06a,
      size: 0.14,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const embers = new THREE.Points(emberGeo, emberMat);
    scene.add(embers);

    // Gentle interactive 3D depth parallax on the floating stars & embers (zero cropping of photo!)
    const targetParallax = new THREE.Vector2(0, 0);
    const currentParallax = new THREE.Vector2(0, 0);
    let dragStartX = 0;
    let dragStartY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDraggingRef.current = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (isDraggingRef.current) {
        const dx = (e.clientX - dragStartX) / Math.max(200, rect.width);
        const dy = (e.clientY - dragStartY) / Math.max(200, rect.height);
        targetParallax.x = THREE.MathUtils.clamp(-dx * 2.0, -1, 1);
        targetParallax.y = THREE.MathUtils.clamp(dy * 1.5, -1, 1);
      } else {
        const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 1.0;
        const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * -0.8;
        targetParallax.set(THREE.MathUtils.clamp(nx, -0.5, 0.5), THREE.MathUtils.clamp(ny, -0.4, 0.4));
      }
    };
    const onPointerUp = () => {
      isDraggingRef.current = false;
    };
    const onPointerLeave = () => {
      isDraggingRef.current = false;
      targetParallax.set(0, 0);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    let transitioning = false;
    let mixProgress = 0;

    triggerSwitchRef.current = (nextId: TempleId) => {
      const nextTex = loadedTextures[nextId];
      if (!nextTex) return;
      bgMat.uniforms.uTexB.value = nextTex;
      fgMat.uniforms.uTexB.value = nextTex;
      transitioning = true;
      mixProgress = 0;
    };

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let frameId = 0;
    let disposed = false;
    const startMs = performance.now();
    let lastMs = startMs;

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
            frameId = window.setTimeout(cb, 90);
          }
        };
        frameId = window.setTimeout(poll, 8);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    }

    function renderFrame(nowMs: number) {
      const dt = Math.min(0.1, (nowMs - lastMs) * 0.001);
      lastMs = nowMs;
      const elapsed = prefersReduced ? 1.2 : (nowMs - startMs) * 0.001;

      fgMat.uniforms.uTime.value = elapsed;
      starMat.uniforms.uTime.value = elapsed;

      if (transitioning) {
        mixProgress += isSoftwareGl ? 0.14 : dt * 0.9;
        if (mixProgress >= 1) {
          bgMat.uniforms.uTexA.value = bgMat.uniforms.uTexB.value;
          fgMat.uniforms.uTexA.value = fgMat.uniforms.uTexB.value;
          bgMat.uniforms.uMix.value = 0;
          fgMat.uniforms.uMix.value = 0;
          transitioning = false;
        } else {
          bgMat.uniforms.uMix.value = mixProgress;
          fgMat.uniforms.uMix.value = mixProgress;
        }
      }

      // Smooth 3D atmospheric depth parallax on stars & embers — photo stays perfectly locked inside frame
      currentParallax.lerp(targetParallax, isSoftwareGl ? 0.25 : 0.06);
      skyStars.position.set(currentParallax.x * 0.34, currentParallax.y * 0.2, 0);
      skyStars.rotation.y = currentParallax.x * 0.06;
      embers.position.set(currentParallax.x * 0.65, currentParallax.y * 0.3, 0);
      embers.rotation.y = currentParallax.x * 0.12;
      fgMesh.rotation.set(0, 0, 0);

      const eAttr = emberGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < emberCount; i++) {
        const y = ((emberBaseY[i] + elapsed * emberSpeed[i] + 2.0) % 4.0) - 2.0;
        eAttr.setY(i, y);
      }
      eAttr.needsUpdate = true;

      renderer.render(scene, camera);
    }

    function tick() {
      if (disposed) return;
      renderFrame(performance.now());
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
      const h = Math.max(160, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      layoutPlanes(w, h);
      renderer.setSize(w, h, false);
      starMat.uniforms.uPixelRatio.value = renderer.getPixelRatio();
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', handleLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleRestored);
      bgGeo.dispose();
      bgMat.dispose();
      fgGeo.dispose();
      fgMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      emberGeo.dispose();
      emberMat.dispose();
      emberTex.dispose();
      Object.values(loadedTextures).forEach((tx) => tx.dispose());
      renderer.dispose();
      triggerSwitchRef.current = null;
    };
  }, []);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-[#F5C75E]/40 bg-[#1B0810] shadow-[0_24px_60px_-20px_rgba(217,83,22,0.42)]">
      {/* Mobile title header sits above the picture so 100% of the temple stays unobstructed */}
      <div className="flex items-center justify-between border-b border-[#F5C75E]/25 bg-[#1B0710] px-3.5 py-2 sm:hidden">
        <div>
          <p className="text-[10px] font-medium text-[#F5C75E]">
            {activeMeta.tradition} · {activeMeta.period}
          </p>
          <p className="font-display text-sm font-semibold tracking-wide text-[#FFF5E4]">
            {activeMeta.name}
          </p>
        </div>
      </div>

      {/* Exact 16:9 uncropped photorealistic temple showcase filling the frame top-to-bottom */}
      <div
        ref={mountRef}
        data-testid="temple-3d-canvas"
        data-temple={templeId}
        data-lighting={activeMood}
        className="aspect-video w-full cursor-grab active:cursor-grabbing"
        aria-label={`${activeMeta.name} photorealistic full-frame 3D temple showcase`}
      />

      {contextLost && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1D0811] p-6 text-center">
          <img
            src={TEMPLE_MEDIA[templeId].src}
            alt={activeMeta.name}
            className="absolute inset-0 h-full w-full object-contain opacity-90"
          />
          <div className="relative z-10">
            <p className="font-display text-xl text-[#FFD97A]">{activeMeta.name}</p>
            <button
              type="button"
              onClick={onExploreMap}
              className="mt-4 rounded-md bg-[#D95316] px-5 py-2.5 text-sm font-medium text-[#FFF9F0] transition-colors hover:bg-[#B53E0D]"
            >
              {TRANSLATIONS[language].hero.secondaryCta}
            </button>
          </div>
        </div>
      )}

      {/* Quiet Top-Left Model Title Overlay (desktop / tablet only so mobile remains completely unobstructed) */}
      <div className="pointer-events-none hidden sm:flex absolute top-4 left-4 right-4 items-start justify-between gap-4">
        <div className="rounded-lg border border-[#F5C75E]/35 bg-[#1B0710]/82 px-3.5 py-2">
          <p className="text-[11px] font-medium text-[#F5C75E]">
            {activeMeta.tradition} · {activeMeta.period}
          </p>
          <p className="font-display text-base font-semibold tracking-wide text-[#FFF5E4]">
            {activeMeta.name}
          </p>
        </div>
        <div className="rounded-lg border border-[#F5C75E]/28 bg-[#1B0710]/80 px-3 py-1.5 text-xs text-[#E8CBB8]">
          {t.rotateHint}
        </div>
      </div>
    </div>
  );
}
