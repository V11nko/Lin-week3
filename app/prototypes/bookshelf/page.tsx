'use client';

import { useState, useEffect } from 'react';
import styles from './styles.module.css';

interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  coverImage: string;
  rating: number;
  review: string;
}

export default function BookshelfPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Frontend: Attempting to fetch books from API...');
      const response = await fetch('/prototypes/bookshelf/api/books');
      
      console.log('Frontend: API response status:', response.status);
      console.log('Frontend: API response ok:', response.ok);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Frontend: API error response:', errorText);
        throw new Error(`API Error ${response.status}: ${errorText}`);
      }
      
      const booksData = await response.json();
      console.log('Frontend: Successfully received books data:', booksData.length, 'books');
      setBooks(booksData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      console.error('Frontend: Detailed error fetching books:', err);
      setError(`Failed to fetch books: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className={styles.star}>★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className={styles.star}>☆</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className={styles.starEmpty}>☆</span>);
    }

    return stars;
  };

  const getGenreColor = (genre: string) => {
    const colors: { [key: string]: string } = {
      'Classic Literature': '#8B4513',
      'Science Fiction': '#4169E1',
      'Dystopian Fiction': '#DC143C',
      'Fantasy': '#9370DB',
      'Romance': '#FF69B4',
      'Mystery': '#2F4F4F',
      'Thriller': '#B22222',
      'Non-Fiction': '#228B22'
    };
    return colors[genre] || '#666';
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
        <p>Loading your bookshelf...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <h2>Oops! Something went wrong</h2>
        <p>{error}</p>
        <button onClick={fetchBooks} className={styles.retryButton}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>📚 My Bookshelf</h1>
        <p className={styles.subtitle}>Your personal reading collection</p>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>{books.length}</span>
            <span className={styles.statLabel}>Books Read</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>
              {books.length > 0 ? (books.reduce((sum, book) => sum + book.rating, 0) / books.length).toFixed(1) : '0.0'}
            </span>
            <span className={styles.statLabel}>Avg Rating</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNumber}>
              {new Set(books.map(book => book.genre)).size}
            </span>
            <span className={styles.statLabel}>Genres</span>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.booksGrid}>
          {books.map((book) => (
            <div
              key={book.id}
              className={styles.bookCard}
              onClick={() => setSelectedBook(book)}
            >
              <div className={styles.bookCover}>
                <img
                  src={book.coverImage}
                  alt={`${book.title} cover`}
                  className={styles.coverImage}
                />
                <div className={styles.bookOverlay}>
                  <div className={styles.rating}>
                    {renderStars(book.rating)}
                    <span className={styles.ratingNumber}>{book.rating}</span>
                  </div>
                </div>
              </div>
              <div className={styles.bookInfo}>
                <h3 className={styles.bookTitle}>{book.title}</h3>
                <p className={styles.bookAuthor}>by {book.author}</p>
                <div
                  className={styles.genreTag}
                  style={{ backgroundColor: getGenreColor(book.genre) }}
                >
                  {book.genre}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {selectedBook && (
        <div className={styles.modalOverlay} onClick={() => setSelectedBook(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button
              className={styles.closeButton}
              onClick={() => setSelectedBook(null)}
            >
              ×
            </button>
            <div className={styles.modalContent}>
              <div className={styles.modalCover}>
                <img
                  src={selectedBook.coverImage}
                  alt={`${selectedBook.title} cover`}
                  className={styles.modalCoverImage}
                />
              </div>
              <div className={styles.modalInfo}>
                <h2 className={styles.modalTitle}>{selectedBook.title}</h2>
                <p className={styles.modalAuthor}>by {selectedBook.author}</p>
                <div
                  className={styles.modalGenre}
                  style={{ backgroundColor: getGenreColor(selectedBook.genre) }}
                >
                  {selectedBook.genre}
                </div>
                <div className={styles.modalRating}>
                  <div className={styles.ratingStars}>
                    {renderStars(selectedBook.rating)}
                  </div>
                  <span className={styles.ratingValue}>{selectedBook.rating}/5</span>
                </div>
                <div className={styles.modalReview}>
                  <h4>My Review</h4>
                  <p>{selectedBook.review}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
