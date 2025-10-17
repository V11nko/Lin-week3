"use client";

// WeatherCard Component
// Displays current weather information in a beautiful card format

import { WeatherIcon } from './WeatherIcon';
import styles from '../styles.module.css';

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

interface WeatherCardProps {
  weatherData: WeatherData;
  loading?: boolean;
}

export function WeatherCard({ weatherData, loading = false }: WeatherCardProps) {
  const { location, current } = weatherData;

  // Convert temperature from Kelvin to Celsius
  const tempCelsius = Math.round(current.temperature - 273.15);
  const feelsLikeCelsius = Math.round(current.feelsLike - 273.15);

  // Get weather theme based on condition
  const getWeatherTheme = (description: string) => {
    const desc = description.toLowerCase();
    if (desc.includes('rain') || desc.includes('drizzle')) {
      return 'rainy';
    } else if (desc.includes('cloud')) {
      return 'cloudy';
    } else if (desc.includes('clear') || desc.includes('sun')) {
      return 'sunny';
    } else if (desc.includes('snow')) {
      return 'snowy';
    } else if (desc.includes('storm') || desc.includes('thunder')) {
      return 'stormy';
    }
    return 'default';
  };

  const theme = getWeatherTheme(current.description);

  return (
    <div className={`${styles.weatherCard} ${styles[theme]}`}>
      <div className={styles.cardHeader}>
        <div className={styles.locationInfo}>
          <h2 className={styles.locationName}>
            {location.name}, {location.country}
          </h2>
          <p className={styles.lastUpdated}>
            Last updated: {new Date().toLocaleTimeString()}
          </p>
        </div>
        <WeatherIcon 
          iconCode={current.icon} 
          description={current.description}
          size="large"
        />
      </div>

      <div className={styles.cardBody}>
        <div className={styles.temperatureSection}>
          <div className={styles.mainTemp}>
            <span className={styles.tempValue}>{tempCelsius}</span>
            <span className={styles.tempUnit}>°C</span>
          </div>
          <div className={styles.tempDetails}>
            <p className={styles.description}>
              {current.description.charAt(0).toUpperCase() + current.description.slice(1)}
            </p>
            <p className={styles.feelsLike}>
              Feels like {feelsLikeCelsius}°C
            </p>
          </div>
        </div>

        <div className={styles.weatherDetails}>
          <div className={styles.detailItem}>
            <div className={styles.detailIcon}>💧</div>
            <div className={styles.detailInfo}>
              <span className={styles.detailLabel}>Humidity</span>
              <span className={styles.detailValue}>{current.humidity}%</span>
            </div>
          </div>

          <div className={styles.detailItem}>
            <div className={styles.detailIcon}>💨</div>
            <div className={styles.detailInfo}>
              <span className={styles.detailLabel}>Wind Speed</span>
              <span className={styles.detailValue}>{current.windSpeed} m/s</span>
            </div>
          </div>

          <div className={styles.detailItem}>
            <div className={styles.detailIcon}>📊</div>
            <div className={styles.detailInfo}>
              <span className={styles.detailLabel}>Pressure</span>
              <span className={styles.detailValue}>{current.pressure} hPa</span>
            </div>
          </div>
        </div>
      </div>

      {loading && (
        <div className={styles.cardLoading}>
          <div className={styles.loadingOverlay}></div>
        </div>
      )}
    </div>
  );
}

