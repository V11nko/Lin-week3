'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

export function SpaceCabinScene() {
  const cabinRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (cabinRef.current) {
      // Subtle breathing motion for the cabin
      cabinRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.01;
    }
  });

  return (
    <group ref={cabinRef}>
      {/* Cabin Floor */}
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial
          color="#2a3a4b"
          metalness={0.8}
          roughness={0.3}
          emissive="#1a2a3b"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Cabin Ceiling */}
      <mesh position={[0, 4, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial
          color="#3a4a5b"
          metalness={0.7}
          roughness={0.4}
          emissive="#2a3a4b"
          emissiveIntensity={0.05}
        />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-6, 1.75, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[8, 4.5]} />
        <meshStandardMaterial
          color="#3a4a5b"
          metalness={0.8}
          roughness={0.3}
          emissive="#2a3a4b"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Right Wall */}
      <mesh position={[6, 1.75, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[8, 4.5]} />
        <meshStandardMaterial
          color="#3a4a5b"
          metalness={0.8}
          roughness={0.3}
          emissive="#2a3a4b"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 1.75, -4]} receiveShadow>
        <planeGeometry args={[12, 4.5]} />
        <meshStandardMaterial
          color="#3a4a5b"
          metalness={0.8}
          roughness={0.3}
          emissive="#2a3a4b"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Panoramic Window */}
      <group position={[0, 1.75, 4]}>
        {/* Window Frame */}
        <mesh position={[0, 0, 0.1]}>
          <planeGeometry args={[10, 3.5]} />
          <meshStandardMaterial
            color="#1a2a3b"
            metalness={0.9}
            roughness={0.2}
            emissive="#0a1a2b"
            emissiveIntensity={0.1}
          />
        </mesh>

        {/* Window Glass */}
        <mesh position={[0, 0, 0.11]} receiveShadow>
          <planeGeometry args={[9.5, 3]} />
          <meshStandardMaterial
            color="#ffffff"
            metalness={0.1}
            roughness={0.05}
            transparent
            opacity={0.1}
            emissive="#4a6a8b"
            emissiveIntensity={0.05}
          />
        </mesh>

        {/* Window Glow */}
        <mesh position={[0, 0, 0.12]}>
          <planeGeometry args={[9.5, 3]} />
          <meshBasicMaterial
            color="#4a6a8b"
            transparent
            opacity={0.1}
          />
        </mesh>
      </group>

      {/* Curved Wall Panels */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const radius = 5.5;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const height = 2 + Math.sin(i * 2) * 0.5;
        
        return (
          <Float key={i} speed={0.5} rotationIntensity={0.02} floatIntensity={0.05}>
            <mesh position={[x, height, z]} rotation={[0, angle + Math.PI / 2, 0]}>
              <cylinderGeometry args={[0.1, 0.1, 3, 8]} />
              <meshStandardMaterial
                color="#4a5a6b"
                metalness={0.9}
                roughness={0.2}
                emissive="#3a4a5b"
                emissiveIntensity={0.1}
              />
            </mesh>
          </Float>
        );
      })}

      {/* Air Vents */}
      {Array.from({ length: 4 }).map((_, i) => {
        const positions = [
          [-4, 3.5, 0],
          [4, 3.5, 0],
          [-4, 0, -3.5],
          [4, 0, -3.5]
        ];
        const [x, y, z] = positions[i];
        
        return (
          <Float key={i} speed={1} rotationIntensity={0.05} floatIntensity={0.1}>
            <group position={[x, y, z]}>
              {/* Vent Cover */}
              <mesh>
                <cylinderGeometry args={[0.3, 0.3, 0.1, 16]} />
                <meshStandardMaterial
                  color="#2a3a4b"
                  metalness={0.8}
                  roughness={0.3}
                  emissive="#1a2a3b"
                  emissiveIntensity={0.1}
                />
              </mesh>
              
              {/* Vent Blades */}
              {Array.from({ length: 6 }).map((_, j) => (
                <mesh key={j} rotation={[0, (j / 6) * Math.PI * 2, 0]}>
                  <boxGeometry args={[0.4, 0.02, 0.05]} />
                  <meshStandardMaterial
                    color="#3a4a5b"
                    metalness={0.7}
                    roughness={0.4}
                  />
                </mesh>
              ))}
            </group>
          </Float>
        );
      })}

      {/* Control Panels */}
      {Array.from({ length: 3 }).map((_, i) => {
        const positions = [
          [-5, 1, 2],
          [5, 1, 2],
          [0, 1, -3.5]
        ];
        const [x, y, z] = positions[i];
        
        return (
          <Float key={i} speed={0.8} rotationIntensity={0.02} floatIntensity={0.08}>
            <group position={[x, y, z]}>
              {/* Panel Base */}
              <mesh>
                <boxGeometry args={[0.8, 0.6, 0.1]} />
                <meshStandardMaterial
                  color="#2a3a4b"
                  metalness={0.9}
                  roughness={0.2}
                  emissive="#1a2a3b"
                  emissiveIntensity={0.1}
                />
              </mesh>
              
              {/* Screen */}
              <mesh position={[0, 0, 0.06]}>
                <planeGeometry args={[0.6, 0.4]} />
                <meshStandardMaterial
                  color="#00ffff"
                  emissive="#00ffff"
                  emissiveIntensity={0.3}
                />
              </mesh>
              
              {/* Buttons */}
              {Array.from({ length: 4 }).map((_, j) => (
                <mesh key={j} position={[-0.25 + j * 0.15, -0.15, 0.06]}>
                  <cylinderGeometry args={[0.03, 0.03, 0.02, 8]} />
                  <meshStandardMaterial
                    color="#ff6b6b"
                    emissive="#ff6b6b"
                    emissiveIntensity={0.2}
                  />
                </mesh>
              ))}
            </group>
          </Float>
        );
      })}

      {/* Lighting Strips */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 5.8;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        return (
          <mesh key={i} position={[x, 3.8, z]} rotation={[0, angle, 0]}>
            <boxGeometry args={[0.8, 0.05, 0.05]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#4a6a8b"
              emissiveIntensity={0.6}
            />
          </mesh>
        );
      })}

      {/* Cosmic Scene Outside Window */}
      <group position={[0, 1.75, 8]}>
        {/* Distant Stars */}
        <Stars
          radius={100}
          depth={50}
          count={2000}
          factor={4}
          saturation={0}
          fade
          speed={0.5}
        />

        {/* Galaxy */}
        <Float speed={0.2} rotationIntensity={0.1} floatIntensity={0.2}>
          <mesh position={[3, 1, -5]}>
            <planeGeometry args={[4, 2]} />
            <meshStandardMaterial
              color="#8a4a8b"
              transparent
              opacity={0.3}
              emissive="#6a2a6b"
              emissiveIntensity={0.4}
              side={THREE.DoubleSide}
            />
          </mesh>
        </Float>

        {/* Distant Planet */}
        <Float speed={0.3} rotationIntensity={0.05} floatIntensity={0.1}>
          <mesh position={[-2, 0.5, -10]}>
            <sphereGeometry args={[1.5, 32, 32]} />
            <meshStandardMaterial
              color="#8b4513"
              emissive="#654321"
              emissiveIntensity={0.3}
            />
          </mesh>
        </Float>

        {/* Satellite */}
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.2}>
          <group position={[1, 2, -8]}>
            <mesh>
              <boxGeometry args={[0.3, 0.1, 0.1]} />
              <meshStandardMaterial
                color="#c0c0c0"
                metalness={0.9}
                roughness={0.1}
                emissive="#4a6a8b"
                emissiveIntensity={0.2}
              />
            </mesh>
            {/* Solar Panels */}
            <mesh position={[-0.4, 0, 0]}>
              <planeGeometry args={[0.6, 0.3]} />
              <meshStandardMaterial
                color="#000080"
                emissive="#0000ff"
                emissiveIntensity={0.1}
              />
            </mesh>
            <mesh position={[0.4, 0, 0]}>
              <planeGeometry args={[0.6, 0.3]} />
              <meshStandardMaterial
                color="#000080"
                emissive="#0000ff"
                emissiveIntensity={0.1}
              />
            </mesh>
          </group>
        </Float>

        {/* Nebula */}
        <Float speed={0.1} rotationIntensity={0.02} floatIntensity={0.3}>
          <mesh position={[0, 0, -15]}>
            <planeGeometry args={[20, 10]} />
            <meshStandardMaterial
              color="#4a1a5c"
              transparent
              opacity={0.2}
              emissive="#2a0a3c"
              emissiveIntensity={0.3}
              side={THREE.DoubleSide}
            />
          </mesh>
        </Float>
      </group>
    </group>
  );
}
