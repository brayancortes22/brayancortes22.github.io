import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { ProjectItem } from '../types/portfolio';
import { createPortalTexture } from './portalTexture';

interface TunnelSceneProps {
  projects: ProjectItem[];
  autoPilot: boolean;
  selectedProject: ProjectItem | null;
  activeIndex: number;
  onActiveIndexChange: (idx: number) => void;
  onSelectProject: (project: ProjectItem) => void;
  onWebGLError: () => void;
}

const PORTAL_SPACING = 14;

export function TunnelScene({
  projects,
  autoPilot,
  selectedProject,
  activeIndex,
  onActiveIndexChange,
  onSelectProject,
  onWebGLError,
}: TunnelSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const autoPilotRef = useRef(autoPilot);
  const selectedRef = useRef<ProjectItem | null>(selectedProject);
  const activeIdxRef = useRef(activeIndex);
  const targetZRef = useRef(0);

  autoPilotRef.current = autoPilot;
  selectedRef.current = selectedProject;

  // Jump camera Z when user clicks a specific index on the dock
  useEffect(() => {
    if (activeIndex !== activeIdxRef.current) {
      activeIdxRef.current = activeIndex;
      targetZRef.current = -activeIndex * PORTAL_SPACING;
    }
  }, [activeIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      onWebGLError();
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#05070C');
    scene.fog = new THREE.FogExp2('#05070C', 0.024);

    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      140
    );
    camera.position.set(0, 0, 5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const loopLength = projects.length * PORTAL_SPACING;
    const halfLoop = loopLength / 2;

    // Starfield particles
    const starCount = 900;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 44;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 32;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * loopLength;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.09, transparent: true, opacity: 0.65 });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Tunnel Portal Cards
    const cardGeo = new THREE.PlaneGeometry(5.6, 3.5);
    const textures: THREE.CanvasTexture[] = [];
    const materials: THREE.MeshBasicMaterial[] = [];
    const portals: { mesh: THREE.Mesh; baseX: number; baseY: number; baseZ: number; idx: number }[] = [];

    projects.forEach((project, idx) => {
      const tex = createPortalTexture(project);
      textures.push(tex);
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide });
      materials.push(mat);

      const mesh = new THREE.Mesh(cardGeo, mat);
      const angle = idx * 1.15;
      const baseX = Math.sin(angle) * 2.1;
      const baseY = Math.cos(angle) * 0.85;
      const baseZ = -idx * PORTAL_SPACING;
      mesh.position.set(baseX, baseY, baseZ);
      mesh.userData = { project, idx };
      scene.add(mesh);
      portals.push({ mesh, baseX, baseY, baseZ, idx });
    });

    // Interaction state
    let currentZ = 0;
    const pointer = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    let hoveredIdx: number | null = null;
    let isDragging = false;
    let lastTouchY = 0;

    const handleWheel = (e: WheelEvent) => {
      if (selectedRef.current) return;
      targetZRef.current -= e.deltaY * 0.014;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedRef.current) return;
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') targetZRef.current -= PORTAL_SPACING * 0.5;
      if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') targetZRef.current += PORTAL_SPACING * 0.5;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handleClick = (e: MouseEvent) => {
      if (selectedRef.current) return;
      const rect = renderer.domElement.getBoundingClientRect();
      const clickVec = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(clickVec, camera);
      const hits = raycaster.intersectObjects(portals.map((p) => p.mesh));
      if (hits.length > 0) {
        const hitProject = hits[0].object.userData.project as ProjectItem;
        const hitIdx = hits[0].object.userData.idx as number;
        targetZRef.current = -hitIdx * PORTAL_SPACING;
        onSelectProject(hitProject);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      isDragging = true;
      lastTouchY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging || selectedRef.current) return;
      const deltaY = lastTouchY - e.touches[0].clientY;
      lastTouchY = e.touches[0].clientY;
      targetZRef.current -= deltaY * 0.05;
    };

    const handleTouchEnd = () => {
      isDragging = false;
    };

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    const dom = renderer.domElement;
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    dom.addEventListener('pointermove', handlePointerMove);
    dom.addEventListener('click', handleClick);
    dom.addEventListener('touchstart', handleTouchStart, { passive: true });
    dom.addEventListener('touchmove', handleTouchMove, { passive: true });
    dom.addEventListener('touchend', handleTouchEnd);

    let animId = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      if (autoPilotRef.current && !selectedRef.current && hoveredIdx === null && !reducedMotion) {
        targetZRef.current -= 0.032;
      }

      currentZ += (targetZRef.current - currentZ) * 0.08;

      // Update portals in infinite loop
      let closestIdx = 0;
      let minDist = Infinity;

      portals.forEach((p) => {
        let relZ = (p.baseZ - currentZ) % loopLength;
        if (relZ > 6) relZ -= loopLength;
        if (relZ < -loopLength + 6) relZ += loopLength;
        if (relZ < -halfLoop) relZ += loopLength;
        if (relZ > halfLoop) relZ -= loopLength;

        p.mesh.position.z = relZ;
        p.mesh.position.x = p.baseX * Math.min(1, Math.abs(relZ) / 6 + 0.15);
        p.mesh.position.y = p.baseY * Math.min(1, Math.abs(relZ) / 6 + 0.15);

        const dist = Math.abs(relZ);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = p.idx;
        }

        const isHovered = hoveredIdx === p.idx;
        const targetScale = isHovered ? 1.06 : 1.0;
        p.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, 1), 0.12);
      });

      if (closestIdx !== activeIdxRef.current) {
        activeIdxRef.current = closestIdx;
        onActiveIndexChange(closestIdx);
      }

      // Wrap stars infinitely
      const posAttr = starGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < starCount; i++) {
        let sz = posAttr.getZ(i) - (autoPilotRef.current && !selectedRef.current ? -0.025 : 0);
        if (sz > 10) sz -= loopLength;
        if (sz < -loopLength + 10) sz += loopLength;
        posAttr.setZ(i, sz);
      }
      posAttr.needsUpdate = true;

      // Subtle camera parallax + dolly-in when inspecting
      const targetCamZ = selectedRef.current ? 3.3 : 5.4;
      camera.position.z += (targetCamZ - camera.position.z) * 0.08;
      camera.position.x += (pointer.x * 0.65 - camera.position.x) * 0.05;
      camera.position.y += (pointer.y * 0.45 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, -4);

      // Raycast hover cursor
      if (!selectedRef.current) {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(portals.map((p) => p.mesh));
        hoveredIdx = hits.length > 0 ? (hits[0].object.userData.idx as number) : null;
        dom.style.cursor = hoveredIdx !== null ? 'pointer' : 'grab';
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      dom.removeEventListener('pointermove', handlePointerMove);
      dom.removeEventListener('click', handleClick);
      dom.removeEventListener('touchstart', handleTouchStart);
      dom.removeEventListener('touchmove', handleTouchMove);
      dom.removeEventListener('touchend', handleTouchEnd);
      cardGeo.dispose();
      starGeo.dispose();
      starMat.dispose();
      textures.forEach((t) => t.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, [projects, onActiveIndexChange, onSelectProject, onWebGLError]);

  return <div ref={containerRef} className="fixed inset-0 w-full h-full z-0" aria-label="Túnel 3D de Proyectos" />;
}
