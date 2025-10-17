'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { Book } from '../types/Book';
import * as THREE from 'three';

interface FloatingBooksProps {
  books: Book[];
}

export function FloatingBooks({ books }: FloatingBooksProps) {
  return (
    <group>
      {books.map((book, index) => (
        <FloatingBook key={book.id} book={book} index={index} />
      ))}
    </group>
  );
}

interface FloatingBookProps {
  book: Book;
  index: number;
}

function FloatingBook({ book, index }: FloatingBookProps) {
  const bookRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (bookRef.current) {
      // Gentle floating motion
      const time = state.clock.elapsedTime;
      bookRef.current.position.y = Math.sin(time * 0.3 + index * 1.5) * 0.3 + 2;
      bookRef.current.position.x = Math.sin(time * 0.2 + index * 2) * 0.2;
      bookRef.current.position.z = Math.cos(time * 0.25 + index * 1.8) * 0.15;
      
      // Slow rotation in zero gravity
      bookRef.current.rotation.y = time * 0.1 + index * 0.5;
      bookRef.current.rotation.x = Math.sin(time * 0.4 + index * 0.7) * 0.1;
      bookRef.current.rotation.z = Math.cos(time * 0.35 + index * 0.9) * 0.05;
    }
  });

  // Generate book colors based on genre
  const getBookColors = (genre: string) => {
    const colors = {
      'science fiction': { cover: '#2a4a6b', spine: '#1a3a5b', pages: '#f5f5dc' },
      'fantasy': { cover: '#8b4513', spine: '#654321', pages: '#f5f5dc' },
      'fiction': { cover: '#4a4a4a', spine: '#2a2a2a', pages: '#f5f5dc' },
      'classic literature': { cover: '#8b0000', spine: '#660000', pages: '#f5f5dc' },
      'romance': { cover: '#d4649b', spine: '#b2447b', pages: '#f5f5dc' },
      'dystopian fiction': { cover: '#2d2d2d', spine: '#1a1a1a', pages: '#f5f5dc' },
    };
    return colors[genre.toLowerCase() as keyof typeof colors] || { cover: '#4a4a4a', spine: '#2a2a2a', pages: '#f5f5dc' };
  };

  const colors = getBookColors(book.genre);
  const bookThickness = 0.04 + Math.random() * 0.02;

  // Position books in different areas of the cabin
  const positions: [number, number, number][] = [
    [-3, 2, 1],
    [0, 2.5, -2],
    [3, 1.8, 0.5]
  ];

  const position = positions[index % positions.length];

  return (
    <Float
      speed={0.8 + index * 0.2}
      rotationIntensity={0.1}
      floatIntensity={0.2}
    >
      <group ref={bookRef} position={position}>
        {/* Floating Book Cover */}
        <mesh castShadow>
          <boxGeometry args={[0.3, 0.4, bookThickness]} />
          <meshStandardMaterial
            color={colors.cover}
            metalness={0.1}
            roughness={0.8}
          />
        </mesh>

        {/* Floating Book Pages */}
        <mesh position={[0, 0, -bookThickness * 0.1]} castShadow>
          <boxGeometry args={[0.31, 0.41, bookThickness * 0.8]} />
          <meshStandardMaterial
            color={colors.pages}
            metalness={0.05}
            roughness={0.9}
          />
        </mesh>

        {/* Floating Book Spine */}
        <mesh position={[0, 0, -bookThickness / 2]} castShadow>
          <boxGeometry args={[bookThickness, 0.41, bookThickness]} />
          <meshStandardMaterial
            color={colors.spine}
            metalness={0.2}
            roughness={0.7}
          />
        </mesh>

        {/* Floating Glow Effect */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.35, 0.45, bookThickness + 0.02]} />
          <meshStandardMaterial
            color="#4a90e2"
            transparent
            opacity={0.1}
            emissive="#4a90e2"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Book Title */}
        <mesh position={[0, 0, -bookThickness / 2 - 0.01]}>
          <planeGeometry args={[bookThickness, 0.4]} />
          <meshBasicMaterial
            color={colors.spine}
            transparent
            opacity={0.9}
          />
        </mesh>
      </group>
    </Float>
  );
}
