import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createTornadoVortex } from './TornadoVortex';

interface TornadoBackgroundProps {
  onWebGLError: () => void;
}

/**
 * Full-screen fixed Three.js 3D Tornado Vortex driven by vertical page scroll and mouse parallax.
 */
export function TornadoBackground({ onWebGLError }: TornadoBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onErrorRef = useRef(onWebGLError);
  onErrorRef.current = onWebGLError;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      onErrorRef.current();
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#05070C');
    scene.fog = new THREE.FogExp2('#05070C', 0.022);

    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / container.clientHeight,
      0.1,
      150
    );
    camera.position.set(0, 0, 7);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const loopLength = 120;
    const tornado = createTornadoVortex(loopLength);
    scene.add(tornado.group);

    let scrollOffset = 0;
    let targetScrollOffset = 0;
    const pointer = { x: 0, y: 0 };

    const handleScroll = () => {
      targetScrollOffset = -window.scrollY * 0.018;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    let animId = 0;
    const startTime = performance.now();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = (performance.now() - startTime) * 0.001;

      scrollOffset += (targetScrollOffset - scrollOffset) * 0.08;
      const idleSpin = reducedMotion ? 0 : elapsed * 0.6;
      tornado.update(elapsed, scrollOffset - idleSpin);

      camera.position.x += (pointer.x * 0.55 - camera.position.x) * 0.04;
      camera.position.y += (pointer.y * 0.35 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, -10);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      tornado.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
