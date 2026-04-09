import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { MeshDistortMaterial, Float, Torus, Icosahedron, Octahedron, Stars } from '@react-three/drei';
import * as THREE from 'three';

/* ─── Mouse tracker ─── */
function useMouseNorm() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handle = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', handle, { passive: true });
    return () => window.removeEventListener('mousemove', handle);
  }, []);
  return mouse;
}

/* ─── Particle field ─── */
function Particles({ count = 180 }: { count?: number }) {
  const points = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 22;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (points.current) {
      points.current.rotation.y = clock.getElapsedTime() * 0.015;
      points.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.008) * 0.1;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color="#a8ff3e"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

/* ─── Main glowing sphere ─── */
function GlowSphere({ mouse }: { mouse: { x: number; y: number } }) {
  const mesh = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.getElapsedTime();
    mesh.current.rotation.y = t * 0.18;
    mesh.current.rotation.x = t * 0.09;
    mesh.current.position.x = THREE.MathUtils.lerp(mesh.current.position.x, mouse.x * 0.6, 0.04);
    mesh.current.position.y = THREE.MathUtils.lerp(mesh.current.position.y, mouse.y * 0.4, 0.04);
  });

  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={mesh} position={[2.2, 0, -1]} scale={2.4}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color="#c1ff72"
          distort={0.38}
          speed={2.5}
          roughness={0.05}
          metalness={0.15}
          transparent
          opacity={0.82}
          envMapIntensity={1}
        />
      </mesh>
    </Float>
  );
}

/* ─── Wireframe torus ring ─── */
function WireTorus({ mouse }: { mouse: { x: number; y: number } }) {
  const mesh = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.getElapsedTime();
    mesh.current.rotation.x = t * 0.22;
    mesh.current.rotation.z = t * 0.14;
    mesh.current.position.x = THREE.MathUtils.lerp(mesh.current.position.x, -mouse.x * 0.5 - 3.5, 0.03);
    mesh.current.position.y = THREE.MathUtils.lerp(mesh.current.position.y, mouse.y * 0.3 + 1.2, 0.03);
  });
  return (
    <Float speed={0.8} floatIntensity={1.1}>
      <mesh ref={mesh} position={[-3.5, 1.2, -2]}>
        <torusGeometry args={[1.1, 0.04, 12, 80]} />
        <meshBasicMaterial color="#c1ff72" wireframe transparent opacity={0.7} />
      </mesh>
    </Float>
  );
}

/* ─── Small orbiting octahedra ─── */
function Orbiter({ radius, speed, offset, size, color }: {
  radius: number; speed: number; offset: number; size: number; color: string;
}) {
  const mesh = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const t = clock.getElapsedTime() * speed + offset;
    mesh.current.position.x = Math.cos(t) * radius;
    mesh.current.position.y = Math.sin(t * 0.7) * radius * 0.5;
    mesh.current.position.z = Math.sin(t) * radius * 0.6;
    mesh.current.rotation.x += 0.015;
    mesh.current.rotation.y += 0.01;
  });
  return (
    <mesh ref={mesh} scale={size}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color={color}
        roughness={0.2}
        metalness={0.5}
        transparent
        opacity={0.75}
        wireframe={color === '#c1ff72'}
      />
    </mesh>
  );
}

/* ─── Floating grid plane ─── */
function GridFloor() {
  return (
    <gridHelper
      args={[28, 26, '#c1ff72', '#222']}
      position={[0, -3.5, 0]}
      rotation={[0, 0, 0]}
    />
  );
}

/* ─── Line ring ─── */
function RingLines() {
  const group = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    if (group.current) group.current.rotation.z = clock.getElapsedTime() * 0.07;
  });

  const pts = useMemo(() => {
    const arr = [];
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      arr.push(new THREE.Vector3(Math.cos(a) * 4.5, Math.sin(a) * 4.5, 0));
    }
    return arr;
  }, []);

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry().setFromPoints(pts);
    return g;
  }, [pts]);

  return (
    <group ref={group} position={[1, 0, -3]} rotation={[0.4, 0, 0]}>
      <line geometry={geo}>
        <lineBasicMaterial color="#a8ff3e" transparent opacity={0.18} />
      </line>
    </group>
  );
}

/* ─── Camera rig that tracks mouse ─── */
function CameraRig({ mouse }: { mouse: { x: number; y: number } }) {
  const { camera } = useThree();
  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.x * 0.5, 0.03);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.y * 0.3, 0.03);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/* ─── Scene contents ─── */
function SceneContents() {
  const mouse = useMouseNorm();
  return (
    <>
      <color attach="background" args={['#0a0a0a']} />
      <fog attach="fog" args={['#0a0a0a', 12, 32]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={60} color="#c1ff72" />
      <pointLight position={[-6, -4, 3]} intensity={30} color="#7fff00" />
      <pointLight position={[0, 8, -4]} intensity={20} color="#ffffff" />

      <Stars radius={60} depth={20} count={900} factor={3} saturation={0} fade speed={0.6} />
      <Particles count={200} />
      <GridFloor />
      <RingLines />
      <GlowSphere mouse={mouse} />
      <WireTorus mouse={mouse} />

      {/* Orbiters */}
      <Orbiter radius={4.2} speed={0.32} offset={0}      size={0.18} color="#c1ff72" />
      <Orbiter radius={3.8} speed={0.25} offset={2.1}    size={0.14} color="#ffffff" />
      <Orbiter radius={5.0} speed={0.20} offset={4.2}    size={0.22} color="#a8ff3e" />
      <Orbiter radius={3.2} speed={0.40} offset={1.4}    size={0.12} color="#ffffff" />
      <Orbiter radius={4.6} speed={0.18} offset={3.5}    size={0.16} color="#c1ff72" />

      <CameraRig mouse={mouse} />
    </>
  );
}

/* ─── Hero 3D Canvas ─── */
export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 55 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false }}
      style={{ width: '100%', height: '100%' }}
    >
      <SceneContents />
    </Canvas>
  );
}

/* ─── Services section floating shapes ─── */
function ServiceFloaters() {
  const g1 = useRef<THREE.Mesh>(null!);
  const g2 = useRef<THREE.Mesh>(null!);
  const g3 = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (g1.current) { g1.current.rotation.x = t * 0.3; g1.current.rotation.y = t * 0.2; }
    if (g2.current) { g2.current.rotation.y = t * 0.25; g2.current.rotation.z = t * 0.15; }
    if (g3.current) { g3.current.rotation.x = -t * 0.2; g3.current.rotation.z = t * 0.28; }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 4, 3]} intensity={30} color="#c1ff72" />
      <pointLight position={[-4, -2, 2]} intensity={15} color="#ffffff" />

      <Float speed={1.5} floatIntensity={1.5} rotationIntensity={0.5}>
        <mesh ref={g1} position={[-2.5, 0.5, 0]} scale={1.1}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color="#c1ff72" roughness={0.1} metalness={0.6} wireframe />
        </mesh>
      </Float>

      <Float speed={1.0} floatIntensity={1.2} rotationIntensity={0.4}>
        <mesh ref={g2} position={[2.8, -0.3, -1]} scale={0.85}>
          <torusGeometry args={[1, 0.35, 16, 50]} />
          <MeshDistortMaterial color="#a0d060" distort={0.2} speed={2} roughness={0.2} metalness={0.4} transparent opacity={0.85} />
        </mesh>
      </Float>

      <Float speed={0.8} floatIntensity={0.9}>
        <mesh ref={g3} position={[0, 1.5, -2]} scale={0.6}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#ffffff" roughness={0.05} metalness={0.8} transparent opacity={0.6} />
        </mesh>
      </Float>

      <Stars radius={30} depth={10} count={300} factor={2} fade speed={0.4} />
    </>
  );
}

export function ServicesScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 60 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <ServiceFloaters />
    </Canvas>
  );
}

/* ─── Stats 3D Globe ─── */
function GlobePoints() {
  const pts = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const arr = new Float32Array(1400 * 3);
    for (let i = 0; i < 1400; i++) {
      const phi   = Math.acos(-1 + (2 * i) / 1400);
      const theta = Math.sqrt(1400 * Math.PI) * phi;
      arr[i * 3]     = 2.2 * Math.cos(theta) * Math.sin(phi);
      arr[i * 3 + 1] = 2.2 * Math.sin(theta) * Math.sin(phi);
      arr[i * 3 + 2] = 2.2 * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (pts.current) pts.current.rotation.y = clock.getElapsedTime() * 0.12;
  });

  return (
    <points ref={pts}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#c1ff72" transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

export function GlobeScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={25} color="#c1ff72" />
      <GlobePoints />
    </Canvas>
  );
}
