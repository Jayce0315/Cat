/**
 * Realistic Cute Cat Animation
 * Natural movement patterns with smooth transitions
 */

class Cat {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');

        // Position and state
        this.x = canvas.width / 2;
        this.y = canvas.height * 0.65;
        this.scale = 1;

        // Movement
        this.vx = 0;
        this.targetX = this.x;
        this.isMoving = false;

        // Animation state
        this.state = 'idle'; // idle, walking, sitting, sleeping, stretching, grooming
        this.stateTime = 0;
        this.stateDuration = 0;

        // Body animation
        this.bodyBob = 0;
        this.tailWag = 0;
        this.blinkProgress = 1; // 1 = eyes open, 0 = closed
        this.isBlinking = false;
        this.blinkTimer = 0;

        // Head tilt for cute expressions
        this.headTilt = 0;
        this.earTilt = 0;

        this.init();
    }

    init() {
        this.setState('idle');
        this.scheduleNextState();
    }

    setState(newState) {
        this.state = newState;
        this.stateTime = 0;

        // Set state duration
        switch(newState) {
            case 'idle':
                this.stateDuration = 2000 + Math.random() * 2000; // 2-4 seconds
                this.isMoving = false;
                this.vx = 0;
                break;
            case 'walking':
                this.stateDuration = 2500 + Math.random() * 1500; // 2.5-4 seconds
                this.isMoving = true;
                this.targetX = 100 + Math.random() * (this.canvas.width - 200);
                this.vx = this.targetX > this.x ? 1.5 : -1.5;
                break;
            case 'sitting':
                this.stateDuration = 3000 + Math.random() * 2000; // 3-5 seconds
                this.isMoving = false;
                this.vx = 0;
                break;
            case 'stretching':
                this.stateDuration = 1500; // 1.5 seconds stretch
                this.isMoving = false;
                this.vx = 0;
                break;
            case 'grooming':
                this.stateDuration = 2000 + Math.random() * 1500; // 2-3.5 seconds
                this.isMoving = false;
                this.vx = 0;
                break;
            case 'sleeping':
                this.stateDuration = 4000 + Math.random() * 3000; // 4-7 seconds
                this.isMoving = false;
                this.vx = 0;
                break;
        }
    }

    scheduleNextState() {
        setTimeout(() => {
            const states = ['idle', 'walking', 'sitting', 'stretching', 'grooming', 'sleeping'];
            const weights = [3, 2, 2, 1, 1.5, 1]; // Idle is more common
            const totalWeight = weights.reduce((a, b) => a + b);
            let rand = Math.random() * totalWeight;

            for (let i = 0; i < states.length; i++) {
                rand -= weights[i];
                if (rand <= 0) {
                    this.setState(states[i]);
                    break;
                }
            }

            this.scheduleNextState();
        }, this.stateDuration + 200);
    }

    update(deltaTime) {
        this.stateTime += deltaTime;
        this.blinkTimer += deltaTime;

        // Handle blinking
        if (this.blinkTimer > 4000 + Math.random() * 2000) {
            this.isBlinking = true;
            this.blinkTimer = 0;
        }

        if (this.isBlinking) {
            this.blinkProgress -= 0.15;
            if (this.blinkProgress <= 0) {
                this.blinkProgress = 0;
            }
            if (this.blinkProgress < 0) {
                this.blinkProgress = 0;
            }

            // Re-open eyes
            if (this.stateTime % 300 > 150 && this.stateTime % 300 < 150 + deltaTime) {
                this.blinkProgress += 0.15;
                if (this.blinkProgress >= 1) {
                    this.blinkProgress = 1;
                    this.isBlinking = false;
                }
            }
        } else {
            this.blinkProgress = Math.min(1, this.blinkProgress + 0.05);
        }

        // Movement physics
        if (this.isMoving) {
            const dx = this.targetX - this.x;
            if (Math.abs(dx) > 5) {
                this.x += this.vx * (deltaTime / 16);
            } else {
                this.isMoving = false;
                this.vx = 0;
            }
        }

        // Animation based on state
        switch(this.state) {
            case 'idle':
                this.tailWag += deltaTime * 0.003;
                this.bodyBob = Math.sin(this.tailWag * 2) * 2;
                this.headTilt = Math.sin(this.stateTime * 0.001) * 0.05;
                break;

            case 'walking':
                this.tailWag += deltaTime * 0.008;
                this.bodyBob = Math.sin(this.tailWag * 2) * 3;
                this.headTilt = Math.sin(this.stateTime * 0.002) * 0.08;
                break;

            case 'sitting':
                this.tailWag = Math.sin(this.stateTime * 0.002) * 0.3;
                this.bodyBob = Math.sin(this.stateTime * 0.001) * 1;
                this.headTilt = Math.sin(this.stateTime * 0.0008) * 0.04;
                break;

            case 'stretching':
                const stretchProgress = Math.min(1, this.stateTime / 400);
                this.bodyBob = (stretchProgress - 0.5) * 15;
                break;

            case 'grooming':
                this.tailWag += deltaTime * 0.004;
                this.headTilt = Math.sin(this.stateTime * 0.006) * 0.3;
                break;

            case 'sleeping':
                this.bodyBob = Math.sin(this.stateTime * 0.0005) * 1.5;
                this.blinkProgress = 0; // Eyes closed
                break;
        }
    }

    draw() {
        const ctx = this.ctx;
        const x = this.x;
        const y = this.y + this.bodyBob;

        ctx.save();
        ctx.translate(x, y);

        // Face direction based on movement
        if (this.vx < 0) {
            ctx.scale(-1, 1);
        }

        ctx.rotate(this.headTilt);

        // Draw body
        this.drawBody(ctx, 0, 0);

        // Draw limbs
        this.drawLimbs(ctx, 0, 0);

        // Draw head
        this.drawHead(ctx, 0, -35);

        // Draw tail
        this.drawTail(ctx, 0, 0);

        ctx.restore();
    }

    drawBody(ctx, x, y) {
        // Body (ellipse shape)
        ctx.fillStyle = '#ffa366'; // Orange-tan
        ctx.beginPath();
        ctx.ellipse(x, y, 40, 45, 0, 0, Math.PI * 2);
        ctx.fill();

        // Belly
        ctx.fillStyle = '#ffccaa';
        ctx.beginPath();
        ctx.ellipse(x, y + 5, 28, 30, 0, 0, Math.PI * 2);
        ctx.fill();

        // Chest/neck
        ctx.fillStyle = '#ffa366';
        ctx.beginPath();
        ctx.ellipse(x, y - 25, 30, 20, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    drawLimbs(ctx, x, y) {
        const legSpacing = 25;
        const legOffset = 30;

        // Draw 4 legs with slight animation
        const legY = y + 40;
        const walkBob = Math.sin(this.stateTime * 0.005) * 3;

        // Front left leg
        ctx.fillStyle = '#ff9944';
        this.drawLeg(ctx, x - legSpacing, legY + walkBob);

        // Front right leg
        this.drawLeg(ctx, x + legSpacing, legY + walkBob);

        // Back left leg
        ctx.fillStyle = '#ff8833';
        this.drawLeg(ctx, x - legSpacing - 15, legY - 5 + walkBob);

        // Back right leg
        this.drawLeg(ctx, x + legSpacing + 15, legY - 5 + walkBob);
    }

    drawLeg(ctx, x, y) {
        // Upper leg
        ctx.fillRect(x - 6, y - 15, 12, 20);

        // Paw
        ctx.fillStyle = '#ffa366';
        ctx.beginPath();
        ctx.ellipse(x, y + 8, 8, 10, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    drawHead(ctx, x, y) {
        // Main head shape
        ctx.fillStyle = '#ffa366';
        ctx.beginPath();
        ctx.ellipse(x, y, 25, 28, 0, 0, Math.PI * 2);
        ctx.fill();

        // Snout
        ctx.fillStyle = '#ffb380';
        ctx.beginPath();
        ctx.ellipse(x, y + 8, 16, 14, 0, 0, Math.PI * 2);
        ctx.fill();

        // Ears
        ctx.fillStyle = '#ffa366';
        this.drawEar(ctx, x - 18, y - 22);
        this.drawEar(ctx, x + 18, y - 22);

        // Inner ear
        ctx.fillStyle = '#ffcc99';
        this.drawInnerEar(ctx, x - 18, y - 18);
        this.drawInnerEar(ctx, x + 18, y - 18);

        // Eyes
        this.drawEye(ctx, x - 10, y - 5);
        this.drawEye(ctx, x + 10, y - 5);

        // Nose
        ctx.fillStyle = '#ff6b9d';
        ctx.beginPath();
        ctx.ellipse(x, y + 10, 4, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Mouth
        ctx.strokeStyle = '#ff6b9d';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y + 12, 6, 0, Math.PI); // Smile
        ctx.stroke();

        // Whiskers
        ctx.strokeStyle = '#999';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 2; i++) {
            const offset = (i - 0.5) * 8;
            ctx.beginPath();
            ctx.moveTo(x - 16, y + offset);
            ctx.lineTo(x - 30, y + offset);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(x + 16, y + offset);
            ctx.lineTo(x + 30, y + offset);
            ctx.stroke();
        }
    }

    drawEar(ctx, x, y) {
        ctx.beginPath();
        ctx.ellipse(x, y, 8, 14, 0.3, 0, Math.PI * 2);
        ctx.fill();
    }

    drawInnerEar(ctx, x, y) {
        ctx.beginPath();
        ctx.ellipse(x, y, 4, 8, 0.3, 0, Math.PI * 2);
        ctx.fill();
    }

    drawEye(ctx, x, y) {
        // Eye white
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(x, y, 6, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        // Pupil
        ctx.fillStyle = '#333333';
        const pupilSize = 4 * this.blinkProgress;
        ctx.beginPath();
        ctx.ellipse(x + 1, y + 1, pupilSize, pupilSize * 1.2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Eye shine
        if (this.blinkProgress > 0.5) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.beginPath();
            ctx.arc(x - 2, y - 2, 1.5, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    drawTail(ctx, x, y) {
        ctx.strokeStyle = '#ffa366';
        ctx.lineWidth = 12;
        ctx.lineCap = 'round';

        // Tail curves
        const tailWag = Math.sin(this.stateTime * 0.004) * 0.4;

        ctx.beginPath();
        ctx.moveTo(x + 35, y + 15);

        // S-curve tail with waggling
        ctx.quadraticCurveTo(
            x + 55 + Math.sin(this.stateTime * 0.005) * 10,
            y - 20 + tailWag * 15,
            x + 45,
            y - 45
        );

        ctx.stroke();

        // Tail tip highlight
        ctx.strokeStyle = '#ffb380';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(x + 45, y - 45);
        ctx.quadraticCurveTo(
            x + 48,
            y - 60,
            x + 42,
            y - 70
        );
        ctx.stroke();
    }
}

// Initialize animation
const canvas = document.getElementById('catCanvas');
const cat = new Cat(canvas);
let lastTime = Date.now();

function animate() {
    const now = Date.now();
    const deltaTime = now - lastTime;
    lastTime = now;

    // Clear canvas
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background elements
    drawGround(ctx, canvas);

    // Update and draw cat
    cat.update(deltaTime);
    cat.draw();

    requestAnimationFrame(animate);
}

function drawGround(ctx, canvas) {
    // Simple ground indicator
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height * 0.75);
    ctx.lineTo(canvas.width, canvas.height * 0.75);
    ctx.stroke();
}

animate();
