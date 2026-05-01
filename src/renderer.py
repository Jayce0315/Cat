"""Pygame rendering engine for the dancing cat application."""

import pygame


class GameRenderer:
    """Manages Pygame display and rendering operations."""

    def __init__(self, width=800, height=600, title="Pixelated Dancing Cat"):
        """
        Initialize the game renderer.

        Args:
            width: Display width in pixels.
            height: Display height in pixels.
            title: Window title.
        """
        self.width = width
        self.height = height
        self.screen = pygame.display.set_mode((width, height))
        pygame.display.set_caption(title)
        self.background_color = (135, 206, 235)  # Light blue

    def clear_screen(self):
        """Fill the screen with background color."""
        self.screen.fill(self.background_color)

    def draw_cat(self, pixel_art_renderer, cat_frame, x, y, block_size):
        """
        Draw the cat sprite at the given position.

        Args:
            pixel_art_renderer: PixelArtRenderer instance.
            cat_frame: 2D grid of color indices.
            x, y: Position to draw the cat.
            block_size: Size of each pixel block.
        """
        pixel_art_renderer.draw_grid(self.screen, cat_frame, x, y, block_size)

    def update_display(self):
        """Update the display."""
        pygame.display.flip()

    def get_screen(self):
        """Return the Pygame screen surface."""
        return self.screen
