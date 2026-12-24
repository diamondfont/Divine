import { useEffect, useRef } from 'react';
import * as THREE from 'three';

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

export function DivineStarfield3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = window.innerWidth || 1280;
    const height = window.innerHeight || 720;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 140);
    camera.position.set(0, 0, 22);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x16070d, 1);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 1. Warm royal cosmic nebula backdrop dome (garnet-wine -> saffron-amber glow, ZERO blue)
    const backdropGeo = new THREE.PlaneGeometry(140, 90);
    const backdropMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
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
        uniform float uTime;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv - 0.5;
          float waveA = sin(p.x * 4.2 + uTime * 0.12) * cos(p.y * 3.4 - uTime * 0.08);
          float waveB = sin((p.x + p.y) * 3.8 - uTime * 0.09);

          vec3 deepWine = vec3(0.11, 0.03, 0.06);
          vec3 royalGarnet = vec3(0.24, 0.055, 0.11);
          vec3 warmSaffron = vec3(0.56, 0.21, 0.07);
          vec3 templeGold = vec3(0.76, 0.52, 0.17);

          float core = smoothstep(0.75, 0.0, length(p * vec2(1.0, 1.25)));
          float saffronBand = smoothstep(0.65, 0.0, length((vUv - vec2(0.2, 0.8)) * vec2(1.1, 1.3)));
          float goldBand = smoothstep(0.6, 0.0, length((vUv - vec2(0.84, 0.28)) * vec2(1.2, 1.4)));
          float shimmer = 0.5 + 0.5 * (waveA * 0.6 + waveB * 0.4);

          vec3 col = mix(deepWine, royalGarnet, clamp(core * 0.85 + shimmer * 0.18, 0.0, 1.0));
          col += warmSaffron * (saffronBand * 0.26 + core * shimmer * 0.08);
          col += templeGold * (goldBand * 0.2 + pow(shimmer, 3.0) * core * 0.06);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const backdropMesh = new THREE.Mesh(backdropGeo, backdropMat);
    backdropMesh.position.z = -38;
    scene.add(backdropMesh);

    // 2. Blinking 3D starfield with crisp 4-point celestial sparkle flares
    const starCount = 340;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const sizes = new Float32Array(starCount);
    const phases = new Float32Array(starCount);
    const speeds = new Float32Array(starCount);

    let seed = 9419;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const starPalette = [
      new THREE.Color(0xfff4d6), // warm pearl ivory
      new THREE.Color(0xffd26a), // molten temple gold
      new THREE.Color(0xffa759), // saffron amber
      new THREE.Color(0xffc09f), // soft rose champagne
      new THREE.Color(0xffe7a8), // bright diya gold
    ];

    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (rand() - 0.5) * 68;
      positions[i * 3 + 1] = (rand() - 0.5) * 44;
      positions[i * 3 + 2] = -32 + rand() * 44;

      const tint = starPalette[Math.floor(rand() * starPalette.length)];
      colors[i * 3] = tint.r;
      colors[i * 3 + 1] = tint.g;
      colors[i * 3 + 2] = tint.b;

      const heroStar = rand() > 0.86;
      sizes[i] = heroStar ? 22 + rand() * 20 : 8 + rand() * 13;
      phases[i] = rand() * Math.PI * 2;
      speeds[i] = heroStar ? 1.8 + rand() * 2.4 : 1.0 + rand() * 2.1;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    starGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    starGeo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));

    const starMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute vec3 aColor;
        attribute float aSize;
        attribute float aPhase;
        attribute float aSpeed;
        uniform float uTime;
        uniform float uPixelRatio;
        varying vec3 vColor;
        varying float vTwinkle;

        void main() {
          vColor = aColor;
          // Distinct natural blinking rhythm (smooth pulse + sharp sparkle peak)
          float baseWave = 0.5 + 0.5 * sin(uTime * aSpeed + aPhase);
          float sparkle = pow(max(0.0, sin(uTime * (aSpeed * 0.7) + aPhase * 1.9)), 8.0);
          vTwinkle = 0.18 + baseWave * 0.58 + sparkle * 0.65;

          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          float distScale = 28.0 / max(8.0, -mvPosition.z);
          gl_PointSize = aSize * uPixelRatio * distScale * (0.72 + 0.52 * vTwinkle);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vTwinkle;

        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          if (d > 0.5) discard;

          // Soft circular star core + subtle 4-point celestial cross flare
          float core = smoothstep(0.5, 0.0, d);
          float brightDot = pow(core, 3.6);
          float rayX = exp(-abs(uv.y) * 28.0) * smoothstep(0.5, 0.04, abs(uv.x));
          float rayY = exp(-abs(uv.x) * 28.0) * smoothstep(0.5, 0.04, abs(uv.y));
          float flare = (rayX + rayY) * 0.55;

          float alpha = (brightDot + core * 0.35 + flare) * vTwinkle;
          vec3 finalCol = mix(vColor, vec3(1.0, 0.98, 0.9), brightDot * 0.65);
          gl_FragColor = vec4(finalCol, clamp(alpha, 0.0, 1.0));
        }
      `,
    });

    const starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);

    // 3. Faint sacred 3D geometric golden lotus orbital rings floating deep in background
    const ringGroup = new THREE.Group();
    ringGroup.position.set(0, 1.5, -18);
    scene.add(ringGroup);

    const ringGeoA = new THREE.TorusGeometry(13.5, 0.045, 8, 96);
    const ringMatA = new THREE.MeshBasicMaterial({
      color: 0xf4c45d,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.set(1.18, 0.32, 0.1);
    ringGroup.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(10.2, 0.032, 8, 84);
    const ringMatB = new THREE.MeshBasicMaterial({
      color: 0xf27d32,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.set(-0.92, 0.45, 0.6);
    ringGroup.add(ringB);

    // Scroll & subtle pointer parallax (stored in refs/locals, zero GC)
    let targetScrollRatio = 0;
    let currentScrollRatio = 0;
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScrollRatio = window.scrollY / maxScroll;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Resize listener
    const onResize = () => {
      const w = window.innerWidth || 1280;
      const h = window.innerHeight || 720;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      starMat.uniforms.uPixelRatio.value = renderer.getPixelRatio();
    };
    window.addEventListener('resize', onResize);

    // Respect software-WebGL pacing with afterDraw()
    const startMs = performance.now();
    let frameId = 0;
    let disposed = false;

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
            frameId = window.setTimeout(cb, 110);
          }
        };
        frameId = window.setTimeout(poll, 8);
      } else {
        frameId = window.setTimeout(cb, 110);
      }
    }

    function tick() {
      if (disposed) return;
      const elapsed = prefersReduced ? 1.2 : (performance.now() - startMs) * 0.001;

      backdropMat.uniforms.uTime.value = elapsed;
      starMat.uniforms.uTime.value = elapsed;

      currentScrollRatio += (targetScrollRatio - currentScrollRatio) * 0.06;
      starPoints.rotation.y = elapsed * 0.018 + pointerX * 0.04;
      starPoints.rotation.x = pointerY * 0.025 + currentScrollRatio * 0.14;
      starPoints.position.y = currentScrollRatio * 6.5;

      ringGroup.rotation.z = elapsed * 0.032;
      ringA.rotation.x = 1.18 + Math.sin(elapsed * 0.18) * 0.08;
      ringB.rotation.y = 0.45 + Math.cos(elapsed * 0.14) * 0.1;
      ringGroup.position.y = 1.5 - currentScrollRatio * 4.5;

      renderer.render(scene, camera);

      if (prefersReduced) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      backdropGeo.dispose();
      backdropMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      ringGeoA.dispose();
      ringMatA.dispose();
      ringGeoB.dispose();
      ringMatB.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="global-3d-starfield"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#18070E]"
    />
  );
}
