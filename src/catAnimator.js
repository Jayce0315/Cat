/**
 * Cat sprite frames and animation sequencing
 * Color indices: 0=transparent, 1=orange, 2=brown, 3=white, 4=pink
 */

class CatSprite {
    static STANDING = [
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
    ];

    static STANDING_BOB = [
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
    ];

    static JUMP_RIGHT = [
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
    ];

    static JUMP_LEFT = [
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
    ];

    static WIGGLE_1 = [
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
    ];

    static WIGGLE_2 = [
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
    ];

    static SPIN_1 = [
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
    ];

    static SPIN_2 = [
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
    ];

    static CELEBRATE = [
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
    ];
}

class CatAnimator {
    constructor() {
        this.currentFrame = CatSprite.STANDING;
        this.animationCycleMs = 4000;
        this.animationSequence = [
            { startTime: 0, duration: 500, frame: CatSprite.STANDING },
            { startTime: 500, duration: 200, frame: CatSprite.STANDING_BOB },
            { startTime: 700, duration: 300, frame: CatSprite.JUMP_RIGHT },
            { startTime: 1000, duration: 300, frame: CatSprite.JUMP_LEFT },
            { startTime: 1300, duration: 200, frame: CatSprite.WIGGLE_1 },
            { startTime: 1500, duration: 200, frame: CatSprite.WIGGLE_2 },
            { startTime: 1700, duration: 200, frame: CatSprite.WIGGLE_1 },
            { startTime: 1900, duration: 300, frame: CatSprite.SPIN_1 },
            { startTime: 2200, duration: 300, frame: CatSprite.SPIN_2 },
            { startTime: 2500, duration: 300, frame: CatSprite.SPIN_1 },
            { startTime: 2800, duration: 400, frame: CatSprite.STANDING },
            { startTime: 3200, duration: 300, frame: CatSprite.CELEBRATE },
            { startTime: 3500, duration: 500, frame: CatSprite.STANDING },
        ];
    }

    update(elapsedMs) {
        const cyclePosition = elapsedMs % this.animationCycleMs;

        for (const sequence of this.animationSequence) {
            if (cyclePosition >= sequence.startTime && cyclePosition < sequence.startTime + sequence.duration) {
                this.currentFrame = sequence.frame;
                break;
            }
        }
    }

    getCurrentFrame() {
        return this.currentFrame;
    }
}
