"use client";

// WeatherIcon Component
// Displays weather icons based on OpenWeatherMap icon codes

import styles from '../styles.module.css';

interface WeatherIconProps {
  iconCode: string;
  description: string;
  size?: 'small' | 'medium' | 'large';
}

export function WeatherIcon({ iconCode, description, size = 'medium' }: WeatherIconProps) {
  // Map OpenWeatherMap icon codes to emoji representations
  const getWeatherEmoji = (code: string) => {
    const iconMap: { [key: string]: string } = {
      '01d': '☀️', // clear sky day
      '01n': '🌙', // clear sky night
      '02d': '⛅', // few clouds day
      '02n': '☁️', // few clouds night
      '03d': '☁️', // scattered clouds
      '03n': '☁️', // scattered clouds
      '04d': '☁️', // broken clouds
      '04n': '☁️', // broken clouds
      '09d': '🌧️', // shower rain
      '09n': '🌧️', // shower rain
      '10d': '🌦️', // rain day
      '10n': '🌧️', // rain night
      '11d': '⛈️', // thunderstorm
      '11n': '⛈️', // thunderstorm
      '13d': '❄️', // snow
      '13n': '❄️', // snow
      '50d': '🌫️', // mist
      '50n': '🌫️', // mist
    };

    return iconMap[code] || '🌤️'; // default fallback
  };

  const emoji = getWeatherEmoji(iconCode);

  return (
    <div className={`${styles.weatherIcon} ${styles[size]}`} title={description}>
      <span className={styles.iconEmoji}>{emoji}</span>
    </div>
  );
}

