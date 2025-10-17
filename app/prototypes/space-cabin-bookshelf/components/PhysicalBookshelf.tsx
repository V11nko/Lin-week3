'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { Book } from '../types/Book';
import * as THREE from 'three';

interface PhysicalBookshelfProps {
  books: Book[];
  onBookSelect: (book: Book) => void;
}

export function PhysicalBookshelf({ books, onBookSelect }: PhysicalBookshelfProps) {
  const shelfRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (shelfRef.current) {
      // Subtle shelf movement
      shelfRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.02;
    }
  });

  // Organize books in realistic shelf layout
  const bookPositions = useMemo(() => {
    const positions: Array<{ position: [number, number, number]; rotation: [number, number, number]; book: Book }> = [];
    const booksPerShelf = 6;
    const shelfHeight = 0.8;
    const bookSpacing = 0.4;
    const startX = -((booksPerShelf - 1) * bookSpacing) / 2;

    books.forEach((book, index) => {
      const shelf = Math.floor(index / booksPerShelf);
      const position = index % booksPerShelf;
      const x = startX + position * bookSpacing;
      const y = 0.5 + shelf * shelfHeight;
      const z = 0;
      
      // Slight random rotation for realism
      const rotationY = (Math.random() - 0.5) * 0.1;
      const rotationX = (Math.random() - 0.5) * 0.05;
      
      positions.push({ 
        position: [x, y, z], 
        rotation: [rotationX, rotationY, 0],
        book 
      });
    });

    return positions;
  }, [books]);

  return (
    <group ref={shelfRef} position={[2.5, 0, 2]}>
      {/* Bookshelf Structure */}
      <group>
        {/* Main Shelf Frame */}
        <mesh position={[0, 1.5, -0.2]} castShadow>
          <boxGeometry args={[3, 3, 0.2]} />
          <meshStandardMaterial
            color="#3a4a5b"
            metalness={0.8}
            roughness={0.3}
            emissive="#2a3a4b"
            emissiveIntensity={0.1}
          />
        </mesh>

        {/* Shelf Boards */}
        {[0.5, 1.3, 2.1].map((y, i) => (
          <mesh key={i} position={[0, y, -0.1]} castShadow receiveShadow>
            <boxGeometry args={[2.8, 0.05, 0.3]} />
            <meshStandardMaterial
              color="#4a5a6b"
              metalness={0.7}
              roughness={0.4}
              emissive="#3a4a5b"
              emissiveIntensity={0.05}
            />
          </mesh>
        ))}

        {/* Side Supports */}
        {[-1.3, 1.3].map((x, i) => (
          <mesh key={i} position={[x, 1.5, -0.1]} castShadow>
            <boxGeometry args={[0.1, 3, 0.3]} />
            <meshStandardMaterial
              color="#3a4a5b"
              metalness={0.8}
              roughness={0.3}
              emissive="#2a3a4b"
              emissiveIntensity={0.1}
            />
          </mesh>
        ))}

        {/* Back Panel */}
        <mesh position={[0, 1.5, -0.25]} castShadow receiveShadow>
          <boxGeometry args={[2.8, 3, 0.05]} />
          <meshStandardMaterial
            color="#2a3a4b"
            metalness={0.6}
            roughness={0.5}
            emissive="#1a2a3b"
            emissiveIntensity={0.05}
          />
        </mesh>

        {/* Shelf Lighting */}
        {Array.from({ length: 3 }).map((_, i) => (
          <mesh key={i} position={[0, 0.5 + i * 0.8, -0.15]}>
            <boxGeometry args={[2.6, 0.02, 0.02]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#4a6a8b"
              emissiveIntensity={0.4}
            />
          </mesh>
        ))}
      </group>

      {/* Physical Books */}
      {bookPositions.map(({ position, rotation, book }, index) => (
        <PhysicalBook
          key={book.id}
          book={book}
          position={position}
          rotation={rotation}
          index={index}
          onSelect={() => onBookSelect(book)}
        />
      ))}
    </group>
  );
}

interface PhysicalBookProps {
  book: Book;
  position: [number, number, number];
  rotation: [number, number, number];
  index: number;
  onSelect: () => void;
}

function PhysicalBook({ book, position, rotation, index, onSelect }: PhysicalBookProps) {
  const bookRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (bookRef.current) {
      // Subtle book movement
      bookRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + index * 0.3) * 0.01;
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
  const bookThickness = 0.05 + Math.random() * 0.03;

  return (
    <group ref={bookRef} position={position} rotation={rotation} onClick={onSelect}>
      {/* Book Cover */}
      <mesh position={[0, 0, bookThickness / 2]} castShadow receiveShadow>
        <boxGeometry args={[0.35, 0.5, bookThickness]} />
        <meshStandardMaterial
          color={colors.cover}
          metalness={0.1}
          roughness={0.8}
        />
      </mesh>

      {/* Book Pages */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.36, 0.51, bookThickness * 0.9]} />
        <meshStandardMaterial
          color={colors.pages}
          metalness={0.05}
          roughness={0.9}
        />
      </mesh>

      {/* Book Spine */}
      <mesh position={[0, 0, -bookThickness / 2]} castShadow receiveShadow>
        <boxGeometry args={[bookThickness, 0.51, bookThickness]} />
        <meshStandardMaterial
          color={colors.spine}
          metalness={0.2}
          roughness={0.7}
        />
      </mesh>

      {/* Book Shadow */}
      <mesh position={[0, -0.26, -bookThickness / 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.4, 0.3]} />
        <meshBasicMaterial
          color="#000000"
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Book Title on Spine */}
      <Html
        position={[0, 0, -bookThickness / 2 - 0.01]}
        distanceFactor={20}
        style={{
          pointerEvents: 'none',
          fontSize: '0.02em',
          color: '#ffffff',
          textAlign: 'center',
          fontWeight: 'bold',
          textShadow: '0 0 5px rgba(0, 0, 0, 0.8)',
          transform: 'rotateY(180deg)',
          maxWidth: '100px',
          wordWrap: 'break-word',
        }}
      >
        <div style={{ 
          writingMode: 'vertical-rl',
          textOrientation: 'mixed',
          height: '50px',
          overflow: 'hidden'
        }}>
          {book.title}
        </div>
      </Html>

      {/* Hover Effect */}
      <mesh position={[0, 0, bookThickness / 2 + 0.1]}>
        <boxGeometry args={[0.4, 0.55, 0.05]} />
        <meshBasicMaterial
          color="#4a90e2"
          transparent
          opacity={0}
        />
      </mesh>
    </group>
  );
}
