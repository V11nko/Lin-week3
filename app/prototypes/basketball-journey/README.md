# Basketball Journey - Interactive Personal Website

An immersive, game-like interactive personal website that takes users through three distinct spaces, each unlocked through playful interactions. Experience Vinko's creative journey through a basketball-themed adventure.

## 🎮 Interactive Journey Overview

### **Space 1: Basketball Court** 🏀
- **Environment**: Full-screen basketball arena with wooden court texture
- **Interaction**: Drag and shoot the basketball into the glowing hoop
- **Unlock**: Successfully shooting the ball unlocks the next space
- **Visual**: Glowing basketball hoop with animated net and rim effects

### **Space 2: Green Wall** 🌱
- **Environment**: Calming green plant wall with vines and natural textures
- **Interaction**: Drag the watering can to water the potted plant
- **Unlock**: After watering, the plant glows and a doorway appears
- **Visual**: Neon green accents and animated water effects

### **Space 3: Film Wall** 📸
- **Environment**: Dark cinematic film/photo wall showcasing portfolio
- **Interaction**: Hover over Polaroid-style frames to see detailed information
- **Content**: Personal portfolio with bio, projects, and gallery
- **Visual**: Film strip animations and cinematic lighting effects

## 🎨 Design Features

### **Color Theme**
- **Basketball Orange** (#ff6b35): Primary accent for court and basketball elements
- **Neon Green** (#00ff80): Accent color for plant wall and growth effects
- **Dark Cinematic** (#0a0a0a): Background for film wall and portfolio section
- **Clean Typography**: Inter font family for modern, readable design

### **Interactive Elements**
- **Drag Interactions**: Basketball shooting and watering can mechanics
- **Hover Effects**: Portfolio items expand with detailed information
- **Smooth Transitions**: Seamless movement between spaces
- **Visual Feedback**: Glowing effects, animations, and state changes

### **Immersive Visuals**
- **Court Texture**: Wooden basketball court with realistic lines
- **Plant Environment**: Natural textures with neon accents
- **Film Aesthetics**: Cinematic lighting and film strip animations
- **Glowing Effects**: Neon highlights throughout all spaces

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
   http://localhost:3000/prototypes/basketball-journey
   ```

## 🎯 How to Play

### **Step 1: Basketball Court**
1. Look for the glowing basketball hoop in the center
2. Click and drag the basketball toward the hoop
3. Release when the ball is positioned over the rim
4. Success unlocks the next space!

### **Step 2: Green Wall**
1. Find the watering can on the right side
2. Click and drag it over the potted plant
3. Watch the water animation and plant growth
4. A glowing doorway appears to continue!

### **Step 3: Film Wall**
1. Explore the portfolio grid of Polaroid-style frames
2. Hover over any photo to see detailed information
3. Learn about Vinko's work and creative journey
4. Enjoy the cinematic atmosphere!

## 🛠️ Technical Implementation

### **Technologies Used**
- **Next.js**: React framework for the web application
- **CSS Modules**: Scoped styling for components
- **React Hooks**: State management for interactions
- **CSS Animations**: Custom keyframe animations and transitions
- **Drag & Drop**: Mouse event handling for interactive elements

### **Key Features**
- **State Management**: React useState for tracking current space and interactions
- **Event Handling**: Mouse events for drag interactions
- **Animation System**: CSS keyframes for smooth transitions
- **Responsive Design**: Mobile-friendly layout and interactions
- **Performance**: Optimized animations and efficient rendering

### **File Structure**
```
basketball-journey/
├── page.tsx              # Main React component with all interactions
├── styles.module.css     # Complete CSS with animations and styling
└── README.md            # This documentation file
```

## 🎨 Customization

### **Adding New Portfolio Items**
Update the `portfolioItems` array in `page.tsx`:
```javascript
const portfolioItems = [
  {
    id: 5,
    title: "New Project",
    description: "Project description",
    image: "🎨",
    details: "Detailed project information"
  }
];
```

### **Modifying Colors**
Update CSS variables in `styles.module.css`:
```css
:root {
  --basketball-orange: #your-color;
  --neon-green: #your-color;
  --dark-cinematic: #your-color;
}
```

### **Adjusting Interactions**
Modify the interaction logic in the component:
- Change drag sensitivity in `handleMouseMove`
- Adjust unlock conditions in `handleMouseUp`
- Modify hover effects in portfolio items

## 📱 Browser Support

- **Chrome** (recommended for best performance)
- **Firefox**
- **Safari**
- **Edge**

## 🎭 Performance Notes

- **Smooth Animations**: CSS transforms used for optimal performance
- **Efficient Rendering**: Conditional rendering for each space
- **Responsive Design**: Optimized for various screen sizes
- **Memory Management**: Proper cleanup of event listeners

## 🔧 Troubleshooting

### **Drag Interaction Not Working**
- Ensure mouse events are properly bound
- Check for CSS pointer-events conflicts
- Verify browser supports mouse event handling

### **Animations Not Smooth**
- Check browser hardware acceleration
- Reduce animation complexity on older devices
- Verify CSS animation properties are supported

### **Portfolio Items Not Displaying**
- Check portfolio data array structure
- Verify CSS grid layout properties
- Ensure proper component rendering

## 🎮 Game Design Philosophy

This website combines **gamification** with **portfolio presentation**:

- **Progressive Disclosure**: Each space reveals more about Vinko's work
- **Playful Interaction**: Fun mechanics make exploration engaging
- **Visual Storytelling**: Each space tells part of the creative journey
- **Immersive Experience**: Full-screen environments create depth

## 📄 License

This prototype is created for educational purposes as part of the "Prototyping with Cursor" workshop.

## 🤝 Contributing

This is a prototype project showcasing interactive web design techniques. For suggestions or improvements, please contact the workshop instructor.

---

**Experience the journey: http://localhost:3000/prototypes/basketball-journey**

**Created with ❤️ using Cursor AI**
