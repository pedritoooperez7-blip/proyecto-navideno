import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';

// Colores y capas del árbol: cámbialos aquí
const GREEN = '#1f4d3a';
const GOLD = '#c9a85c';
const BALL_COLORS = ['#b8893b', '#8f2a2a', '#c9a85c', '#e8dcc4'];
const LIGHT_COLOR = '#ffd98a';

const TIERS = [
  { y: 0.25, r: 1.35, h: 1.5 },
  { y: 0.95, r: 1.1, h: 1.3 },
  { y: 1.6, r: 0.82, h: 1.1 },
  { y: 2.15, r: 0.55, h: 0.85 },
];

const GROUP_Y = -0.3;
const TARGET = [0, 0.8, 0];

export default function ChristmasTree() {
  const controlsRef = useRef(null);
  const lightMats = useRef([]);

  // Genera adornos y luces sobre la superficie de cada capa
  const decorations = useMemo(() => {
    const items = [];
    let lightIndex = 0;

    TIERS.forEach((tier, ti) => {
      const count = 10 - ti * 2;
      for (let i = 0; i < count; i++) {
        const t = 0.15 + Math.random() * 0.7;
        const angle = (i / count) * Math.PI * 2 + ti * 0.5 + Math.random() * 0.3;
        const radius = tier.r * (1 - t) * 0.95;
        const pos = [
          Math.cos(angle) * radius,
          tier.y - tier.h / 2 + t * tier.h,
          Math.sin(angle) * radius,
        ];

        if (i % 3 === 0) {
          items.push({ type: 'light', pos, idx: lightIndex++ });
        } else {
          items.push({
            type: 'ball',
            pos,
            color: BALL_COLORS[Math.floor(Math.random() * BALL_COLORS.length)],
            scale: 0.09 + Math.random() * 0.04,
          });
        }
      }
    });

    return { items, lightCount: lightIndex };
  }, []);

  // Parpadeo suave de las luces
  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    lightMats.current.forEach((mat, i) => {
      if (!mat) return;
      const wave = Math.sin(time * 2.2 + i * 1.7);
      mat.emissiveIntensity = 0.4 + 1.2 * wave * wave;
    });
  });

  // Pausa la rotación automática mientras el usuario interactúa
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    let timer;

    const onStart = () => {
      controls.autoRotate = false;
      clearTimeout(timer);
    };
    const onEnd = () => {
      timer = setTimeout(() => {
        controls.autoRotate = true;
      }, 2500);
    };

    controls.addEventListener('start', onStart);
    controls.addEventListener('end', onEnd);
    return () => {
      controls.removeEventListener('start', onStart);
      controls.removeEventListener('end', onEnd);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 4]} intensity={1.1} color="#fff4e0" castShadow />
      <pointLight position={[-2, 2, 3]} intensity={0.6} color="#ffd9a0" />

      <group position={[0, GROUP_Y, 0]}>
        {/* Tronco */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.12, 0.16, 0.6, 16]} />
          <meshStandardMaterial color="#6b4a2e" roughness={0.9} />
        </mesh>

        {/* Capas */}
        {TIERS.map((tier, i) => (
          <mesh key={i} position={[0, tier.y, 0]} castShadow>
            <coneGeometry args={[tier.r, tier.h, 24]} />
            <meshStandardMaterial color={GREEN} roughness={0.7} />
          </mesh>
        ))}

        {/* Estrella */}
        <mesh position={[0, 2.7, 0]}>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={0.8}
            roughness={0.25}
            emissive="#f5c96a"
            emissiveIntensity={0.4}
          />
        </mesh>

        {/* Adornos y luces */}
        {decorations.items.map((item, i) =>
          item.type === 'ball' ? (
            <mesh key={i} position={item.pos}>
              <sphereGeometry args={[item.scale, 16, 16]} />
              <meshStandardMaterial color={item.color} metalness={0.6} roughness={0.3} />
            </mesh>
          ) : (
            <mesh key={i} position={item.pos}>
              <sphereGeometry args={[0.04, 8, 8]} />
              <meshStandardMaterial
                ref={(el) => (lightMats.current[item.idx] = el)}
                color="#ffffff"
                emissive={LIGHT_COLOR}
                emissiveIntensity={1}
              />
            </mesh>
          )
        )}

        {/* Base con sombra suave */}
        <ContactShadows
          position={[0, -0.82, 0]}
          opacity={0.35}
          scale={5}
          blur={2.5}
          far={2}
        />
      </group>

      <OrbitControls
        ref={controlsRef}
        target={TARGET}
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.6}
        autoRotate
        autoRotateSpeed={1.2}
        // Limita la inclinación: el árbol nunca se da la vuelta ni sale de la vista
        minPolarAngle={Math.PI * 0.36}
        maxPolarAngle={Math.PI * 0.52}
      />
    </>
  );
}
