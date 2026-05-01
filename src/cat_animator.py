"""Cat sprite and animation sequencing."""


class CatSprite:
    """Stores all animation frame data for the cat."""

    # Color indices: 0=transparent, 1=orange, 2=brown, 3=white, 4=pink
    STANDING = [
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 1, 1, 1, 1, 0, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 2, 1, 1, 2, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [1, 1, 1, 0, 0, 1, 1, 1],
        [1, 1, 0, 0, 0, 0, 1, 1],
        [1, 0, 0, 0, 0, 0, 0, 1],
        [0, 4, 0, 0, 0, 0, 4, 0],
        [0, 4, 4, 0, 0, 4, 4, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
    ]

    STANDING_BOB = [
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 1, 1, 1, 1, 0, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 2, 1, 1, 2, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 0, 0, 1, 1, 1],
        [1, 1, 0, 0, 0, 0, 1, 1],
        [1, 0, 0, 0, 0, 0, 0, 1],
        [0, 4, 0, 0, 0, 0, 4, 0],
        [0, 4, 4, 0, 0, 4, 4, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
    ]

    JUMP_RIGHT = [
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 1, 1, 1, 1, 0, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 2, 1, 1, 2, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 0, 1, 1, 1, 1, 1, 1],
        [0, 0, 0, 0, 0, 1, 1, 1],
        [0, 0, 0, 0, 0, 0, 1, 1],
        [0, 0, 0, 0, 4, 4, 4, 0],
        [0, 0, 0, 0, 4, 4, 4, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
    ]

    JUMP_LEFT = [
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 1, 1, 1, 1, 0, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 2, 1, 1, 2, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [1, 1, 1, 1, 1, 1, 0, 0],
        [1, 1, 1, 0, 0, 0, 0, 0],
        [1, 1, 0, 0, 0, 0, 0, 0],
        [0, 4, 4, 4, 0, 0, 0, 0],
        [0, 4, 4, 4, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
    ]

    WIGGLE_1 = [
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 1, 1, 1, 1, 0, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 2, 1, 1, 2, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [1, 1, 1, 0, 0, 1, 1, 0],
        [1, 1, 0, 0, 0, 0, 1, 1],
        [1, 0, 0, 0, 0, 0, 0, 1],
        [0, 4, 0, 0, 0, 0, 4, 0],
        [0, 4, 4, 0, 0, 4, 4, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
    ]

    WIGGLE_2 = [
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 1, 1, 1, 1, 0, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 2, 1, 1, 2, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 1, 1, 0, 0, 1, 1],
        [0, 0, 1, 1, 0, 0, 1, 1],
        [0, 0, 0, 1, 0, 0, 0, 1],
        [0, 4, 0, 0, 0, 0, 4, 0],
        [0, 4, 4, 0, 0, 4, 4, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
    ]

    SPIN_1 = [
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 1, 1, 0, 0, 0],
        [0, 0, 1, 1, 1, 1, 0, 0],
        [0, 1, 1, 2, 2, 1, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [1, 1, 1, 0, 0, 1, 1, 1],
        [1, 1, 0, 0, 0, 0, 1, 1],
        [1, 0, 0, 0, 0, 0, 0, 1],
        [0, 4, 0, 0, 0, 0, 4, 0],
        [0, 4, 4, 0, 0, 4, 4, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
    ]

    SPIN_2 = [
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 1, 1, 1, 1, 0, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [1, 1, 2, 1, 1, 2, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 1, 0, 0, 1, 1, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 4, 0, 0, 4, 0, 0],
        [0, 4, 4, 0, 0, 4, 4, 0],
        [0, 4, 0, 0, 0, 0, 4, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
    ]

    CELEBRATE = [
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 1, 1, 1, 1, 0, 0],
        [0, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 2, 1, 1, 2, 1, 0],
        [1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1],
        [0, 1, 1, 0, 0, 1, 1, 0],
        [0, 0, 1, 0, 0, 1, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
        [0, 4, 0, 0, 0, 0, 4, 0],
        [0, 4, 4, 0, 0, 4, 4, 0],
        [0, 0, 0, 0, 0, 0, 0, 0],
    ]


class CatAnimator:
    """Manages cat animation state and sequencing."""

    def __init__(self):
        """Initialize the animator with a 4-second animation cycle."""
        self.current_frame = CatSprite.STANDING
        self.animation_cycle_ms = 4000
        self.animation_sequence = [
            (0, 500, CatSprite.STANDING),
            (500, 200, CatSprite.STANDING_BOB),
            (700, 300, CatSprite.JUMP_RIGHT),
            (1000, 300, CatSprite.JUMP_LEFT),
            (1300, 200, CatSprite.WIGGLE_1),
            (1500, 200, CatSprite.WIGGLE_2),
            (1700, 200, CatSprite.WIGGLE_1),
            (1900, 300, CatSprite.SPIN_1),
            (2200, 300, CatSprite.SPIN_2),
            (2500, 300, CatSprite.SPIN_1),
            (2800, 400, CatSprite.STANDING),
            (3200, 300, CatSprite.CELEBRATE),
            (3500, 500, CatSprite.STANDING),
        ]

    def update(self, elapsed_ms):
        """
        Update the animator with elapsed time and set current frame.

        Args:
            elapsed_ms: Elapsed time in milliseconds since animation start.
        """
        # Get position within current animation cycle
        cycle_position = elapsed_ms % self.animation_cycle_ms

        # Find the current frame based on animation sequence
        for start_time, duration, frame in self.animation_sequence:
            if start_time <= cycle_position < start_time + duration:
                self.current_frame = frame
                break

    def get_current_frame(self):
        """Return the current animation frame as a 2D list."""
        return self.current_frame
