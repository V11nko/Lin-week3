# Vinko's Gallery

A psychedelic-style personal website featuring vibrant neon colors, animated gradients, and interactive hover effects. This prototype showcases a neon art installation aesthetic with four key visual elements: basketball, skateboard, bicycle, and plant.

## 🎨 Design Features

- **Neon Color Scheme**: Fluorescent pink, green, purple, and blue
- **Typography**: 
  - Title: Gunter Regular with glowing animated effects
  - Body text: Acumin Variable Concept
- **Interactive Elements**: Hover animations for all visual elements
- **Psychedelic Background**: Moving gradient waves and patterns
- **Responsive Design**: Optimized for desktop and mobile devices

## 🎯 Visual Elements

Each element features unique hover animations:

1. **Basketball**: Spins with neon pink glow
2. **Skateboard**: Tilts with neon green effects
3. **Bicycle**: Wheels glow and spin with purple/blue neon
4. **Plant**: Sways with glowing green leaves

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Navigate to the project root directory:
   ```bash
   cd /path/to/prototyping-with-cursor
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:3000/prototypes/vinkos-gallery
   ```

## 🛠️ Technical Details

### Technologies Used

- **Next.js**: React framework for the web application
- **CSS Modules**: Scoped styling for components
- **CSS Animations**: Custom keyframe animations
- **Google Fonts**: Gunter Regular and Acumin Variable Concept

### File Structure

```
vinkos-gallery/
├── page.tsx              # Main React component
├── styles.module.css     # CSS styles and animations
└── README.md            # This documentation file
```

### Key CSS Features

- **CSS Variables**: Centralized neon color management
- **Gradient Animations**: Dynamic background effects
- **Transform Animations**: Hover effects and rotations
- **Box Shadows**: Neon glow effects
- **Backdrop Filters**: Glass morphism effects

## 🎨 Customization

### Changing Colors

Update the CSS variables in `styles.module.css`:

```css
:root {
  --neon-pink: #ff0080;
  --neon-green: #00ff80;
  --neon-purple: #8000ff;
  --neon-blue: #0080ff;
}
```

### Adding New Elements

1. Create a new element in the `elementsGrid`
2. Add corresponding CSS styles
3. Implement hover animations using CSS keyframes

### Modifying Animations

Adjust animation timing and effects by modifying the `@keyframes` rules in the CSS file.

## 📱 Browser Support

- Chrome (recommended for best neon effects)
- Firefox
- Safari
- Edge

## 🎭 Performance Notes

- Animations are optimized for smooth performance
- CSS transforms are used instead of position changes
- Background effects use efficient CSS gradients
- Responsive design ensures good performance on mobile devices

## 🔧 Troubleshooting

### Fonts Not Loading
- Ensure internet connection for Google Fonts
- Check browser console for font loading errors

### Animations Not Working
- Verify CSS animations are enabled in browser settings
- Check for CSS syntax errors in the styles file

### Performance Issues
- Reduce animation complexity on older devices
- Consider disabling animations for users with motion sensitivity preferences

## 📄 License

This prototype is created for educational purposes as part of the "Prototyping with Cursor" workshop.

## 🤝 Contributing

This is a prototype project. For suggestions or improvements, please contact the workshop instructor.

---

**Created with ❤️ using Cursor AI**
