# Weather Dashboard

A beautiful, responsive weather dashboard that displays real-time weather data using the OpenWeatherMap API. Features automatic location detection, city search, and dynamic weather-themed styling.

## 🌤️ Features

- **Real-time Weather Data**: Current temperature, humidity, wind speed, and pressure
- **Location Detection**: Automatic geolocation with fallback to manual city search
- **City Search**: Search for weather in any city worldwide
- **Dynamic Themes**: Weather-appropriate color schemes (sunny, cloudy, rainy, etc.)
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Beautiful UI**: Modern glassmorphism design with smooth animations
- **Error Handling**: Graceful handling of API errors and location permission denials

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager
- OpenWeatherMap API key (free at [openweathermap.org](https://openweathermap.org))

### Installation

1. **Get an OpenWeatherMap API Key**:
   - Visit [openweathermap.org](https://openweathermap.org)
   - Sign up for a free account
   - Navigate to your API keys section
   - Copy your API key

2. **Set up Environment Variables**:
   - Create a `.env.local` file in your project root (if it doesn't exist)
   - Add your API key:
     ```env
     NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here
     ```

3. **Install Dependencies** (if not already installed):
   ```bash
   npm install
   ```

4. **Start the Development Server**:
   ```bash
   npm run dev
   ```

5. **Open the Weather Dashboard**:
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - Click on "Weather Dashboard" from the prototypes list
   - Or go directly to [http://localhost:3000/prototypes/weather-dashboard](http://localhost:3000/prototypes/weather-dashboard)

## 🎨 Design Features

### Visual Elements
- **Glassmorphism Design**: Translucent cards with backdrop blur effects
- **Weather Icons**: Emoji-based weather representations
- **Dynamic Themes**: Color schemes that change based on weather conditions
- **Smooth Animations**: Hover effects and loading transitions
- **Typography**: Clean, readable font hierarchy

### Weather Themes
- **Sunny**: Warm yellow gradients
- **Cloudy**: Cool gray tones
- **Rainy**: Blue water-inspired colors
- **Snowy**: Light, crisp white themes
- **Stormy**: Dark, dramatic colors

## 🛠️ Technical Details

### Technologies Used
- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **CSS Modules**: Scoped styling
- **OpenWeatherMap API**: Weather data source
- **Browser Geolocation API**: Location detection

### API Endpoints Used
- Current Weather by Coordinates: `https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}`
- Current Weather by City: `https://api.openweathermap.org/data/2.5/weather?q={city}`

### File Structure
```
weather-dashboard/
├── page.tsx                 # Main dashboard component
├── styles.module.css        # All styles and themes
├── components/              # Reusable components
│   ├── WeatherCard.tsx     # Main weather display card
│   ├── LocationSearch.tsx  # City search input
│   └── WeatherIcon.tsx     # Weather icon component
├── utils/                   # Helper functions
│   ├── weatherApi.ts       # OpenWeatherMap API integration
│   └── geolocation.ts      # Browser geolocation utilities
└── README.md               # This documentation
```

## 🔧 Configuration

### Environment Variables
```env
NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here
```

### API Rate Limits
- Free tier: 1,000 calls per day
- 60 calls per minute
- Consider implementing caching for production use

## 🎯 Usage

### Automatic Location Detection
1. On first load, the app will request location permission
2. If granted, weather data for your current location will be displayed
3. If denied, you can manually search for a city

### Manual City Search
1. Type a city name in the search box
2. Press Enter or click the search button
3. Weather data for that city will be displayed

### Refreshing Data
- Click the "Refresh" button to update weather data
- Data is fetched fresh from the API each time

## 🐛 Troubleshooting

### Common Issues

**"Invalid API key" Error**:
- Verify your API key is correct in `.env.local`
- Ensure the environment variable name is `NEXT_PUBLIC_OPENWEATHER_API_KEY`
- Restart your development server after adding the API key

**"Location access denied"**:
- This is normal behavior - users can manually search for cities
- The app will fallback to New York as a default location

**"City not found" Error**:
- Try using the city's English name
- Include country code for ambiguous city names (e.g., "London, UK")
- Check spelling and try alternative city names

**Network Errors**:
- Check your internet connection
- Verify the OpenWeatherMap API is accessible
- Check browser console for detailed error messages

### Development Tips

**Testing Without API Key**:
- The app will show demo data if no API key is provided
- Look for console warnings about missing API key

**Local Development**:
- Use `npm run dev` for development
- Hot reloading is enabled for instant updates
- Check browser console for any TypeScript or runtime errors

## 🚀 Future Enhancements

Potential features for future versions:
- 5-day weather forecast
- Weather alerts and notifications
- Temperature unit toggle (Celsius/Fahrenheit)
- Weather history and trends
- Multiple location support
- Offline caching
- Weather maps integration

## 📱 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📄 License

This prototype is part of the "Prototyping with Cursor" workshop and is for educational purposes.

## 🤝 Contributing

This is a learning prototype. Feel free to experiment and modify the code to learn more about React, Next.js, and API integration!

---

**Happy Weather Watching! 🌤️**

