import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial, Ring } from "@react-three/drei";
import * as THREE from "three";

function ParticleField({ count = 1000 }) {
  const points = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 32;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 32;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 32;
    }
    return arr;
  }, [count]);

  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.025;
  });

  return (
    <Points ref={ref} positions={points} stride={3} frustumCulled>
      <PointMaterial transparent color="#00D2B8" size={0.038} sizeAttenuation depthWrite={false} opacity={0.7} />
    </Points>
  );
}

function Interactive3DClickParticles() {
  const [clickParticles, setClickParticles] = useState([]);
  const { viewport } = useThree();

  useEffect(() => {
    const handlePointerDown = (e) => {
      const x = ((e.clientX / window.innerWidth) - 0.5) * viewport.width;
      const y = -((e.clientY / window.innerHeight) - 0.5) * viewport.height;
      
      const newGroup = {
        id: Date.now() + Math.random(),
        x,
        y,
        time: 0,
        particles: Array.from({ length: 30 }).map(() => ({
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          vz: (Math.random() - 0.5) * 0.18,
          color: Math.random() > 0.5 ? "#00D2B8" : Math.random() > 0.5 ? "#FFB703" : "#00F5D4",
        }))
      };

      setClickParticles((prev) => [...prev.slice(-4), newGroup]);
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, [viewport]);

  useFrame((_, delta) => {
    setClickParticles((prev) =>
      prev
        .map((g) => ({ ...g, time: g.time + delta }))
        .filter((g) => g.time < 1.2)
    );
  });

  return (
    <group>
      {clickParticles.map((g) => (
        <group key={g.id} position={[g.x, g.y, 0]}>
          {g.particles.map((p, i) => (
            <mesh key={i} position={[p.vx * g.time * 20, p.vy * g.time * 20, p.vz * g.time * 20]}>
              <sphereGeometry args={[0.04, 8, 8]} />
              <meshBasicMaterial color={p.color} transparent opacity={Math.max(0, 1 - g.time / 1.2)} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function Floating3DOceanWave() {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    const pos = meshRef.current.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i);
      const v = pos.getY(i);
      const z = Math.sin(u * 0.6 + time * 1.5) * 0.25 + Math.cos(v * 0.6 + time * 1.2) * 0.25;
      pos.setZ(i, z);
    }
    pos.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} position={[0, -4.5, -4]} rotation={[-Math.PI / 2.5, 0, 0]}>
      <planeGeometry args={[36, 18, 32, 16]} />
      <meshBasicMaterial color="#0096C7" wireframe transparent opacity={0.25} />
    </mesh>
  );
}

function FloatingSphere({ position, size, speed, color }) {
  const ref = useRef();
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.position.x = position[0] + Math.sin(state.clock.elapsedTime * speed) * 0.8;
    ref.current.position.y = position[1] + Math.cos(state.clock.elapsedTime * speed * 0.8) * 0.6;
  });
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[size, 24, 24]} />
      <meshBasicMaterial color={color} transparent opacity={0.3} />
    </mesh>
  );
}

function ParallaxGroup({ children }) {
  const group = useRef();
  const { viewport } = useThree();

  useFrame((state) => {
    if (!group.current) return;
    const x = (state.mouse.x * viewport.width) / 35;
    const y = (state.mouse.y * viewport.height) / 35;
    group.current.rotation.y += (x - group.current.rotation.y) * 0.03;
    group.current.rotation.x += (-y - group.current.rotation.x) * 0.03;
  });

  return <group ref={group}>{children}</group>;
}

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#04151F]">
      <div className="absolute inset-0 bg-grid-lines bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="absolute inset-0 bg-radial-fade" />
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 12], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <fog attach="fog" args={["#04151F", 8, 22]} />
        <ambientLight intensity={0.6} />
        <pointLight position={[6, 4, 6]} color="#00D2B8" intensity={2.5} distance={20} />
        <pointLight position={[-6, -4, -4]} color="#FFB703" intensity={2} distance={20} />

        <ParallaxGroup>
          <ParticleField count={900} />
          <Interactive3DClickParticles />
          <Floating3DOceanWave />
          <FloatingSphere position={[3, 2, -4]} size={0.9} speed={0.3} color="#FFB703" />
          <FloatingSphere position={[-3.5, -2, -6]} size={1.3} speed={0.2} color="#00D2B8" />
          <FloatingSphere position={[0, -2.5, -6]} size={1.4} speed={0.25} color="#0077B6" />
          <FloatingSphere position={[-2, 2.5, -3]} size={0.6} speed={0.4} color="#FF70A6" />
        </ParallaxGroup>
      </Canvas>
    </div>
  );
}


