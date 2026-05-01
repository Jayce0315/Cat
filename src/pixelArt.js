/**
 * Pixel art rendering utilities for drawing grid-based sprites
 */

class PixelArtRenderer {
    constructor(colorPalette) {
        this.colorPalette = colorPalette;
    }

    /**
     * Draw a pixel grid to a canvas context
     * @param {CanvasRenderingContext2D} ctx - Canvas context
     * @param {Array<Array<number>>} gridData - 2D array of color indices
     * @param {number} x - X position to draw at
     * @param {number} y - Y position to draw at
     * @param {number} blockSize - Size of each pixel block in pixels
     */
    drawGrid(ctx, gridData, x, y, blockSize) {
        for (let row = 0; row < gridData.length; row++) {
            for (let col = 0; col < gridData[row].length; col++) {
                const colorIndex = gridData[row][col];
                if (colorIndex !== 0) { // Skip transparent (0)
                    ctx.fillStyle = this.colorPalette[colorIndex];
                    ctx.fillRect(
                        x + col * blockSize,
                        y + row * blockSize,
                        blockSize,
                        blockSize
                    );
                }
            }
        }
    }
}
