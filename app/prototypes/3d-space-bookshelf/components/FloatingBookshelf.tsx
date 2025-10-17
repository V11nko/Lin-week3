'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { Book } from '../types/Book';
import * as THREE from 'three';

interface FloatingBookshelfProps {
  books: Book[];
  onBookSelect: (book: Book) => void;
}

export function FloatingBookshelf({ books, onBookSelect }: FloatingBookshelfProps) {
  const shelfRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (shelfRef.current) {
      shelfRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.5;
      shelfRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  // Organize books in a grid layout
  const bookPositions = useMemo(() => {
    const positions: Array<{ position: [number, number, number]; book: Book }> = [];
    const booksPerRow = 4;
    const rowHeight = 1.2;
    const bookSpacing = 1.5;
    const startX = -((booksPerRow - 1) * bookSpacing) / 2;

    books.forEach((book, index) => {
      const row = Math.floor(index / booksPerRow);
      const col = index % booksPerRow;
      const x = startX + col * bookSpacing;
      const y = 2 - row * rowHeight;
      const z = 0;
      positions.push({ position: [x, y, z], book });
    });

    return positions;
  }, [books]);

  return (
    <group ref={shelfRef}>
      {/* Soft Glowing Lights Around Shelf */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const radius = 6;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        return (
          <Float key={i} speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
            <mesh position={[x, Math.sin(i * 3) * 0.5, z]}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial
                color="#4a90e2"
                transparent
                opacity={0.6}
                emissive="#4a90e2"
                emissiveIntensity={0.8}
              />
            </mesh>
          </Float>
        );
      })}

      {/* Main Shelf Structure */}
      <Float speed={1} rotationIntensity={0.05} floatIntensity={0.2}>
        <group>
          {/* Shelf Base with Glow */}
          <mesh position={[0, 0, -0.3]}>
            <boxGeometry args={[8, 0.2, 2]} />
            <meshStandardMaterial
              color="#4a6a8b"
              metalness={0.9}
              roughness={0.1}
              emissive="#2a4a6b"
              emissiveIntensity={0.3}
            />
          </mesh>

          {/* Shelf Back with Enhanced Glow */}
          <mesh position={[0, 2, -1.3]}>
            <boxGeometry args={[8, 4, 0.2]} />
            <meshStandardMaterial
              color="#5a7a9b"
              metalness={0.8}
              roughness={0.2}
              emissive="#3a5a7b"
              emissiveIntensity={0.2}
            />
          </mesh>

          {/* Enhanced Shelf Supports */}
          {[-3, -1, 1, 3].map((x, i) => (
            <mesh key={i} position={[x, 1, -1.2]}>
              <boxGeometry args={[0.2, 2, 0.2]} />
              <meshStandardMaterial
                color="#4a6a8b"
                metalness={0.9}
                roughness={0.1}
                emissive="#2a4a6b"
                emissiveIntensity={0.2}
              />
            </mesh>
          ))}

          {/* Shelf Corner Lights */}
          {[-4, 4].map((x, i) => (
            <mesh key={i} position={[x, 2.5, -1.4]}>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshStandardMaterial
                color="#ffd700"
                emissive="#ffd700"
                emissiveIntensity={1.0}
              />
            </mesh>
          ))}
        </group>
      </Float>

      {/* Floating Books */}
      {bookPositions.map(({ position, book }, index) => (
        <FloatingBook
          key={book.id}
          book={book}
          position={position}
          index={index}
          onSelect={() => onBookSelect(book)}
        />
      ))}
    </group>
  );
}

interface FloatingBookProps {
  book: Book;
  position: [number, number, number];
  index: number;
  onSelect: () => void;
}

function FloatingBook({ book, position, index, onSelect }: FloatingBookProps) {
  const bookRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (bookRef.current) {
      // Individual floating animation for each book with slow rotation
      const time = state.clock.elapsedTime;
      bookRef.current.position.y = position[1] + Math.sin(time * 0.8 + index * 0.5) * 0.3;
      bookRef.current.position.x = position[0] + Math.sin(time * 0.6 + index * 0.3) * 0.1;
      bookRef.current.position.z = position[2] + Math.cos(time * 0.5 + index * 0.4) * 0.1;
      
      // Slow rotation as if suspended in air
      bookRef.current.rotation.y = time * 0.1 + index * 0.5; // Continuous slow rotation
      bookRef.current.rotation.x = Math.sin(time * 0.4 + index * 0.2) * 0.1;
      bookRef.current.rotation.z = Math.sin(time * 0.3 + index * 0.3) * 0.05;
    }
  });

  return (
    <Float
      speed={1 + index * 0.1}
      rotationIntensity={0.1}
      floatIntensity={0.2}
    >
      <group ref={bookRef} position={position} onClick={onSelect}>
        {/* Book Cover */}
        <mesh position={[0, 0, 0.1]}>
          <boxGeometry args={[0.8, 1.2, 0.15]} />
          <meshStandardMaterial
            color="#8b4513"
            metalness={0.3}
            roughness={0.7}
          />
        </mesh>

        {/* Book Pages */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.85, 1.25, 0.1]} />
          <meshStandardMaterial
            color="#f5f5dc"
            metalness={0.1}
            roughness={0.8}
          />
        </mesh>

        {/* Book Spine */}
        <mesh position={[0, 0, -0.05]}>
          <boxGeometry args={[0.15, 1.25, 0.1]} />
          <meshStandardMaterial
            color="#654321"
            metalness={0.2}
            roughness={0.6}
          />
        </mesh>

        {/* Hover Effect */}
        <mesh position={[0, 0, 0.2]}>
          <boxGeometry args={[1, 1.4, 0.05]} />
          <meshStandardMaterial
            color="#4a90e2"
            transparent
            opacity={0}
            emissive="#4a90e2"
            emissiveIntensity={0}
          />
        </mesh>

        {/* Book Title (HTML overlay) */}
        <Html
          position={[0, -0.8, 0.3]}
          distanceFactor={10}
          style={{
            pointerEvents: 'none',
            fontSize: '0.1em',
            color: '#ffffff',
            textAlign: 'center',
            fontWeight: 'bold',
            textShadow: '0 0 10px rgba(74, 144, 226, 0.8)',
            maxWidth: '200px',
            wordWrap: 'break-word',
          }}
        >
          <div>{book.title}</div>
          <div style={{ fontSize: '0.8em', opacity: 0.8 }}>{book.author}</div>
        </Html>
      </group>
    </Float>
  );
}
