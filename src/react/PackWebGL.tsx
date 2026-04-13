import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import type { AnimationPhase, PhaseTiming, PackInfo } from '../core/types';

export interface PackWebGLProps {
  phase: AnimationPhase;
  timing: PhaseTiming;
  pack: PackInfo;
  elapsed: number;
}

const PACK_W = 2.2;
const PACK_H = 3.2;
const PACK_D = 0.12;

function PackMesh({ phase, timing, elapsed, logoUrl }: {
  phase: string; timing: PhaseTiming; elapsed: number; logoUrl?: string;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const topRef = useRef<THREE.Group>(null);
  const bottomRef = useRef<THREE.Group>(null);
  const texture = useTexture(logoUrl || '');

  useFrame(() => {
    if (!meshRef.current) return;
    if (phase === 'display') {
      const t = Math.min(elapsed / timing.display, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      meshRef.current.scale.setScalar(ease);
      meshRef.current.rotation.y = (1 - ease) * Math.PI * 0.5;
    }
  });

  useFrame(() => {
    if (phase !== 'lightning') {
      if (topRef.current) topRef.current.position.y = 0;
      if (bottomRef.current) bottomRef.current.position.y = 0;
      return;
    }
    const t = elapsed / timing.lightning;
    let offset = 0;
    if (t < 0.2) offset = 0;
    else if (t < 0.35) offset = Math.sin((t - 0.2) / 0.15 * Math.PI) * 0.3;
    else if (t < 0.5) offset = 0;
    else if (t < 0.65) offset = Math.sin((t - 0.5) / 0.15 * Math.PI) * 0.5;
    else if (t < 0.75) offset = 0;
    else offset = Math.min((t - 0.75) / 0.25, 1) * 0.8;
    if (topRef.current) topRef.current.position.y = offset;
    if (bottomRef.current) bottomRef.current.position.y = -offset;
  });

  const isVisible = phase !== 'burst' || elapsed < timing.burst * 0.3;
  if (!isVisible) return null;

  return (
    <group ref={meshRef}>
      <group ref={topRef}>
        <mesh position={[0, PACK_H / 4, 0]}>
          <boxGeometry args={[PACK_W, PACK_H / 2, PACK_D]} />
          <meshStandardMaterial color="#2a1050" metalness={0.3} roughness={0.6} map={texture} />
        </mesh>
      </group>
      <group ref={bottomRef}>
        <mesh position={[0, -PACK_H / 4, 0]}>
          <boxGeometry args={[PACK_W, PACK_H / 2, PACK_D]} />
          <meshStandardMaterial color="#2a1050" metalness={0.3} roughness={0.6} />
        </mesh>
      </group>
      {(phase === 'lightning' || phase === 'burst') && (
        <mesh position={[0, 0, PACK_D / 2 + 0.01]}>
          <planeGeometry args={[PACK_W * 0.8, 0.05]} />
          <meshBasicMaterial color="#ffcc00" transparent opacity={0.9} />
        </mesh>
      )}
    </group>
  );
}

function OrbitingLights({ phase }: { phase: string }) {
  const light1 = useRef<THREE.PointLight>(null);
  const light2 = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    if (phase !== 'glow' && phase !== 'lightning') return;
    const t = clock.getElapsedTime();
    const speed = phase === 'lightning' ? 8 : 2;
    const radius = 2.5;
    if (light1.current) {
      light1.current.position.x = Math.cos(t * speed) * radius;
      light1.current.position.y = Math.sin(t * speed) * radius;
      light1.current.position.z = 1;
    }
    if (light2.current) {
      light2.current.position.x = Math.cos(t * speed + Math.PI) * radius;
      light2.current.position.y = Math.sin(t * speed + Math.PI) * radius;
      light2.current.position.z = 1;
    }
  });

  if (phase !== 'glow' && phase !== 'lightning') return null;
  return (
    <>
      <pointLight ref={light1} color="#ffcc00" intensity={3} distance={6} />
      <pointLight ref={light2} color="#ff6600" intensity={2} distance={6} />
    </>
  );
}

function LightningBolts({ phase }: { phase: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const boltObjects = useMemo(() => {
    return Array.from({ length: 4 }, () => {
      const points: THREE.Vector3[] = [];
      let x = (Math.random() - 0.5) * 3;
      let y = 2;
      for (let i = 0; i < 8; i++) {
        points.push(new THREE.Vector3(x, y, 0.2));
        x += (Math.random() - 0.5) * 1.2;
        y -= 0.5;
      }
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineBasicMaterial({ color: '#88ccff', transparent: true, opacity: 0.8 });
      return new THREE.Line(geometry, material);
    });
  }, []);

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child) => { child.visible = Math.random() > 0.5; });
  });

  if (phase !== 'lightning') return null;
  return (
    <group ref={groupRef}>
      {boltObjects.map((bolt, i) => <primitive key={i} object={bolt} />)}
    </group>
  );
}

function BurstParticles({ phase, timing, elapsed }: { phase: string; timing: PhaseTiming; elapsed: number }) {
  const count = 60;
  const { points, velocities } = useMemo(() => {
    const vel = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 / count) * i;
      const speed = 3 + Math.random() * 5;
      vel[i * 3] = Math.cos(angle) * speed;
      vel[i * 3 + 1] = Math.sin(angle) * speed;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 2;
      const c = i % 3 === 0 ? [1, 0.8, 0] : i % 3 === 1 ? [1, 1, 1] : [0.5, 0.8, 1];
      col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const material = new THREE.PointsMaterial({ size: 0.15, vertexColors: true, transparent: true, depthWrite: false });
    return { points: new THREE.Points(geometry, material), velocities: vel };
  }, []);

  useFrame(() => {
    if (phase !== 'burst') return;
    const t = elapsed / timing.burst;
    const posAttr = points.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      (posAttr.array as Float32Array)[i * 3] = velocities[i * 3] * t;
      (posAttr.array as Float32Array)[i * 3 + 1] = velocities[i * 3 + 1] * t;
      (posAttr.array as Float32Array)[i * 3 + 2] = velocities[i * 3 + 2] * t;
    }
    posAttr.needsUpdate = true;
    (points.material as THREE.PointsMaterial).opacity = 1 - t;
  });

  if (phase !== 'burst') return null;
  return <primitive object={points} />;
}

function Scene(props: PackWebGLProps) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[2, 3, 4]} intensity={0.8} />
      <PackMesh phase={props.phase} timing={props.timing} elapsed={props.elapsed} logoUrl={props.pack.logoUrl} />
      <OrbitingLights phase={props.phase} />
      <LightningBolts phase={props.phase} />
      <BurstParticles phase={props.phase} timing={props.timing} elapsed={props.elapsed} />
    </>
  );
}

export default function PackWebGL(props: PackWebGLProps) {
  return (
    <div style={{ width: '100%', height: '60vh', position: 'relative' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} gl={{ alpha: true, antialias: true }} style={{ background: 'transparent' }}>
        <Scene {...props} />
      </Canvas>
      {props.phase !== 'burst' && (
        <div style={{
          position: 'absolute', bottom: '20%', left: 0, right: 0,
          textAlign: 'center', fontFamily: "'Press Start 2P', monospace",
          fontSize: '10px', color: '#ffcc00',
          textShadow: '0 0 10px rgba(255,200,0,0.5)', pointerEvents: 'none',
        }}>{props.pack.name}</div>
      )}
    </div>
  );
}
