import * as THREE from 'three';
import type { FinishOption, MaterialKind } from '../data/catalog';

/**
 * Build a procedural PBR material that fits the bat's `material` family.
 *
 * Wood materials inject a 3D FBM noise into MeshStandardMaterial's fragment
 * shader so the grain bends around the lathe surface naturally and never
 * shows the seam a UV-mapped texture would. Alloy and composite materials
 * use a brushed-anisotropy fake plus an environment-driven highlight.
 */
export const buildBatMaterial = (
  kind: MaterialKind,
  finish: FinishOption,
): THREE.MeshStandardMaterial => {
  const base = new THREE.Color(finish.color);
  const accent = new THREE.Color(finish.accent ?? finish.color).multiplyScalar(0.55);

  const isMetal = kind === 'alloy' || kind === 'composite';

  const mat = new THREE.MeshStandardMaterial({
    color: base,
    roughness: THREE.MathUtils.clamp(1 - finish.gloss, 0.05, 0.95),
    metalness: isMetal ? finish.metallic ?? 0.85 : 0.05,
    envMapIntensity: isMetal ? 1.4 : 0.7,
  });

  // A uniform clock so the grain "breathes" subtly when the camera orbits;
  // it stays still by default but makes turntable animations feel alive.
  const uniforms = {
    uTime: { value: 0 },
    uGrainColor: { value: accent },
    uGrainScale: { value: kind === 'bamboo' ? 14 : kind === 'maple' ? 9 : 11 },
    uGrainStrength: { value: isMetal ? 0.0 : kind === 'ash' ? 0.55 : 0.4 },
    uBrushed: { value: isMetal ? 1.0 : 0.0 },
  };

  mat.userData.uniforms = uniforms;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uGrainColor = uniforms.uGrainColor;
    shader.uniforms.uGrainScale = uniforms.uGrainScale;
    shader.uniforms.uGrainStrength = uniforms.uGrainStrength;
    shader.uniforms.uBrushed = uniforms.uBrushed;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         varying vec3 vLocalPos;
         varying vec3 vLocalNormal;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         vLocalPos = position;
         vLocalNormal = normal;`,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uTime;
         uniform vec3  uGrainColor;
         uniform float uGrainScale;
         uniform float uGrainStrength;
         uniform float uBrushed;
         varying vec3  vLocalPos;
         varying vec3  vLocalNormal;

         // Quintic-smoothed value noise — cheap, tileable, and seam-free.
         float hash(vec3 p) {
           p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
           p *= 17.0;
           return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
         }
         float vnoise(vec3 p) {
           vec3 i = floor(p);
           vec3 f = fract(p);
           vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
           float n000 = hash(i + vec3(0.0, 0.0, 0.0));
           float n100 = hash(i + vec3(1.0, 0.0, 0.0));
           float n010 = hash(i + vec3(0.0, 1.0, 0.0));
           float n110 = hash(i + vec3(1.0, 1.0, 0.0));
           float n001 = hash(i + vec3(0.0, 0.0, 1.0));
           float n101 = hash(i + vec3(1.0, 0.0, 1.0));
           float n011 = hash(i + vec3(0.0, 1.0, 1.0));
           float n111 = hash(i + vec3(1.0, 1.0, 1.0));
           return mix(
             mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
             mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y),
             u.z
           );
         }
         float fbm(vec3 p) {
           float v = 0.0;
           float a = 0.5;
           for (int i = 0; i < 5; i++) {
             v += a * vnoise(p);
             p *= 2.02;
             a *= 0.5;
           }
           return v;
         }`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
         // ── Wood grain ────────────────────────────────────────────────
         // Stretch the noise vertically so growth rings run along the bat
         // and the radial slice reveals concentric darker bands.
         vec3 wp = vec3(vLocalPos.x, vLocalPos.y * 0.18, vLocalPos.z) * uGrainScale;
         float rings = fbm(wp);
         float rad = length(vLocalPos.xz);
         float band = sin((rad * 90.0 + rings * 6.0));
         float grain = smoothstep(0.0, 1.0, 0.5 + 0.5 * band);
         grain = mix(grain, fbm(wp * 2.3), 0.35);
         diffuseColor.rgb = mix(diffuseColor.rgb, uGrainColor, grain * uGrainStrength);

         // ── Brushed anisotropy fake for alloy/composite ───────────────
         float brushed = fbm(vec3(vLocalPos.x * 220.0, vLocalPos.y * 8.0, vLocalPos.z * 220.0));
         diffuseColor.rgb = mix(diffuseColor.rgb,
           diffuseColor.rgb * (0.9 + 0.2 * brushed),
           uBrushed);`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
         // Tighten the highlight on the raised grain — wood's pores reflect
         // light differently than the surrounding fibers.
         float grainRough = mix(0.0, 0.25, grain) * (1.0 - uBrushed);
         roughnessFactor = clamp(roughnessFactor + grainRough - uBrushed * 0.05, 0.04, 0.98);`,
      );
  };

  // The renderer needs a stable program key; this nudges Three to recompile
  // when we swap finishes mid-flight.
  mat.customProgramCacheKey = () => `${kind}-${finish.id}`;

  return mat;
};

/** Update the time uniform so brushed/grain shaders breathe with the clock. */
export const tickMaterial = (mat: THREE.Material, time: number) => {
  const u = (mat as THREE.MeshStandardMaterial).userData?.uniforms;
  if (u?.uTime) u.uTime.value = time;
};
