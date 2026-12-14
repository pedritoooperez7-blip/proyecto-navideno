import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import ChristmasTree from './ChristmasTree';

export default function Scene({ t, theme, lightIntensity, ornamentDensity, starStyle }) {
  const [ready, setReady] = useState(false);

  return (
    <div
      className="relative h-[360px] w-full sm:h-[460px]"
      style={{ touchAction: 'none' }}
    >
      {!ready && (
        <div
          role="status"
          className="absolute inset-0 z-10 flex items-center justify-center font-sans text-sm text-forest/70 animate-pulse"
        >
          {t.loading}
        </div>
      )}

      <Canvas
        role="img"
        aria-label="Árbol de Navidad 3D interactivo"
        camera={{ position: [0, 1.2, 6], fov: 40 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={() => setReady(true)}
      >
        <Suspense fallback={null}>
          <ChristmasTree
            theme={theme}
            lightIntensity={lightIntensity}
            ornamentDensity={ornamentDensity}
            starStyle={starStyle}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
