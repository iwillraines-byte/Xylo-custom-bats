import { useMemo } from 'react';
import * as THREE from 'three';

interface Props {
  text: string;
  font: 'serif' | 'block' | 'script';
  /** Total bat height in world units (used to position the decal). */
  height: number;
  /** Approximate barrel radius in world units. */
  barrelRadius: number;
  /** 0..1 along the bat where the taper finishes — anchor for the engraving. */
  taperEnd: number;
}

const FONT_FAMILY: Record<Props['font'], string> = {
  block: '700 96px "Space Grotesk", system-ui, sans-serif',
  serif: '600 96px Georgia, "Times New Roman", serif',
  script: 'italic 600 110px "Brush Script MT", "Lucida Handwriting", cursive',
};

/**
 * The engraving is a very thin cylindrical sleeve that hugs the barrel.
 * We render the text into an off-screen canvas, mark the rest transparent,
 * and let alpha compositing burn it into the bat. Because the sleeve sits
 * *just* above the surface, it picks up the same lighting and reads as if
 * it were laser-etched into the wood.
 */
export const EngravingDecal = ({ text, font, height, barrelRadius, taperEnd }: Props) => {
  const { texture, sleeve, sleeveY } = useMemo(() => {
    const safe = (text || ' ').trim() || ' ';

    // Canvas size — wider strip wraps neatly around a cylinder.
    const W = 2048;
    const H = 256;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, W, H);

    // Soft drop-shadow on the laser burn side gives a subtle depth read.
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = '#0E0F12';
    ctx.font = FONT_FAMILY[font];
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Repeat the text twice so the wrap looks intentional from any angle.
    const repeated = `${safe.toUpperCase()}     •     ${safe.toUpperCase()}`;
    ctx.fillText(repeated, W / 2, H / 2);

    // A faint bounding band sells the etched depression.
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = 'rgba(0,0,0,0.10)';
    ctx.fillRect(0, H / 2 - 70, W, 140);
    // Re-stamp the text on top so it stays legible.
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = '#0E0F12';
    ctx.fillText(repeated, W / 2, H / 2);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.needsUpdate = true;

    // Sleeve sits just above the barrel surface; height matches the canvas
    // proportions so the text isn't stretched.
    const sleeveR = barrelRadius * 1.005;
    const sleeveLen = barrelRadius * 4;
    const geom = new THREE.CylinderGeometry(sleeveR, sleeveR, sleeveLen, 128, 1, true);

    return {
      texture: tex,
      sleeve: geom,
      sleeveY: height * (taperEnd + (1 - taperEnd) * 0.5),
    };
  }, [text, font, height, barrelRadius, taperEnd]);

  return (
    <mesh geometry={sleeve} position={[0, sleeveY, 0]}>
      <meshStandardMaterial
        map={texture}
        transparent
        depthWrite={false}
        roughness={0.6}
        metalness={0.05}
        polygonOffset
        polygonOffsetFactor={-1}
        polygonOffsetUnits={-1}
      />
    </mesh>
  );
};
