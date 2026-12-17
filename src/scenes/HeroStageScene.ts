import * as THREE from 'three';
import { createParticleFieldSystem } from './HeroStageMeshes';

export interface HeroStageController {
  setPalette: (primaryHex: string, secondaryHex: string) => void;
  dispose: () => void;
}

interface HeroStageConfig {
  container: HTMLElement;
  primaryColor: string;
  secondaryColor: string;
  onWebGLError: () => void;
}

export function createHeroStageScene(config: HeroStageConfig): HeroStageController | null {
  const { container, onWebGLError } = config;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isLowResource =
    (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4) ||
    window.innerWidth < 768;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: !isLowResource,
      powerPreference: isLowResource ? 'low-power' : 'high-performance',
    });
  } catch {
    onWebGLError();
    return null;
  }

  const dpr = isLowResource ? 1 : Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(dpr);
  renderer.setSize(
    container.clientWidth || window.innerWidth,
    container.clientHeight || window.innerHeight
  );
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#05070C');

  const camera = new THREE.PerspectiveCamera(
    55,
    (container.clientWidth || 1) / Math.max(container.clientHeight || 1, 1),
    0.1,
    140
  );
  camera.position.set(0, 0, 8);

  const { particleMesh, particleUniforms, disposeMeshes } = createParticleFieldSystem({
    particleCount: isLowResource ? 1500 : 4800,
    dpr,
    primaryColor: config.primaryColor,
    secondaryColor: config.secondaryColor,
    reducedMotion,
  });
  scene.add(particleMesh);

  const targetPrimary = new THREE.Color(config.primaryColor);
  const targetSecondary = new THREE.Color(config.secondaryColor);
  const targetMouse = new THREE.Vector2(0.5, 0.45);
  let targetScroll = 0;
  let smoothScroll = 0;
  let isVisible = true;
  let disposed = false;

  const updateSize = () => {
    const w = container.clientWidth || window.innerWidth;
    const h = Math.max(container.clientHeight || window.innerHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  updateSize();

  const resizeObserver = new ResizeObserver(updateSize);
  resizeObserver.observe(container);

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.01 }
  );
  intersectionObserver.observe(container);

  const onPointerMove = (e: PointerEvent) => {
    targetMouse.set(
      e.clientX / Math.max(window.innerWidth, 1),
      1 - e.clientY / Math.max(window.innerHeight, 1)
    );
  };
  const onScroll = () => {
    targetScroll = window.scrollY * 0.015;
  };
  const onContextLost = (e: Event) => {
    e.preventDefault();
    onWebGLError();
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  renderer.domElement.addEventListener('webglcontextlost', onContextLost);

  let rafId = 0;
  let slowFrames = 0;
  let lastNow = performance.now();
  const start = lastNow;

  const animate = () => {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);
    if (document.hidden || !isVisible) {
      lastNow = performance.now();
      return;
    }

    const now = performance.now();
    const dt = now - lastNow;
    lastNow = now;
    if (dt > 58) {
      slowFrames += 1;
      if (slowFrames > 45) {
        onWebGLError();
        return;
      }
    } else {
      slowFrames = 0;
    }

    const elapsed = (now - start) * 0.001;
    smoothScroll += (targetScroll - smoothScroll) * 0.08;

    particleUniforms.uMouse.value.lerp(targetMouse, 0.06);
    particleUniforms.uPrimaryColor.value.lerp(targetPrimary, 0.06);
    particleUniforms.uSecondaryColor.value.lerp(targetSecondary, 0.06);
    particleUniforms.uTime.value = elapsed;
    particleUniforms.uScroll.value = smoothScroll;

    camera.position.x += ((targetMouse.x - 0.5) * 0.9 - camera.position.x) * 0.04;
    camera.position.y += ((targetMouse.y - 0.5) * 0.6 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, -12);

    renderer.render(scene, camera);
  };
  animate();

  return {
    setPalette(primaryHex: string, secondaryHex: string) {
      targetPrimary.set(primaryHex);
      targetSecondary.set(secondaryHex);
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposeMeshes();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
