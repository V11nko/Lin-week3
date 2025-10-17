'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function StationDetails() {
  const screenRef = useRef<THREE.Mesh>(null);
  const hologramRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    // Flickering screen effect
    if (screenRef.current) {
      const flicker = Math.random() > 0.95 ? 0.7 : 1.0;
      (screenRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 
        0.3 + Math.sin(state.clock.elapsedTime * 1.5) * 0.1 + flicker * 0.2;
    }

    // Hologram rotation
    if (hologramRef.current) {
      hologramRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <group>
      {/* Floating Astronaut Helmet */}
      <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.3}>
        <group position={[-4, 2.5, -1]}>
          {/* Helmet */}
          <mesh>
            <sphereGeometry args={[0.4, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial
              color="#ffffff"
              metalness={0.9}
              roughness={0.1}
              transparent
              opacity={0.8}
              emissive="#4a90e2"
              emissiveIntensity={0.1}
            />
          </mesh>
          
          {/* Visor */}
          <mesh position={[0, 0, 0.35]}>
            <sphereGeometry args={[0.38, 32, 16, 0, Math.PI * 2, 0, Math.PI / 3]} />
            <meshStandardMaterial
              color="#1a3a5b"
              metalness={0.9}
              roughness={0.05}
              transparent
              opacity={0.3}
            />
          </mesh>

          {/* Helmet Base */}
          <mesh position={[0, -0.3, 0]}>
            <cylinderGeometry args={[0.4, 0.45, 0.2, 32]} />
            <meshStandardMaterial
              color="#3a5a7b"
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        </group>
      </Float>

      {/* Floating Data Pad */}
      <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.2}>
        <group position={[4, 2, -2]}>
          {/* Pad Body */}
          <mesh>
            <boxGeometry args={[0.6, 0.8, 0.08]} />
            <meshStandardMaterial
              color="#2a2a2a"
              metalness={0.6}
              roughness={0.4}
              emissive="#1a3a5b"
              emissiveIntensity={0.2}
            />
          </mesh>
          
          {/* Screen */}
          <mesh position={[0, 0, 0.05]}>
            <planeGeometry args={[0.5, 0.7]} />
            <meshStandardMaterial
              color="#00ffff"
              emissive="#00ffff"
              emissiveIntensity={0.4}
            />
          </mesh>

          {/* Floating Data */}
          {Array.from({ length: 5 }).map((_, i) => (
            <Float key={i} speed={2 + i * 0.3} rotationIntensity={0.1} floatIntensity={0.4}>
              <mesh position={[
                (Math.random() - 0.5) * 0.4,
                (Math.random() - 0.5) * 0.6,
                0.06
              ]}>
                <sphereGeometry args={[0.01, 8, 8]} />
                <meshStandardMaterial
                  color="#00ffff"
                  emissive="#00ffff"
                  emissiveIntensity={0.8}
                />
              </mesh>
            </Float>
          ))}
        </group>
      </Float>

      {/* Floating Tools */}
      <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.3}>
        <group position={[-3, 1, 1]}>
          {/* Wrench */}
          <mesh>
            <cylinderGeometry args={[0.03, 0.03, 0.6, 8]} />
            <meshStandardMaterial
              color="#8b4513"
              metalness={0.2}
              roughness={0.8}
            />
          </mesh>
          <mesh position={[0, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
            <boxGeometry args={[0.2, 0.05, 0.05]} />
            <meshStandardMaterial
              color="#c0c0c0"
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        </group>
      </Float>

      {/* Floating Glove */}
      <Float speed={1.3} rotationIntensity={0.15} floatIntensity={0.25}>
        <group position={[3, 1.5, -1]} rotation={[0, Math.PI / 4, 0]}>
          {/* Glove Palm */}
          <mesh>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshStandardMaterial
              color="#ffffff"
              metalness={0.3}
              roughness={0.7}
            />
          </mesh>
          
          {/* Glove Fingers */}
          {[0, 1, 2, 3].map((finger, i) => (
            <mesh key={finger} position={[0, 0.2 + i * 0.08, 0]}>
              <cylinderGeometry args={[0.06, 0.08, 0.3, 8]} />
              <meshStandardMaterial
                color="#ffffff"
                metalness={0.3}
                roughness={0.7}
              />
            </mesh>
          ))}
        </group>
      </Float>

      {/* Holographic Display */}
      <group position={[0, 3.5, -3]}>
        {/* Hologram Base */}
        <mesh>
          <cylinderGeometry args={[0.3, 0.3, 0.05, 16]} />
          <meshStandardMaterial
            color="#3a5a7b"
            metalness={0.9}
            roughness={0.1}
            emissive="#2a4a6b"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Hologram Projection */}
        <mesh ref={hologramRef} position={[0, 0.5, 0]}>
          <planeGeometry args={[1.5, 1]} />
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
        <mesh position={[0, 0.5, 0.01]}>
          <planeGeometry args={[1.5, 1]} />
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.1}
            wireframe
          />
        </mesh>

        {/* Floating Data Points */}
        {Array.from({ length: 8 }).map((_, i) => (
          <Float key={i} speed={1 + i * 0.2} rotationIntensity={0.1} floatIntensity={0.3}>
            <mesh position={[
              (Math.random() - 0.5) * 1.2,
              Math.random() * 0.8,
              0.02
            ]}>
              <sphereGeometry args={[0.02, 8, 8]} />
              <meshStandardMaterial
                color="#00ffff"
                emissive="#00ffff"
                emissiveIntensity={0.6}
              />
            </mesh>
          </Float>
        ))}
      </group>

      {/* Ambient Particles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <Float key={i} speed={0.5 + Math.random() * 0.5} rotationIntensity={0.05} floatIntensity={0.6}>
          <mesh position={[
            (Math.random() - 0.5) * 10,
            Math.random() * 4,
            (Math.random() - 0.5) * 8
          ]}>
            <sphereGeometry args={[0.005, 8, 8]} />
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

      {/* Status Monitor */}
      <Float speed={0.8} rotationIntensity={0.02} floatIntensity={0.1}>
        <group position={[-5, 1, -3]}>
          {/* Monitor Base */}
          <mesh>
            <boxGeometry args={[0.8, 0.6, 0.1]} />
            <meshStandardMaterial
              color="#2a3a4b"
              metalness={0.8}
              roughness={0.3}
              emissive="#1a2a3b"
              emissiveIntensity={0.1}
            />
          </mesh>
          
          {/* Monitor Screen */}
          <mesh ref={screenRef} position={[0, 0, 0.06]}>
            <planeGeometry args={[0.7, 0.5]} />
            <meshStandardMaterial
              color="#00ff00"
              emissive="#00ff00"
              emissiveIntensity={0.3}
            />
          </mesh>

          {/* Monitor Buttons */}
          {Array.from({ length: 6 }).map((_, j) => (
            <mesh key={j} position={[-0.25 + j * 0.1, -0.2, 0.06]}>
              <cylinderGeometry args={[0.02, 0.02, 0.01, 8]} />
              <meshStandardMaterial
                color="#ff6b6b"
                emissive="#ff6b6b"
                emissiveIntensity={0.2}
              />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  );
}
