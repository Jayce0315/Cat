"""Pixelated dancing cat - main application entry point."""

import pygame
import sys
from src.pixel_art import PixelArtRenderer
from src.renderer import GameRenderer
from src.cat_animator import CatAnimator


def main():
    """Initialize and run the dancing cat application."""
    pygame.init()

    # Color palette: index -> RGB
    color_palette = {
        0: (0, 0, 0, 0),           # Transparent (skip)
        1: (255, 140, 66),         # Orange
        2: (92, 61, 46),           # Dark brown (eyes)
        3: (255, 255, 255),        # White
        4: (255, 182, 193),        # Light pink (paws)
    }

    # Initialize renderer and animator
    renderer = GameRenderer(width=800, height=600, title="Pixelated Dancing Cat")
    pixel_art_renderer = PixelArtRenderer(color_palette)
    cat_animator = CatAnimator()

    # Game loop timing
    clock = pygame.time.Clock()
    start_time = pygame.time.get_ticks()
    block_size = 5  # Pixels per grid unit
    cat_x = (renderer.width - 8 * block_size) // 2  # Center horizontally
    cat_y = (renderer.height - 12 * block_size) // 2  # Center vertically

    running = True
    while running:
        # Handle events
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            elif event.type == pygame.KEYDOWN:
                if event.key == pygame.K_ESCAPE:
                    running = False

        # Update animation
        elapsed_ms = pygame.time.get_ticks() - start_time
        cat_animator.update(elapsed_ms)

        # Render
        renderer.clear_screen()
        current_frame = cat_animator.get_current_frame()
        renderer.draw_cat(pixel_art_renderer, current_frame, cat_x, cat_y, block_size)
        renderer.update_display()

        # Maintain 60 FPS
        clock.tick(60)

    pygame.quit()
    sys.exit()


if __name__ == "__main__":
    main()
