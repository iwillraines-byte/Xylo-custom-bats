import { ContactShadows, Environment, OrbitControls, AccumulativeShadows, RandomizedLight } from '@react-three/drei';
import { Suspense } from 'react';
import { Bat } from './Bat';

/**
 * Studio environment: soft HDRI lighting + a polished darker floor with
 * accumulative shadows. We separate the camera from the bat so resizes and
 * length changes never reset the orbit.
 */
export const Stage = () => {
  return (
    <Suspense fallback={null}>
      {/* Image-based lighting drives most of the look — a studio HDRI gives
          a clean, neutral reflection on metal and warm pickup on wood. */}
      <Environment preset="studio" environmentIntensity={0.9} />

      {/* Three lights for shape: a tight key, a wide fill, a cool rim. */}
      <directionalLight position={[3, 5, 4]} intensity={1.6} castShadow shadow-mapSize={[2048, 2048]}>
        <orthographicCamera attach="shadow-camera" args={[-2, 2, 2, -2, 0.1, 20]} />
      </directionalLight>
      <directionalLight position={[-4, 2, -2]} intensity={0.45} color="#9CC6FF" />
      <directionalLight position={[0, -2, 5]} intensity={0.25} color="#FFE8B0" />
      <ambientLight intensity={0.18} />

      <Bat />

      {/* Crisp ground-contact shadow under the bat. */}
      <ContactShadows
        position={[0, -1.05, 0]}
        opacity={0.45}
        scale={6}
        blur={2.4}
        far={3}
        resolution={1024}
      />

      {/* Soft accumulative ambient occlusion for the gallery feel. */}
      <AccumulativeShadows
        temporal
        frames={60}
        alphaTest={0.85}
        scale={8}
        position={[0, -1.04, 0]}
        opacity={0.5}
      >
        <RandomizedLight amount={6} radius={5} ambient={0.5} intensity={1} position={[5, 6, -3]} bias={0.001} />
      </AccumulativeShadows>

      <OrbitControls
        enablePan={false}
        enableZoom
        minDistance={2.4}
        maxDistance={6}
        minPolarAngle={Math.PI * 0.15}
        maxPolarAngle={Math.PI * 0.85}
        enableDamping
        dampingFactor={0.08}
      />
    </Suspense>
  );
};
