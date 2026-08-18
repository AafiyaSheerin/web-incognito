import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

// 1. Interactive Mouse Parallax Rig
function ParallaxRig({ children, sensitivity = 22 }) {
  const group = useRef();
  const { viewport } = useThree();

  useFrame((state) => {
    if (!group.current) return;
    const targetX = (state.mouse.x * viewport.width) / sensitivity;
    const targetY = (state.mouse.y * viewport.height) / sensitivity;
    group.current.rotation.y += (targetX - group.current.rotation.y) * 0.04;
    group.current.rotation.x += (-targetY - group.current.rotation.x) * 0.04;
  });

  return <group ref={group}>{children}</group>;
}

// 2. Tropical Floating Luminescence Particles
function TropicalParticles({ count = 400, color = "#00F5D4", size = 0.04, speed = 0.02, spread = 22, driftY = 0 }) {
  const points = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * spread;
      arr[i * 3 + 1] = (Math.random() - 0.5) * spread;
      arr[i * 3 + 2] = (Math.random() - 0.5) * spread;
    }
    return arr;
  }, [count, spread]);

  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * speed;
      ref.current.rotation.x += delta * (speed * 0.4);
      if (driftY !== 0) {
        ref.current.position.y += delta * driftY;
        if (ref.current.position.y > 6) ref.current.position.y = -6;
      }
    }
  });

  return (
    <Points ref={ref} positions={points} stride={3} frustumCulled>
      <PointMaterial transparent color={color} size={size} sizeAttenuation depthWrite={false} opacity={0.7} />
    </Points>
  );
}

// 3. Dynamic Ocean Waves Mesh (Positioned at bottom for pristine text clearance)
function OceanWaveMesh({ color = "#06B6D4", wireframe = true, opacity = 0.35, position = [0, -4.8, -4] }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * 0.85;
    const pos = meshRef.current.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i);
      const v = pos.getY(i);
      const z = Math.sin(u * 0.45 + t) * 0.4 + Math.cos(v * 0.35 + t * 1.3) * 0.3;
      pos.setZ(i, z);
    }
    pos.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} position={position} rotation={[-Math.PI / 2.3, 0, 0]}>
      <planeGeometry args={[32, 22, 32, 22]} />
      <meshBasicMaterial color={color} wireframe={wireframe} transparent opacity={opacity} />
    </mesh>
  );
}

// 4. Flowing Bioluminescent Ocean Current (Dynamic particles running through space)
function FlowingCurrentStream({ count = 250, color = "#00F5D4" }) {
  const points = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 26;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    return arr;
  }, [count]);

  const ref = useRef();
  useFrame((state, delta) => {
    if (!ref.current) return;
    const pos = ref.current.geometry.attributes.position;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      let x = pos.getX(i) + delta * 1.2;
      if (x > 14) x = -14;
      const y = pos.getY(i) + Math.sin(x * 0.5 + t) * 0.015;
      pos.setX(i, x);
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
  });

  return (
    <Points ref={ref} positions={points} stride={3} frustumCulled>
      <PointMaterial transparent color={color} size={0.06} sizeAttenuation depthWrite={false} opacity={0.8} />
    </Points>
  );
}

// 5. Floating Bioluminescent Jelly/Spore Orbs
function FloatingLuminousOrbs() {
  const group = useRef();

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.04;
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.25;
    }
  });

  return (
    <group ref={group} position={[0, 0, -6]}>
      {[-7, -3.5, 4, 7.5].map((x, i) => (
        <group key={i} position={[x, (i % 2 === 0 ? 1.5 : -2) + Math.sin(i), (i % 2) * -2]}>
          <mesh>
            <sphereGeometry args={[0.22, 16, 16]} />
            <meshBasicMaterial color={i % 2 === 0 ? "#00F5D4" : "#FF7A00"} transparent opacity={0.65} />
          </mesh>
          <mesh>
            <ringGeometry args={[0.35, 0.4, 24]} />
            <meshBasicMaterial color={i % 2 === 0 ? "#38BDF8" : "#FF5E7E"} transparent opacity={0.4} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// 6. Distant Tropical Island Silhouette (Crisp Horizon)
function IslandSilhouette({ position = [0, -4.2, -9] }) {
  return (
    <group position={position}>
      {/* Island Mountain Silhouette 1 */}
      <mesh position={[-5.5, 0.5, 0]}>
        <coneGeometry args={[4.5, 2.2, 5]} />
        <meshBasicMaterial color="#08203A" />
      </mesh>
      {/* Island Mountain Silhouette 2 */}
      <mesh position={[5.2, 0.3, 0]}>
        <coneGeometry args={[4, 1.8, 5]} />
        <meshBasicMaterial color="#0A2846" />
      </mesh>
      {/* Central Island Peak */}
      <mesh position={[-0.5, 0.6, 0.2]}>
        <coneGeometry args={[5.5, 2.5, 6]} />
        <meshBasicMaterial color="#06182E" />
      </mesh>
    </group>
  );
}

// 7. Landing Environment (Sunset Island with Flowing Oceanic Elements)
function LandingEnvironment() {
  return (
    <ParallaxRig sensitivity={22}>
      {/* Floating Particles in Multiple Layers */}
      <TropicalParticles count={400} color="#00F5D4" size={0.04} speed={0.015} />
      <TropicalParticles count={300} color="#FF7A00" size={0.035} speed={-0.012} />
      <TropicalParticles count={200} color="#FBBF24" size={0.03} speed={0.025} />

      {/* Dynamic Flowing Current Streams running through the space */}
      <FlowingCurrentStream count={220} color="#00F5D4" />
      <FlowingCurrentStream count={160} color="#FF7A00" />

      {/* Floating Luminous Orbs on the sides */}
      <FloatingLuminousOrbs />

      {/* Distant Horizon Island */}
      <IslandSilhouette />

      {/* Ocean Wave Mesh at the floor (clear of text) */}
      <OceanWaveMesh color="#06B6D4" opacity={0.35} position={[0, -4.6, -4]} />
    </ParallaxRig>
  );
}

// 6. Admin Login Environment (Deep Ocean Abyssal with Rising Aquatic Bubbles)
function AdminLoginEnvironment() {
  const bubbles = useRef();

  useFrame((_, delta) => {
    if (bubbles.current) {
      bubbles.current.position.y += delta * 0.4;
      if (bubbles.current.position.y > 5) bubbles.current.position.y = -5;
    }
  });

  return (
    <ParallaxRig sensitivity={25}>
      {/* Rising Aquatic Bubbles & Luminescent Particles */}
      <group ref={bubbles}>
        <TropicalParticles count={380} color="#22D3EE" size={0.045} speed={0.03} driftY={0.3} />
        <TropicalParticles count={260} color="#8B5CF6" size={0.03} speed={-0.02} />
        <TropicalParticles count={180} color="#00F5D4" size={0.035} speed={0.025} />
      </group>

      <OceanWaveMesh color="#0E7490" opacity={0.25} position={[0, -4.6, -5]} />
    </ParallaxRig>
  );
}

// 7. Team Login Environment (Tropical Cove)
function JoinEnvironment() {
  return (
    <ParallaxRig sensitivity={24}>
      <TropicalParticles count={400} color="#2DD4BF" size={0.04} speed={0.02} />
      <TropicalParticles count={250} color="#FBBF24" size={0.03} speed={-0.015} />
      <TropicalParticles count={200} color="#38BDF8" size={0.035} speed={0.025} />

      <OceanWaveMesh color="#06B6D4" opacity={0.4} position={[0, -4.6, -4]} />
    </ParallaxRig>
  );
}

// 8. Player Game Environment (Ocean Adventure with Flowing Currents)
function GameEnvironment() {
  return (
    <ParallaxRig sensitivity={28}>
      {/* Floating Luminescent Particles */}
      <TropicalParticles count={400} color="#00F5D4" size={0.035} speed={0.018} />
      <TropicalParticles count={300} color="#FF7A00" size={0.03} speed={-0.015} />
      <TropicalParticles count={200} color="#38BDF8" size={0.03} speed={0.022} />

      {/* Dynamic Flowing Current Stream in background */}
      <FlowingCurrentStream count={220} color="#00F5D4" />
      <FlowingCurrentStream count={160} color="#38BDF8" />

      {/* Ocean Wave Mesh at the floor (well below the wheel) */}
      <OceanWaveMesh color="#0284C7" opacity={0.25} position={[0, -5.2, -5]} />
    </ParallaxRig>
  );
}

// 9. Sabotage Environment (Mysterious Underwater Cave)
function SabotageEnvironment() {
  const coralGroup = useRef();

  useFrame((state, delta) => {
    if (coralGroup.current) {
      coralGroup.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <ParallaxRig sensitivity={30}>
      <TropicalParticles count={450} color="#FF5E7E" size={0.04} speed={0.02} />
      <TropicalParticles count={300} color="#8B5CF6" size={0.035} speed={-0.02} />
      <TropicalParticles count={250} color="#00F5D4" size={0.03} speed={0.015} />

      {/* Bioluminescent Coral Geometries */}
      <group ref={coralGroup} position={[0, 0, -5]}>
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          const r = 4.2;
          return (
            <mesh key={i} position={[Math.cos(angle) * r, Math.sin(angle) * r, 0]} rotation={[0, 0, angle]}>
              <torusGeometry args={[0.6, 0.08, 12, 24]} />
              <meshBasicMaterial color={i % 2 === 0 ? "#FF5E7E" : "#8B5CF6"} transparent opacity={0.4} />
            </mesh>
          );
        })}
      </group>
    </ParallaxRig>
  );
}

// 10. Player Result Environment (Island Sunrise)
function ResultEnvironment() {
  return (
    <ParallaxRig sensitivity={35}>
      <TropicalParticles count={400} color="#FBBF24" size={0.035} speed={0.015} />
      <TropicalParticles count={300} color="#FF7A00" size={0.03} speed={-0.01} />
      <TropicalParticles count={200} color="#00F5D4" size={0.025} speed={0.02} />

      <IslandSilhouette position={[0, -0.8, -8]} />
      <OceanWaveMesh color="#FF7A00" opacity={0.25} position={[0, -3, -5]} />
    </ParallaxRig>
  );
}

// 11. Admin Dashboard Environment (Island Command Center)
function AdminDashboardEnvironment() {
  const globe = useRef();
  const compass = useRef();

  useFrame((_, delta) => {
    if (globe.current) {
      globe.current.rotation.y += delta * 0.1;
      globe.current.rotation.x += delta * 0.02;
    }
    if (compass.current) {
      compass.current.rotation.z -= delta * 0.15;
    }
  });

  return (
    <ParallaxRig sensitivity={28}>
      <TropicalParticles count={500} color="#06B6D4" size={0.03} speed={0.02} />
      <TropicalParticles count={300} color="#F59E0B" size={0.03} speed={-0.015} />

      {/* Navigational Wireframe Globe */}
      <mesh ref={globe} position={[0, 0, -5.5]}>
        <sphereGeometry args={[2.6, 22, 18]} />
        <meshBasicMaterial color="#06B6D4" wireframe transparent opacity={0.25} />
      </mesh>

      {/* Compass Rose Reticle */}
      <group ref={compass} position={[0, 0, -5]}>
        <mesh>
          <ringGeometry args={[3.4, 3.45, 64]} />
          <meshBasicMaterial color="#F59E0B" transparent opacity={0.35} wireframe side={THREE.DoubleSide} />
        </mesh>
        {/* 4 Cardinal Spoke Markers */}
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, i) => (
          <mesh key={i} rotation={[0, 0, angle]}>
            <planeGeometry args={[0.06, 7.2]} />
            <meshBasicMaterial color="#FBBF24" transparent opacity={0.2} />
          </mesh>
        ))}
      </group>
    </ParallaxRig>
  );
}

export default function ThreeBackground({ variant = "landing" }) {
  const getBackdrop = () => {
    switch (variant) {
      case "join":
        return {
          bg: "bg-[#03151E]",
          glow: "bg-radial-turquoise",
          fogColor: "#03151E",
        };
      case "game":
        return {
          bg: "bg-[#040E1C]",
          glow: "bg-radial-turquoise",
          fogColor: "#040E1C",
        };
      case "sabotage":
        return {
          bg: "bg-[#0A071A]",
          glow: "bg-radial-coral",
          fogColor: "#0A071A",
        };
      case "result":
        return {
          bg: "bg-[#140D15]",
          glow: "bg-radial-sunset",
          fogColor: "#140D15",
        };
      case "admin":
        return {
          bg: "bg-[#05141D]",
          glow: "bg-radial-turquoise",
          fogColor: "#05141D",
        };
      case "admin-login":
        return {
          bg: "bg-[#030E1C]",
          glow: "bg-radial-turquoise",
          fogColor: "#030E1C",
        };
      case "landing":
      default:
        return {
          bg: "bg-[#051124]",
          glow: "bg-gradient-to-b from-[#071933] via-[#051124] to-[#030A17]",
        };
    }
  };

  const backdrop = getBackdrop();

  return (
    <div className={`fixed inset-0 -z-10 ${backdrop.bg} transition-colors duration-700`}>
      {/* Polynesian Subtle Pattern Overlay */}
      <div className="absolute inset-0 polynesian-pattern opacity-25 pointer-events-none" />

      {/* Atmospheric Background Gradient */}
      <div className={`absolute inset-0 ${backdrop.glow} pointer-events-none opacity-80`} />

      {/* Caustic Shimmer Overlay */}
      <div className="absolute inset-0 caustic-shimmer opacity-15 pointer-events-none" />

      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />

        {variant === "landing" && <LandingEnvironment />}
        {variant === "join" && <JoinEnvironment />}
        {variant === "game" && <GameEnvironment />}
        {variant === "sabotage" && <SabotageEnvironment />}
        {variant === "result" && <ResultEnvironment />}
        {variant === "admin-login" && <AdminLoginEnvironment />}
        {variant === "admin" && <AdminDashboardEnvironment />}
      </Canvas>
    </div>
  );
}



