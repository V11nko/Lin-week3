"use client";

// LocationSearch Component
// Allows users to search for weather by city name

import { useState } from 'react';
import styles from '../styles.module.css';

interface LocationSearchProps {
  onSearch: (cityName: string) => void;
  disabled?: boolean;
}

export function LocationSearch({ onSearch, disabled = false }: LocationSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim() && !disabled) {
      onSearch(searchTerm.trim());
      setSearchTerm('');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.searchForm}>
      <div className={styles.searchInputContainer}>
        <input
          type="text"
          value={searchTerm}
          onChange={handleInputChange}
          placeholder="Search for a city..."
          className={styles.searchInput}
          disabled={disabled}
        />
        <button
          type="submit"
          className={styles.searchButton}
          disabled={disabled || !searchTerm.trim()}
        >
          🔍
        </button>
      </div>
    </form>
  );
}

