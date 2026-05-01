/**
 * Pixelated dancing cat - main application entry point
 */

document.addEventListener('DOMContentLoaded', function() {
    // Enhanced color palette with vibrant, detailed colors for high-quality graphics
    const colorPalette = {
        0: 'transparent',
        1: '#ff9d42',      // Main orange
        2: '#d97a34',      // Dark orange for depth
        3: '#ffc86f',      // Light orange for highlights
        4: '#ffffff',      // White (eyes)
        5: '#3d2817',      // Dark brown (pupils)
        6: '#ff6b9d',      // Pink (nose/mouth)
        7: '#ffb8a3',      // Light peach (belly)
    };

    // Initialize renderer with larger canvas for better quality
    const renderer = new GameRenderer('gameCanvas', 1000, 700);
    const pixelArtRenderer = new PixelArtRenderer(colorPalette);
    const catAnimator = new CatAnimator();

    // Animation settings - optimized for high-quality 16x20 grid rendering
    const blockSize = 3.5;
    const catX = (renderer.width - 16 * blockSize) / 2;  // Center horizontally
    const catY = (renderer.height - 20 * blockSize) / 2; // Center vertically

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
