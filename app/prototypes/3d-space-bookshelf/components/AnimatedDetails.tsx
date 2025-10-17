'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function AnimatedDetails() {
  const screenRef = useRef<THREE.Mesh>(null);
  const droneRef = useRef<THREE.Group>(null);
  const buttonRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    // Flickering screen effect
    if (screenRef.current) {
      const flicker = Math.random() > 0.95 ? 0.8 : 1.0;
      (screenRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 
        0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.2 + flicker * 0.3;
    }

    // Maintenance drone movement
    if (droneRef.current) {
      const time = state.clock.elapsedTime;
      droneRef.current.position.x = Math.sin(time * 0.5) * 8;
      droneRef.current.position.y = Math.cos(time * 0.3) * 3 + 4;
      droneRef.current.position.z = Math.sin(time * 0.2) * 4 - 5;
      droneRef.current.rotation.y = time * 0.5;
    }

    // Blinking button lights
    if (buttonRef.current) {
      const blink = Math.sin(state.clock.elapsedTime * 8) > 0 ? 1 : 0;
      (buttonRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = blink * 0.8;
    }
  });

  return (
    <group>
      {/* Flickering Control Screen */}
      <Float speed={1} rotationIntensity={0.05} floatIntensity={0.1}>
        <group position={[6, 3, -8]}>
          {/* Screen Base */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[1.5, 1, 0.2]} />
            <meshStandardMaterial
              color="#2a2a2a"
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
          
          {/* Flickering Screen */}
          <mesh ref={screenRef} position={[0, 0, 0.11]}>
            <planeGeometry args={[1.3, 0.8]} />
            <meshStandardMaterial
              color="#00ffff"
              emissive="#00ffff"
              emissiveIntensity={0.5}
            />
          </mesh>

          {/* Screen Frame */}
          <mesh position={[0, 0, 0.12]}>
            <planeGeometry args={[1.4, 0.9]} />
            <meshStandardMaterial
              color="#1a1a1a"
              metalness={0.9}
              roughness={0.1}
              transparent
              opacity={0.8}
            />
          </mesh>
        </group>
      </Float>

      {/* Maintenance Drone */}
      <group ref={droneRef}>
        {/* Drone Body */}
        <mesh>
          <boxGeometry args={[0.3, 0.2, 0.4]} />
          <meshStandardMaterial
            color="#c0c0c0"
            metalness={0.9}
            roughness={0.1}
            emissive="#4a90e2"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Propellers */}
        {Array.from({ length: 4 }).map((_, i) => {
          const angle = (i / 4) * Math.PI * 2;
          const radius = 0.4;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          return (
            <mesh key={i} position={[x, 0, z]} rotation={[Math.PI / 2, 0, angle]}>
              <cylinderGeometry args={[0.05, 0.05, 0.3, 8]} />
              <meshStandardMaterial
                color="#ffffff"
                metalness={0.3}
                roughness={0.7}
                transparent
                opacity={0.8}
              />
            </mesh>
          );
        })}

        {/* Navigation Lights */}
        <mesh position={[0, 0.15, 0.2]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial
            color="#00ff00"
            emissive="#00ff00"
            emissiveIntensity={0.8}
          />
        </mesh>
        <mesh position={[0, 0.15, -0.2]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial
            color="#ff0000"
            emissive="#ff0000"
            emissiveIntensity={0.8}
          />
        </mesh>
      </group>

      {/* Blinking Status Panel */}
      <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
        <group position={[-6, 2, -6]}>
          {/* Panel Base */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[1, 0.8, 0.1]} />
            <meshStandardMaterial
              color="#1a3a5b"
              metalness={0.8}
              roughness={0.2}
              emissive="#2a4a6b"
              emissiveIntensity={0.1}
            />
          </mesh>

          {/* Status Lights */}
          {Array.from({ length: 6 }).map((_, i) => (
            <mesh key={i} ref={i === 2 ? buttonRef : undefined} position={[-0.4 + i * 0.15, 0, 0.06]}>
              <cylinderGeometry args={[0.03, 0.03, 0.02, 8]} />
              <meshStandardMaterial
                color={i < 3 ? "#00ff00" : "#ff6b6b"}
                emissive={i < 3 ? "#00ff00" : "#ff6b6b"}
                emissiveIntensity={i === 2 ? 0.8 : 0.5}
              />
            </mesh>
          ))}
        </group>
      </Float>

      {/* Floating Data Streams */}
      {Array.from({ length: 8 }).map((_, i) => (
        <Float key={i} speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
          <mesh position={[
            (Math.random() - 0.5) * 15,
            Math.random() * 8,
            (Math.random() - 0.5) * 15
          ]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshStandardMaterial
              color="#4a90e2"
              transparent
              opacity={0.7}
              emissive="#4a90e2"
              emissiveIntensity={0.6}
            />
          </mesh>
        </Float>
      ))}

      {/* Holographic Display */}
      <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.3}>
        <group position={[0, 6, -10]}>
          {/* Hologram Base */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.5, 0.5, 0.1, 16]} />
            <meshStandardMaterial
              color="#2a4a6b"
              metalness={0.9}
              roughness={0.1}
              emissive="#1a3a5b"
              emissiveIntensity={0.2}
            />
          </mesh>

          {/* Hologram Projection */}
          <mesh position={[0, 0.5, 0]}>
            <planeGeometry args={[2, 2]} />
            <meshStandardMaterial
              color="#00ffff"
              transparent
              opacity={0.3}
              emissive="#00ffff"
              emissiveIntensity={0.4}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Hologram Grid */}
          <mesh position={[0, 0.5, 0]}>
            <planeGeometry args={[2, 2]} />
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={0.1}
              wireframe
            />
          </mesh>
        </group>
      </Float>

      {/* Ambient Particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <Float key={i} speed={0.8 + Math.random() * 0.4} rotationIntensity={0.1} floatIntensity={0.5}>
          <mesh position={[
            (Math.random() - 0.5) * 20,
            Math.random() * 10,
            (Math.random() - 0.5) * 20
          ]}>
            <sphereGeometry args={[0.01, 8, 8]} />
            <meshStandardMaterial
              color="#ffffff"
              transparent
              opacity={0.6}
              emissive="#ffffff"
              emissiveIntensity={0.4}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}
