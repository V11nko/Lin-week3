# Emoji Particle Weather Scene - Integration Guide

This guide shows you how to integrate the emoji particle weather scene into your existing weather dashboard.

## 📁 Files Included

1. **`emoji-particle-weather-demo.html`** - Complete standalone demo
2. **`emoji-particles-snippet.js`** - Integration snippet for your existing site
3. **`emoji-particles-integration-guide.md`** - This integration guide

## 🚀 Quick Integration Steps

### Step 1: Add the Canvas Element

Add this canvas element to your weather dashboard page (place it after your main content):

```html
<!-- Add this to your page.tsx or layout -->
<div className={styles.canvasContainer}>
  <canvas id="emojiParticleCanvas"></canvas>
</div>
```

### Step 2: Add CSS Styles

Add these styles to your `styles.module.css`:

```css
/* Emoji Particle Canvas Container */
.canvasContainer {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1; /* Behind your content but above background */
}

#emojiParticleCanvas {
  width: 100%;
  height: 100%;
  background: transparent;
}

/* Ensure your search input stays above the canvas */
.searchInputContainer {
  position: relative;
  z-index: 20; /* Above the canvas */
  backdrop-filter: blur(10px); /* Optional: adds blur effect */
}

/* Optional: Add subtle background blur behind input */
.searchInputContainer::before {
  content: '';
  position: absolute;
  top: -5px;
  left: -5px;
  right: -5px;
  bottom: -5px;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 30px;
  z-index: -1;
  backdrop-filter: blur(5px);
}
```

### Step 3: Add the JavaScript

Include the `emoji-particles-snippet.js` file in your project:

```html
<!-- Add this to your page.tsx or layout -->
<script src="/path/to/emoji-particles-snippet.js"></script>
```

Or if using Next.js, you can copy the JavaScript code directly into your component.

### Step 4: Update Your Weather API Call

Modify your existing weather API call to spawn particles after getting the data:

```javascript
// In your existing weather API function
const handleCitySearch = async (cityName: string) => {
  try {
    setLoading(true);
    setError(null);
    
    const weather = await getWeatherByCity(cityName);
    setWeatherData(weather);
    
    // ADD THIS LINE: Spawn emoji particles based on weather
    spawnEmojiForCondition(
      weather.current.description, // or weather.weather[0].main
      weather.current.humidity,    // or weather.clouds.all
      null                         // Optional: custom emoji override
    );
    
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
<div className={styles.emojiControls}>
  <button 
    onClick={() => pauseEmojiAnimation()}
    className={styles.controlButton}
  >
    Pause Animation
  </button>
  <button 
    onClick={() => clearEmojiParticles()}
    className={styles.controlButton}
  >
    Clear Particles
  </button>
</div>
```

```css
/* Add to your styles.module.css */
.emojiControls {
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

### Step 6: Add Screen Reader Support (Optional)

Add this ARIA live region for accessibility:

```html
<div id="emojiAriaLive" aria-live="polite" aria-atomic="true" style="position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;"></div>
```

## 🎮 Usage Examples

### Basic Usage
```javascript
// After getting weather data
spawnEmojiForCondition('Rain', 85); // Rain with 85% cloudiness
```

### With Custom Emoji
```javascript
// Use custom emoji instead of weather-based emoji
spawnEmojiForCondition('Clear', 0, '🌈'); // Rainbow particles
```

### Clear Particles
```javascript
// Clear all particles
clearEmojiParticles();
```

### Pause/Resume Animation
```javascript
// Toggle pause state
const isPaused = pauseEmojiAnimation();
```

## ⚙️ Configuration Options

You can modify these values in the `EMOJI_CONFIG` object:

```javascript
const EMOJI_CONFIG = {
    maxParticles: 150,        // Maximum particles on large screens
    mobileReduction: 0.5,     // Reduce particle count by 50% on mobile
    gravity: 0.3,            // How fast particles fall
    swayAmount: 0.5,         // How much particles sway horizontally
    rotationSpeed: 0.05,     // How fast particles rotate
    emojiSizeMin: 18,        // Minimum emoji size in pixels
    emojiSizeMax: 36,        // Maximum emoji size in pixels
    burstDuration: 1000,     // Initial burst animation duration (ms)
};
```

## 🎨 Weather Condition Mapping

The system automatically maps weather conditions to emoji and particle counts:

| Condition | Emoji | Particle Count | Notes |
|-----------|-------|----------------|-------|
| Rain/Drizzle | 💦 | 100-120 | Heavy rain = more particles |
| Thunderstorm | ⛈️ | 80 | Dramatic weather |
| Clear | ☀️ | 80 | Sunny day |
| Clouds | ☁️ | 20-100 | Based on cloudiness % |
| Snow | ❄️ | 100 | Winter weather |
| Mist/Fog | 🌫️ | 60 | Atmospheric conditions |
| Default | 🌧️ | 60 | Fallback for unknown conditions |

## 🎯 Performance Tips

1. **Mobile Optimization**: Particle count automatically reduces by 50% on screens < 600px
2. **Object Pooling**: Particles are recycled to avoid garbage collection
3. **RequestAnimationFrame**: Uses browser-optimized animation loop
4. **Configurable Limits**: Adjust `maxParticles` based on your needs

## 🐛 Troubleshooting

### Canvas Not Appearing
- Ensure the canvas element has the correct ID: `emojiParticleCanvas`
- Check that the canvas container has proper z-index positioning
- Verify the JavaScript file is loaded

### Particles Not Spawning
- Check browser console for errors
- Ensure `spawnEmojiForCondition()` is called after the canvas is initialized
- Verify the weather condition string matches the expected format

### Performance Issues
- Reduce `maxParticles` in the configuration
- Increase `mobileReduction` for mobile devices
- Check if other animations are running simultaneously

### Input Field Not Visible
- Ensure your search input has `z-index: 20` or higher
- Add `backdrop-filter: blur(10px)` to the input container
- Check that the canvas has `pointer-events: none`

## 🎮 Keyboard Shortcuts

- **P**: Toggle pause/resume animation
- **C**: Clear all particles

## 📱 Responsive Design

The system automatically adapts to different screen sizes:
- **Desktop**: Full particle count
- **Tablet**: Slight reduction
- **Mobile**: 50% reduction in particle count

## 🔧 Customization

### Custom Weather Conditions
Add new conditions to the `WEATHER_EMOJIS` object:

```javascript
const WEATHER_EMOJIS = {
    // ... existing conditions
    'Sandstorm': { emoji: '🌪️', count: 80 },
    'Tornado': { emoji: '🌪️', count: 60 },
    'Hurricane': { emoji: '🌀', count: 100 },
};
```

### Custom Animation Behavior
Modify the `EmojiParticle` class to change how particles behave:

```javascript
// Example: Make particles bounce off the bottom
update() {
    // ... existing code ...
    
    // Bounce off bottom
    if (this.y > canvasHeight - 50) {
        this.vy *= -0.8; // Reverse and dampen velocity
        this.y = canvasHeight - 50;
    }
    
    return this.life > 0;
}
```

## 🎉 You're All Set!

Your weather dashboard now has beautiful emoji particle effects that respond to the weather conditions. The particles will automatically spawn when users search for weather, creating an engaging and immersive experience.

For any issues or questions, check the browser console for error messages and refer to the troubleshooting section above.

