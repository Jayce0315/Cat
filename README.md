# 🐱 Realistic Cute Cat

A charming, realistic cat that moves naturally with smooth animations and cute behaviors.

## Features

- **Realistic Graphics**: Hand-drawn cat using canvas with proper anatomy and proportions
- **Natural Movement**: The cat exhibits various behaviors:
  - **Idle**: Relaxed posture with gentle swaying
  - **Walking**: Smooth gait across the screen
  - **Sitting**: Curled up position
  - **Stretching**: Full-body stretch animation
  - **Grooming**: Self-cleaning behavior with head movements
  - **Sleeping**: Peaceful rest with breathing animation

- **Cute Details**:
  - Expressive eyes with realistic blinking
  - Twitching whiskers
  - Swaying tail
  - Pink nose and sweet smile
  - Fluffy ears with inner ear color
  - Soft color palette

- **Smooth Animations**: 
  - Physics-based movement
  - Weighted behavior selection (idle is more common)
  - Natural transitions between activities
  - Timed state changes for variety

## How to Run

Simply open `index.html` in a modern web browser:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (with http-server)
npx http-server

# Or just open in your browser
open index.html
```

Then navigate to `http://localhost:8000` (or the appropriate port)

## Technical Details

- **Language**: Pure JavaScript (ES6+)
- **Graphics**: HTML5 Canvas 2D
- **Animation**: requestAnimationFrame for smooth 60 FPS
- **No Dependencies**: Vanilla JavaScript, no libraries needed

## Files

- `index.html` - Page structure and styling
- `cat.js` - Cat class with drawing and animation logic

## Behavior System

The cat automatically transitions between different behaviors:

1. **Idle (30%)** - Standing around, occasionally looking around
2. **Walking (20%)** - Walks to a random position
3. **Sitting (20%)** - Sits down and relaxes
4. **Stretching (10%)** - Full body stretch
5. **Grooming (15%)** - Self-cleaning with head movements
6. **Sleeping (10%)** - Peaceful nap

Each behavior has a natural duration, after which the cat transitions to a new activity.

## Customization

You can easily customize the cat by modifying `cat.js`:

- **Colors**: Change the hex values in `drawBody()`, `drawHead()`, etc.
- **Size**: Modify the `ellipse()` dimensions
- **Speed**: Adjust `deltaTime` multipliers in the animation code
- **Behaviors**: Add new states in the `setState()` method

## Browser Support

Works in all modern browsers that support:
- HTML5 Canvas
- ES6 JavaScript
- requestAnimationFrame

Enjoy your cute cat! 😸
