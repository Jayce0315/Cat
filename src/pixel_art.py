"""Pixel art rendering utilities for drawing grid-based sprites."""

import pygame


class PixelArtRenderer:
    """Renders 2D grids of color indices as blocky pixels on a Pygame surface."""

    def __init__(self, color_palette):
        """
        Initialize the renderer with a color palette.

        Args:
            color_palette (dict): Maps color indices to RGB tuples.
                                 Index 0 is typically transparent/skip.
        """
        self.color_palette = color_palette

    def draw_grid(self, surface, grid_data, x, y, block_size):
        """
        Draw a pixel grid to a Pygame surface.

        Args:
            surface: Pygame surface to draw to.
            grid_data: 2D list where each element is a color index.
            x, y: Top-left position to draw the grid.
            block_size: Size in pixels for each grid cell.
        """
        for row in range(len(grid_data)):
            for col in range(len(grid_data[row])):
                color_index = grid_data[row][col]
                if color_index != 0:  # Skip transparent (0)
                    color = self.color_palette[color_index]
                    rect = pygame.Rect(
                        x + col * block_size,
                        y + row * block_size,
                        block_size,
                        block_size
                    )
                    pygame.draw.rect(surface, color, rect)
