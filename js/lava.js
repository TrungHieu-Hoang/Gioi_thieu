/**
 * Lava Lamp Canvas Background
 * Organic blobs rising from the bottom with wobble and color mixing.
 */
(function () {
    'use strict';

    const canvas = document.getElementById('lavaCanvas');
    const ctx = canvas.getContext('2d');
    let W, H;
    let blobs = [];

    const COLORS = [
        { r: 138, g: 43, b: 226 },
        { r: 180, g: 50, b: 220 },
        { r: 236, g: 72, b: 153 },
        { r: 219, g: 39, b: 119 },
        { r: 6,   g: 182, b: 212 },
        { r: 59,  g: 130, b: 246 },
        { r: 147, g: 51, b: 234 },
        { r: 244, g: 114, b: 182 },
    ];

    const BLOB_COUNT = 16;

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }

    class Blob {
        constructor(init) { this.reset(init); }

        reset(initialSpawn) {
            const c = COLORS[Math.floor(Math.random() * COLORS.length)];
            this.r = c.r; this.g = c.g; this.b = c.b;
            this.radius = 30 + Math.random() * 90;
            this.x = Math.random() * W;
            this.y = initialSpawn ? H * 0.2 + Math.random() * H * 0.8 : H + this.radius + Math.random() * 150;
            this.vx = (Math.random() - 0.5) * 0.3;
            this.vy = -(0.12 + Math.random() * 0.5);
            this.wobbleSpeed = 0.004 + Math.random() * 0.012;
            this.wobbleAmp = 0.3 + Math.random() * 0.9;
            this.wobbleOffset = Math.random() * Math.PI * 2;
            this.alpha = 0.3 + Math.random() * 0.35;
            this.phase = Math.random() * Math.PI * 2;
            this.pulseSpeed = 0.002 + Math.random() * 0.003;
        }

        update(t) {
            this.y += this.vy;
            this.x += this.vx + Math.sin(t * this.wobbleSpeed + this.wobbleOffset) * this.wobbleAmp;
            this.currentRadius = this.radius + Math.sin(t * this.pulseSpeed + this.phase) * 6;
            if (this.y + this.currentRadius < -60) this.reset(false);
            if (this.x < -this.currentRadius * 2) this.x = W + this.currentRadius;
            if (this.x > W + this.currentRadius * 2) this.x = -this.currentRadius;
        }

        draw(ctx) {
            const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.currentRadius);
            g.addColorStop(0, `rgba(${this.r},${this.g},${this.b},${this.alpha})`);
            g.addColorStop(0.5, `rgba(${this.r},${this.g},${this.b},${this.alpha * 0.4})`);
            g.addColorStop(1, `rgba(${this.r},${this.g},${this.b},0)`);
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.currentRadius, 0, Math.PI * 2);
            ctx.fillStyle = g;
            ctx.fill();
        }
    }

    function init() {
        resize();
        blobs = [];
        for (let i = 0; i < BLOB_COUNT; i++) blobs.push(new Blob(true));
    }

    function animate(t) {
        ctx.clearRect(0, 0, W, H);
        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#0d001a');
        bg.addColorStop(0.5, '#0f0020');
        bg.addColorStop(1, '#150030');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);
        for (const b of blobs) { b.update(t); b.draw(ctx); }
        requestAnimationFrame(animate);
    }

    let rt;
    window.addEventListener('resize', function() { clearTimeout(rt); rt = setTimeout(resize, 150); });
    init();
    animate(0);

    // --- Floating Particles ---
    const container = document.getElementById('particles');
    if (container) {
        for (let i = 0; i < 25; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            const size = 2 + Math.random() * 4;
            p.style.width = size + 'px';
            p.style.height = size + 'px';
            p.style.left = Math.random() * 100 + '%';
            p.style.animationDuration = (12 + Math.random() * 20) + 's';
            p.style.animationDelay = (Math.random() * 15) + 's';
            p.style.opacity = 0.1 + Math.random() * 0.25;
            container.appendChild(p);
        }
    }
})();
