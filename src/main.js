/**
 * Pixelated dancing cat - main application entry point
 */

document.addEventListener('DOMContentLoaded', function() {
    // Color palette: index -> CSS color
    const colorPalette = {
        0: 'transparent',
        1: '#ff8c42',      // Orange
        2: '#5c3d2e',      // Dark brown
        3: '#ffffff',      // White
        4: '#ffb6c1',      // Light pink
    };

    // Initialize renderer and animator
    const renderer = new GameRenderer('gameCanvas', 800, 600);
    const pixelArtRenderer = new PixelArtRenderer(colorPalette);
    const catAnimator = new CatAnimator();

    // Animation settings
    const blockSize = 5;
    const catX = (renderer.width - 8 * blockSize) / 2;  // Center horizontally
    const catY = (renderer.height - 12 * blockSize) / 2; // Center vertically

    let startTime = Date.now();

    function animate() {
        // Calculate elapsed time
        const elapsedMs = Date.now() - startTime;

        // Update animation
        catAnimator.update(elapsedMs);

        // Render
        renderer.clearScreen();
        const currentFrame = catAnimator.getCurrentFrame();
        renderer.drawCat(pixelArtRenderer, currentFrame, catX, catY, blockSize);
        renderer.updateDisplay();

        // Continue animation loop
        requestAnimationFrame(animate);
    }

    // Start the animation loop
    animate();
});
