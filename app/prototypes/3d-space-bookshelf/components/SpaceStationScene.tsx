'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function SpaceStationScene() {
  const stationRef = useRef<THREE.Group>(null);
  const corridorRef = useRef<THREE.Group>(null);
  const consoleRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (stationRef.current) {
      stationRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.05;
    }
    if (corridorRef.current) {
      corridorRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
    if (consoleRef.current) {
      consoleRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.02;
    }
  });

  return (
    <group ref={stationRef}>
      {/* Station Interior Structure */}
      <group ref={corridorRef}>
        {/* Curved Metal Corridors */}
        <group position={[0, 0, -15]}>
          {/* Main Corridor Ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[12, 1.5, 16, 100]} />
            <meshStandardMaterial
              color="#4a6a8b"
              metalness={0.9}
              roughness={0.1}
              emissive="#2a4a6b"
              emissiveIntensity={0.2}
            />
          </mesh>

          {/* Corridor Floor */}
          <mesh position={[0, -1.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[12, 0.1, 16, 100]} />
            <meshStandardMaterial
              color="#5a7a9b"
              metalness={0.8}
              roughness={0.2}
              emissive="#3a5a7b"
              emissiveIntensity={0.1}
            />
          </mesh>

          {/* Corridor Ceiling */}
          <mesh position={[0, 1.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[12, 0.1, 16, 100]} />
            <meshStandardMaterial
              color="#4a6a8b"
              metalness={0.9}
              roughness={0.1}
              emissive="#2a4a6b"
              emissiveIntensity={0.15}
            />
          </mesh>

          {/* Corridor Supports */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            const x = Math.cos(angle) * 12;
            const z = Math.sin(angle) * 12;
            return (
              <mesh key={i} position={[x, 0, z]} rotation={[0, angle, 0]}>
                <boxGeometry args={[0.1, 3, 0.1]} />
                <meshStandardMaterial
                  color="#3a5a7b"
                  metalness={0.8}
                  roughness={0.2}
                  emissive="#1a3a5b"
                  emissiveIntensity={0.1}
                />
              </mesh>
            );
          })}
        </group>

        {/* Floating Glass Panels */}
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          const radius = 10 + Math.sin(i) * 2;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          return (
            <Float key={i} speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
              <mesh position={[x, Math.sin(i * 2) * 2, z]} rotation={[0, angle, 0]}>
                <planeGeometry args={[2, 3]} />
                <meshStandardMaterial
                  color="#ffffff"
                  metalness={0.1}
                  roughness={0.1}
                  transparent
                  opacity={0.3}
                  emissive="#4a90e2"
                  emissiveIntensity={0.2}
                />
              </mesh>
            </Float>
          );
        })}

        {/* Control Consoles */}
        <group ref={consoleRef}>
          {Array.from({ length: 4 }).map((_, i) => {
            const angle = (i / 4) * Math.PI * 2;
            const x = Math.cos(angle) * 8;
            const z = Math.sin(angle) * 8;
            return (
              <Float key={i} speed={2} rotationIntensity={0.05} floatIntensity={0.1}>
                <group position={[x, -0.5, z]} rotation={[0, angle, 0]}>
                  {/* Console Base */}
                  <mesh position={[0, 0.5, 0]}>
                    <boxGeometry args={[2, 1, 1]} />
                    <meshStandardMaterial
                      color="#3a5a7b"
                      metalness={0.8}
                      roughness={0.2}
                      emissive="#2a4a6b"
                      emissiveIntensity={0.1}
                    />
                  </mesh>
                  
                  {/* Console Screen */}
                  <mesh position={[0, 1, 0.51]}>
                    <planeGeometry args={[1.5, 0.8]} />
                    <meshStandardMaterial
                      color="#00ffff"
                      emissive="#00ffff"
                      emissiveIntensity={0.5}
                    />
                  </mesh>
                  
                  {/* Console Buttons */}
                  {Array.from({ length: 6 }).map((_, j) => (
                    <mesh key={j} position={[-0.6 + j * 0.2, 0.7, 0.52]}>
                      <cylinderGeometry args={[0.05, 0.05, 0.02, 8]} />
                      <meshStandardMaterial
                        color="#ff6b6b"
                        emissive="#ff6b6b"
                        emissiveIntensity={0.3}
                      />
                    </mesh>
                  ))}
                </group>
              </Float>
            );
          })}
        </group>

        {/* Station Lighting Strips */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          const x = Math.cos(angle) * 13;
          const z = Math.sin(angle) * 13;
          return (
            <mesh key={i} position={[x, 1.2, z]} rotation={[0, angle, 0]}>
              <boxGeometry args={[2, 0.1, 0.1]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#4a90e2"
                emissiveIntensity={0.8}
              />
            </mesh>
          );
        })}
      </group>

      {/* Distant Space Objects */}
      <group position={[0, 0, -40]}>
        {/* Large Planet */}
        <group position={[20, 5, -10]}>
          <Float speed={0.3} rotationIntensity={0.1} floatIntensity={0.2}>
            <mesh>
              <sphereGeometry args={[4, 32, 32]} />
              <meshStandardMaterial
                color="#8b4513"
                emissive="#654321"
                emissiveIntensity={0.3}
              />
            </mesh>
            {/* Planet Ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[6, 0.1, 16, 100]} />
              <meshStandardMaterial
                color="#ffd700"
                emissive="#ffd700"
                emissiveIntensity={0.2}
                transparent
                opacity={0.6}
              />
            </mesh>
          </Float>
        </group>

        {/* Satellite */}
        <group position={[-15, 8, -8]}>
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
            <mesh>
              <boxGeometry args={[0.5, 0.2, 0.2]} />
              <meshStandardMaterial
                color="#c0c0c0"
                metalness={0.9}
                roughness={0.1}
                emissive="#4a90e2"
                emissiveIntensity={0.2}
              />
            </mesh>
            {/* Solar Panels */}
            <mesh position={[-0.8, 0, 0]}>
              <planeGeometry args={[1, 0.5]} />
              <meshStandardMaterial
                color="#000080"
                emissive="#0000ff"
                emissiveIntensity={0.1}
              />
            </mesh>
            <mesh position={[0.8, 0, 0]}>
              <planeGeometry args={[1, 0.5]} />
              <meshStandardMaterial
                color="#000080"
                emissive="#0000ff"
                emissiveIntensity={0.1}
              />
            </mesh>
          </Float>
        </group>

        {/* Space Debris */}
        {Array.from({ length: 8 }).map((_, i) => (
          <Float key={i} speed={0.8 + i * 0.2} rotationIntensity={0.3} floatIntensity={0.4}>
            <mesh position={[
              (Math.random() - 0.5) * 40,
              (Math.random() - 0.5) * 20,
              -20 + Math.random() * 20
            ]}>
              <boxGeometry args={[
                0.2 + Math.random() * 0.3,
                0.2 + Math.random() * 0.3,
                0.2 + Math.random() * 0.3
              ]} />
              <meshStandardMaterial
                color="#666666"
                metalness={0.7}
                roughness={0.8}
                emissive="#444444"
                emissiveIntensity={0.1}
              />
            </mesh>
          </Float>
        ))}

        {/* Distant Stars */}
        {Array.from({ length: 50 }).map((_, i) => (
          <mesh key={i} position={[
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 100,
            -30 + Math.random() * 40
          ]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={0.8}
            />
          </mesh>
        ))}
      </group>

      {/* Nebula Background */}
      <group position={[0, 0, -60]}>
        <mesh>
          <planeGeometry args={[200, 200]} />
          <meshBasicMaterial
            color="#4a1a5c"
            transparent
            opacity={0.15}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[20, 10, 0]}>
          <planeGeometry args={[100, 100]} />
          <meshBasicMaterial
            color="#1a4a7c"
            transparent
            opacity={0.1}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}
