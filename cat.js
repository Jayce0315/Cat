'use strict';

// ─── Palette ────────────────────────────────────────────────────────────────
const C = {
  bodyBase   : '#d4834a',
  bodyLight  : '#e8a06a',
  bodyDark   : '#a85c2a',
  belly      : '#f2d0a8',
  stripe     : 'rgba(120,55,15,0.35)',
  earOuter   : '#c07040',
  earInner   : '#f5b8b8',
  eyeIris    : '#6db84a',
  eyePupil   : '#111',
  eyeShine   : 'rgba(255,255,255,0.85)',
  eyeLid     : '#c07040',
  nose       : '#e87090',
  mouth      : '#b05060',
  whisker    : 'rgba(255,255,255,0.80)',
  pawPad     : '#d08898',
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
function lerp(a, b, t) { return a + (b - a) * t; }
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
function easeInOut(t) { return t < 0.5 ? 2*t*t : -1+(4-2*t)*t; }

// ─── Cat ────────────────────────────────────────────────────────────────────
class Cat {
  constructor(canvas) {
    this.canvas  = canvas;
    this.ctx     = canvas.getContext('2d');
    this.W       = canvas.width;
    this.H       = canvas.height;

    // World position (feet on ground)
    this.x       = this.W / 2;
    this.groundY = this.H * 0.74;
    this.facingR = true;

    // Locomotion
    this.walkPhase = 0;   // 0-1 continuous walk cycle
    this.speed     = 0;   // current speed px/ms
    this.targetX   = this.x;

    // Smooth sit/sleep/stretch blends (0=standing, 1=full pose)
    this.sitBlend     = 0;
    this.sleepBlend   = 0;
    this.stretchBlend = 0;

    // Blink
    this.eyeOpen     = 1;   // 1=fully open
    this.blinkTimer  = this._nextBlink();
    this.blinking    = false;

    // Ear twitch
    this.earL       = 0;  // angle delta
    this.earR       = 0;
    this.earTimer   = this._nextEar();

    // Physics tail – chain of 4 segments
    this.tail = [
      { a: -1.3, v: 0 },
      { a: -0.6, v: 0 },
      { a:  0.2, v: 0 },
      { a:  0.8, v: 0 },
    ];

    // Grooming paw angle
    this.groomAngle = 0;
    this.groomDir   = 1;

    // Breathing
    this.breathT = 0;

    // State machine
    this.state    = 'idle';
    this.stateMs  = 0;
    this.stateEnd = 3000;
    this._startState('idle');
  }

  // ── State machine ──────────────────────────────────────────────────────────
  _startState(s) {
    this.state   = s;
    this.stateMs = 0;
    switch (s) {
      case 'idle':
        this.speed   = 0;
        this.stateEnd = 2500 + Math.random() * 2000;
        break;
      case 'walking':
        this.targetX = 80 + Math.random() * (this.W - 160);
        this.facingR = this.targetX > this.x;
        this.speed   = 0.065;          // px / ms
        this.stateEnd = Infinity;      // ends when target reached
        break;
      case 'sitting':
        this.speed   = 0;
        this.stateEnd = 4000 + Math.random() * 3000;
        break;
      case 'sleeping':
        this.speed   = 0;
        this.stateEnd = 6000 + Math.random() * 5000;
        break;
      case 'grooming':
        this.speed   = 0;
        this.stateEnd = 3500 + Math.random() * 2000;
        break;
      case 'stretching':
        this.speed   = 0;
        this.stateEnd = 2200;
        break;
    }
  }

  _nextState() {
    const cur = this.state;
    const r   = Math.random();
    if (cur === 'sleeping')   return r < 0.7 ? 'stretching' : 'idle';
    if (cur === 'stretching') return r < 0.5 ? 'sitting'    : 'idle';
    if (cur === 'walking')    return r < 0.4 ? 'idle' : r < 0.65 ? 'sitting' : 'grooming';
    // idle / sitting / grooming
    if (r < 0.22) return 'walking';
    if (r < 0.40) return 'sitting';
    if (r < 0.55) return 'grooming';
    if (r < 0.65) return 'sleeping';
    if (r < 0.75) return 'stretching';
    return 'idle';
  }

  _nextBlink() { return 3000 + Math.random() * 3500; }
  _nextEar()   { return 1500 + Math.random() * 3000; }

  // ── Update ─────────────────────────────────────────────────────────────────
  update(dt) {
    this.stateMs  += dt;
    this.breathT  += dt * 0.0008;

    // State transitions
    if (this.state === 'walking') {
      const dx = this.targetX - this.x;
      if (Math.abs(dx) < 3) {
        this.x = this.targetX;
        this._startState(this._nextState());
      } else {
        this.facingR  = dx > 0;
        this.x       += (this.facingR ? 1 : -1) * this.speed * dt;
        this.walkPhase = (this.walkPhase + dt * 0.0045) % 1;
      }
    } else if (this.stateMs >= this.stateEnd) {
      this._startState(this._nextState());
    }

    // Sit/sleep/stretch blending
    const tgt = {
      sit:     (this.state === 'sitting'   || this.state === 'sleeping') ? 1 : 0,
      sleep:   (this.state === 'sleeping') ? 1 : 0,
      stretch: (this.state === 'stretching') ? 1 : 0,
    };
    const spd = dt * 0.003;
    this.sitBlend     = clamp(this.sitBlend     + (tgt.sit     - this.sitBlend)     * spd * 3, 0, 1);
    this.sleepBlend   = clamp(this.sleepBlend   + (tgt.sleep   - this.sleepBlend)   * spd * 2, 0, 1);
    this.stretchBlend = clamp(this.stretchBlend + (tgt.stretch - this.stretchBlend) * spd * 3, 0, 1);

    // Blink
    this.blinkTimer -= dt;
    if (this.blinkTimer <= 0 && !this.blinking) {
      this.blinking   = true;
      this.blinkTimer = this._nextBlink();
    }
    if (this.blinking) {
      this.eyeOpen -= dt * 0.014;
      if (this.eyeOpen <= 0) { this.eyeOpen = 0; this.blinking = false; }
    } else {
      this.eyeOpen = Math.min(1, this.eyeOpen + dt * 0.012);
    }
    // Sleeping forces eyes closed
    if (this.state === 'sleeping') {
      this.eyeOpen = Math.max(0, this.eyeOpen - dt * 0.006);
    }

    // Ear twitch
    this.earTimer -= dt;
    if (this.earTimer <= 0) {
      this.earL     = (Math.random() - 0.5) * 0.4;
      this.earR     = (Math.random() - 0.5) * 0.3;
      this.earTimer = this._nextEar();
    }
    this.earL *= Math.pow(0.985, dt);
    this.earR *= Math.pow(0.985, dt);

    // Grooming arm swing
    if (this.state === 'grooming') {
      this.groomAngle += this.groomDir * dt * 0.003;
      if (Math.abs(this.groomAngle) > 0.9) this.groomDir *= -1;
    }

    // Physics tail
    this._updateTail(dt);
  }

  _updateTail(dt) {
    // Desired base angle depends on state
    let baseTarget;
    if (this.state === 'walking') {
      baseTarget = -1.4 + Math.sin(this.walkPhase * Math.PI * 2) * 0.35;
    } else if (this.state === 'sitting' || this.state === 'sleeping') {
      baseTarget = 0.4 + Math.sin(this.breathT) * 0.05;
    } else {
      baseTarget = -1.3 + Math.sin(this.breathT * 0.7) * 0.12;
    }
    const stiff = [0.08, 0.10, 0.12, 0.15];
    const damp  = [0.85, 0.82, 0.78, 0.75];
    for (let i = 0; i < this.tail.length; i++) {
      const t    = this.tail[i];
      const tgt  = i === 0 ? baseTarget : this.tail[i-1].a + 0.55;
      t.v += (tgt - t.a) * stiff[i];
      t.v *= Math.pow(damp[i], dt / 16);
      t.a += t.v;
    }
  }

  // ── Draw ───────────────────────────────────────────────────────────────────
  draw() {
    const ctx = this.ctx;
    const gY  = this.groundY;
    const breathe = Math.sin(this.breathT) * 1.8;

    ctx.save();
    ctx.translate(Math.round(this.x), gY);
    if (!this.facingR) ctx.scale(-1, 1);

    if (this.sleepBlend > 0.5) {
      this._drawSleeping(ctx, breathe);
    } else if (this.sitBlend > 0.5) {
      this._drawSitting(ctx, breathe);
    } else if (this.stretchBlend > 0.5) {
      this._drawStretching(ctx, breathe);
    } else {
      this._drawStanding(ctx, breathe);
    }

    ctx.restore();
  }

  // ────────────────────────────────────────────────────────────────────────────
  //  STANDING / WALKING
  // ────────────────────────────────────────────────────────────────────────────
  _drawStanding(ctx, breathe) {
    const wp = this.walkPhase * Math.PI * 2;
    const moving = this.state === 'walking';

    // Leg swing amplitudes (px of foot displacement)
    const fSwing = moving ? 18 : 0;
    const bSwing = moving ? 14 : 0;

    // Diagonal gait: RF+LB vs LF+RB
    const phase0 = Math.sin(wp);           // near front, far back
    const phase1 = Math.sin(wp + Math.PI); // near back,  far front

    const bodyBob = moving ? Math.abs(Math.sin(wp)) * -3 : 0;

    ctx.save();
    ctx.translate(0, bodyBob);

    // ── Far-side (back) legs first ──
    this._drawBackLeg(ctx,  bSwing * phase1, true);
    this._drawFrontLeg(ctx, fSwing * phase1, true);

    // ── Body ──
    this._drawBody(ctx, breathe);

    // ── Tail ──
    this._drawTail(ctx);

    // ── Near-side legs on top ──
    this._drawBackLeg(ctx,  bSwing * phase0, false);
    this._drawFrontLeg(ctx, fSwing * phase0, false);

    // ── Head ──
    this._drawHead(ctx);

    ctx.restore();
  }

  _drawBody(ctx, breathe) {
    // Body silhouette – proper cat side-view with bezier
    // Coordinate origin: ground under belly, cat faces RIGHT (+x)
    //
    //      ______
    //     /  back\
    //    /        \__rump
    //  shoulder      |
    //    \          /
    //     \  belly /
    //      \______/
    //
    // Key points (x toward nose, y upward is negative):
    //  rump:      ( 52, -42)
    //  back-mid:  ( 12, -72)
    //  shoulder:  (-30, -72)
    //  chest-top: (-52, -52)
    //  chest-bot: (-48, -18)
    //  belly:     (  0, -10)

    const bx = breathe * 0.5;
    const by = breathe;

    // Shadow / ground contact ellipse
    ctx.fillStyle = 'rgba(0,0,0,0.10)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 55, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // ── Main body ──
    const bodyPath = () => {
      ctx.beginPath();
      ctx.moveTo(52, -42 + by);                                       // rump-top
      ctx.bezierCurveTo( 62, -28, 58, -14, 48, -12 + by);            // rump curve
      ctx.bezierCurveTo( 28,  -8,  -8,  -8 + by, -48, -18 + by);    // belly
      ctx.bezierCurveTo(-58, -28 + by, -56, -50, -52, -52 + by);     // chest-bottom
      ctx.bezierCurveTo(-58, -62, -48, -74 - by, -30, -72 - by);     // chest-top
      ctx.bezierCurveTo(-10, -78 - by, 10, -72 - by, 12, -72 - by);  // back
      ctx.bezierCurveTo( 30, -72 - by, 54, -60, 52, -42 + by);       // rump-top close
      ctx.closePath();
    };

    // Base fill with gradient
    const grad = ctx.createLinearGradient(-55, -80, 55, 5);
    grad.addColorStop(0.0,  C.bodyLight);
    grad.addColorStop(0.45, C.bodyBase);
    grad.addColorStop(1.0,  C.bodyDark);
    bodyPath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Subtle outline
    bodyPath();
    ctx.strokeStyle = 'rgba(100,45,10,0.25)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Tabby stripes on the body
    this._drawBodyStripes(ctx, by);

    // Belly / chest lighter patch
    ctx.fillStyle = C.belly;
    ctx.beginPath();
    ctx.ellipse(-8, -30 + by, 22, 26, 0.1, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawBodyStripes(ctx, by) {
    ctx.save();
    ctx.strokeStyle = C.stripe;
    ctx.lineWidth   = 3.5;
    ctx.lineCap     = 'round';

    // Three back stripes (diagonal, following body curvature)
    const stripes = [
      [[ 40, -48 + by], [ 46, -25 + by]],
      [[ 22, -64 - by * 0.5], [ 26, -40 + by]],
      [[  5, -70 - by * 0.5], [  8, -48 + by]],
    ];
    for (const [[x1,y1],[x2,y2]] of stripes) {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    ctx.restore();
  }

  // Back leg – digitigrade anatomy (Z-shape: thigh forward, hock back, foot forward)
  _drawBackLeg(ctx, swing, far) {
    const shade = far ? C.bodyDark : C.bodyBase;
    const lw    = far ? 11 : 12;

    // Anchor: hip at (42, -38)
    // Thigh goes forward-down, hock sticks backward, lower leg goes forward-down to foot
    const hipX = 42, hipY = -38;
    // Hock (knee) position – swings during walk
    const hockX = 50 + swing * 0.5;
    const hockY = -18 + Math.abs(swing) * 0.4;
    // Foot
    const footX = 34 + swing;
    const footY = 0;

    ctx.save();
    ctx.strokeStyle = shade;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Thigh
    ctx.lineWidth = lw + 2;
    ctx.beginPath();
    ctx.moveTo(hipX, hipY);
    ctx.lineTo(hockX, hockY);
    ctx.stroke();

    // Lower leg
    ctx.lineWidth = lw - 2;
    ctx.beginPath();
    ctx.moveTo(hockX, hockY);
    ctx.lineTo(footX, footY);
    ctx.stroke();

    // Paw
    this._drawPaw(ctx, footX, footY, shade, far);

    ctx.restore();
  }

  // Front leg – more vertical, slight elbow
  _drawFrontLeg(ctx, swing, far) {
    const shade = far ? C.bodyDark : C.bodyBase;
    const lw    = far ? 10 : 11;

    const shoulderX = -38, shoulderY = -58;
    const elbowX    = -42 + swing * 0.2;
    const elbowY    = -28;
    const footX     = -38 + swing;
    const footY     = 0;

    ctx.save();
    ctx.strokeStyle = shade;
    ctx.lineCap = 'round';

    // Upper arm
    ctx.lineWidth = lw + 2;
    ctx.beginPath();
    ctx.moveTo(shoulderX, shoulderY);
    ctx.lineTo(elbowX, elbowY);
    ctx.stroke();

    // Forearm
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(elbowX, elbowY);
    ctx.lineTo(footX, footY);
    ctx.stroke();

    // Paw
    this._drawPaw(ctx, footX, footY, shade, far);

    ctx.restore();
  }

  _drawPaw(ctx, x, y, shade, far) {
    // Main paw shape
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.ellipse(x, y - 2, 8, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Toe bean hint
    if (!far) {
      ctx.fillStyle = C.pawPad;
      ctx.beginPath();
      ctx.ellipse(x, y + 1, 5, 3, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  _drawTail(ctx) {
    const segLen = 24;
    let px = 55, py = -28;

    // Build points
    const pts = [{ x: px, y: py }];
    let a = 0;
    for (const seg of this.tail) {
      a = seg.a;
      px += Math.cos(a) * segLen;
      py += Math.sin(a) * segLen;
      pts.push({ x: px, y: py });
    }

    // Draw tail as smooth bezier stroke (thick → thin)
    for (let i = 0; i < pts.length - 1; i++) {
      const t = i / (pts.length - 1);
      ctx.strokeStyle = lerp(0, 1, t) < 0.5 ? C.bodyDark : C.bodyBase;
      ctx.lineWidth   = lerp(11, 5, i / (pts.length - 1));
      ctx.lineCap     = 'round';
      ctx.beginPath();
      ctx.moveTo(pts[i].x,   pts[i].y);
      ctx.lineTo(pts[i+1].x, pts[i+1].y);
      ctx.stroke();
    }

    // Fluffy tail tip
    const tip = pts[pts.length - 1];
    const tipGrad = ctx.createRadialGradient(tip.x, tip.y, 0, tip.x, tip.y, 9);
    tipGrad.addColorStop(0, C.bodyLight);
    tipGrad.addColorStop(1, C.bodyBase);
    ctx.fillStyle = tipGrad;
    ctx.beginPath();
    ctx.ellipse(tip.x, tip.y, 10, 8, a, 0, Math.PI * 2);
    ctx.fill();
  }

  // ── Head ──────────────────────────────────────────────────────────────────
  _drawHead(ctx) {
    // Head origin: roughly at neck junction off body front
    ctx.save();
    ctx.translate(-52, -82);

    // Neck trapezoid connecting body to head
    ctx.fillStyle = C.bodyBase;
    ctx.beginPath();
    ctx.moveTo( 20,  0);
    ctx.bezierCurveTo( 25, -12, 10, -22, 0, -24);
    ctx.bezierCurveTo(-10, -26, -16, -16, -14, 0);
    ctx.closePath();
    ctx.fill();

    // Cheek ruff (fluffy side of face)
    ctx.fillStyle = C.bodyLight;
    ctx.beginPath();
    ctx.ellipse(-12, -12, 18, 14, 0.5, 0, Math.PI * 2);
    ctx.fill();

    // ── Main head ──
    // The head has a round top, broad cheeks, and tapered muzzle
    const headPath = () => {
      ctx.beginPath();
      // Crown
      ctx.moveTo(0, -52);
      ctx.bezierCurveTo(-20, -60, -38, -54, -38, -36);   // left side of head
      ctx.bezierCurveTo(-40, -20, -32,  -6, -20,  0);    // cheek → muzzle side
      ctx.bezierCurveTo( -8,   6,  14,   4,  20, -4);    // muzzle bottom
      ctx.bezierCurveTo( 28, -10,  26, -26,  24, -38);   // right chin → forehead
      ctx.bezierCurveTo( 22, -50,  14, -58,  0, -52);    // back to crown
      ctx.closePath();
    };

    const hGrad = ctx.createRadialGradient(-8, -30, 5, -8, -30, 42);
    hGrad.addColorStop(0,   C.bodyLight);
    hGrad.addColorStop(0.6, C.bodyBase);
    hGrad.addColorStop(1,   C.bodyDark);
    headPath();
    ctx.fillStyle = hGrad;
    ctx.fill();

    // Subtle outline
    headPath();
    ctx.strokeStyle = 'rgba(100,45,10,0.2)';
    ctx.lineWidth   = 1;
    ctx.stroke();

    // Forehead stripes (tabby M mark)
    ctx.strokeStyle = C.stripe;
    ctx.lineWidth   = 2.2;
    ctx.lineCap     = 'round';
    const fStripes = [
      [[-14, -54], [-10, -36]],
      [[ -3, -56], [ -1, -38]],
      [[  9, -52], [  8, -38]],
    ];
    for (const [[x1,y1],[x2,y2]] of fStripes) {
      ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
    }

    // Ears
    this._drawEar(ctx, -24, -54,  0.3 + this.earL, true);   // left ear
    this._drawEar(ctx,  10, -52, -0.3 + this.earR, false);  // right ear

    // Muzzle pad (lighter area around nose/mouth)
    ctx.fillStyle = C.belly;
    ctx.beginPath();
    ctx.ellipse(-2, -8, 13, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    this._drawEye(ctx, -20, -32, this.eyeOpen);
    this._drawEye(ctx,   8, -30, this.eyeOpen);

    // Nose
    ctx.fillStyle = C.nose;
    ctx.beginPath();
    ctx.moveTo(-2, -14);
    ctx.lineTo(-6, -10);
    ctx.lineTo( 2, -10);
    ctx.closePath();
    ctx.fill();

    // Mouth (cute subtle smile)
    ctx.strokeStyle = C.mouth;
    ctx.lineWidth   = 1.5;
    ctx.lineCap     = 'round';
    // Center line down from nose
    ctx.beginPath(); ctx.moveTo(-2, -10); ctx.lineTo(-2, -6); ctx.stroke();
    // Left curve
    ctx.beginPath();
    ctx.moveTo(-2, -6);
    ctx.quadraticCurveTo(-8, -3, -10, -5);
    ctx.stroke();
    // Right curve
    ctx.beginPath();
    ctx.moveTo(-2, -6);
    ctx.quadraticCurveTo( 4, -3,  6, -5);
    ctx.stroke();

    // Whiskers (3 per side, fanning from muzzle pad)
    this._drawWhiskers(ctx);

    // Grooming paw (when state === grooming)
    if (this.state === 'grooming') {
      this._drawGroomingPaw(ctx);
    }

    ctx.restore(); // head
  }

  _drawEar(ctx, x, y, tilt, isLeft) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);

    // Outer ear triangle – slightly rounded
    ctx.fillStyle = C.earOuter;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(isLeft ? -12 : 10, -16, isLeft ? -5 : 5, -26);
    ctx.quadraticCurveTo(isLeft ? 4 : -4,   -16, 12, 0);
    ctx.closePath();
    ctx.fill();

    // Inner ear
    ctx.fillStyle = C.earInner;
    ctx.beginPath();
    ctx.moveTo( 2, -2);
    ctx.quadraticCurveTo(isLeft ? -6 : 6, -12, isLeft ? -3 : 3, -20);
    ctx.quadraticCurveTo(isLeft ? 2 : -2,  -12, 8, -2);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  _drawEye(ctx, x, y, openness) {
    const W = 10, H = 9;
    const h = H * openness;

    ctx.save();
    ctx.translate(x, y);

    if (openness < 0.05) {
      // Fully closed – a sleepy curved line
      ctx.strokeStyle = C.bodyDark;
      ctx.lineWidth   = 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, W * 0.6, Math.PI + 0.3, -0.3, false);
      ctx.stroke();
      ctx.restore();
      return;
    }

    // Clip to eye almond shape
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, W, Math.max(0.5, h), 0, 0, Math.PI * 2);
    ctx.clip();

    // Iris
    const irisGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, W * 0.72);
    irisGrad.addColorStop(0, '#9cd060');
    irisGrad.addColorStop(1, C.eyeIris);
    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, W * 0.75, Math.max(0.5, h * 0.85), 0, 0, Math.PI * 2);
    ctx.fill();

    // Pupil – vertical slit, dilates with dark
    ctx.fillStyle = C.eyePupil;
    ctx.beginPath();
    ctx.ellipse(0, 0, W * 0.18, Math.max(0.5, h * 0.78), 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore(); // clip

    // Eye outline
    ctx.strokeStyle = 'rgba(30,15,5,0.7)';
    ctx.lineWidth   = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, 0, W, Math.max(0.5, h), 0, 0, Math.PI * 2);
    ctx.stroke();

    // Shine
    ctx.fillStyle = C.eyeShine;
    ctx.beginPath();
    ctx.ellipse(-3, -2, 2.8, 2.2, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.ellipse(2.5, 1.5, 1.5, 1.2, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Eyelid shadow when half-closed
    if (openness < 0.65) {
      ctx.fillStyle = C.eyeLid;
      ctx.beginPath();
      ctx.ellipse(0, -h * 0.3, W + 1, h * (1 - openness) * 1.1, 0, Math.PI, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  _drawWhiskers(ctx) {
    ctx.strokeStyle = C.whisker;
    ctx.lineWidth   = 1.1;
    ctx.lineCap     = 'round';

    // Left side whiskers
    const lw = [[-0.18, -0.02], [-0.08, 0.0], [0.1, 0.05]];
    for (const [startA, endA] of lw) {
      ctx.save();
      ctx.translate(-10, -9);
      ctx.rotate(startA);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-34, endA * 60); ctx.stroke();
      ctx.restore();
    }
    // Right side whiskers
    const rw = [[0.18, -0.02], [0.08, 0.0], [-0.1, 0.05]];
    for (const [startA, endA] of rw) {
      ctx.save();
      ctx.translate(6, -9);
      ctx.rotate(startA);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(34, endA * 60); ctx.stroke();
      ctx.restore();
    }
  }

  _drawGroomingPaw(ctx) {
    // A front paw raised toward the face
    const angle = this.groomAngle;
    const px = -28 + Math.sin(angle) * 6;
    const py =  -2 - Math.abs(Math.sin(angle)) * 18;

    ctx.strokeStyle = C.bodyBase;
    ctx.lineWidth   = 9;
    ctx.lineCap     = 'round';
    ctx.beginPath();
    ctx.moveTo(-18, 14);
    ctx.quadraticCurveTo(-24, 4, px, py);
    ctx.stroke();

    ctx.fillStyle = C.bodyBase;
    ctx.beginPath();
    ctx.ellipse(px, py - 4, 7, 5, angle * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // ────────────────────────────────────────────────────────────────────────────
  //  SITTING
  // ────────────────────────────────────────────────────────────────────────────
  _drawSitting(ctx, breathe) {
    const by = breathe;

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.10)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 45, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Haunches (large rounded base)
    const hGrad = ctx.createRadialGradient(5, -20, 5, 5, -20, 45);
    hGrad.addColorStop(0, C.bodyLight);
    hGrad.addColorStop(1, C.bodyDark);
    ctx.fillStyle = hGrad;
    ctx.beginPath();
    ctx.ellipse(5, -18, 38, 28, 0, 0, Math.PI * 2);
    ctx.fill();

    // Body (upright oval)
    const bGrad = ctx.createLinearGradient(-28, -100, 28, -10);
    bGrad.addColorStop(0, C.bodyLight);
    bGrad.addColorStop(1, C.bodyBase);
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.ellipse(0, -65 - by, 26, 38, 0, 0, Math.PI * 2);
    ctx.fill();

    // Belly / chest lighter
    ctx.fillStyle = C.belly;
    ctx.beginPath();
    ctx.ellipse(0, -52 - by * 0.5, 15, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // Front paws (two neat paws side by side)
    for (const ox of [-14, 10]) {
      ctx.fillStyle = C.bodyBase;
      ctx.beginPath();
      ctx.ellipse(ox, -8, 9, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = C.pawPad;
      ctx.beginPath();
      ctx.ellipse(ox, -5, 5, 3, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Tail wrapping around the base
    ctx.strokeStyle = C.bodyBase;
    ctx.lineWidth   = 10;
    ctx.lineCap     = 'round';
    ctx.beginPath();
    ctx.moveTo(28, -22);
    ctx.quadraticCurveTo(52, -5, 40, 8);
    ctx.quadraticCurveTo(22, 16, -5, 8);
    ctx.stroke();
    // Tail tip
    ctx.fillStyle = C.bodyLight;
    ctx.beginPath();
    ctx.ellipse(-8, 8, 9, 6, 0.4, 0, Math.PI * 2);
    ctx.fill();

    // Head (sitting cat head is a bit more upright)
    ctx.save();
    ctx.translate(0, -8);
    this._drawHead(ctx);
    ctx.restore();
  }

  // ────────────────────────────────────────────────────────────────────────────
  //  SLEEPING
  // ────────────────────────────────────────────────────────────────────────────
  _drawSleeping(ctx, breathe) {
    const by = Math.sin(this.breathT) * 2; // gentle breathing bob

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.10)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 62, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Curled body – main mass
    const bGrad = ctx.createRadialGradient(0, -14, 5, 0, -14, 50);
    bGrad.addColorStop(0, C.bodyLight);
    bGrad.addColorStop(1, C.bodyDark);
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.ellipse(0, -14 + by * 0.3, 52, 22, 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Belly patch
    ctx.fillStyle = C.belly;
    ctx.beginPath();
    ctx.ellipse(2, -14 + by * 0.3, 32, 13, 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Tail curled around the body
    ctx.strokeStyle = C.bodyDark;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(44, -8);
    ctx.bezierCurveTo(60, 2, 55, 18, 38, 20);
    ctx.bezierCurveTo(18, 22, -10, 16, -22, 10);
    ctx.stroke();
    ctx.fillStyle = C.bodyLight;
    ctx.beginPath();
    ctx.ellipse(-24, 9, 9, 6, 0.5, 0, Math.PI * 2);
    ctx.fill();

    // Head – curled to the side and resting
    ctx.save();
    ctx.translate(-35, -22 + by * 0.2);
    ctx.rotate(-0.55);
    this._drawSleepingHead(ctx);
    ctx.restore();

    // Zzz
    this._drawZzz(ctx);
  }

  _drawSleepingHead(ctx) {
    // Compact head, resting down
    const hGrad = ctx.createRadialGradient(0, 0, 3, 0, 0, 22);
    hGrad.addColorStop(0, C.bodyLight);
    hGrad.addColorStop(1, C.bodyBase);
    ctx.fillStyle = hGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 19, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ear
    ctx.fillStyle = C.earOuter;
    ctx.beginPath();
    ctx.moveTo(-10, -16); ctx.lineTo(-16, -30); ctx.lineTo(-2, -24);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.earInner;
    ctx.beginPath();
    ctx.moveTo(-10, -17); ctx.lineTo(-14, -27); ctx.lineTo(-4, -22);
    ctx.closePath(); ctx.fill();

    // Closed eyes – happy curved lines
    ctx.strokeStyle = C.bodyDark;
    ctx.lineWidth   = 2;
    ctx.lineCap     = 'round';
    for (const ex of [-9, 7]) {
      ctx.beginPath();
      ctx.arc(ex, -5, 5.5, Math.PI + 0.4, -0.4);
      ctx.stroke();
    }

    // Tiny nose
    ctx.fillStyle = C.nose;
    ctx.beginPath();
    ctx.ellipse(0, 2, 3, 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Short whiskers
    ctx.strokeStyle = C.whisker;
    ctx.lineWidth   = 1;
    for (const [wx, wy, len, angle] of [[-8, 1, 18, 0.1], [-8, 3, 16, -0.05], [5, 1, 18, -0.1], [5, 3, 16, 0.05]]) {
      ctx.save();
      ctx.translate(wx, wy);
      ctx.rotate(angle + (wx < 0 ? Math.PI : 0));
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len, 0); ctx.stroke();
      ctx.restore();
    }
  }

  _drawZzz(ctx) {
    const t     = this.breathT;
    const float = Math.sin(t * 1.1) * 4;

    ctx.save();
    ctx.fillStyle   = 'rgba(120,130,200,0.65)';
    ctx.font        = 'bold 11px Georgia, serif';
    ctx.fillText('z', -58, -38 + float);
    ctx.font        = 'bold 15px Georgia, serif';
    ctx.fillText('z', -66, -52 + float);
    ctx.font        = 'bold 20px Georgia, serif';
    ctx.fillText('Z', -75, -70 + float);
    ctx.restore();
  }

  // ────────────────────────────────────────────────────────────────────────────
  //  STRETCHING
  // ────────────────────────────────────────────────────────────────────────────
  _drawStretching(ctx, breathe) {
    const t  = clamp(this.stateMs / this.stateEnd, 0, 1);
    const p  = Math.sin(t * Math.PI);  // 0→1→0 arc
    const ext = p * 30; // how far the front extends

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.10)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 65 + ext * 0.4, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rear haunches stay put
    ctx.fillStyle = C.bodyDark;
    ctx.beginPath();
    ctx.ellipse(40, -16, 32, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Back legs (haunches down)
    for (const ox of [28, 48]) {
      ctx.fillStyle = C.bodyBase;
      ctx.beginPath();
      ctx.ellipse(ox, -4, 9, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Elongated body stretching forward
    const bGrad = ctx.createLinearGradient(-60 - ext, -50, 40, 0);
    bGrad.addColorStop(0, C.bodyLight);
    bGrad.addColorStop(1, C.bodyBase);
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.moveTo(46, -30);
    ctx.bezierCurveTo(20, -55, -20 - ext, -50, -52 - ext, -30);
    ctx.bezierCurveTo(-56 - ext, -16, -44 - ext, -6, -30 - ext, -4);
    ctx.bezierCurveTo(-10 - ext, -2, 30, -5, 46, -10);
    ctx.closePath();
    ctx.fill();

    // Front paws extended forward on the ground
    for (const ox of [0, 18]) {
      ctx.fillStyle = C.bodyBase;
      ctx.beginPath();
      ctx.ellipse(-46 - ext + ox, -2, 9, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Head low (cat stretches with head down)
    ctx.save();
    ctx.translate(-52 - ext, -28);
    ctx.rotate(0.4);
    this._drawHead(ctx);
    ctx.restore();

    // Tail up
    ctx.strokeStyle = C.bodyBase;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(52, -18);
    ctx.bezierCurveTo(65, -40, 60, -70, 48, -80);
    ctx.stroke();
  }
}

// ─── Scene ──────────────────────────────────────────────────────────────────
const canvas  = document.getElementById('catCanvas');
const ctx     = canvas.getContext('2d');
const cat     = new Cat(canvas);
let lastTime  = performance.now();

function drawScene() {
  // Soft gradient background already in CSS, just draw the floor
  const gy = canvas.height * 0.74;

  // Floor line (very subtle)
  const floorGrad = ctx.createLinearGradient(0, gy, 0, gy + 20);
  floorGrad.addColorStop(0,   'rgba(180,160,130,0.18)');
  floorGrad.addColorStop(1,   'rgba(180,160,130,0)');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, gy, canvas.width, 20);
}

function frame(now) {
  const dt = Math.min(now - lastTime, 50); // cap dt at 50 ms
  lastTime  = now;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawScene();

  cat.update(dt);
  cat.draw();

  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
