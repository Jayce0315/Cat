# Pixelated Dancing Cat

A colorful pixelated cat dancing continuously in an endless animation loop!

## Features

- **Pixelated Art Style**: Retro pixel art cat with 8x12 grid design
- **Continuous Animation**: Smooth 4-second dance cycle repeating infinitely
- **Web-Based**: Runs in any modern web browser
- **No Dependencies**: Pure HTML5, CSS3, and JavaScript
- **Responsive Design**: Works on desktop and mobile devices

## Installation

Simply clone or download this repository. No installation required!

## Running

1. Open `index.html` in your web browser
2. The pixelated dancing cat will start automatically
3. Close the browser tab or press the back button to exit

### Local Server (Optional)

For development, you can run a local web server:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (if you have http-server installed)
http-server
```

Then open `http://localhost:8000` in your browser.

## Dance Sequence

The cat performs a 4-second repeating dance cycle:

1. **Standing** (0.5s) - Idle pose
2. **Head Bob** (0.2s) - Slight head movement
3. **Jump Right** (0.3s) - Leap to the right
4. **Jump Left** (0.3s) - Leap to the left
5. **Wiggle** (0.4s) - Hip wiggle animation (repeating frames)
6. **Spin** (0.6s) - Body rotation
7. **Standing** (0.4s) - Return to idle
8. **Celebrate** (0.3s) - Victory pose
9. **Standing** (0.5s) - Back to idle

The cycle then repeats infinitely.

## Project Structure

- `index.html` - Entry point, canvas setup, and styling
- `styles.css` - Page styling and canvas appearance
- `src/main.js` - Application initialization and game loop
- `src/catAnimator.js` - Cat sprite frames and animation sequencing
- `src/pixelArt.js` - Pixel rendering utilities
- `src/renderer.js` - Canvas display management

## Technical Details

- **Graphics**: 8x12 pixel grid rendered at 5 pixels per block using Canvas API
- **Frame Rate**: 60 FPS (via requestAnimationFrame)
- **Canvas Size**: 800x600 pixels
- **Color Palette**: Orange, brown, white, and pink
- **Browser Support**: All modern browsers (Chrome, Firefox, Safari, Edge)

## Controls

- Just open and watch! The cat dances automatically with no user interaction required.

## Future Enhancements

Possible extensions:
- Multiple dance sequences
- Different cat colors/themes
- Sound effects
- Multiple cats dancing together
- Configurable animation speed
- Background animations

## License

Free to use and modify!
