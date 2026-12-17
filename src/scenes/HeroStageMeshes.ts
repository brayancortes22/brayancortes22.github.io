import * as THREE from 'three';
import {
  createParticleFieldGeometry,
  PARTICLE_FRAGMENT_SHADER,
  PARTICLE_VERTEX_SHADER,
} from '../shaders/particleFieldShader';

export function createParticleFieldSystem(options: {
  particleCount: number;
  dpr: number;
  primaryColor: string;
  secondaryColor: string;
  reducedMotion: boolean;
}) {
  const particleGeo = createParticleFieldGeometry(options.particleCount);
  const particleUniforms = {
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uPrimaryColor: { value: new THREE.Color(options.primaryColor) },
    uSecondaryColor: { value: new THREE.Color(options.secondaryColor) },
    uPixelRatio: { value: options.dpr },
    uReducedMotion: { value: options.reducedMotion ? 1 : 0 },
  };
  const particleMat = new THREE.ShaderMaterial({
    vertexShader: PARTICLE_VERTEX_SHADER,
    fragmentShader: PARTICLE_FRAGMENT_SHADER,
    uniforms: particleUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particleMesh = new THREE.Points(particleGeo, particleMat);

  const disposeMeshes = () => {
    particleGeo.dispose();
    particleMat.dispose();
  };

  return {
    particleMesh,
    particleUniforms,
    disposeMeshes,
  };
}
