import * as THREE from 'three';
import type { BatModel, KnobStyleId } from '../data/catalog';
import { KNOB_STYLES } from '../data/catalog';

/**
 * Build a 2D silhouette (an array of THREE.Vector2 points along the bat's
 * axis) that we feed into a LatheGeometry to spin into the final 3D bat.
 *
 * The profile runs from the knob (y = 0) up through the handle, the taper,
 * the barrel, and finally an end-cap. Each segment is sampled densely so the
 * resulting surface stays smooth even at extreme shaping values.
 */
export interface ProfileInputs {
  bat: BatModel;
  /** Length in inches; converted to world units by `INCH`. */
  length: number;
  knob: KnobStyleId;
}

const INCH = 0.045; // world units per inch — keeps the bat ~1.5m tall on screen
const SEGMENTS_PER_SECTION = 64;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

export const buildBatProfile = ({ bat, length, knob }: ProfileInputs): THREE.Vector2[] => {
  const lengthUnits = length * INCH;
  const knobFlare = KNOB_STYLES.find((k) => k.id === knob)?.flare ?? 1;
  const { knobRadius, handleRadius, barrelRadius, taperStart, taperEnd, endCapInset } = bat.profile;

  const radial = (rNorm: number) => rNorm * 0.34; // normalize to world units

  const points: THREE.Vector2[] = [];

  // Centerline pin so the lathe surface is closed at the bottom.
  points.push(new THREE.Vector2(0, 0));

  // ── Knob ───────────────────────────────────────────────────────────────
  // A small bulge whose intensity is controlled by `knobFlare`.
  const knobHeight = 0.06;
  const knobWidth = radial(knobRadius) * knobFlare;
  for (let i = 1; i <= SEGMENTS_PER_SECTION; i += 1) {
    const t = i / SEGMENTS_PER_SECTION;
    const y = t * knobHeight;
    // Half-cosine bell to give the knob a soft, full shape.
    const bell = Math.sin(t * Math.PI);
    const r = lerp(radial(handleRadius) * 0.85, knobWidth, bell);
    points.push(new THREE.Vector2(r, y));
  }

  // ── Handle ─────────────────────────────────────────────────────────────
  const handleEnd = lengthUnits * taperStart;
  for (let i = 1; i <= SEGMENTS_PER_SECTION; i += 1) {
    const t = i / SEGMENTS_PER_SECTION;
    const y = lerp(knobHeight, handleEnd, t);
    // A whisper of variation makes the handle read as turned wood, not a tube.
    const r = radial(handleRadius) + Math.sin(t * Math.PI * 4) * 0.0006;
    points.push(new THREE.Vector2(r, y));
  }

  // ── Taper ──────────────────────────────────────────────────────────────
  const taperEndY = lengthUnits * taperEnd;
  for (let i = 1; i <= SEGMENTS_PER_SECTION; i += 1) {
    const t = i / SEGMENTS_PER_SECTION;
    const y = lerp(handleEnd, taperEndY, t);
    const r = lerp(radial(handleRadius), radial(barrelRadius), smooth(t));
    points.push(new THREE.Vector2(r, y));
  }

  // ── Barrel ─────────────────────────────────────────────────────────────
  const barrelEnd = lengthUnits - lengthUnits * 0.04;
  for (let i = 1; i <= SEGMENTS_PER_SECTION; i += 1) {
    const t = i / SEGMENTS_PER_SECTION;
    const y = lerp(taperEndY, barrelEnd, t);
    // A subtle outward swell mimics the sweet spot's slightly thicker wall.
    const swell = Math.sin(t * Math.PI) * 0.004;
    const r = radial(barrelRadius) + swell;
    points.push(new THREE.Vector2(r, y));
  }

  // ── End cap ────────────────────────────────────────────────────────────
  for (let i = 1; i <= SEGMENTS_PER_SECTION / 2; i += 1) {
    const t = i / (SEGMENTS_PER_SECTION / 2);
    const y = lerp(barrelEnd, lengthUnits, t);
    const inset = endCapInset;
    // Quarter-circle roll-over for a realistic rounded cup.
    const r = radial(barrelRadius) * Math.cos(t * Math.PI * 0.5) * (1 - inset * t);
    points.push(new THREE.Vector2(Math.max(r, 0.0001), y));
  }

  // Final centerline pin so the cap closes cleanly.
  points.push(new THREE.Vector2(0, lengthUnits));

  return points;
};

/** Total height of the profile so the camera framing stays consistent. */
export const profileHeight = (points: THREE.Vector2[]): number =>
  points.reduce((m, p) => Math.max(m, p.y), 0);

export { INCH };
