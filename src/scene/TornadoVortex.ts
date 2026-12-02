import * as THREE from 'three';

const PARTICLE_COUNT = 3600;
const RING_COUNT = 16;

export interface TornadoVortexHandle {
  group: THREE.Group;
  update: (time: number, travelOffset: number) => void;
  dispose: () => void;
}

/**
 * Creates a real-time 3D helical tornado vortex of glowing particles and orbital rings.
 */
export function createTornadoVortex(loopLength: number): TornadoVortexHandle {
  const group = new THREE.Group();

  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const colors = new Float32Array(PARTICLE_COUNT * 3);
  const baseAngles = new Float32Array(PARTICLE_COUNT);
  const baseRadii = new Float32Array(PARTICLE_COUNT);
  const baseZ = new Float32Array(PARTICLE_COUNT);

  const colorCyan = new THREE.Color('#38BDF8');
  const colorIndigo = new THREE.Color('#818CF8');
  const colorWhite = new THREE.Color('#F8FAFC');

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const t = i / PARTICLE_COUNT;
    const z = (Math.random() - 0.5) * loopLength;
    // Funnel / tornado radius widens slightly with distance and spirals tightly
    const radius = 5.5 + Math.pow(Math.random(), 1.3) * 14.0;
    const angle = t * Math.PI * 24 + z * 0.28 + Math.random() * 0.5;

    baseAngles[i] = angle;
    baseRadii[i] = radius;
    baseZ[i] = z;

    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = Math.sin(angle) * radius;
    positions[i * 3 + 2] = z;

    const mixed = colorCyan.clone().lerp(colorIndigo, Math.random());
    if (Math.random() > 0.85) mixed.lerp(colorWhite, 0.7);
    colors[i * 3] = mixed.r;
    colors[i * 3 + 1] = mixed.g;
    colors[i * 3 + 2] = mixed.b;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleMat = new THREE.PointsMaterial({
    size: 0.14,
    vertexColors: true,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const particles = new THREE.Points(particleGeo, particleMat);
  group.add(particles);

  // Volumetric orbital rings along the tornado tunnel
  const rings: { mesh: THREE.Mesh; baseZ: number; speed: number }[] = [];
  const ringGeo = new THREE.TorusGeometry(9.2, 0.025, 8, 96);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.14,
    blending: THREE.AdditiveBlending,
  });

  for (let i = 0; i < RING_COUNT; i++) {
    const mesh = new THREE.Mesh(ringGeo, ringMat);
    const rz = -i * (loopLength / RING_COUNT);
    mesh.position.z = rz;
    mesh.rotation.z = i * 0.4;
    const scale = 0.85 + (i % 3) * 0.18;
    mesh.scale.set(scale, scale, 1);
    group.add(mesh);
    rings.push({ mesh, baseZ: rz, speed: (i % 2 === 0 ? 1 : -1) * (0.18 + (i % 4) * 0.05) });
  }

  const halfLoop = loopLength / 2;

  const update = (time: number, travelOffset: number) => {
    const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      let relZ = (baseZ[i] - travelOffset) % loopLength;
      if (relZ > halfLoop) relZ -= loopLength;
      if (relZ < -halfLoop) relZ += loopLength;

      // Tornado swirl: angular velocity increases closer to center
      const angularSpeed = 0.22 + (12 / (baseRadii[i] + 2)) * 0.12;
      const angle = baseAngles[i] + time * angularSpeed - relZ * 0.06;
      const pulseRadius = baseRadii[i] + Math.sin(time * 1.2 + i) * 0.25;

      posAttr.setXYZ(i, Math.cos(angle) * pulseRadius, Math.sin(angle) * pulseRadius, relZ);
    }
    posAttr.needsUpdate = true;

    rings.forEach((r) => {
      let rz = (r.baseZ - travelOffset) % loopLength;
      if (rz > 8) rz -= loopLength;
      if (rz < -loopLength + 8) rz += loopLength;
      r.mesh.position.z = rz;
      r.mesh.rotation.z += r.speed * 0.016;
    });
  };

  const dispose = () => {
    particleGeo.dispose();
    particleMat.dispose();
    ringGeo.dispose();
    ringMat.dispose();
  };

  return { group, update, dispose };
}
