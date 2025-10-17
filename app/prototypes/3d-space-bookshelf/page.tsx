'use client';

import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Environment, Text, Float, Html } from '@react-three/drei';
import { SpaceStationScene } from './components/SpaceStationScene';
import { FloatingBookshelf } from './components/FloatingBookshelf';
import { AstronautObjects } from './components/AstronautObjects';
import { AnimatedDetails } from './components/AnimatedDetails';
import { LoadingScreen } from './components/LoadingScreen';
import { BookModal } from './components/BookModal';
import { Book } from './types/Book';
import styles from './styles.module.css';

export default function SpaceBookshelfPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch('/prototypes/bookshelf/api/books');
        if (!response.ok) {
          throw new Error('Failed to fetch books');
        }
        const data = await response.json();
        setBooks(data);
      } catch (err) {
        console.error('Error fetching books:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch books');
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <h1>Space Station Bookshelf</h1>
        <p className={styles.error}>Error: {error}</p>
        <button onClick={() => window.location.reload()} className={styles.retryButton}>
          Retry Connection
        </button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Space Station Bookshelf</h1>
        <p className={styles.subtitle}>Explore your collection in zero gravity</p>
        <div className={styles.stats}>
          <span>{books.length} books in collection</span>
        </div>
      </div>

      <div className={styles.canvasContainer}>
        <Canvas
          camera={{ position: [0, 5, 15], fov: 60 }}
          shadows
          className={styles.canvas}
        >
          <Suspense fallback={null}>
            {/* Dynamic Lighting System */}
            <ambientLight intensity={0.4} color="#4a90e2" />
            
            {/* Warm Main Light */}
            <directionalLight
              position={[10, 10, 5]}
              intensity={1.2}
              color="#ffd700"
              castShadow
              shadow-mapSize-width={4096}
              shadow-mapSize-height={4096}
              shadow-camera-far={50}
              shadow-camera-left={-20}
              shadow-camera-right={20}
              shadow-camera-top={20}
              shadow-camera-bottom={-20}
            />
            
            {/* Cool Accent Light */}
            <pointLight 
              position={[-10, -10, -10]} 
              intensity={0.8} 
              color="#00ffff" 
              distance={30}
              decay={2}
            />
            
            {/* Station Interior Lighting */}
            <pointLight 
              position={[0, 5, -15]} 
              intensity={0.6} 
              color="#ffffff" 
              distance={25}
              decay={1}
            />
            
            {/* Warm Fill Light */}
            <spotLight
              position={[5, 8, 0]}
              intensity={0.5}
              color="#ff6b6b"
              angle={Math.PI / 6}
              penumbra={0.5}
              distance={20}
              decay={2}
            />
            
            {/* Cool Blue Rim Light */}
            <spotLight
              position={[-5, 8, 0]}
              intensity={0.4}
              color="#4a90e2"
              angle={Math.PI / 4}
              penumbra={0.8}
              distance={25}
              decay={1.5}
            />

            {/* Environment */}
            <Environment preset="night" />
            <Stars
              radius={300}
              depth={60}
              count={5000}
              factor={7}
              saturation={0}
              fade
              speed={1}
            />

            {/* Space Station Scene */}
            <SpaceStationScene />

            {/* Floating Bookshelf */}
            <FloatingBookshelf
              books={books}
              onBookSelect={setSelectedBook}
            />

            {/* Astronaut Objects */}
            <AstronautObjects />

            {/* Animated Details */}
            <AnimatedDetails />

            {/* Controls */}
            <OrbitControls
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={5}
              maxDistance={50}
              autoRotate={false}
              autoRotateSpeed={0.5}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Book Modal */}
      {selectedBook && (
        <BookModal
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
        />
      )}

      {/* Instructions */}
      <div className={styles.instructions}>
        <p>🖱️ Click and drag to orbit • Scroll to zoom • Click books to view details</p>
      </div>
    </div>
  );
}