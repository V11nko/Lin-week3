# Typography Experiments

A prototype exploring unique typography treatments using pure CSS. This interactive tool allows users to input text and apply various visual effects to see how typography can transform and enhance design.

## Features

### Typography Effects
- **Circular Text**: Text that wraps around a circular shape with rotation animation
- **3D Skewed Text**: Three-dimensional perspective with skew transformations
- **Wavy Text**: Animated text with wave-like movements and gradient colors
- **Variable Font**: Dynamic font weight and slant variations using CSS font-variation-settings
- **Perspective Text**: Text with depth and perspective transformations
- **Gradient Text**: Multi-color gradient text with flowing animations

### Technical Highlights
- **Pure CSS**: No external libraries, all effects created with CSS animations and transforms
- **Variable Fonts**: Uses Inter, Recursive, and Source Sans 3 variable fonts from Google Fonts
- **Responsive Design**: Adapts to different screen sizes
- **Interactive**: Real-time text input with instant effect preview
- **Modern CSS**: Uses backdrop-filter, CSS Grid, and advanced animations

## Setup Instructions

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation
1. Navigate to the project root directory:
   ```bash
   cd /path/to/prototyping-with-cursor
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:3000/prototypes/typography-experiments
   ```

## How to Use

1. **Enter Text**: Type any text in the input field at the top
2. **Select Effect**: Choose from the dropdown menu to apply different typography effects
3. **Experiment**: Try different combinations of text and effects to see the results
4. **Learn**: Each effect demonstrates different CSS capabilities for typography

## Typography Effects Explained

### Circular Text
- Uses CSS `border-radius: 50%` to create a circle
- Implements `transform: rotate()` for rotation animation
- Uses `::before` pseudo-element for text positioning
- Demonstrates circular text wrapping techniques

### 3D Skewed Text
- Uses `transform: perspective()` and `rotateX/Y()` for 3D effects
- Implements `skew()` transformations
- Uses `filter: drop-shadow()` for depth
- Shows how to create dimensional typography

### Wavy Text
- Combines `transform: translateY()` and `rotate()` for wave motion
- Uses multiple gradient animations
- Implements layered text effects with pseudo-elements
- Demonstrates fluid typography animations

### Variable Font
- Uses `font-variation-settings` to control weight and slant
- Animates font properties for dynamic effects
- Shows modern CSS typography capabilities
- Demonstrates responsive font design

### Perspective Text
- Uses `perspective()` and `rotateX()` for depth
- Implements `translateZ()` for 3D positioning
- Shows how to create immersive typography
- Demonstrates advanced CSS 3D transforms

### Gradient Text
- Uses `background-clip: text` for gradient text
- Implements multiple gradient animations
- Shows how to create vibrant text effects
- Demonstrates modern CSS gradient techniques

## Learning Objectives

This prototype teaches:
- Advanced CSS transforms and animations
- Variable font implementation
- CSS 3D effects and perspective
- Gradient text techniques
- Interactive typography design
- Modern CSS properties and values

## Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support (some effects may vary)
- Mobile browsers: Responsive design included

## Customization

To add your own typography effects:

1. Add a new option to the `effects` array in `page.tsx`
2. Create a corresponding CSS class in `styles.module.css`
3. Use CSS transforms, animations, and modern properties
4. Test across different browsers and devices

## Resources

- [CSS Transforms](https://developer.mozilla.org/en-US/docs/Web/CSS/transform)
- [CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/animation)
- [Variable Fonts](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Fonts/Variable_Fonts_Guide)
- [CSS Gradients](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient)
