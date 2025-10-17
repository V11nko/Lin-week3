'use client';

import { Book } from '../types/Book';
import styles from '../styles.module.css';

interface BookModalProps {
  book: Book;
  onClose: () => void;
}

export function BookModal({ book, onClose }: BookModalProps) {
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`${styles.star} ${i < Math.floor(rating) ? styles.starFilled : ''}`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className={styles.modalBackdrop} onClick={handleBackdropClick}>
      <div className={styles.modalContent}>
        <button className={styles.closeButton} onClick={onClose}>
          ✕
        </button>
        
        <div className={styles.modalHeader}>
          <img
            src={book.coverImage}
            alt={`${book.title} cover`}
            className={styles.bookCover}
          />
          <div className={styles.bookInfo}>
            <h2 className={styles.bookTitle}>{book.title}</h2>
            <p className={styles.bookAuthor}>by {book.author}</p>
            <div className={styles.bookGenre}>{book.genre}</div>
            <div className={styles.bookRating}>
              {renderStars(book.rating)}
              <span className={styles.ratingText}>{book.rating}/5</span>
            </div>
          </div>
        </div>

        <div className={styles.modalBody}>
          <h3>Review</h3>
          <p className={styles.bookReview}>{book.review}</p>
        </div>

        <div className={styles.modalFooter}>
          <button className={styles.actionButton}>
            📖 Read More
          </button>
          <button className={styles.actionButton}>
            📝 Edit Review
          </button>
        </div>
      </div>
    </div>
  );
}
