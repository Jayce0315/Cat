/**
 * Pixelated dancing cat - main application entry point
 */

document.addEventListener('DOMContentLoaded', function() {
    // 3D-enhanced color palette with advanced shading and depth
    const colorPalette = {
        0: 'transparent',
        1: '#ffd699',      // Light orange (highlights)
        2: '#ff9d42',      // Main orange body
        3: '#d97a34',      // Dark orange (shadows/depth)
        4: '#8b4513',      // Shadow dark
        5: '#ffffff',      // White (eye highlights)
        6: '#2d1810',      // Dark brown (pupils)
        7: '#ff6b9d',      // Pink (nose/mouth)
        8: '#ffb8a3',      // Light peach (belly)
        9: '#ffa070',      // Tan (paws)
    };

    // Initialize renderer with optimized canvas size for 3D effect
    const renderer = new GameRenderer('gameCanvas', 1100, 750);
    const pixelArtRenderer = new PixelArtRenderer(colorPalette);
    const catAnimator = new CatAnimator();

    // Animation settings - optimized for 3D 20x24 grid
    const blockSize = 3.2;
    const catX = (renderer.width - 20 * blockSize) / 2;  // Center horizontally
    const catY = (renderer.height - 24 * blockSize) / 2; // Center vertically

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
