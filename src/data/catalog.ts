/**
 * Catalog data for Xylo Bats.
 *
 * The shape of `bats` is intentionally close to a Shopify product feed so the
 * studio can be wired to a real storefront with a small adapter. See
 * `utils/shopify.ts` for variant-key generation that mirrors Shopify's
 * "option1 / option2 / option3" model.
 */

export type MaterialKind = 'maple' | 'birch' | 'ash' | 'bamboo' | 'alloy' | 'composite';

export interface FinishOption {
  id: string;
  name: string;
  /** Base color used by the procedural material */
  color: string;
  /** Optional secondary tone — used for grain or anodizing highlights */
  accent?: string;
  /** 0-1: how matte (0) or glossy (1) the surface reads */
  gloss: number;
  /** 0-1: only relevant for alloy/composite. Adds metallic falloff. */
  metallic?: number;
}

export interface BatModel {
  id: string;
  name: string;
  tagline: string;
  material: MaterialKind;
  /** Canonical drop weight (length-in - weight-oz) */
  defaultDrop: number;
  /** Available lengths in inches */
  lengths: number[];
  /** Profile parameters tune the lathe geometry */
  profile: {
    knobRadius: number;     // 0..1
    handleRadius: number;   // 0..1
    barrelRadius: number;   // 0..1
    taperStart: number;     // 0..1 along length
    taperEnd: number;       // 0..1 along length
    endCapInset: number;    // 0..1 — how much the end cap pulls in
  };
  finishes: FinishOption[];
  basePrice: number;
}

export const KNOB_STYLES = [
  { id: 'classic', name: 'Classic', flare: 1.0 },
  { id: 'flared', name: 'Flared', flare: 1.35 },
  { id: 'axe', name: 'Axe', flare: 0.7 },
  { id: 'hockey', name: 'Hockey Puck', flare: 1.55 },
] as const;
export type KnobStyleId = typeof KNOB_STYLES[number]['id'];

export const GRIP_TAPES = [
  { id: 'none', name: 'No Grip', color: '#1A1D24' },
  { id: 'lizard', name: 'Lizard Skin', color: '#0E0F12' },
  { id: 'leather', name: 'Saddle Leather', color: '#5A3A22' },
  { id: 'pine', name: 'Pine Tar', color: '#2A1A0A' },
  { id: 'lime', name: 'Volt', color: '#E6FF55' },
] as const;
export type GripTapeId = typeof GRIP_TAPES[number]['id'];

export const bats: BatModel[] = [
  {
    id: 'xylo-pro-271',
    name: 'Pro Maple 271',
    tagline: 'A balanced workhorse with a tight taper and a small barrel.',
    material: 'maple',
    defaultDrop: 3,
    lengths: [31, 32, 33, 34],
    profile: {
      knobRadius: 0.34,
      handleRadius: 0.18,
      barrelRadius: 0.62,
      taperStart: 0.34,
      taperEnd: 0.62,
      endCapInset: 0.06,
    },
    finishes: [
      { id: 'natural', name: 'Natural', color: '#C8884B', accent: '#5A3416', gloss: 0.55 },
      { id: 'midnight', name: 'Midnight', color: '#1B1C20', accent: '#3A2410', gloss: 0.72 },
      { id: 'cherry', name: 'Cherry', color: '#7A1F1F', accent: '#240808', gloss: 0.6 },
      { id: 'two-tone', name: 'Two-Tone', color: '#C8884B', accent: '#0E0F12', gloss: 0.55 },
    ],
    basePrice: 169,
  },
  {
    id: 'xylo-axe-243',
    name: 'Axe Birch 243',
    tagline: 'End-loaded with an axe knob for explosive rotational speed.',
    material: 'birch',
    defaultDrop: 3,
    lengths: [32, 33, 34],
    profile: {
      knobRadius: 0.28,
      handleRadius: 0.2,
      barrelRadius: 0.7,
      taperStart: 0.32,
      taperEnd: 0.58,
      endCapInset: 0.05,
    },
    finishes: [
      { id: 'driftwood', name: 'Driftwood', color: '#A4926E', accent: '#3F3422', gloss: 0.45 },
      { id: 'storm', name: 'Storm', color: '#3A4654', accent: '#0E0F12', gloss: 0.7 },
      { id: 'sunset', name: 'Sunset', color: '#D8632E', accent: '#3A1908', gloss: 0.62 },
    ],
    basePrice: 189,
  },
  {
    id: 'xylo-bamboo-fusion',
    name: 'Bamboo Fusion',
    tagline: 'Laminated bamboo with a fiber wrap on the handle.',
    material: 'bamboo',
    defaultDrop: 5,
    lengths: [30, 31, 32, 33],
    profile: {
      knobRadius: 0.32,
      handleRadius: 0.19,
      barrelRadius: 0.66,
      taperStart: 0.36,
      taperEnd: 0.6,
      endCapInset: 0.07,
    },
    finishes: [
      { id: 'honey', name: 'Honey', color: '#D8A45A', accent: '#5A3416', gloss: 0.5 },
      { id: 'carbon', name: 'Carbon', color: '#15171C', accent: '#2C2F38', gloss: 0.78 },
      { id: 'volt', name: 'Volt', color: '#9CFF38', accent: '#1A2208', gloss: 0.6 },
    ],
    basePrice: 159,
  },
  {
    id: 'xylo-alloy-x9',
    name: 'Alloy X9',
    tagline: 'Single-piece aerospace alloy. Hot out of the wrapper.',
    material: 'alloy',
    defaultDrop: 10,
    lengths: [28, 29, 30, 31, 32, 33],
    profile: {
      knobRadius: 0.3,
      handleRadius: 0.17,
      barrelRadius: 0.74,
      taperStart: 0.4,
      taperEnd: 0.55,
      endCapInset: 0.04,
    },
    finishes: [
      { id: 'chrome', name: 'Liquid Chrome', color: '#E6E8EE', accent: '#9AA0AC', gloss: 0.95, metallic: 1 },
      { id: 'gunmetal', name: 'Gunmetal', color: '#3A3F49', accent: '#15171C', gloss: 0.85, metallic: 0.9 },
      { id: 'rose', name: 'Rose Gold', color: '#E2A89A', accent: '#7A4030', gloss: 0.9, metallic: 0.95 },
      { id: 'volt', name: 'Volt', color: '#E6FF55', accent: '#3A4408', gloss: 0.92, metallic: 0.85 },
    ],
    basePrice: 349,
  },
  {
    id: 'xylo-composite-c1',
    name: 'Composite C1',
    tagline: 'Two-piece composite with vibration-damped collar.',
    material: 'composite',
    defaultDrop: 8,
    lengths: [29, 30, 31, 32, 33],
    profile: {
      knobRadius: 0.31,
      handleRadius: 0.18,
      barrelRadius: 0.72,
      taperStart: 0.38,
      taperEnd: 0.56,
      endCapInset: 0.05,
    },
    finishes: [
      { id: 'stealth', name: 'Stealth', color: '#0E0F12', accent: '#2C2F38', gloss: 0.88, metallic: 0.4 },
      { id: 'arctic', name: 'Arctic', color: '#D6E2EE', accent: '#3A4654', gloss: 0.86, metallic: 0.3 },
      { id: 'lava', name: 'Lava', color: '#C73B1A', accent: '#3A0808', gloss: 0.9, metallic: 0.5 },
    ],
    basePrice: 299,
  },
];

export const findBat = (id: string): BatModel =>
  bats.find((b) => b.id === id) ?? bats[0];
