/**
 * Card Interactivity — 3D Tilt + Mouse Light + Magnetic Effect
 * + Global cursor glow that follows mouse everywhere
 * + Click ripple effect on cards
 */
(function () {
    'use strict';

    // ==========================================
    // 1. GLOBAL CURSOR GLOW (follows mouse on page)
    // ==========================================
    const cursorGlow = document.createElement('div');
    cursorGlow.id = 'cursor-glow';
    document.body.appendChild(cursorGlow);

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', function (e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth follow with lerp
    function animateCursorGlow() {
        glowX += (mouseX - glowX) * 0.15;
        glowY += (mouseY - glowY) * 0.15;
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';
        requestAnimationFrame(animateCursorGlow);
    }
    animateCursorGlow();

    // ==========================================
    // 2. CARD 3D TILT + MOUSE LIGHT + RIPPLE
    // ==========================================
    const cards = document.querySelectorAll('.glass-card, .gallery-card');

    cards.forEach(function (card) {
        // Create mouse light element inside card
        const light = document.createElement('div');
        light.className = 'card-mouse-light';
        card.appendChild(light);

        // Mouse move — 3D tilt + light follow
        card.addEventListener('mousemove', function (e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;

            // 3D tilt with perspective
            const rotX = ((y - cy) / cy) * -6;
            const rotY = ((x - cx) / cx) * 6;
            card.style.transform =
                'translateY(-6px) scale(1.03) perspective(700px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg)';

            // Light follows mouse inside card
            light.style.left = x + 'px';
            light.style.top = y + 'px';
        });

        card.addEventListener('mouseleave', function () {
            card.style.transform = '';
        });

        // Click ripple effect
        card.addEventListener('click', function (e) {
            const rect = card.getBoundingClientRect();
            const ripple = document.createElement('div');
            ripple.className = 'card-ripple';
            ripple.style.left = (e.clientX - rect.left) + 'px';
            ripple.style.top = (e.clientY - rect.top) + 'px';

            // Get platform color
            var color = 'rgba(168,85,247,0.4)';
            var platform = card.getAttribute('data-platform');
            if (platform === 'facebook') color = 'rgba(24,119,242,0.35)';
            else if (platform === 'tiktok') color = 'rgba(238,29,82,0.35)';
            else if (platform === 'github') color = 'rgba(200,200,220,0.3)';
            else if (platform === 'instagram') color = 'rgba(225,48,108,0.35)';
            else if (platform === 'threads') color = 'rgba(255,255,255,0.25)';
            ripple.style.setProperty('--ripple-color', color);

            card.appendChild(ripple);
            ripple.addEventListener('animationend', function () {
                ripple.remove();
            });
        });
    });

    // ==========================================
    // 3. CURSOR TRAIL PARTICLES (on mouse move)
    // ==========================================
    var trailThrottle = 0;
    document.addEventListener('mousemove', function (e) {
        trailThrottle++;
        if (trailThrottle % 4 !== 0) return; // emit every 4th move

        var dot = document.createElement('div');
        dot.className = 'cursor-trail';
        dot.style.left = e.clientX + 'px';
        dot.style.top = e.clientY + 'px';
        document.body.appendChild(dot);

        setTimeout(function () {
            dot.remove();
        }, 800);
    });

})();
