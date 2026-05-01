/**
 * Canvas rendering engine for the dancing cat application
 */

class GameRenderer {
    constructor(canvasId, width = 800, height = 600) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = width;
        this.height = height;
        this.backgroundColor = '#87ceeb'; // Light blue
    }

    clearScreen() {
        this.ctx.fillStyle = this.backgroundColor;
        this.ctx.fillRect(0, 0, this.width, this.height);
    }

    drawCat(pixelArtRenderer, catFrame, x, y, blockSize) {
        pixelArtRenderer.drawGrid(this.ctx, catFrame, x, y, blockSize);
    }

    updateDisplay() {
        // Canvas is automatically updated when we draw to it
    }

    getContext() {
        return this.ctx;
    }
}
