// ============================================================================
// WEATHER BARRAGE ANIMATION SYSTEM - INTEGRATION SNIPPET
// ============================================================================
// 
// This snippet can be dropped into your existing weather dashboard.
// 
// SETUP INSTRUCTIONS:
// 1. Add this script to your weather dashboard page
// 2. Add the CSS styles to your styles.module.css
// 3. Add the HTML barrage container to your page
// 4. Call startBarrage() after getting weather data from your API
// 5. Replace YOUR_API_KEY with your actual OpenWeatherMap API key
//
// USAGE EXAMPLE:
// After your weather API call succeeds:
// startBarrage(weatherData.weather[0].main, weatherData.clouds.all);
//
// ============================================================================

// Configuration
const BARRAGE_CONFIG = {
    // Animation settings
    scrollSpeed: 20, // seconds for full screen scroll
    emojiSpacing: 20, // pixels between emojis
    tipSpacing: 30, // pixels between tips
    rowHeight: 60, // height of each row in pixels
    
    // Performance settings
    maxRows: 8, // maximum number of rows
    minRows: 4, // minimum number of rows
    emojiSize: 32, // base emoji size
    tipSize: 16, // tip text size
    
    // Timing settings
    emojiInterval: 2000, // ms between new emoji spawns
    tipInterval: 8000, // ms between new tip spawns
};

// Weather condition mapping
const WEATHER_CONFIG = {
    'Rain': {
        emoji: '💦',
        tips: [
            'Remember to take an umbrella!',
            'Stay dry and safe!',
            'Perfect weather for staying indoors',
            'Don\'t forget your raincoat!'
        ],
        density: 0.8
    },
    'Drizzle': {
        emoji: '💦',
        tips: [
            'Light rain - a light jacket should do',
            'Great weather for plants!',
            'Perfect for a cozy day inside'
        ],
        density: 0.7
    },
    'Thunderstorm': {
        emoji: '⛈️',
        tips: [
            'Stay indoors during the storm!',
            'Unplug electronics for safety',
            'Thunder and lightning ahead!'
        ],
        density: 0.9
    },
    'Clear': {
        emoji: '☀️',
        tips: [
            'Stay hydrated & use sunscreen!',
            'Perfect day for outdoor activities',
            'Don\'t forget your sunglasses!',
            'Great weather for a picnic!'
        ],
        density: 0.6
    },
    'Clouds': {
        emoji: '☁️',
        tips: [
            'Good day for a walk outside',
            'Comfortable weather ahead',
            'Perfect for outdoor activities',
            'Nice and cool today!'
        ],
        density: 0.5
    },
    'Snow': {
        emoji: '❄️',
        tips: [
            'Stay warm and drive safely!',
            'Perfect for building snowmen!',
            'Don\'t forget to shovel!',
            'Great weather for hot chocolate!'
        ],
        density: 0.8
    },
    'Mist': {
        emoji: '🌫️',
        tips: [
            'Drive carefully in the fog',
            'Mysterious weather today!',
            'Perfect for photography'
        ],
        density: 0.6
    },
    'Fog': {
        emoji: '🌫️',
        tips: [
            'Low visibility - drive safely!',
            'Mysterious atmosphere today',
            'Great for moody photos!'
        ],
        density: 0.7
    },
    'Haze': {
        emoji: '🌫️',
        tips: [
            'Air quality might be affected',
            'Hazy conditions today',
            'Consider staying indoors'
        ],
        density: 0.6
    },
    'default': {
        emoji: '🌧️',
        tips: [
            'Weather is changing!',
            'Stay prepared for anything',
            'Check the forecast regularly'
        ],
        density: 0.5
    }
};

// Global state
let barrageContainer;
let isBarragePaused = false;
let currentBarrageWeather = null;
let barrageIntervals = [];
let activeBarrageElements = [];

// Initialize the barrage system
function initBarrage() {
    barrageContainer = document.getElementById('barrageContainer');
    if (!barrageContainer) {
        console.error('Barrage container not found! Please add <div id="barrageContainer"></div> to your page.');
        return;
    }

    // Calculate number of rows based on screen height
    const screenHeight = window.innerHeight;
    const numRows = Math.min(
        BARRAGE_CONFIG.maxRows,
        Math.max(
            BARRAGE_CONFIG.minRows,
            Math.floor(screenHeight / BARRAGE_CONFIG.rowHeight)
        )
    );

    // Create rows
    for (let i = 0; i < numRows; i++) {
        createBarrageRow(i);
    }

    console.log(`Initialized barrage with ${numRows} rows`);
}

// Create a barrage row
function createBarrageRow(rowIndex) {
    const row = document.createElement('div');
    row.className = 'barrage-row';
    row.style.top = `${rowIndex * BARRAGE_CONFIG.rowHeight + 20}px`;
    row.id = `barrage-row-${rowIndex}`;
    barrageContainer.appendChild(row);
}

// Start barrage for a specific weather condition
function startBarrage(condition, cloudiness = 0) {
    if (!barrageContainer) {
        console.error('Barrage not initialized. Call initBarrage() first.');
        return;
    }

    // Clear existing barrage
    clearBarrage();

    // Get weather configuration
    const config = WEATHER_CONFIG[condition] || WEATHER_CONFIG.default;
    currentBarrageWeather = { condition, cloudiness, config };

    // Adjust density based on cloudiness for cloudy weather
    let density = config.density;
    if (condition === 'Clouds') {
        if (cloudiness >= 80) {
            density = 0.9; // Dense clouds
        } else if (cloudiness >= 50) {
            density = 0.7; // Medium clouds
        } else {
            density = 0.4; // Light clouds
        }
    }

    // Start emoji spawning
    const emojiInterval = setInterval(() => {
        if (!isBarragePaused) {
            spawnBarrageEmoji(config.emoji, density);
        }
    }, BARRAGE_CONFIG.emojiInterval);

    // Start tip spawning
    const tipInterval = setInterval(() => {
        if (!isBarragePaused) {
            spawnBarrageTip(config.tips, density);
        }
    }, BARRAGE_CONFIG.tipInterval);

    barrageIntervals.push(emojiInterval, tipInterval);

    console.log(`Started barrage for ${condition} weather with ${cloudiness}% cloudiness`);
}

// Spawn a barrage emoji
function spawnBarrageEmoji(emoji, density) {
    const rows = document.querySelectorAll('.barrage-row');
    if (rows.length === 0) return;

    // Randomly select a row
    const randomRow = rows[Math.floor(Math.random() * rows.length)];
    
    // Create emoji element
    const emojiElement = document.createElement('span');
    emojiElement.className = 'barrage-emoji';
    emojiElement.textContent = emoji;
    emojiElement.style.fontSize = `${BARRAGE_CONFIG.emojiSize + Math.random() * 16}px`;
    emojiElement.style.animationDuration = `${BARRAGE_CONFIG.scrollSpeed + Math.random() * 5}s`;
    
    // Add to row
    randomRow.appendChild(emojiElement);
    activeBarrageElements.push(emojiElement);

    // Remove element after animation
    setTimeout(() => {
        if (emojiElement.parentNode) {
            emojiElement.parentNode.removeChild(emojiElement);
        }
        const index = activeBarrageElements.indexOf(emojiElement);
        if (index > -1) {
            activeBarrageElements.splice(index, 1);
        }
    }, (BARRAGE_CONFIG.scrollSpeed + 5) * 1000);
}

// Spawn a barrage tip
function spawnBarrageTip(tips, density) {
    const rows = document.querySelectorAll('.barrage-row');
    if (rows.length === 0) return;

    // Randomly select a row
    const randomRow = rows[Math.floor(Math.random() * rows.length)];
    
    // Randomly select a tip
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    
    // Create tip element
    const tipElement = document.createElement('span');
    tipElement.className = 'barrage-tip';
    tipElement.textContent = randomTip;
    tipElement.style.fontSize = `${BARRAGE_CONFIG.tipSize}px`;
    tipElement.style.animationDuration = `${BARRAGE_CONFIG.scrollSpeed + Math.random() * 3}s`;
    
    // Add to row
    randomRow.appendChild(tipElement);
    activeBarrageElements.push(tipElement);

    // Remove element after animation
    setTimeout(() => {
        if (tipElement.parentNode) {
            tipElement.parentNode.removeChild(tipElement);
        }
        const index = activeBarrageElements.indexOf(tipElement);
        if (index > -1) {
            activeBarrageElements.splice(index, 1);
        }
    }, (BARRAGE_CONFIG.scrollSpeed + 3) * 1000);
}

// Clear all barrage elements
function clearBarrage() {
    // Clear intervals
    barrageIntervals.forEach(interval => clearInterval(interval));
    barrageIntervals = [];

    // Clear active elements
    activeBarrageElements.forEach(element => {
        if (element.parentNode) {
            element.parentNode.removeChild(element);
        }
    });
    activeBarrageElements = [];

    console.log('Barrage cleared');
}

// Pause/resume barrage
function toggleBarrage() {
    isBarragePaused = !isBarragePaused;
    console.log(`Barrage ${isBarragePaused ? 'paused' : 'resumed'}`);
    return isBarragePaused;
}

// Handle window resize
function handleBarrageResize() {
    if (currentBarrageWeather) {
        clearBarrage();
        initBarrage();
        startBarrage(currentBarrageWeather.condition, currentBarrageWeather.cloudiness);
    }
}

// Initialize barrage system
function initBarrageSystem() {
    initBarrage();
    
    // Handle window resize
    window.addEventListener('resize', handleBarrageResize);
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key.toLowerCase() === 'p') {
            toggleBarrage();
        } else if (e.key.toLowerCase() === 'c') {
            clearBarrage();
        }
    });
}

// Export functions for external use
window.startBarrage = startBarrage;
window.clearBarrage = clearBarrage;
window.toggleBarrage = toggleBarrage;
window.initBarrageSystem = initBarrageSystem;

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBarrageSystem);
} else {
    initBarrageSystem();
}

