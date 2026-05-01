# Pixelated Dancing Cat

A colorful pixelated cat dancing continuously in an endless animation loop!

## Features

- **Pixelated Art Style**: Retro pixel art cat with 8x12 grid design
- **Continuous Animation**: Smooth 4-second dance cycle repeating infinitely
- **No Dependencies**: Only requires Pygame
- **Desktop Application**: Runs on Windows, macOS, and Linux

## Installation

1. Clone or download this repository
2. Install Python 3.8 or higher
3. Install dependencies:

```bash
pip install -r requirements.txt
```

## Running

To start the dancing cat:

```bash
python main.py
```

The application will open a window displaying the pixelated dancing cat. Close the window or press ESC to exit.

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

- `main.py` - Application entry point and game loop
- `src/cat_animator.py` - Cat sprite frames and animation sequencing
- `src/pixel_art.py` - Pixel rendering utilities
- `src/renderer.py` - Pygame display management
- `requirements.txt` - Python dependencies

## Technical Details

- **Graphics**: 8x12 pixel grid rendered at 5 pixels per block
- **Frame Rate**: 60 FPS
- **Window Size**: 800x600 pixels
- **Color Palette**: Orange, brown, white, and pink

## Controls

- **ESC Key** or **Close Window** - Exit the application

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
