"use client";

// Weather Dashboard Prototype
// Displays current weather data using OpenWeatherMap API
// Features: Location detection, weather display, city search

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './styles.module.css';
import { WeatherCard } from './components/WeatherCard';
import { LocationSearch } from './components/LocationSearch';
import { getCurrentWeather, getWeatherByCity } from './utils/weatherApi';
import { getCurrentLocation } from './utils/geolocation';

interface WeatherData {
  location: {
    name: string;
    country: string;
    lat: number;
    lon: number;
  };
  current: {
    temperature: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    pressure: number;
    description: string;
    icon: string;
  };
}

export default function WeatherDashboard() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<{lat: number, lon: number} | null>(null);

  // Initialize weather data on component mount
  useEffect(() => {
    initializeWeather();
  }, []);

  const initializeWeather = async () => {
    try {
      setLoading(true);
      setError(null);

      // Try to get user's current location
      const userLocation = await getCurrentLocation();
      
      if (userLocation) {
        setLocation(userLocation);
      const weather = await getCurrentWeather(userLocation.lat, userLocation.lon);
      setWeatherData(weather);
      
      // Spawn emoji particles based on weather condition
      if (typeof window !== 'undefined' && (window as any).spawnEmojiForCondition) {
        (window as any).spawnEmojiForCondition(
          weather.current.description,
          weather.current.humidity,
          null
        );
      }
      } else {
        // Fallback to New York if location access is denied
        const fallbackWeather = await getWeatherByCity('New York');
        setWeatherData(fallbackWeather);
        
        // Spawn emoji particles for fallback weather
        if (typeof window !== 'undefined' && (window as any).spawnEmojiForCondition) {
          (window as any).spawnEmojiForCondition(
            fallbackWeather.current.description,
            fallbackWeather.current.humidity,
            null
          );
        }
      }
    } catch (err) {
      console.error('Error initializing weather:', err);
      setError('Failed to load weather data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCitySearch = async (cityName: string) => {
    try {
      setLoading(true);
      setError(null);
      
      const weather = await getWeatherByCity(cityName);
      setWeatherData(weather);
      
      // Spawn emoji particles based on weather condition
      if (typeof window !== 'undefined' && (window as any).spawnEmojiForCondition) {
        (window as any).spawnEmojiForCondition(
          weather.current.description,
          weather.current.humidity,
          null
        );
      }
    } catch (err) {
      console.error('Error searching for city:', err);
      setError(`City "${cityName}" not found. Please try another city.`);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    if (location) {
      // Refresh with current location
      initializeWeather();
    } else if (weatherData) {
      // Refresh with current city
      handleCitySearch(weatherData.location.name);
    }
  };

  return (
    <div className={styles.container}>
      {/* Emoji Particle Canvas */}
      <div className={styles.canvasContainer}>
        <canvas id="emojiParticleCanvas"></canvas>
      </div>
      
      <header className={styles.header}>
        <Link href="/" className={styles.backLink}>
          ← Back to Prototypes
        </Link>
        <h1 className={styles.title}>Weather Dashboard</h1>
        <p className={styles.subtitle}>Real-time weather data for your location</p>
      </header>

      <main className={styles.main}>
        <div className={styles.controls}>
          <LocationSearch onSearch={handleCitySearch} disabled={loading} />
          <button 
            className={styles.refreshButton} 
            onClick={handleRefresh}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>

        {error && (
          <div className={styles.error}>
            <p>{error}</p>
            <button onClick={initializeWeather} className={styles.retryButton}>
              Try Again
            </button>
          </div>
        )}

        {loading && !weatherData && (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Loading weather data...</p>
          </div>
        )}

        {weatherData && (
          <WeatherCard 
            weatherData={weatherData} 
            loading={loading}
          />
        )}
      </main>

      <footer className={styles.footer}>
        <p>Powered by <a href="https://openweathermap.org" target="_blank" rel="noopener noreferrer">OpenWeatherMap</a></p>
        <p className={styles.note}>
          Note: You'll need to add your OpenWeatherMap API key to see real data.
          See README for setup instructions.
        </p>
      </footer>
      
      {/* Emoji Particle System Script */}
      <script src="/emoji-particles-snippet.js"></script>
    </div>
  );
}
