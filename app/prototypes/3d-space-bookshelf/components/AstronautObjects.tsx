'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function AstronautObjects() {
  return (
    <group>
      {/* Floating Helmet */}
      <FloatingHelmet position={[8, 6, -5]} />
      
      {/* Floating Gloves */}
      <FloatingGlove position={[-6, 4, 3]} rotation={[0, Math.PI / 4, 0]} />
      <FloatingGlove position={[-8, 7, -2]} rotation={[0, -Math.PI / 3, 0]} />
      
      {/* Small Spacecraft Models */}
      <FloatingSpacecraft position={[12, 3, 8]} />
      <FloatingSpacecraft position={[-10, 8, -8]} />
      
      {/* Floating Tools */}
      <FloatingTool position={[5, 2, 6]} type="wrench" />
      <FloatingTool position={[-7, 5, 7]} type="screwdriver" />
      
      {/* Floating Data Pads */}
      <FloatingDataPad position={[9, 4, -3]} />
      <FloatingDataPad position={[-4, 6, 5]} />
    </group>
  );
}

function FloatingHelmet({ position }: { position: [number, number, number] }) {
  const helmetRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (helmetRef.current) {
      helmetRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      helmetRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.4}>
      <group ref={helmetRef} position={position}>
        {/* Helmet Dome */}
        <mesh>
          <sphereGeometry args={[1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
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
        
        {/* Helmet Base */}
        <mesh position={[0, -0.8, 0]}>
          <cylinderGeometry args={[1, 1.1, 0.3, 32]} />
          <meshStandardMaterial
            color="#2a4a6b"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Visor */}
        <mesh position={[0, 0, 0.9]}>
          <sphereGeometry args={[0.95, 32, 16, 0, Math.PI * 2, 0, Math.PI / 3]} />
          <meshStandardMaterial
            color="#1a3a5b"
            metalness={0.9}
            roughness={0.05}
            transparent
            opacity={0.3}
          />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingGlove({ 
  position, 
  rotation 
}: { 
  position: [number, number, number]; 
  rotation: [number, number, number]; 
}) {
  const gloveRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (gloveRef.current) {
      gloveRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.8) * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={gloveRef} position={position} rotation={rotation}>
        {/* Glove Palm */}
        <mesh>
          <sphereGeometry args={[0.4, 16, 16]} />
          <meshStandardMaterial
            color="#ffffff"
            metalness={0.3}
            roughness={0.7}
          />
        </mesh>
        
        {/* Glove Fingers */}
        {[0, 1, 2, 3].map((finger, i) => (
          <mesh key={finger} position={[0, 0.3 + i * 0.1, 0]}>
            <cylinderGeometry args={[0.08, 0.12, 0.4, 8]} />
            <meshStandardMaterial
              color="#ffffff"
              metalness={0.3}
              roughness={0.7}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function FloatingSpacecraft({ position }: { position: [number, number, number] }) {
  const spacecraftRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (spacecraftRef.current) {
      spacecraftRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.4} floatIntensity={0.2}>
      <group ref={spacecraftRef} position={position}>
        {/* Main Body */}
        <mesh>
          <capsuleGeometry args={[0.3, 1.2, 4, 8]} />
          <meshStandardMaterial
            color="#c0c0c0"
            metalness={0.8}
            roughness={0.2}
            emissive="#4a90e2"
            emissiveIntensity={0.1}
          />
        </mesh>
        
        {/* Wings */}
        <mesh position={[0, 0, 0.6]}>
          <boxGeometry args={[2, 0.1, 0.8]} />
          <meshStandardMaterial
            color="#a0a0a0"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
        
        {/* Engine Glow */}
        <mesh position={[0, 0, -0.8]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshBasicMaterial
            color="#00ffff"
            transparent
            opacity={0.6}
          />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingTool({ 
  position, 
  type 
}: { 
  position: [number, number, number]; 
  type: 'wrench' | 'screwdriver'; 
}) {
  const toolRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (toolRef.current) {
      toolRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.3;
      toolRef.current.rotation.z = state.clock.elapsedTime * 0.4;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
      <group ref={toolRef} position={position}>
        {type === 'wrench' ? (
          <>
            {/* Wrench Handle */}
            <mesh>
              <cylinderGeometry args={[0.05, 0.05, 0.8, 8]} />
              <meshStandardMaterial
                color="#8b4513"
                metalness={0.2}
                roughness={0.8}
              />
            </mesh>
            {/* Wrench Head */}
            <mesh position={[0, 0.4, 0]}>
              <boxGeometry args={[0.3, 0.1, 0.1]} />
              <meshStandardMaterial
                color="#c0c0c0"
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          </>
        ) : (
          <>
            {/* Screwdriver Handle */}
            <mesh>
              <cylinderGeometry args={[0.08, 0.08, 0.6, 8]} />
              <meshStandardMaterial
                color="#ff6b6b"
                metalness={0.1}
                roughness={0.9}
              />
            </mesh>
            {/* Screwdriver Shaft */}
            <mesh position={[0, 0.4, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
              <meshStandardMaterial
                color="#c0c0c0"
                metalness={0.9}
                roughness={0.1}
              />
            </mesh>
          </>
        )}
      </group>
    </Float>
  );
}

function FloatingDataPad({ position }: { position: [number, number, number] }) {
  const padRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (padRef.current) {
      padRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.2;
      padRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.4}>
      <group ref={padRef} position={position}>
        {/* Pad Body */}
        <mesh>
          <boxGeometry args={[0.8, 1.2, 0.1]} />
          <meshStandardMaterial
            color="#2a2a2a"
            metalness={0.6}
            roughness={0.4}
            emissive="#1a3a5b"
            emissiveIntensity={0.2}
          />
        </mesh>
        
        {/* Screen */}
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[0.7, 1.0, 0.02]} />
          <meshStandardMaterial
            color="#00ffff"
            transparent
            opacity={0.8}
            emissive="#00ffff"
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>
    </Float>
  );
}
