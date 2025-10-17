'use client';

import React, { Suspense, useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { 
  OrbitControls, 
  Environment, 
  Stars, 
  Text, 
  Float,
  Html,
  useTexture,
  useGLTF
} from '@react-three/drei';
import * as THREE from 'three';
import styles from './styles.module.css';

// Book data interface
interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  coverImage: string;
  rating: number;
  review: string;
}

// Space Station Environment Component
function SpaceStation({ children }: { children: React.ReactNode }) {
  return (
    <group>
      {/* Space Station Floor */}
      <mesh position={[0, -3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial 
          color="#1a1a2e" 
          metalness={0.8} 
          roughness={0.2}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Space Station Walls with Glass Windows */}
      <group>
        {/* Back Wall */}
        <mesh position={[0, 2, -10]}>
          <planeGeometry args={[20, 10]} />
          <meshStandardMaterial 
            color="#0f0f23" 
            metalness={0.9} 
            roughness={0.1}
          />
        </mesh>
        
        {/* Glass Windows */}
        <mesh position={[0, 2, -9.9]}>
          <planeGeometry args={[18, 8]} />
          <meshStandardMaterial 
            color="#87ceeb" 
            transparent 
            opacity={0.1}
            metalness={0.1}
            roughness={0.1}
          />
        </mesh>

        {/* Side Walls */}
        <mesh position={[-10, 2, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[20, 10]} />
          <meshStandardMaterial 
            color="#0f0f23" 
            metalness={0.9} 
            roughness={0.1}
          />
        </mesh>
        
        <mesh position={[10, 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[20, 10]} />
          <meshStandardMaterial 
            color="#0f0f23" 
            metalness={0.9} 
            roughness={0.1}
          />
        </mesh>

        {/* Ceiling */}
        <mesh position={[0, 7, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial 
            color="#0f0f23" 
            metalness={0.9} 
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* Lighting */}
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={0.5} color="#ffffff" />
      <pointLight position={[0, 5, 0]} intensity={0.3} color="#4fc3f7" />
      <pointLight position={[-5, 3, 5]} intensity={0.2} color="#e1f5fe" />
      <pointLight position={[5, 3, 5]} intensity={0.2} color="#e1f5fe" />

      {children}
    </group>
  );
}

// Floating Book Component
function FloatingBook({ book, position, onClick }: { 
  book: Book; 
  position: [number, number, number]; 
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.userData = { book };
    }
  }, [book]);

  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={0.3}
      floatingRange={[0, 0.2]}
    >
      <group position={position}>
        {/* Book Cover */}
        <mesh
          ref={meshRef}
          onClick={onClick}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 1.1 : 1}
        >
          <boxGeometry args={[0.8, 1.2, 0.1]} />
          <meshStandardMaterial 
            color={hovered ? "#ffffff" : "#8b4513"}
            metalness={0.3}
            roughness={0.7}
          />
        </mesh>

        {/* Book Pages */}
        <mesh position={[0, 0, -0.05]}>
          <boxGeometry args={[0.75, 1.15, 0.08]} />
          <meshStandardMaterial color="#f5f5dc" />
        </mesh>

        {/* Book Title (as 3D text) */}
        <Text
          position={[0, 0, 0.06]}
          fontSize={0.08}
          color="#000000"
          anchorX="center"
          anchorY="middle"
          maxWidth={0.7}
          textAlign="center"
        >
          {book.title}
        </Text>

        {/* Book Author */}
        <Text
          position={[0, -0.15, 0.06]}
          fontSize={0.05}
          color="#333333"
          anchorX="center"
          anchorY="middle"
          maxWidth={0.7}
          textAlign="center"
        >
          {book.author}
        </Text>

        {/* Rating Stars */}
        <group position={[0, -0.25, 0.06]}>
          {[...Array(5)].map((_, i) => (
            <mesh key={i} position={[(i - 2) * 0.08, 0, 0]}>
              <sphereGeometry args={[0.02, 8, 6]} />
              <meshStandardMaterial 
                color={i < book.rating ? "#ffd700" : "#666666"}
                emissive={i < book.rating ? "#ffd700" : "#000000"}
                emissiveIntensity={0.2}
              />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  );
}

// Floating Astronaut Objects
function FloatingAstronautObjects() {
  return (
    <group>
      {/* Floating Helmet */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.2}>
        <mesh position={[-6, 2, 3]}>
          <sphereGeometry args={[0.8, 16, 16]} />
          <meshStandardMaterial 
            color="#c0c0c0" 
            metalness={0.9} 
            roughness={0.1}
            transparent
            opacity={0.7}
          />
        </mesh>
        {/* Helmet Visor */}
        <mesh position={[-6, 2, 3.7]}>
          <sphereGeometry args={[0.6, 16, 16]} />
          <meshStandardMaterial 
            color="#87ceeb" 
            transparent 
            opacity={0.3}
            metalness={0.1}
            roughness={0.1}
          />
        </mesh>
      </Float>

      {/* Floating Gloves */}
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.3}>
        <group position={[6, 1.5, 2]}>
          <mesh position={[-0.2, 0, 0]}>
            <boxGeometry args={[0.3, 0.6, 0.4]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh position={[0.2, 0, 0]}>
            <boxGeometry args={[0.3, 0.6, 0.4]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
        </group>
      </Float>

      {/* Floating Spacecraft Model */}
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.4}>
        <group position={[0, 4, -8]}>
          {/* Main Body */}
          <mesh>
            <cylinderGeometry args={[0.3, 0.5, 1, 8]} />
            <meshStandardMaterial color="#2c3e50" metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Wings */}
          <mesh position={[-0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <boxGeometry args={[0.1, 0.8, 0.3]} />
            <meshStandardMaterial color="#34495e" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0.4, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <boxGeometry args={[0.1, 0.8, 0.3]} />
            <meshStandardMaterial color="#34495e" metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Engine Glow */}
          <mesh position={[0, -0.6, 0]}>
            <sphereGeometry args={[0.2, 8, 8]} />
            <meshStandardMaterial 
              color="#00bfff" 
              emissive="#00bfff"
              emissiveIntensity={0.5}
            />
          </mesh>
        </group>
      </Float>

      {/* Floating Tools */}
      <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.2}>
        <group position={[-3, 3, 4]}>
          <mesh>
            <cylinderGeometry args={[0.05, 0.05, 0.8, 8]} />
            <meshStandardMaterial color="#ff6b35" />
          </mesh>
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[0.2, 0.1, 0.1]} />
            <meshStandardMaterial color="#ff6b35" />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

// Book Details Modal
function BookModal({ book, isOpen, onClose }: { 
  book: Book | null; 
  isOpen: boolean; 
  onClose: () => void;
}) {
  if (!isOpen || !book) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>×</button>
        
        <div className={styles.modalContent}>
          <div className={styles.bookCover}>
            <img src={book.coverImage} alt={book.title} />
          </div>
          
          <div className={styles.bookInfo}>
            <h2 className={styles.bookTitle}>{book.title}</h2>
            <p className={styles.bookAuthor}>by {book.author}</p>
            <p className={styles.bookGenre}>Genre: {book.genre}</p>
            
            <div className={styles.rating}>
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < book.rating ? styles.starFilled : styles.starEmpty}>
                  ★
                </span>
              ))}
            </div>
            
            <div className={styles.review}>
              <h3>Review</h3>
              <p>{book.review}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main Space Bookshelf Component
export default function SpaceBookshelf() {
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await fetch('/prototypes/bookshelf/api/books');
      const data = await response.json();
      setBooks(data);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookClick = (book: Book) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedBook(null);
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}></div>
        <p>Loading space station...</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Space Station Library</h1>
        <p className={styles.subtitle}>Zero Gravity Reading Experience</p>
      </div>

      <div className={styles.canvasContainer}>
        <Canvas
          camera={{ position: [0, 2, 8], fov: 60 }}
          shadows
        >
          <Suspense fallback={null}>
            {/* Space Environment */}
            <Stars 
              radius={100} 
              depth={50} 
              count={5000} 
              factor={4} 
              saturation={0} 
              fade 
            />
            
            {/* Space Station */}
            <SpaceStation>
              {/* Floating Books */}
              {books.map((book, index) => {
                const angle = (index / books.length) * Math.PI * 2;
                const radius = 3;
                const x = Math.cos(angle) * radius;
                const z = Math.sin(angle) * radius;
                const y = Math.sin(index * 0.5) * 0.5;
                
                return (
                  <FloatingBook
                    key={book.id}
                    book={book}
                    position={[x, y, z]}
                    onClick={() => handleBookClick(book)}
                  />
                );
              })}

              {/* Floating Astronaut Objects */}
              <FloatingAstronautObjects />
            </SpaceStation>

            {/* Controls */}
            <OrbitControls 
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={5}
              maxDistance={20}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Book Details Modal */}
      <BookModal 
        book={selectedBook} 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />

      {/* Instructions */}
      <div className={styles.instructions}>
        <p>🖱️ Click and drag to explore the space station</p>
        <p>📚 Click on any floating book to read details</p>
        <p>🔍 Scroll to zoom in and out</p>
      </div>
    </div>
  );
}