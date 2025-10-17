// ============================================================================
// EMOJI PARTICLE WEATHER SCENE - INTEGRATION SNIPPET
// ============================================================================
// 
// This snippet can be dropped into your existing weather dashboard.
// 
// SETUP INSTRUCTIONS:
// 1. Add this script to your weather dashboard page
// 2. Add the CSS styles to your styles.module.css
// 3. Add the HTML canvas element to your page
// 4. Call spawnEmojiForCondition() after getting weather data from your API
// 5. Replace YOUR_API_KEY with your actual OpenWeatherMap API key
//
// USAGE EXAMPLE:
// After your weather API call succeeds:
// spawnEmojiForCondition(weatherData.weather[0].main, weatherData.clouds.all);
//
// ============================================================================

// Configuration - adjust these values to tune performance and appearance
const EMOJI_CONFIG = {
    // Performance settings
    maxParticles: 150,           // Maximum particles on large screens
    mobileReduction: 0.5,        // Reduce particle count by 50% on mobile
    
    // Animation settings
    gravity: 0.3,               // How fast particles fall
    swayAmount: 0.5,            // How much particles sway horizontally
    rotationSpeed: 0.05,        // How fast particles rotate
    
    // Visual settings
    emojiSizeMin: 18,           // Minimum emoji size in pixels
    emojiSizeMax: 36,           // Maximum emoji size in pixels
    burstDuration: 1000,        // Initial burst animation duration (ms)
};

// Weather condition mapping
const WEATHER_EMOJIS = {
    'Rain': { emoji: '💦', count: 120 },
    'Drizzle': { emoji: '💦', count: 100 },
    'Thunderstorm': { emoji: '⛈️', count: 80 },
    'Clear': { emoji: '☀️', count: 80 },
    'Clouds': { emoji: '☁️', count: 100 }, // Will be adjusted based on cloudiness
    'Snow': { emoji: '❄️', count: 100 },
    'Mist': { emoji: '🌫️', count: 60 },
    'Fog': { emoji: '🌫️', count: 60 },
    'Haze': { emoji: '🌫️', count: 60 },
    'default': { emoji: '🌧️', count: 60 }
};

// Global state
let emojiCanvas, emojiCtx;
let emojiParticles = [];
let emojiAnimationId;
let isEmojiPaused = false;

// Particle class
class EmojiParticle {
    constructor(x, y, emoji, size) {
        this.x = x;
        this.y = y;
        this.emoji = emoji;
        this.size = size;
        this.vx = (Math.random() - 0.5) * 2; // Initial horizontal velocity
        this.vy = Math.random() * 2 + 1;     // Initial vertical velocity
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * EMOJI_CONFIG.rotationSpeed;
        this.life = 1.0;
        this.age = 0;
        this.burstPhase = true;
        this.burstStartTime = Date.now();
    }

    update() {
        if (this.burstPhase) {
            // Burst phase - particles scatter outward
            const burstProgress = (Date.now() - this.burstStartTime) / EMOJI_CONFIG.burstDuration;
            if (burstProgress >= 1) {
                this.burstPhase = false;
            } else {
                // Gradually transition from burst to fall
                const burstFactor = 1 - burstProgress;
                this.vx *= 0.98;
                this.vy = Math.max(this.vy * 0.98, EMOJI_CONFIG.gravity);
            }
        } else {
            // Fall phase - particles fall with gravity and sway
            this.vy += EMOJI_CONFIG.gravity;
            this.vx += Math.sin(this.age * 0.01) * EMOJI_CONFIG.swayAmount * 0.1;
        }

        this.x += this.vx;
        this.y += this.vy;
        this.rotation += this.rotationSpeed;
        this.age++;

        // Fade out near bottom
        const canvasHeight = emojiCanvas.height;
        if (this.y > canvasHeight - 100) {
            this.life = Math.max(0, 1 - (this.y - (canvasHeight - 100)) / 100);
        }

        return this.life > 0 && this.y < canvasHeight + 50;
    }

    draw() {
        if (this.life <= 0) return;

        emojiCtx.save();
        emojiCtx.globalAlpha = this.life;
        emojiCtx.translate(this.x, this.y);
        emojiCtx.rotate(this.rotation);
        emojiCtx.font = `${this.size}px Arial`;
        emojiCtx.textAlign = 'center';
        emojiCtx.textBaseline = 'middle';
        emojiCtx.fillText(this.emoji, 0, 0);
        emojiCtx.restore();
    }
}

// Initialize emoji canvas
function initEmojiCanvas() {
    emojiCanvas = document.getElementById('emojiParticleCanvas');
    if (!emojiCanvas) {
        console.error('Emoji canvas not found. Please add <canvas id="emojiParticleCanvas"></canvas> to your page.');
        return;
    }
    
    emojiCtx = emojiCanvas.getContext('2d');
    
    function resizeEmojiCanvas() {
        emojiCanvas.width = window.innerWidth;
        emojiCanvas.height = window.innerHeight;
    }
    
    resizeEmojiCanvas();
    window.addEventListener('resize', resizeEmojiCanvas);
}

// Get particle count based on screen size and condition
function getEmojiParticleCount(baseCount, condition, cloudiness) {
    let count = baseCount;
    
    // Adjust for cloudiness if it's a cloudy condition
    if (condition === 'Clouds') {
        if (cloudiness >= 80) {
            count = 100; // Overcast
        } else if (cloudiness >= 20) {
            count = Math.floor(25 + (cloudiness - 20) * 0.25); // Partly cloudy (25-40)
        } else {
            count = 20; // Few clouds
        }
    }
    
    // Reduce for mobile
    if (window.innerWidth < 600) {
        count = Math.floor(count * EMOJI_CONFIG.mobileReduction);
    }
    
    return Math.min(count, EMOJI_CONFIG.maxParticles);
}

// Main function to spawn emoji particles based on weather condition
function spawnEmojiForCondition(condition, cloudiness = 0, emojiOverride = null) {
    if (!emojiCanvas || !emojiCtx) {
        console.error('Emoji canvas not initialized. Call initEmojiCanvas() first.');
        return;
    }
    
    // Clear existing particles
    emojiParticles = [];
    
    // Determine emoji and count
    let emoji, count;
    
    if (emojiOverride) {
        emoji = emojiOverride;
        count = 60; // Default count for custom emoji
    } else {
        const weatherData = WEATHER_EMOJIS[condition] || WEATHER_EMOJIS.default;
        emoji = weatherData.emoji;
        count = getEmojiParticleCount(weatherData.count, condition, cloudiness);
    }
    
    // Create particles
    for (let i = 0; i < count; i++) {
        const x = Math.random() * emojiCanvas.width;
        const y = -50 - Math.random() * 100; // Start above screen
        const size = EMOJI_CONFIG.emojiSizeMin + Math.random() * (EMOJI_CONFIG.emojiSizeMax - EMOJI_CONFIG.emojiSizeMin);
        
        emojiParticles.push(new EmojiParticle(x, y, emoji, size));
    }
    
    // Update ARIA live region if it exists
    updateEmojiAriaLive(condition, count);
    
    console.log(`Spawned ${count} ${emoji} particles for ${condition} weather`);
}

// Update screen reader information
function updateEmojiAriaLive(condition, count) {
    const ariaLive = document.getElementById('emojiAriaLive');
    if (ariaLive) {
        ariaLive.textContent = `Current weather: ${condition} — ${count} emoji particles active`;
    }
}

// Animation loop
function animateEmojiParticles() {
    if (!isEmojiPaused && emojiCanvas && emojiCtx) {
        emojiCtx.clearRect(0, 0, emojiCanvas.width, emojiCanvas.height);
        
        // Update and draw particles
        for (let i = emojiParticles.length - 1; i >= 0; i--) {
            const particle = emojiParticles[i];
            if (particle.update()) {
                particle.draw();
            } else {
                emojiParticles.splice(i, 1);
            }
        }
    }
    
    emojiAnimationId = requestAnimationFrame(animateEmojiParticles);
}

// Control functions
function pauseEmojiAnimation() {
    isEmojiPaused = !isEmojiPaused;
    return isEmojiPaused;
}

function clearEmojiParticles() {
    emojiParticles = [];
    updateEmojiAriaLive('None', 0);
}

// Initialize emoji particle system
function initEmojiParticleSystem() {
    initEmojiCanvas();
    animateEmojiParticles();
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key.toLowerCase() === 'p') {
            pauseEmojiAnimation();
        } else if (e.key.toLowerCase() === 'c') {
            clearEmojiParticles();
        }
    });
}

// Export functions for external use
window.spawnEmojiForCondition = spawnEmojiForCondition;
window.pauseEmojiAnimation = pauseEmojiAnimation;
window.clearEmojiParticles = clearEmojiParticles;
window.initEmojiParticleSystem = initEmojiParticleSystem;

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEmojiParticleSystem);
} else {
    initEmojiParticleSystem();
}

