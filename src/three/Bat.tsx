import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { findBat, GRIP_TAPES } from '../data/catalog';
import { useBatStore } from '../store/useBatStore';
import { buildBatProfile, profileHeight, INCH } from './batProfile';
import { buildBatMaterial, tickMaterial } from './materials';
import { EngravingDecal } from './EngravingDecal';

/**
 * The hero asset — a procedurally generated bat that morphs in real time as
 * the customizer state changes. Every visual property (length, profile,
 * material, engraving, grip) flows through here.
 */
export const Bat = () => {
  const config = useBatStore();
  const bat = findBat(config.modelId);

  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const gripRef = useRef<THREE.Mesh>(null);

  // ── Geometry ────────────────────────────────────────────────────────────
  const { geometry, height } = useMemo(() => {
    const points = buildBatProfile({
      bat,
      length: config.length,
      knob: config.knobStyle,
    });
    const geom = new THREE.LatheGeometry(points, 128);
    geom.computeVertexNormals();
    return { geometry: geom, height: profileHeight(points) };
  }, [bat, config.length, config.knobStyle]);

  // ── Material ────────────────────────────────────────────────────────────
  const material = useMemo(() => {
    const finish = bat.finishes.find((f) => f.id === config.finishId) ?? bat.finishes[0];
    return buildBatMaterial(bat.material, finish);
  }, [bat, config.finishId]);

  // Dispose previous geometry/material when they change so we don't leak
  // GPU memory across customization cycles.
  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(() => () => material.dispose(), [material]);

  // ── Grip tape sleeve ────────────────────────────────────────────────────
  const gripGeometry = useMemo(() => {
    // The sleeve hugs the lower 20-30% of the bat (handle + a sliver of the
    // taper). Its radius is derived from the profile so it never z-fights.
    const handleRadius = bat.profile.handleRadius * 0.34 + 0.0015;
    const sleeveLength = config.length * INCH * 0.28;
    const g = new THREE.CylinderGeometry(handleRadius, handleRadius * 1.05, sleeveLength, 64, 1, true);
    g.translate(0, sleeveLength / 2 + 0.06, 0);
    return g;
  }, [bat.profile.handleRadius, config.length]);

  const gripMaterial = useMemo(() => {
    const grip = GRIP_TAPES.find((g) => g.id === config.gripTape) ?? GRIP_TAPES[0];
    const mat = new THREE.MeshStandardMaterial({
      color: grip.color,
      roughness: 0.85,
      metalness: 0.04,
      transparent: config.gripTape === 'none',
      opacity: config.gripTape === 'none' ? 0 : 1,
    });
    return mat;
  }, [config.gripTape]);

  // ── Idle motion ─────────────────────────────────────────────────────────
  // Auto-rotate gives the studio that "showcase" feel; we ease into the user
  // setting so toggles don't snap awkwardly.
  const spinVelocity = useRef(0);
  useFrame((state, dt) => {
    const target = config.autoSpin ? 0.18 : 0;
    spinVelocity.current = THREE.MathUtils.damp(spinVelocity.current, target, 4, dt);
    if (groupRef.current) groupRef.current.rotation.y += spinVelocity.current * dt;

    // Drive material time uniforms
    if (meshRef.current) tickMaterial(meshRef.current.material as THREE.Material, state.clock.elapsedTime);
  });

  // Center the bat vertically each render so longer/shorter bats stay framed.
  useEffect(() => {
    if (groupRef.current) groupRef.current.position.y = -height / 2;
  }, [height]);

  return (
    <group ref={groupRef}>
      {/* The bat itself */}
      <mesh ref={meshRef} geometry={geometry} material={material} castShadow receiveShadow />

      {/* Grip tape sleeve */}
      <mesh ref={gripRef} geometry={gripGeometry} material={gripMaterial} castShadow />

      {/* Engraving sits at the barrel sweet spot */}
      <EngravingDecal
        text={config.engravingText}
        font={config.engravingFont}
        height={height}
        barrelRadius={bat.profile.barrelRadius * 0.34}
        taperEnd={bat.profile.taperEnd}
      />
    </group>
  );
};
