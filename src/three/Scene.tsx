import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { Stage } from './Stage';

/**
 * Single source of truth for the canvas. Sets up tone mapping and color
 * space so PBR materials read correctly on every device.
 */
export const Scene = () => (
  <Canvas
    shadows
    dpr={[1, 2]}
    camera={{ position: [0, 0.4, 4], fov: 32 }}
    gl={{
      antialias: true,
      toneMapping: THREE.ACESFilmicToneMapping,
      outputColorSpace: THREE.SRGBColorSpace,
      preserveDrawingBuffer: false,
    }}
  >
    <color attach="background" args={[0.024, 0.027, 0.038]} />
    <fog attach="fog" args={[0x06070a, 6, 14]} />
    <Stage />
  </Canvas>
);
