/* ==========================================================================
   THE CA SORTER — Enchanted Ambient Embers & Reveal Burst Particle Canvas
   ========================================================================== */

class CAParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.embers = [];
    this.burst = [];
    this.rings = [];
    this.width = 0;
    this.height = 0;
    this.mouse = { x: -999, y: -999 };
    this.accentPalette = ['#d8b36a', '#f0d394', '#b22d4c', '#8b5fbf'];
    this.running = true;

    this.resize();
    this.seedEmbers();
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    this.loop();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  seedEmbers() {
    this.embers = [];
    const count = Math.min(68, Math.max(32, Math.floor(this.width / 22)));
    for (let i = 0; i < count; i++) {
      this.embers.push(this.createEmber(true));
    }
  }

  createEmber(randomY = false) {
    return {
      x: Math.random() * this.width,
      y: randomY ? Math.random() * this.height : this.height + Math.random() * 60,
      r: 0.9 + Math.random() * 2.1,
      vy: -(0.16 + Math.random() * 0.42),
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.18 + Math.random() * 0.52,
      phase: Math.random() * Math.PI * 2,
      color: this.accentPalette[Math.floor(Math.random() * this.accentPalette.length)]
    };
  }

  setPalette(colors) {
    if (Array.isArray(colors) && colors.length) {
      this.accentPalette = colors;
    }
  }

  triggerBurst(colors = this.accentPalette, originX = this.width / 2, originY = this.height * 0.36) {
    this.setPalette(colors);
    // Two expanding arcane shockwave rings
    this.rings.push(
      { x: originX, y: originY, r: 16, maxR: Math.max(this.width, this.height) * 0.55, alpha: 0.72, color: colors[0] },
      { x: originX, y: originY, r: 4, maxR: Math.max(this.width, this.height) * 0.38, alpha: 0.55, color: colors[1] || '#d8b36a' }
    );

    // 115 celebratory house-colored embers & sparks
    for (let i = 0; i < 115; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.2 + Math.random() * 8.5;
      this.burst.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.8,
        r: 1.5 + Math.random() * 3.4,
        alpha: 1,
        decay: 0.01 + Math.random() * 0.014,
        gravity: 0.065,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  loop() {
    if (!this.running) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // 1. Ambient floating candlelit embers
    for (let i = 0; i < this.embers.length; i++) {
      const p = this.embers[i];
      p.phase += 0.018;
      p.x += p.vx + Math.sin(p.phase) * 0.22;
      p.y += p.vy;

      // Subtle gentle cursor drift
      const dx = p.x - this.mouse.x;
      const dy = p.y - this.mouse.y;
      const distSq = dx * dx + dy * dy;
      if (distSq < 12000 && distSq > 1) {
        const push = (1 - distSq / 12000) * 0.35;
        p.x += (dx / Math.sqrt(distSq)) * push;
        p.y += (dy / Math.sqrt(distSq)) * push;
      }

      if (p.y < -20 || p.x < -30 || p.x > this.width + 30) {
        this.embers[i] = this.createEmber(false);
        continue;
      }

      const twinkle = 0.65 + 0.35 * Math.sin(p.phase * 1.6);
      ctx.save();
      ctx.globalAlpha = p.alpha * twinkle;
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 2. Expanding arcane shockwave rings
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const ring = this.rings[i];
      ring.r += (ring.maxR - ring.r) * 0.065 + 3.2;
      ring.alpha *= 0.94;
      if (ring.alpha < 0.015) {
        this.rings.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = ring.alpha;
      ctx.strokeStyle = ring.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 3. Burst sparks
    for (let i = this.burst.length - 1; i >= 0; i--) {
      const b = this.burst[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vx *= 0.985;
      b.vy = b.vy * 0.985 + b.gravity;
      b.alpha -= b.decay;

      if (b.alpha <= 0) {
        this.burst.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = b.alpha;
      ctx.fillStyle = b.color;
      ctx.shadowBlur = 12;
      ctx.shadowColor = b.color;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(() => this.loop());
  }
}

export function initParticles(canvas) {
  return new CAParticleSystem(canvas);
}
