# Weather Barrage Animation System - Integration Guide

This guide shows you how to integrate the barrage-style (danmaku-style) animation system into your existing weather dashboard.

## 📁 Files Included

1. **`weather-barrage-demo.html`** - Complete standalone demo
2. **`weather-barrage-snippet.js`** - Integration snippet for your existing site
3. **`weather-barrage-integration-guide.md`** - This integration guide

## 🚀 Quick Integration Steps

### Step 1: Add the Barrage Container

Add this container to your weather dashboard page (place it at the top of your page):

```html
<!-- Add this to your page.tsx or layout -->
<div className={styles.barrageContainer} id="barrageContainer"></div>
```

### Step 2: Add CSS Styles

Add these styles to your `styles.module.css`:

```css
/* Barrage container */
.barrageContainer {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1; /* Behind your content but above background */
  pointer-events: none;
  overflow: hidden;
}

.barrageRow {
  position: absolute;
  width: 100%;
  height: 60px;
  display: flex;
  align-items: center;
  white-space: nowrap;
}

.barrageEmoji {
  font-size: 32px;
  margin-right: 20px;
  display: inline-block;
  animation: scrollLeft 20s linear infinite;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}

.barrageTip {
  font-size: 16px;
  font-weight: bold;
  color: white;
  margin-right: 30px;
  display: inline-block;
  animation: scrollLeft 20s linear infinite;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
  background: rgba(0, 0, 0, 0.3);
  padding: 5px 10px;
  border-radius: 15px;
  backdrop-filter: blur(5px);
}

@keyframes scrollLeft {
  0% {
    transform: translateX(100vw);
  }
  100% {
    transform: translateX(-100px);
  }
}

/* Ensure your content stays above the barrage */
.container {
  position: relative;
  z-index: 20; /* Above the barrage */
}

.header {
  position: relative;
  z-index: 20;
}

.main {
  position: relative;
  z-index: 20;
}

.footer {
  position: relative;
  z-index: 20;
}

/* Responsive design */
@media (max-width: 768px) {
  .barrageEmoji {
    font-size: 28px;
    margin-right: 15px;
  }
  
  .barrageTip {
    font-size: 14px;
    margin-right: 20px;
  }
}

@media (max-width: 480px) {
  .barrageEmoji {
    font-size: 24px;
    margin-right: 10px;
  }
  
  .barrageTip {
    font-size: 12px;
    margin-right: 15px;
  }
}
```

### Step 3: Add the JavaScript

Include the `weather-barrage-snippet.js` file in your project:

```html
<!-- Add this to your page.tsx or layout -->
<script src="/path/to/weather-barrage-snippet.js"></script>
```

Or if using Next.js, you can copy the JavaScript code directly into your component.

### Step 4: Update Your Weather API Call

Modify your existing weather API call to start the barrage after getting the data:

```javascript
// In your existing weather API function
const handleCitySearch = async (cityName: string) => {
  try {
    setLoading(true);
    setError(null);
    
    const weather = await getWeatherByCity(cityName);
    setWeatherData(weather);
    
    // ADD THIS LINE: Start barrage based on weather
    if (typeof window !== 'undefined' && (window as any).startBarrage) {
      (window as any).startBarrage(
        weather.current.description, // Weather condition
        weather.current.humidity,    // Cloudiness/humidity
      );
    }
    
  } catch (err) {
    console.error('Error searching for city:', err);
    setError(`City "${cityName}" not found. Please try another city.`);
  } finally {
    setLoading(false);
  }
};
```

### Step 5: Add Control Buttons (Optional)

Add these buttons to your dashboard for user control:

```jsx
// Add to your component
<div className={styles.barrageControls}>
  <button 
    onClick={() => (window as any).toggleBarrage?.()}
    className={styles.controlButton}
  >
    Pause Barrage
  </button>
  <button 
    onClick={() => (window as any).clearBarrage?.()}
    className={styles.controlButton}
  >
    Clear Barrage
  </button>
</div>
```

```css
/* Add to your styles.module.css */
.barrageControls {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin: 1rem 0;
  z-index: 20;
  position: relative;
}

.controlButton {
  padding: 0.5rem 1rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  cursor: pointer;
  font-size: 0.8rem;
  backdrop-filter: blur(10px);
  transition: all 0.2s ease;
}

.controlButton:hover {
  background: rgba(255, 255, 255, 0.3);
}
```

## 🎮 Usage Examples

### Basic Usage
```javascript
// After getting weather data
startBarrage('Rain', 85); // Rain with 85% cloudiness
```

### With Different Weather Conditions
```javascript
// Clear weather
startBarrage('Clear', 0);

// Cloudy weather
startBarrage('Clouds', 60);

// Snowy weather
startBarrage('Snow', 0);
```

### Control Functions
```javascript
// Pause/resume barrage
const isPaused = toggleBarrage();

// Clear all barrage elements
clearBarrage();
```

## ⚙️ Configuration Options

You can modify these values in the `BARRAGE_CONFIG` object:

```javascript
const BARRAGE_CONFIG = {
    scrollSpeed: 20,        // seconds for full screen scroll
    emojiSpacing: 20,       // pixels between emojis
    tipSpacing: 30,         // pixels between tips
    rowHeight: 60,          // height of each row in pixels
    maxRows: 8,             // maximum number of rows
    minRows: 4,             // minimum number of rows
    emojiSize: 32,          // base emoji size
    tipSize: 16,            // tip text size
    emojiInterval: 2000,    // ms between new emoji spawns
    tipInterval: 8000,      // ms between new tip spawns
};
```

## 🎨 Weather Condition Mapping

The system automatically maps weather conditions to emoji and tips:

| Condition | Emoji | Tips | Density |
|-----------|-------|------|---------|
| Rain | 💦 | "Remember to take an umbrella!", "Stay dry and safe!" | 80% |
| Drizzle | 💦 | "Light rain - a light jacket should do" | 70% |
| Thunderstorm | ⛈️ | "Stay indoors during the storm!" | 90% |
| Clear | ☀️ | "Stay hydrated & use sunscreen!" | 60% |
| Clouds | ☁️ | "Good day for a walk outside" | 50-90%* |
| Snow | ❄️ | "Stay warm and drive safely!" | 80% |
| Mist/Fog | 🌫️ | "Drive carefully in the fog" | 60-70% |
| Default | 🌧️ | "Weather is changing!" | 50% |

*Cloud density varies based on cloudiness percentage

## 🎯 Performance Tips

1. **Row Management**: System automatically calculates optimal number of rows based on screen height
2. **Element Recycling**: DOM elements are automatically cleaned up after animation
3. **Responsive Design**: Emoji and tip sizes adjust for mobile devices
4. **Configurable Limits**: Adjust `maxRows` and `minRows` based on your needs

## 🐛 Troubleshooting

### Barrage Not Appearing
- Ensure the barrage container has the correct ID: `barrageContainer`
- Check that the container has proper z-index positioning
- Verify the JavaScript file is loaded

### Performance Issues
- Reduce `maxRows` in the configuration
- Increase `emojiInterval` and `tipInterval` to spawn fewer elements
- Check if other animations are running simultaneously

### Content Not Visible
- Ensure your main content has `z-index: 20` or higher
- Check that the barrage container has `pointer-events: none`
- Verify the backdrop-filter is working correctly

## 🎮 Keyboard Shortcuts

- **P**: Toggle pause/resume barrage
- **C**: Clear all barrage elements

## 📱 Responsive Design

The system automatically adapts to different screen sizes:
- **Desktop**: Full emoji and tip sizes
- **Tablet**: Slightly reduced sizes
- **Mobile**: Significantly reduced sizes for better performance

## 🔧 Customization

### Custom Weather Conditions
Add new conditions to the `WEATHER_CONFIG` object:

```javascript
const WEATHER_CONFIG = {
    // ... existing conditions
    'Sandstorm': {
        emoji: '🌪️',
        tips: [
            'Stay indoors during sandstorm!',
            'Protect your eyes and mouth!'
        ],
        density: 0.9
    },
    'Tornado': {
        emoji: '🌪️',
        tips: [
            'Seek shelter immediately!',
            'Stay away from windows!'
        ],
        density: 0.95
    },
};
```

### Custom Animation Speed
Modify the `scrollSpeed` in the configuration:

```javascript
const BARRAGE_CONFIG = {
    scrollSpeed: 15, // Faster scrolling (15 seconds)
    // ... other config
};
```

### Custom Styling
Modify the CSS classes to change appearance:

```css
.barrageEmoji {
    font-size: 40px; /* Larger emojis */
    filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5)); /* Stronger shadow */
}

.barrageTip {
    font-size: 18px; /* Larger text */
    background: rgba(255, 255, 255, 0.2); /* Different background */
    color: #ff6b6b; /* Different text color */
}
```

## 🎉 You're All Set!

Your weather dashboard now has a beautiful barrage-style animation system that responds to weather conditions. The emojis and tips will automatically scroll across the screen, creating an engaging and immersive experience.

For any issues or questions, check the browser console for error messages and refer to the troubleshooting section above.

