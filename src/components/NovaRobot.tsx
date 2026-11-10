import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Ring, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { soundEngine } from '../utils/audioEngine';

interface NovaProps {
  interactive?: boolean;
  onNovaClick?: () => void;
  className?: string;
}

// Interactive witty voice lines bank
const NOVA_INTERACTION_LINES = [
  "Scanning visitor telemetry... Greetings! Charan designed my neural matrix to showcase his software and AI engineering work.",
  "Did you know? Charan's strongest programming languages are C++ and Python. He specializes in algorithmic optimization and machine learning!",
  "AquaMind uses Copernicus Sentinel satellite imagery to monitor rural water bodies. Ask me about it in chat!",
  "ConceptQuiz AI leverages Google's Gemma 4 model to formulate concept-based adaptive quizzes in real time.",
  "System diagnostics optimal. All neural pathways synchronized. What would you like to explore regarding Charan's work?"
];

// Floating 3D Tech Orbiter Mesh
function TechOrbiter({ radius, speed, label, color, offset }: { radius: number; speed: number; label: string; color: string; offset: number }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + offset;
    if (meshRef.current) {
      meshRef.current.position.x = Math.cos(t) * radius;
      meshRef.current.position.z = Math.sin(t) * radius;
      meshRef.current.position.y = Math.sin(t * 2) * 0.2 + 0.3;
    }
  });

  return (
    <group ref={meshRef}>
      <mesh>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.8} />
      </mesh>
      <Ring args={[0.09, 0.11, 16]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color={color} transparent opacity={0.4} side={THREE.DoubleSide} />
      </Ring>
    </group>
  );
}

// 3D Procedural Cybernetic Humanoid Robot
function NovaMesh({ onRobotClick }: { onRobotClick?: () => void }) {
  const headRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const mouthRef = useRef<THREE.Mesh>(null);
  const chestCoreRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const floorRing1Ref = useRef<THREE.Mesh>(null);
  const floorRing2Ref = useRef<THREE.Mesh>(null);

  const [robotState, setRobotState] = useState<'idle' | 'listening' | 'thinking' | 'speaking'>('idle');
  const [mouthVal, setMouthVal] = useState<number>(0);

  useEffect(() => {
    const unsubState = soundEngine.subscribeState((st) => setRobotState(st));
    const unsubMouth = soundEngine.subscribeMouth((val) => setMouthVal(val));
    return () => {
      unsubState();
      unsubMouth();
    };
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const { x, y } = state.pointer; // mouse coordinates (-1 to 1)

    // Smooth head tracking
    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, x * 0.45, 0.08);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -y * 0.35, 0.08);
    }

    // Torso subtle follow & float
    if (bodyRef.current) {
      bodyRef.current.rotation.y = THREE.MathUtils.lerp(bodyRef.current.rotation.y, x * 0.15, 0.05);
      bodyRef.current.position.y = Math.sin(time * 1.5) * 0.08;
    }

    // Rotating thinking halo
    if (haloRef.current) {
      const speed = robotState === 'thinking' ? 4 : 0.8;
      haloRef.current.rotation.z += 0.01 * speed;
      haloRef.current.rotation.y += 0.015 * speed;
    }

    // Cyber floor concentric rotation
    if (floorRing1Ref.current) {
      floorRing1Ref.current.rotation.z += 0.005;
    }
    if (floorRing2Ref.current) {
      floorRing2Ref.current.rotation.z -= 0.008;
    }

    // Chest core pulsing
    if (chestCoreRef.current) {
      const pulseSpeed = robotState === 'thinking' ? 8 : (robotState === 'speaking' ? 5 : 2);
      const intensity = (Math.sin(time * pulseSpeed) + 1) * 0.5;
      const mat = chestCoreRef.current.material as THREE.MeshStandardMaterial;
      if (mat) {
        mat.emissiveIntensity = 1.2 + intensity * (robotState === 'speaking' ? 2.5 : 1.5);
      }
    }

    // Mouth animation reaction
    if (mouthRef.current) {
      const scaleY = robotState === 'speaking' ? 0.3 + mouthVal * 2.2 : 0.2;
      const scaleX = robotState === 'speaking' ? 1.0 + mouthVal * 0.4 : 1.0;
      mouthRef.current.scale.set(scaleX, scaleY, 1);
    }

    // Eye blinking and speech flickering
    if (leftEyeRef.current && rightEyeRef.current) {
      const blink = Math.sin(time * 0.4) > 0.985 ? 0.1 : 1.0;
      const eyeMatL = leftEyeRef.current.material as THREE.MeshStandardMaterial;
      const eyeMatR = rightEyeRef.current.material as THREE.MeshStandardMaterial;
      const glowMultiplier = robotState === 'speaking' ? 1.8 + Math.sin(time * 15) * 0.6 : (robotState === 'listening' ? 2.2 : 1.2);
      
      leftEyeRef.current.scale.y = blink;
      rightEyeRef.current.scale.y = blink;

      if (eyeMatL && eyeMatR) {
        eyeMatL.emissiveIntensity = glowMultiplier;
        eyeMatR.emissiveIntensity = glowMultiplier;
      }
    }
  });

  // State color mapping
  const eyeColor = robotState === 'listening' ? '#39ff14' : (robotState === 'thinking' ? '#a855f7' : '#00f0ff');
  const coreColor = robotState === 'listening' ? '#39ff14' : (robotState === 'thinking' ? '#c084fc' : '#00f0ff');

  return (
    <group ref={bodyRef} position={[0, -0.4, 0]} onClick={onRobotClick}>
      {/* Ambient Sci-Fi Sparks & Dust */}
      <Sparkles count={50} scale={4.5} size={1.8} speed={0.4} color="#00f0ff" opacity={0.6} />

      {/* Orbiting Tech Particles */}
      <TechOrbiter radius={1.4} speed={0.8} label="C++" color="#00f0ff" offset={0} />
      <TechOrbiter radius={1.6} speed={-0.6} label="Python" color="#39ff14" offset={Math.PI / 2} />
      <TechOrbiter radius={1.5} speed={0.7} label="AI/ML" color="#c084fc" offset={Math.PI} />
      <TechOrbiter radius={1.7} speed={-0.5} label="React" color="#0070f3" offset={Math.PI * 1.5} />

      {/* Orbiting Holographic Rings */}
      <group ref={haloRef} position={[0, 1.4, 0]}>
        <Ring args={[1.15, 1.18, 36]} rotation={[Math.PI / 2.3, 0.2, 0]}>
          <meshBasicMaterial color={eyeColor} transparent opacity={0.4} side={THREE.DoubleSide} />
        </Ring>
        <Ring args={[1.35, 1.37, 36]} rotation={[-Math.PI / 3, -0.3, 0]}>
          <meshBasicMaterial color="#0070f3" transparent opacity={0.3} side={THREE.DoubleSide} />
        </Ring>
      </group>

      {/* --- CYBER FLOOR PEDESTAL PLATFORM --- */}
      <group position={[0, -1.3, 0]}>
        {/* Outer Rotating Ring */}
        <mesh ref={floorRing1Ref} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.6, 1.64, 48]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.4} side={THREE.DoubleSide} />
        </mesh>
        {/* Inner Counter-Rotating Ring */}
        <mesh ref={floorRing2Ref} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.2, 1.23, 36]} />
          <meshBasicMaterial color="#0070f3" transparent opacity={0.35} side={THREE.DoubleSide} />
        </mesh>
        {/* Core Glow Disc */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
          <circleGeometry args={[0.9, 32]} />
          <meshBasicMaterial color="#051020" transparent opacity={0.8} />
        </mesh>
      </group>

      {/* --- HEAD ASSEMBLY --- */}
      <group ref={headRef} position={[0, 1.35, 0]}>
        {/* Sleek Outer Cyber Helmet */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.05, 1.05, 1.0]} />
          <meshStandardMaterial
            color="#0d1424"
            roughness={0.2}
            metalness={0.9}
            envMapIntensity={1.5}
          />
        </mesh>

        {/* Head Bevel Armor Plates (Top & Sides) */}
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[0.9, 0.15, 0.95]} />
          <meshStandardMaterial color="#1a253d" roughness={0.3} metalness={0.8} />
        </mesh>

        {/* Cyber Ear Antennas / Audio Receptors */}
        <mesh position={[-0.58, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.22, 0.25, 0.15, 16]} />
          <meshStandardMaterial color="#0070f3" roughness={0.3} metalness={0.7} />
        </mesh>
        <mesh position={[-0.65, 0.15, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1} />
        </mesh>

        <mesh position={[0.58, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <cylinderGeometry args={[0.22, 0.25, 0.15, 16]} />
          <meshStandardMaterial color="#0070f3" roughness={0.3} metalness={0.7} />
        </mesh>
        <mesh position={[0.65, 0.15, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1} />
        </mesh>

        {/* Glossy Dark Faceplate Visor */}
        <mesh position={[0, -0.02, 0.51]}>
          <planeGeometry args={[0.9, 0.82]} />
          <meshStandardMaterial
            color="#03060d"
            roughness={0.05}
            metalness={0.95}
          />
        </mesh>

        {/* Left Glowing Optic / Eye */}
        <mesh ref={leftEyeRef} position={[-0.24, 0.12, 0.53]}>
          <boxGeometry args={[0.22, 0.1, 0.02]} />
          <meshStandardMaterial
            color={eyeColor}
            emissive={eyeColor}
            emissiveIntensity={1.8}
            toneMapped={false}
          />
        </mesh>

        {/* Right Glowing Optic / Eye */}
        <mesh ref={rightEyeRef} position={[0.24, 0.12, 0.53]}>
          <boxGeometry args={[0.22, 0.1, 0.02]} />
          <meshStandardMaterial
            color={eyeColor}
            emissive={eyeColor}
            emissiveIntensity={1.8}
            toneMapped={false}
          />
        </mesh>

        {/* Eyebrow Accent Lights */}
        <mesh position={[-0.24, 0.23, 0.53]}>
          <boxGeometry args={[0.24, 0.02, 0.01]} />
          <meshStandardMaterial color="#0070f3" emissive="#0070f3" emissiveIntensity={1.5} />
        </mesh>
        <mesh position={[0.24, 0.23, 0.53]}>
          <boxGeometry args={[0.24, 0.02, 0.01]} />
          <meshStandardMaterial color="#0070f3" emissive="#0070f3" emissiveIntensity={1.5} />
        </mesh>

        {/* Animated Mouth Grid / Audio Waveform Strip */}
        <mesh ref={mouthRef} position={[0, -0.22, 0.53]}>
          <boxGeometry args={[0.38, 0.07, 0.02]} />
          <meshStandardMaterial
            color={eyeColor}
            emissive={eyeColor}
            emissiveIntensity={robotState === 'speaking' ? 2.5 : 0.8}
            toneMapped={false}
          />
        </mesh>

        {/* Chin Guard */}
        <mesh position={[0, -0.48, 0.42]}>
          <boxGeometry args={[0.5, 0.12, 0.25]} />
          <meshStandardMaterial color="#1a253d" roughness={0.3} metalness={0.8} />
        </mesh>
      </group>

      {/* --- NECK ARTICULATION --- */}
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.2, 0.24, 0.25, 16]} />
        <meshStandardMaterial color="#0a0f1d" roughness={0.5} metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.72, 0]}>
        <torusGeometry args={[0.25, 0.03, 12, 24]} />
        <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1.2} />
      </mesh>

      {/* --- TORSO & CHEST --- */}
      <group position={[0, 0.15, 0]}>
        {/* Main Chest Armor Plate */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.3, 0.95, 0.75]} />
          <meshStandardMaterial
            color="#0d1424"
            roughness={0.25}
            metalness={0.85}
          />
        </mesh>

        {/* Chest Central Power Arc Reactor (Core) */}
        <mesh ref={chestCoreRef} position={[0, 0.1, 0.4]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.06, 24]} />
          <meshStandardMaterial
            color={coreColor}
            emissive={coreColor}
            emissiveIntensity={2.0}
            toneMapped={false}
          />
        </mesh>
        {/* Power Core Outer Metallic Bezel */}
        <mesh position={[0, 0.1, 0.39]}>
          <torusGeometry args={[0.26, 0.03, 12, 32]} />
          <meshStandardMaterial color="#0070f3" roughness={0.2} metalness={0.9} />
        </mesh>

        {/* Cyber Chest Vents */}
        {[-0.38, 0.38].map((posX, idx) => (
          <group key={idx} position={[posX, 0.12, 0.38]}>
            <mesh position={[0, 0.08, 0]}>
              <boxGeometry args={[0.22, 0.03, 0.02]} />
              <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.8} />
            </mesh>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.22, 0.03, 0.02]} />
              <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.8} />
            </mesh>
            <mesh position={[0, -0.08, 0]}>
              <boxGeometry args={[0.22, 0.03, 0.02]} />
              <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.8} />
            </mesh>
          </group>
        ))}

        {/* Shoulders / Pauldrons */}
        <mesh position={[-0.82, 0.32, 0]}>
          <sphereGeometry args={[0.28, 16, 16]} />
          <meshStandardMaterial color="#1a253d" roughness={0.3} metalness={0.85} />
        </mesh>
        <mesh position={[0.82, 0.32, 0]}>
          <sphereGeometry args={[0.28, 16, 16]} />
          <meshStandardMaterial color="#1a253d" roughness={0.3} metalness={0.85} />
        </mesh>

        {/* Abdominal Waist Section */}
        <mesh position={[0, -0.65, 0]}>
          <cylinderGeometry args={[0.38, 0.44, 0.4, 16]} />
          <meshStandardMaterial color="#080c16" roughness={0.4} metalness={0.9} />
        </mesh>
        <mesh position={[0, -0.65, 0.22]}>
          <boxGeometry args={[0.3, 0.3, 0.05]} />
          <meshStandardMaterial color="#0070f3" emissive="#0070f3" emissiveIntensity={0.6} />
        </mesh>
      </group>
    </group>
  );
}

// 2D Cyber-Hologram Fallback for low-spec devices or WebGL exceptions
function NovaFallback({ state, mouth }: { state: string; mouth: number }) {
  const eyeColor = state === 'listening' ? '#39ff14' : (state === 'thinking' ? '#a855f7' : '#00f0ff');
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center select-none">
      <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
        {/* Hologram Pulse Rings */}
        <div className="absolute inset-0 rounded-full border border-cyan-500/30 animate-ping opacity-25" />
        <div className="absolute -inset-4 rounded-full border border-blue-500/20 animate-spin" style={{ animationDuration: '20s' }} />
        
        {/* Robot Head Graphic */}
        <div className="relative w-48 h-56 bg-slate-900/90 border-2 border-cyan-500/60 rounded-3xl p-4 flex flex-col items-center shadow-[0_0_50px_rgba(0,240,255,0.25)] backdrop-blur-md">
          {/* Status Light */}
          <div className="w-full flex justify-between items-center px-2 mb-4">
            <span className="text-[10px] font-mono text-cyan-400 tracking-wider">NOVA v2.4</span>
            <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: eyeColor }} />
          </div>

          {/* Ocular Visor */}
          <div className="w-full h-20 bg-black/80 rounded-xl border border-cyan-500/40 flex items-center justify-around px-4 my-auto relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent opacity-50" />
            <div
              className="w-10 h-4 rounded-sm transition-all duration-100 shadow-[0_0_15px_#00f0ff]"
              style={{ backgroundColor: eyeColor }}
            />
            <div
              className="w-10 h-4 rounded-sm transition-all duration-100 shadow-[0_0_15px_#00f0ff]"
              style={{ backgroundColor: eyeColor }}
            />
          </div>

          {/* Audio Reactive Mouth */}
          <div className="w-24 h-4 bg-black/60 rounded border border-cyan-500/30 flex items-center justify-center mt-auto overflow-hidden">
            <div
              className="h-2 rounded transition-all duration-75"
              style={{
                width: `${Math.max(15, mouth * 90)}%`,
                backgroundColor: eyeColor,
                boxShadow: `0 0 10px ${eyeColor}`
              }}
            />
          </div>
        </div>
      </div>
      <div className="mt-4 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-300">
        AI ASSISTANT: <span className="uppercase text-white font-bold">{state}</span>
      </div>
    </div>
  );
}

export const NovaRobot: React.FC<NovaProps> = ({ onNovaClick, className = '' }) => {
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [robotState, setRobotState] = useState<'idle' | 'listening' | 'thinking' | 'speaking'>('idle');
  const [mouthVal, setMouthVal] = useState<number>(0);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
      }
    } catch (e) {
      setHasWebGL(false);
    }

    const unsubState = soundEngine.subscribeState(setRobotState);
    const unsubMouth = soundEngine.subscribeMouth(setMouthVal);
    return () => {
      unsubState();
      unsubMouth();
    };
  }, []);

  const handleRobotClick = () => {
    soundEngine.playBeep(1200, 0.08);
    if (onNovaClick) {
      onNovaClick();
    } else {
      const randomLine = NOVA_INTERACTION_LINES[Math.floor(Math.random() * NOVA_INTERACTION_LINES.length)];
      soundEngine.speak(randomLine);
    }
  };

  return (
    <div className={`relative w-full h-full min-h-[380px] md:min-h-[500px] flex items-center justify-center ${className}`}>
      {/* State Indicator Badge */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 backdrop-blur-md shadow-lg shadow-cyan-950/40">
        <span
          className={`w-2.5 h-2.5 rounded-full ${
            robotState === 'speaking'
              ? 'bg-cyan-400 animate-ping'
              : robotState === 'listening'
              ? 'bg-green-400 animate-pulse'
              : robotState === 'thinking'
              ? 'bg-purple-400 animate-spin'
              : 'bg-cyan-500'
          }`}
        />
        <span className="text-xs font-mono tracking-wider text-slate-300 uppercase">
          NOVA: <span className="text-cyan-400 font-semibold">{robotState}</span>
        </span>
      </div>

      {/* Interactive prompt hint */}
      <div className="absolute bottom-4 z-20 text-[11px] font-mono text-cyan-400/80 px-3 py-1 rounded bg-black/60 border border-cyan-500/20 backdrop-blur-sm pointer-events-none">
        Click NOVA to talk • Interactive 3D Model & Orbiters
      </div>

      {hasWebGL ? (
        <Suspense fallback={<NovaFallback state={robotState} mouth={mouthVal} />}>
          <Canvas
            camera={{ position: [0, 0.8, 3.8], fov: 45 }}
            className="w-full h-full cursor-grab active:cursor-grabbing"
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          >
            {/* Sci-Fi Lighting Setup */}
            <ambientLight intensity={0.5} />
            <directionalLight position={[4, 5, 4]} intensity={1.5} color="#ffffff" />
            <pointLight position={[-3, 2, -2]} intensity={2.5} color="#0070f3" />
            <pointLight position={[3, -1, 2]} intensity={2.0} color="#00f0ff" />
            <pointLight position={[0, 3, 2]} intensity={1.2} color="#a855f7" />

            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
              <NovaMesh onRobotClick={handleRobotClick} />
            </Float>
          </Canvas>
        </Suspense>
      ) : (
        <NovaFallback state={robotState} mouth={mouthVal} />
      )}
    </div>
  );
};
