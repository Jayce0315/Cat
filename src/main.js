/**
 * Pixelated dancing cat - main application entry point
 */

document.addEventListener('DOMContentLoaded', function() {
    // Color palette: index -> CSS color
    const colorPalette = {
        0: 'transparent',
        1: '#ff9d42',      // Orange
        2: '#d97a34',      // Dark orange
        3: '#6b4423',      // Brown (eyes)
        4: '#ffffff',      // White (eyes)
        5: '#ff6b9d',      // Pink (nose/mouth)
        6: '#ffb562',      // Light orange (paws)
    };

    // Initialize renderer and animator
    const renderer = new GameRenderer('gameCanvas', 800, 600);
    const pixelArtRenderer = new PixelArtRenderer(colorPalette);
    const catAnimator = new CatAnimator();

    // Animation settings - larger blocks for better visibility
    const blockSize = 4;
    const catX = (renderer.width - 12 * blockSize) / 2;  // Center horizontally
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
