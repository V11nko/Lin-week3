// Weather API utilities
// Handles communication with OpenWeatherMap API

interface WeatherApiResponse {
  name: string;
  sys: {
    country: string;
  };
  coord: {
    lat: number;
    lon: number;
  };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  wind: {
    speed: number;
  };
  weather: Array<{
    description: string;
    icon: string;
  }>;
}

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

// Get API key from environment variables
const getApiKey = (): string => {
  const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
  if (!apiKey) {
    console.warn('OpenWeatherMap API key not found. Please add NEXT_PUBLIC_OPENWEATHER_API_KEY to your environment variables.');
    // Return a demo key for development (this won't work for real API calls)
    return 'demo-key';
  }
  return apiKey;
};

// Transform API response to our WeatherData interface
const transformWeatherData = (data: WeatherApiResponse): WeatherData => {
  return {
    location: {
      name: data.name,
      country: data.sys.country,
      lat: data.coord.lat,
      lon: data.coord.lon,
    },
    current: {
      temperature: data.main.temp,
      feelsLike: data.main.feels_like,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      pressure: data.main.pressure,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
    },
  };
};

// Get current weather by coordinates
export const getCurrentWeather = async (lat: number, lon: number): Promise<WeatherData> => {
  const apiKey = getApiKey();
  
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`
    );

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
      } else if (response.status === 404) {
        throw new Error('Location not found.');
      } else {
        throw new Error(`API request failed: ${response.status}`);
      }
    }

    const data: WeatherApiResponse = await response.json();
    return transformWeatherData(data);
  } catch (error) {
    console.error('Error fetching weather data:', error);
    throw error;
  }
};

// Get current weather by city name
export const getWeatherByCity = async (cityName: string): Promise<WeatherData> => {
  const apiKey = getApiKey();
  
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${apiKey}`
    );

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
      } else if (response.status === 404) {
        throw new Error(`City "${cityName}" not found.`);
      } else {
        throw new Error(`API request failed: ${response.status}`);
      }
    }

    const data: WeatherApiResponse = await response.json();
    return transformWeatherData(data);
  } catch (error) {
    console.error('Error fetching weather data for city:', error);
    throw error;
  }
};

// Demo data for when API key is not available
export const getDemoWeatherData = (): WeatherData => {
  return {
    location: {
      name: 'New York',
      country: 'US',
      lat: 40.7128,
      lon: -74.0060,
    },
    current: {
      temperature: 288.15, // 15°C in Kelvin
      feelsLike: 290.15,   // 17°C in Kelvin
      humidity: 65,
      windSpeed: 3.5,
      pressure: 1013,
      description: 'partly cloudy',
      icon: '02d',
    },
  };
};

