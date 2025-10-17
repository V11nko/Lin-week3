'use client';

import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Stars, Html } from '@react-three/drei';
import { SpaceCabinScene } from './components/SpaceCabinScene';
import { PhysicalBookshelf } from './components/PhysicalBookshelf';
import { FloatingBooks } from './components/FloatingBooks';
import { StationDetails } from './components/StationDetails';
import { BookModal } from './components/BookModal';
import { LoadingScreen } from './components/LoadingScreen';
import { Book } from './types/Book';
import styles from './styles.module.css';

export default function SpaceCabinBookshelfPage() {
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
        <h1>Space Station Library</h1>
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
        <h1 className={styles.title}>Orbital Library</h1>
        <p className={styles.subtitle}>A quiet sanctuary among the stars</p>
        <div className={styles.stats}>
          <span>{books.length} volumes in collection</span>
        </div>
      </div>

      <div className={styles.canvasContainer}>
        <Canvas
          camera={{ position: [2, 1.5, 4], fov: 50 }}
          shadows
          className={styles.canvas}
        >
          <Suspense fallback={null}>
            {/* Atmospheric Lighting */}
            <ambientLight intensity={0.3} color="#4a6a8b" />
            
            {/* Main Window Light */}
            <directionalLight
              position={[0, 2, -8]}
              intensity={0.8}
              color="#ffffff"
              castShadow
              shadow-mapSize-width={4096}
              shadow-mapSize-height={4096}
              shadow-camera-far={20}
              shadow-camera-left={-8}
              shadow-camera-right={8}
              shadow-camera-top={6}
              shadow-camera-bottom={-6}
            />
            
            {/* Soft Fill Light */}
            <pointLight 
              position={[-2, 3, 2]} 
              intensity={0.4} 
              color="#6a8aab" 
              distance={15}
              decay={2}
            />
            
            {/* Warm Accent Light */}
            <pointLight 
              position={[2, 2, 1]} 
              intensity={0.3} 
              color="#ffd700" 
              distance={12}
              decay={1.5}
            />
            
            {/* Volumetric Glow Light */}
            <spotLight
              position={[0, 4, 0]}
              intensity={0.2}
              color="#4a90e2"
              angle={Math.PI / 3}
              penumbra={0.8}
              distance={20}
              decay={1}
            />

            {/* Space Cabin Environment */}
            <SpaceCabinScene />

            {/* Physical Bookshelf */}
            <PhysicalBookshelf
              books={books}
              onBookSelect={setSelectedBook}
            />

            {/* Floating Books */}
            <FloatingBooks books={books.slice(0, 3)} />

            {/* Station Details */}
            <StationDetails />

            {/* Controls */}
            <OrbitControls
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={2}
              maxDistance={8}
              autoRotate={false}
              autoRotateSpeed={0.2}
              target={[0, 1, 0]}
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
        <p>🖱️ Click and drag to explore • Scroll to zoom • Click books to view details</p>
      </div>
    </div>
  );
}