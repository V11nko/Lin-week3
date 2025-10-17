# Space Station Cabin Bookshelf

An immersive 3D interactive bookshelf environment set inside a fully enclosed futuristic space station cabin with realistic interior details and serene atmosphere.

## Features

- **Realistic Interior Design**: Detailed metallic walls, curved panels, soft lighting, and subtle reflections create an authentic space station cabin feel
- **Panoramic Window**: Large window overlooking a breathtaking cosmic scene with stars, galaxies, drifting satellites, and a distant glowing planet
- **Physical Bookshelf**: Realistic hardcover books with visible spines, textures, and shadows positioned on a traditional shelf
- **Floating Books**: Gentle zero-gravity floating books with slow rotation, suspended in the cabin air
- **Ambient Lighting**: Soft volumetric glow and atmospheric lighting that simulates the quiet atmosphere of a space habitat
- **Sci-Fi Details**: Control panels, air vents, glowing interfaces, and floating astronaut objects that bring the station to life
- **Interactive Books**: Click on any book to view detailed information in a beautiful modal
- **Cinematic Atmosphere**: Serene, immersive library experience that feels like a calm sanctuary floating in orbit

## Technology Stack

- **Three.js**: 3D graphics and rendering
- **React Three Fiber**: React integration for Three.js
- **React Three Drei**: Useful helpers and components for R3F
- **Next.js**: React framework with API routes
- **TypeScript**: Type-safe development

## Controls

- **Mouse/Touch**: Click and drag to explore the cabin interior
- **Scroll**: Zoom in and out for detailed views
- **Book Interaction**: Click on any book (shelf or floating) to view details

## Setup Instructions

1. The prototype is already set up and ready to use
2. Visit `/prototypes/space-cabin-bookshelf` to access the interface
3. The bookshelf will automatically load your book collection from the bookshelf API
4. If no books are available, mock data will be displayed for demonstration

## Technical Details

### Components

- **SpaceCabinScene**: Creates the enclosed cabin environment with metallic walls, curved panels, air vents, and panoramic window
- **PhysicalBookshelf**: Renders realistic hardcover books with genre-based colors, spines, textures, and shadows
- **FloatingBooks**: Gentle zero-gravity floating books with slow rotation and subtle movement
- **StationDetails**: Includes floating astronaut objects, control panels, holographic displays, and ambient particles
- **BookModal**: Displays detailed book information when a book is clicked
- **LoadingScreen**: Shows a space-themed loading animation

### Visual Effects

- **Realistic Materials**: Metallic surfaces with proper reflections and emissive properties
- **Dynamic Lighting**: Multiple light sources including window light, fill lights, and volumetric glow
- **Shadows**: High-resolution shadow maps for realistic depth and atmosphere
- **Transparency Effects**: Glass windows and holographic displays with proper transparency
- **Particle Systems**: Ambient particles and floating data streams for living atmosphere
- **Volumetric Lighting**: Soft glow effects that simulate space station atmosphere

### Atmosphere Design

- **Serene Environment**: Calm, peaceful atmosphere perfect for reading
- **Cinematic Lighting**: Soft, warm lighting that creates depth and mood
- **Immersive Details**: Every element designed to enhance the space station cabin experience
- **Memory Suspension**: Books become pieces of memory suspended in space, creating emotional connection

## Customization

You can easily customize:

- **Book Colors**: Modify genre-based color schemes in the book components
- **Cabin Layout**: Adjust wall positions, lighting, and interior elements
- **Floating Objects**: Add or modify floating astronaut objects and tools
- **Lighting**: Change the atmospheric lighting setup for different moods
- **Window View**: Modify the cosmic scene outside the panoramic window

## Performance Notes

- Optimized for smooth 60fps performance on modern devices
- Efficient shadow mapping with appropriate resolution
- Particle systems are capped for optimal performance
- LOD (Level of Detail) considerations for distant objects

## Atmosphere Philosophy

This prototype creates a unique emotional experience where each book becomes a piece of memory suspended in space. The serene, cinematic atmosphere of the orbital library provides a perfect sanctuary for reflection and reading, blending the wonder of space exploration with the comfort of a personal library.

The design emphasizes:
- **Tranquility**: Peaceful, meditative atmosphere
- **Connection**: Books as bridges between worlds and memories
- **Wonder**: The beauty of space as a backdrop for human knowledge
- **Isolation**: The quiet solitude of space as a perfect reading environment
