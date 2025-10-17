'use client';

import styles from '../styles.module.css';

export function LoadingScreen() {
  return (
    <div className={styles.loadingContainer}>
      <div className={styles.loadingContent}>
        <div className={styles.loadingSpinner}></div>
        <h1 className={styles.loadingTitle}>Initializing Orbital Library</h1>
        <p className={styles.loadingSubtitle}>Loading your collection...</p>
        <div className={styles.loadingDots}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}
