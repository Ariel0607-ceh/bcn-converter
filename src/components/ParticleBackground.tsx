import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 1500;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const radius = Math.random() * 15 + 2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i3 + 2] = radius * Math.cos(phi);

      // Gold to blue transition based on position
      const t = (pos[i3 + 1] + 15) / 30;
      col[i3] = 0.78 + t * (-0.31);     // R: gold(0.78) -> blue(0.29)
      col[i3 + 1] = 0.66 + t * (-0.29); // G: gold(0.66) -> blue(0.56)
      col[i3 + 2] = 0.49 + t * (0.07);  // B: gold(0.49) -> blue(0.89)
    }

    return [pos, col];
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = time * 0.05;
    pointsRef.current.rotation.x = Math.sin(time * 0.03) * 0.1;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function ConnectionLines() {
  const linesRef = useRef<THREE.LineSegments>(null);
  const count = 100;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 6); // 2 points per line, 3 coords each
    for (let i = 0; i < count; i++) {
      const i6 = i * 6;
      const radius1 = Math.random() * 8 + 2;
      const theta1 = Math.random() * Math.PI * 2;
      const phi1 = Math.acos(2 * Math.random() - 1);

      pos[i6] = radius1 * Math.sin(phi1) * Math.cos(theta1);
      pos[i6 + 1] = radius1 * Math.sin(phi1) * Math.sin(theta1);
      pos[i6 + 2] = radius1 * Math.cos(phi1);

      const radius2 = radius1 + (Math.random() - 0.5) * 2;
      const theta2 = theta1 + (Math.random() - 0.5) * 0.5;
      const phi2 = phi1 + (Math.random() - 0.5) * 0.5;

      pos[i6 + 3] = radius2 * Math.sin(phi2) * Math.cos(theta2);
      pos[i6 + 4] = radius2 * Math.sin(phi2) * Math.sin(theta2);
      pos[i6 + 5] = radius2 * Math.cos(phi2);
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!linesRef.current) return;
    const time = state.clock.getElapsedTime();
    linesRef.current.rotation.y = time * 0.02;
  });

  return (
    <lineSegments ref={linesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial
        color="#C8A97E"
        transparent
        opacity={0.15}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}

export default function ParticleBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <ParticleField />
        <ConnectionLines />
      </Canvas>
    </div>
  );
}
