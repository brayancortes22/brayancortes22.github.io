import * as THREE from 'three';

export const PARTICLE_VERTEX_SHADER = /* glsl */ `
attribute float aMix;
attribute float aSize;
attribute float aPhase;

uniform float uTime;
uniform float uScroll;
uniform vec2 uMouse;
uniform float uPixelRatio;
uniform float uReducedMotion;

varying float vMix;
varying float vAlpha;

void main() {
  vMix = aMix;
  float t = uTime * (1.0 - uReducedMotion * 0.85);

  vec3 pos = position;
  float loopLen = 96.0;
  float z = mod(pos.z + uScroll + t * 1.15 + 48.0, loopLen) - 48.0;

  // GPU harmonic curl orbit (zero per-frame CPU loop)
  float radius = length(pos.xy);
  float baseAngle = atan(pos.y, pos.x);
  float speed = 0.16 + 0.85 / (radius + 2.5);
  float angle = baseAngle + t * speed - z * 0.032;
  float breathe = radius + sin(t * 1.1 + aPhase) * 0.35;

  pos.x = cos(angle) * breathe;
  pos.y = sin(angle) * breathe;
  pos.z = z;

  // Subtle pointer attraction/ripple in view space
  vec2 pointerWorld = (uMouse - 0.5) * vec2(12.0, 8.0);
  vec2 delta = pos.xy - pointerWorld;
  float dist = length(delta);
  float influence = exp(-dist * 0.28) * (1.0 - uReducedMotion);
  pos.xy += normalize(delta + vec2(0.0001)) * influence * 0.9;
  pos.z += influence * 1.8;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  float depthFade = smoothstep(-48.0, -4.0, z) * (1.0 - smoothstep(4.0, 14.0, z));
  vAlpha = clamp(0.28 + 0.68 * depthFade + influence * 0.35, 0.0, 1.0);
  gl_PointSize = aSize * uPixelRatio * (18.0 / max(-mvPosition.z, 2.0));
}
`;

export const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uPrimaryColor;
uniform vec3 uSecondaryColor;

varying float vMix;
varying float vAlpha;

void main() {
  vec2 cxy = 2.0 * gl_PointCoord - 1.0;
  float r2 = dot(cxy, cxy);
  if (r2 > 1.0) discard;

  float softCore = pow(1.0 - r2, 1.8);
  vec3 tint = mix(uPrimaryColor, uSecondaryColor, vMix);
  tint = mix(tint, vec3(0.97, 0.98, 1.0), softCore * 0.38);

  gl_FragColor = vec4(tint, softCore * vAlpha * 0.85);
}
`;

export function createParticleFieldGeometry(count: number): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3);
  const mixes = new Float32Array(count);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const t = i / count;
    const z = (Math.random() - 0.5) * 96;
    const radius = 3.2 + Math.pow(Math.random(), 1.25) * 14.5;
    const angle = t * Math.PI * 22 + z * 0.2 + Math.random() * 0.6;

    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = Math.sin(angle) * radius;
    positions[i * 3 + 2] = z;

    mixes[i] = Math.random();
    sizes[i] = 1.6 + Math.random() * 2.8;
    phases[i] = Math.random() * Math.PI * 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aMix', new THREE.BufferAttribute(mixes, 1));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  return geometry;
}
