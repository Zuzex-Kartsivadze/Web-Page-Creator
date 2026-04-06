/* =========================================
   EGO EVENTUM — Scripts
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* ---- Kinetic Typography Delays ---- */
    document.querySelectorAll('.kinetic-word').forEach(word => {
        const delay = word.getAttribute('data-delay');
        word.style.animationDelay = `${delay}ms`;
    });

    /* ---- Navigation Scroll ---- */
    const nav = document.getElementById('nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        nav.classList.toggle('nav--scrolled', scrollY > 80);
        lastScroll = scrollY;
    }, { passive: true });

    /* ---- Mobile Menu ---- */
    const burger = document.getElementById('navBurger');
    const mobileMenu = document.getElementById('mobileMenu');

    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    /* ---- Inquiry Overlay ---- */
    const inquiry = document.getElementById('inquiry');
    const openBtns = [
        document.getElementById('openInquiry'),
        document.getElementById('navCta'),
        document.getElementById('mobileCta')
    ];
    const closeBtn = document.getElementById('closeInquiry');

    function openInquiry(e) {
        e.preventDefault();
        inquiry.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    function closeInquiry() {
        inquiry.classList.remove('active');
        document.body.style.overflow = '';
    }

    openBtns.forEach(btn => btn && btn.addEventListener('click', openInquiry));
    closeBtn.addEventListener('click', closeInquiry);
    inquiry.addEventListener('click', (e) => {
        if (e.target === inquiry) closeInquiry();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && inquiry.classList.contains('active')) closeInquiry();
    });

    /* ---- Form Submission ---- */
    document.getElementById('inquiryForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('.inquiry__submit');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<span>Sent Successfully!</span>';
        btn.style.background = '#2d6a4f';
        btn.style.color = '#fff';
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.style.color = '';
            e.target.reset();
            closeInquiry();
        }, 2500);
    });

    /* ---- Intersection Observer — Reveal on Scroll ---- */
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    // Philosophy
    document.querySelectorAll('.philosophy__label, .philosophy__heading, .philosophy__divider, .philosophy__text')
        .forEach(el => revealObserver.observe(el));

    // Portfolio items — staggered
    document.querySelectorAll('.portfolio__item').forEach((item, i) => {
        item.style.transitionDelay = `${i * 0.1}s`;
        revealObserver.observe(item);
    });

    // Process steps — staggered
    document.querySelectorAll('.process__step').forEach((step, i) => {
        step.style.transitionDelay = `${i * 0.15}s`;
        revealObserver.observe(step);
    });

    /* ---- 3D Interactive Icons on Canvas ---- */
    const iconCanvases = document.querySelectorAll('.process__icon-canvas');

    iconCanvases.forEach(canvas => {
        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;
        const size = 100;
        canvas.width = size * dpr;
        canvas.height = size * dpr;
        ctx.scale(dpr, dpr);

        const iconType = canvas.getAttribute('data-icon');
        let mouseX = 0;
        let mouseY = 0;
        let animFrame;

        canvas.closest('.process__step').addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        });

        canvas.closest('.process__step').addEventListener('mouseleave', () => {
            mouseX = 0;
            mouseY = 0;
        });

        const accent = '#c9a96e';
        const accentFade = 'rgba(201, 169, 110, 0.3)';
        const dark = '#2a2a28';

        function draw(time) {
            ctx.clearRect(0, 0, size, size);
            const cx = size / 2;
            const cy = size / 2;
            const t = time * 0.001;
            const offsetX = mouseX * 5;
            const offsetY = mouseY * 5;

            ctx.lineWidth = 1.2;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';

            switch (iconType) {
                case 'discovery':
                    drawDiscovery(ctx, cx, cy, t, offsetX, offsetY);
                    break;
                case 'blueprint':
                    drawBlueprint(ctx, cx, cy, t, offsetX, offsetY);
                    break;
                case 'production':
                    drawProduction(ctx, cx, cy, t, offsetX, offsetY);
                    break;
                case 'delivery':
                    drawDelivery(ctx, cx, cy, t, offsetX, offsetY);
                    break;
            }

            animFrame = requestAnimationFrame(draw);
        }

        function drawDiscovery(ctx, cx, cy, t, ox, oy) {
            // Magnifying glass with orbiting particles
            const r = 18;
            ctx.strokeStyle = accent;
            ctx.beginPath();
            ctx.arc(cx + ox - 4, cy + oy - 4, r, 0, Math.PI * 2);
            ctx.stroke();

            // Handle
            ctx.beginPath();
            ctx.moveTo(cx + ox - 4 + r * Math.cos(Math.PI * 0.25), cy + oy - 4 + r * Math.sin(Math.PI * 0.25));
            ctx.lineTo(cx + ox + 18, cy + oy + 18);
            ctx.stroke();

            // Orbiting dots
            for (let i = 0; i < 3; i++) {
                const angle = t * 1.5 + (i * Math.PI * 2 / 3);
                const px = cx + ox - 4 + Math.cos(angle) * (r - 6);
                const py = cy + oy - 4 + Math.sin(angle) * (r - 6);
                ctx.fillStyle = accent;
                ctx.beginPath();
                ctx.arc(px, py, 2, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function drawBlueprint(ctx, cx, cy, t, ox, oy) {
            // Grid with floating nodes
            ctx.strokeStyle = accentFade;
            const gridSize = 12;
            const startX = cx - 24 + ox;
            const startY = cy - 24 + oy;

            for (let i = 0; i <= 4; i++) {
                ctx.beginPath();
                ctx.moveTo(startX + i * gridSize, startY);
                ctx.lineTo(startX + i * gridSize, startY + 48);
                ctx.stroke();

                ctx.beginPath();
                ctx.moveTo(startX, startY + i * gridSize);
                ctx.lineTo(startX + 48, startY + i * gridSize);
                ctx.stroke();
            }

            // Highlighted nodes
            const nodes = [[0, 0], [2, 1], [4, 2], [1, 3], [3, 4]];
            nodes.forEach(([nx, ny], i) => {
                const pulse = Math.sin(t * 2 + i) * 1.5;
                ctx.fillStyle = accent;
                ctx.beginPath();
                ctx.arc(startX + nx * gridSize, startY + ny * gridSize, 3 + pulse, 0, Math.PI * 2);
                ctx.fill();
            });

            // Connect some nodes
            ctx.strokeStyle = accent;
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(startX + 24, startY + 12);
            ctx.lineTo(startX + 48, startY + 24);
            ctx.stroke();
        }

        function drawProduction(ctx, cx, cy, t, ox, oy) {
            // Gear/cog
            const r1 = 20;
            const r2 = 14;
            const teeth = 8;

            ctx.strokeStyle = accent;
            ctx.beginPath();
            for (let i = 0; i < teeth; i++) {
                const a1 = (i / teeth) * Math.PI * 2 + t * 0.5;
                const a2 = ((i + 0.3) / teeth) * Math.PI * 2 + t * 0.5;
                const a3 = ((i + 0.5) / teeth) * Math.PI * 2 + t * 0.5;
                const a4 = ((i + 0.8) / teeth) * Math.PI * 2 + t * 0.5;
                ctx.lineTo(cx + ox + Math.cos(a1) * r1, cy + oy + Math.sin(a1) * r1);
                ctx.lineTo(cx + ox + Math.cos(a2) * r1, cy + oy + Math.sin(a2) * r1);
                ctx.lineTo(cx + ox + Math.cos(a3) * r2, cy + oy + Math.sin(a3) * r2);
                ctx.lineTo(cx + ox + Math.cos(a4) * r2, cy + oy + Math.sin(a4) * r2);
            }
            ctx.closePath();
            ctx.stroke();

            // Center circle
            ctx.beginPath();
            ctx.arc(cx + ox, cy + oy, 6, 0, Math.PI * 2);
            ctx.stroke();

            // Small gear
            const sx = cx + ox + 22;
            const sy = cy + oy - 16;
            const sr1 = 10;
            const sr2 = 7;
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const a1 = (i / 6) * Math.PI * 2 - t * 0.8;
                const a2 = ((i + 0.3) / 6) * Math.PI * 2 - t * 0.8;
                const a3 = ((i + 0.5) / 6) * Math.PI * 2 - t * 0.8;
                const a4 = ((i + 0.8) / 6) * Math.PI * 2 - t * 0.8;
                ctx.lineTo(sx + Math.cos(a1) * sr1, sy + Math.sin(a1) * sr1);
                ctx.lineTo(sx + Math.cos(a2) * sr1, sy + Math.sin(a2) * sr1);
                ctx.lineTo(sx + Math.cos(a3) * sr2, sy + Math.sin(a3) * sr2);
                ctx.lineTo(sx + Math.cos(a4) * sr2, sy + Math.sin(a4) * sr2);
            }
            ctx.closePath();
            ctx.stroke();
        }

        function drawDelivery(ctx, cx, cy, t, ox, oy) {
            // Checkmark with radiating lines
            ctx.strokeStyle = accent;
            ctx.lineWidth = 2;

            // Circle
            const progress = Math.min(1, (Math.sin(t * 0.5) + 1) / 2 * 1.2);
            ctx.beginPath();
            ctx.arc(cx + ox, cy + oy, 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
            ctx.stroke();

            // Checkmark
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(cx + ox - 10, cy + oy + 2);
            ctx.lineTo(cx + ox - 3, cy + oy + 9);
            ctx.lineTo(cx + ox + 12, cy + oy - 8);
            ctx.stroke();

            // Radiating particles
            ctx.lineWidth = 1;
            for (let i = 0; i < 6; i++) {
                const angle = (i / 6) * Math.PI * 2 + t;
                const dist = 30 + Math.sin(t * 2 + i) * 4;
                const px = cx + ox + Math.cos(angle) * dist;
                const py = cy + oy + Math.sin(angle) * dist;
                ctx.fillStyle = accent;
                ctx.beginPath();
                ctx.arc(px, py, 1.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        animFrame = requestAnimationFrame(draw);
    });

    /* ---- Smooth Scroll for Anchor Links ---- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* ---- Parallax on Hero (subtle) ---- */
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const hero = document.querySelector('.hero__content');
        if (scrollY < window.innerHeight) {
            hero.style.transform = `translateY(${scrollY * 0.3}px)`;
            hero.style.opacity = 1 - scrollY / window.innerHeight;
        }
    }, { passive: true });

});
